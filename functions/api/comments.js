
const allowedLanguages = ["en", "ur", "ar", "es", "fr", "zh", "hi", "bn"];

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function validSlug(value) {
  return typeof value === "string" &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}

export async function onRequestGet({ request, env }) {
  const slug = new URL(request.url).searchParams.get("slug");

  if (!validSlug(slug)) {
    return json({ error: "Invalid article." }, 400);
  }

  if (!env.COMMENTS_DB || !env.TURNSTILE_SITE_KEY) {
    return json({ error: "Comments are temporarily unavailable." }, 503);
  }

  try {
    const result = await env.COMMENTS_DB
      .prepare(
        `SELECT id, display_name, message, language, created_at
         FROM comments
         WHERE article_slug = ? AND status = 'approved'
         ORDER BY created_at DESC
         LIMIT 100`
      )
      .bind(slug)
      .all();

    return json({
      siteKey: env.TURNSTILE_SITE_KEY,
      comments: result.results || []
    });
  } catch {
    return json({ error: "Unable to load comments." }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) {
    return json({ error: "Request not allowed." }, 403);
  }

  if (!env.COMMENTS_DB || !env.TURNSTILE_SECRET_KEY) {
    return json({ error: "Comments are temporarily unavailable." }, 503);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);

  if (contentLength > 12000) {
    return json({ error: "Submission is too large." }, 413);
  }

  let data;

  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid submission." }, 400);
  }

  const slug = data.slug;
  const language = data.language;
  const displayName = typeof data.displayName === "string"
    ? data.displayName.trim().replace(/\s+/g, " ")
    : "";
  const message = typeof data.message === "string"
    ? data.message.trim()
    : "";
  const token = data.turnstileToken;
  const honeypot = data.website;

  if (!validSlug(slug)) {
    return json({ error: "Invalid article." }, 400);
  }

  if (!allowedLanguages.includes(language)) {
    return json({ error: "Invalid language." }, 400);
  }

  if (displayName.length < 2 || displayName.length > 40) {
    return json({ error: "Your name must be 2–40 characters." }, 400);
  }

  if (message.length < 5 || message.length > 1000) {
    return json({ error: "Your comment must be 5–1,000 characters." }, 400);
  }

  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return json({ error: "Submission rejected." }, 400);
  }

  if (typeof token !== "string" || token.length < 10 || token.length > 2048) {
    return json({ error: "Please complete the spam check." }, 400);
  }

  try {
    const verification = new FormData();
    verification.append("secret", env.TURNSTILE_SECRET_KEY);
    verification.append("response", token);

    const remoteIp = request.headers.get("CF-Connecting-IP");
    if (remoteIp) {
      verification.append("remoteip", remoteIp);
    }

    const verifyResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: verification
      }
    );

    if (!verifyResponse.ok) {
      return json({ error: "Spam verification failed. Please try again." }, 400);
    }

    const verificationResult = await verifyResponse.json();
    const requestHost = new URL(request.url).hostname;

    if (
      !verificationResult.success ||
      verificationResult.hostname !== requestHost
    ) {
      return json({ error: "Spam verification failed. Please try again." }, 400);
    }

    const id = crypto.randomUUID();
    const createdAt = Math.floor(Date.now() / 1000);

    await env.COMMENTS_DB
      .prepare(
        `INSERT INTO comments
         (id, article_slug, language, display_name, message, status, created_at)
         VALUES (?, ?, ?, ?, ?, 'pending', ?)`
      )
      .bind(id, slug, language, displayName, message, createdAt)
      .run();

    return json({
      success: true,
      message: "Thank you. Your comment has been submitted for review."
    }, 201);
  } catch {
    return json({ error: "We could not submit your comment. Please try again." }, 500);
  }
}
