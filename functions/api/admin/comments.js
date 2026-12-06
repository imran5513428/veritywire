
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function safeEqual(a, b) {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);

  let difference = left.length ^ right.length;
  const length = Math.max(left.length, right.length);

  for (let i = 0; i < length; i++) {
    difference |= (left[i] || 0) ^ (right[i] || 0);
  }

  return difference === 0;
}

function isSameOrigin(request) {
  const origin = request.headers.get("Origin");
  return origin === new URL(request.url).origin;
}

function isAuthorized(request, env) {
  const password = env.COMMENTS_ADMIN_PASSWORD;
  const authorization = request.headers.get("Authorization") || "";

  if (typeof password !== "string" || password.length < 20) {
    return false;
  }

  if (!authorization.startsWith("Bearer ")) {
    return false;
  }

  return safeEqual(authorization.slice(7), password);
}

export async function onRequestGet({ request, env }) {
  if (!isAuthorized(request, env)) {
    return json({ error: "Access denied." }, 403);
  }

  if (!env.COMMENTS_DB) {
    return json({ error: "Comments database unavailable." }, 503);
  }

  try {
    const result = await env.COMMENTS_DB
      .prepare(
        `SELECT id, article_slug, language, display_name, message, created_at
         FROM comments
         WHERE status = 'pending'
         ORDER BY created_at ASC
         LIMIT 100`
      )
      .all();

    return json({ comments: result.results || [] });
  } catch {
    return json({ error: "Unable to load pending comments." }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!isSameOrigin(request) || !isAuthorized(request, env)) {
    return json({ error: "Access denied." }, 403);
  }

  if (!env.COMMENTS_DB) {
    return json({ error: "Comments database unavailable." }, 503);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);

  if (contentLength > 4000) {
    return json({ error: "Request is too large." }, 413);
  }

  let data;

  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  if (!data || typeof data !== "object") {
    return json({ error: "Invalid request." }, 400);
  }

  const id = typeof data.id === "string" ? data.id : "";
  const action = data.action;

  if (
    !/^[0-9a-f-]{36}$/i.test(id) ||
    !["approve", "reject"].includes(action)
  ) {
    return json({ error: "Invalid moderation request." }, 400);
  }

  const status = action === "approve" ? "approved" : "rejected";
  const moderatedAt = Math.floor(Date.now() / 1000);

  try {
    const result = await env.COMMENTS_DB
      .prepare(
        `UPDATE comments
         SET status = ?, moderated_at = ?
         WHERE id = ? AND status = 'pending'`
      )
      .bind(status, moderatedAt, id)
      .run();

    if (!result.meta || result.meta.changes !== 1) {
      return json({
        error: "Comment not found or already moderated."
      }, 404);
    }

    return json({ success: true, status });
  } catch {
    return json({ error: "Unable to update this comment." }, 500);
  }
}
