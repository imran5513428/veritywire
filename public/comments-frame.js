
(() => {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug") || "";
  const language = params.get("lang") || "en";

  const supportedLanguages = ["en", "ur", "ar", "es", "fr", "zh", "hi", "bn"];

  const translations = {
    en: {
      title: "Reader comments",
      intro: "Join the discussion. Comments are reviewed before they appear publicly.",
      name: "Your name",
      comment: "Your comment",
      placeholder: "Share a thoughtful response...",
      submit: "Submit comment",
      loading: "Loading...",
      empty: "No approved comments yet. You can start the discussion.",
      pending: "Thank you. Your comment has been submitted for review.",
      failed: "We could not submit your comment. Please try again.",
      nameError: "Please enter a name between 2 and 40 characters.",
      commentError: "Your comment must be between 5 and 1,000 characters.",
      security: "Please complete the security check.",
      unavailable: "Comments are temporarily unavailable."
    },

    ur: {
      title: "قارئین کے تبصرے",
      intro: "گفتگو میں حصہ لیں۔ تبصرے عوامی طور پر دکھانے سے پہلے جانچے جاتے ہیں۔",
      name: "آپ کا نام",
      comment: "آپ کا تبصرہ",
      placeholder: "اپنی رائے کا اظہار کریں...",
      submit: "تبصرہ جمع کرائیں",
      loading: "لوڈ ہو رہا ہے...",
      empty: "ابھی کوئی منظور شدہ تبصرہ نہیں۔ گفتگو کا آغاز آپ کر سکتے ہیں۔",
      pending: "شکریہ۔ آپ کا تبصرہ جائزے کے لیے جمع ہو گیا ہے۔",
      failed: "تبصرہ جمع نہیں ہو سکا۔ دوبارہ کوشش کریں۔",
      nameError: "نام 2 سے 40 حروف کے درمیان ہونا چاہیے۔",
      commentError: "تبصرہ 5 سے 1,000 حروف کے درمیان ہونا چاہیے۔",
      security: "براہ کرم سیکیورٹی جانچ مکمل کریں۔",
      unavailable: "تبصرے فی الحال دستیاب نہیں۔"
    },

    ar: {
      title: "تعليقات القراء",
      intro: "شارك في النقاش. تتم مراجعة التعليقات قبل ظهورها للعامة.",
      name: "اسمك",
      comment: "تعليقك",
      placeholder: "شاركنا رأيك...",
      submit: "إرسال التعليق",
      loading: "جارٍ التحميل...",
      empty: "لا توجد تعليقات معتمدة بعد. يمكنك بدء النقاش.",
      pending: "شكراً لك. تم إرسال تعليقك للمراجعة.",
      failed: "تعذر إرسال التعليق. يرجى المحاولة مرة أخرى.",
      nameError: "يجب أن يتراوح الاسم بين حرفين و40 حرفاً.",
      commentError: "يجب أن يتراوح التعليق بين 5 و1,000 حرف.",
      security: "يرجى إكمال التحقق الأمني.",
      unavailable: "التعليقات غير متاحة مؤقتاً."
    },

    es: {
      title: "Comentarios de lectores",
      intro: "Participa en la conversación. Revisamos los comentarios antes de publicarlos.",
      name: "Tu nombre",
      comment: "Tu comentario",
      placeholder: "Comparte tu opinión...",
      submit: "Enviar comentario",
      loading: "Cargando...",
      empty: "Todavía no hay comentarios aprobados.",
      pending: "Gracias. Tu comentario se ha enviado para revisión.",
      failed: "No se pudo enviar el comentario. Inténtalo de nuevo.",
      nameError: "El nombre debe tener entre 2 y 40 caracteres.",
      commentError: "El comentario debe tener entre 5 y 1.000 caracteres.",
      security: "Completa la verificación de seguridad.",
      unavailable: "Los comentarios no están disponibles temporalmente."
    },

    fr: {
      title: "Commentaires des lecteurs",
      intro: "Participez à la discussion. Les commentaires sont vérifiés avant publication.",
      name: "Votre nom",
      comment: "Votre commentaire",
      placeholder: "Partagez votre point de vue...",
      submit: "Envoyer le commentaire",
      loading: "Chargement...",
      empty: "Aucun commentaire approuvé pour le moment.",
      pending: "Merci. Votre commentaire a été envoyé pour examen.",
      failed: "Impossible d'envoyer le commentaire. Veuillez réessayer.",
      nameError: "Le nom doit contenir entre 2 et 40 caractères.",
      commentError: "Le commentaire doit contenir entre 5 et 1 000 caractères.",
      security: "Veuillez terminer la vérification de sécurité.",
      unavailable: "Les commentaires sont temporairement indisponibles."
    },

    zh: {
      title: "读者评论",
      intro: "参与讨论。评论经过审核后才会公开显示。",
      name: "您的姓名",
      comment: "您的评论",
      placeholder: "分享您的看法...",
      submit: "提交评论",
      loading: "正在加载...",
      empty: "目前还没有获批的评论。",
      pending: "谢谢！您的评论已提交，正在等待审核。",
      failed: "评论提交失败，请重试。",
      nameError: "姓名长度须为2至40个字符。",
      commentError: "评论长度须为5至1,000个字符。",
      security: "请完成安全验证。",
      unavailable: "评论功能暂时不可用。"
    },

    hi: {
      title: "पाठकों की टिप्पणियाँ",
      intro: "चर्चा में शामिल हों। सार्वजनिक होने से पहले टिप्पणियों की समीक्षा की जाती है।",
      name: "आपका नाम",
      comment: "आपकी टिप्पणी",
      placeholder: "अपनी राय साझा करें...",
      submit: "टिप्पणी भेजें",
      loading: "लोड हो रहा है...",
      empty: "अभी तक कोई स्वीकृत टिप्पणी नहीं है।",
      pending: "धन्यवाद। आपकी टिप्पणी समीक्षा के लिए भेज दी गई है।",
      failed: "टिप्पणी भेजी नहीं जा सकी। कृपया फिर कोशिश करें।",
      nameError: "नाम 2 से 40 अक्षरों के बीच होना चाहिए।",
      commentError: "टिप्पणी 5 से 1,000 अक्षरों के बीच होनी चाहिए।",
      security: "कृपया सुरक्षा जाँच पूरी करें।",
      unavailable: "टिप्पणियाँ अभी उपलब्ध नहीं हैं।"
    },

    bn: {
      title: "পাঠকদের মন্তব্য",
      intro: "আলোচনায় যোগ দিন। প্রকাশের আগে মন্তব্য পর্যালোচনা করা হয়।",
      name: "আপনার নাম",
      comment: "আপনার মন্তব্য",
      placeholder: "আপনার মতামত জানান...",
      submit: "মন্তব্য জমা দিন",
      loading: "লোড হচ্ছে...",
      empty: "এখনও কোনো অনুমোদিত মন্তব্য নেই।",
      pending: "ধন্যবাদ। আপনার মন্তব্য পর্যালোচনার জন্য জমা হয়েছে।",
      failed: "মন্তব্য জমা দেওয়া যায়নি। আবার চেষ্টা করুন।",
      nameError: "নাম ২ থেকে ৪০ অক্ষরের মধ্যে হতে হবে।",
      commentError: "মন্তব্য ৫ থেকে ১,০০০ অক্ষরের মধ্যে হতে হবে।",
      security: "অনুগ্রহ করে নিরাপত্তা যাচাই সম্পন্ন করুন।",
      unavailable: "মন্তব্য সেবা সাময়িকভাবে অনুপলব্ধ।"
    }
  };

  const validLanguage = supportedLanguages.includes(language)
    ? language
    : "en";

  const t = translations[validLanguage];
  const rtl = validLanguage === "ur" || validLanguage === "ar";

  // Keep the outer document direction stable.
  document.documentElement.lang = validLanguage;
  document.documentElement.dir = "ltr";

  const get = (id) => document.getElementById(id);

  const panel = get("comments-panel");
  const title = get("comments-title");
  const intro = get("comments-intro");
  const list = get("comments-list");
  const form = get("comments-form");
  const nameLabel = get("name-label");
  const messageLabel = get("message-label");
  const nameInput = get("comment-name");
  const messageInput = get("comment-message");
  const websiteInput = get("comment-website");
  const submit = get("comment-submit");
  const status = get("comments-status");
  const challenge = get("turnstile-holder");

  if (
    !panel || !title || !intro || !list || !form ||
    !nameLabel || !messageLabel || !nameInput ||
    !messageInput || !websiteInput || !submit ||
    !status || !challenge
  ) {
    if (list) {
      list.textContent = "Comments are being prepared. Please refresh this page.";
    }
    return;
  }

  // Apply RTL only to the comments panel, not the entire document.
  panel.dir = rtl ? "rtl" : "ltr";
  panel.style.textAlign = rtl ? "right" : "left";

  title.textContent = t.title;
  intro.textContent = t.intro;
  nameLabel.textContent = t.name;
  messageLabel.textContent = t.comment;
  messageInput.placeholder = t.placeholder;
  submit.textContent = t.submit;

  nameInput.dir = "auto";
  messageInput.dir = "auto";

  let siteKey = "";
  let token = "";
  let widgetId = null;

  function notifyParent() {
    try {
      if (window.parent !== window) {
        window.parent.postMessage(
          {
            type: "verity-comments-resize",
            height: document.documentElement.scrollHeight
          },
          window.location.origin
        );
      }
    } catch (_) {}
  }

  function showStatus(message) {
    status.textContent = message;
    notifyParent();
  }

  function renderComments(comments) {
    list.replaceChildren();

    if (!comments.length) {
      const empty = document.createElement("p");
      empty.textContent = t.empty;
      list.appendChild(empty);
      notifyParent();
      return;
    }

    comments.forEach((comment) => {
      const item = document.createElement("article");
      item.className = "comment-item";
      item.dir = rtl ? "rtl" : "auto";

      const author = document.createElement("h3");
      author.className = "comment-author";
      author.textContent = comment.display_name || "Reader";

      const date = document.createElement("div");
      date.className = "comment-date";

      const timestamp = Number(comment.created_at);
      date.textContent = Number.isFinite(timestamp)
        ? new Date(timestamp * 1000).toLocaleDateString()
        : "";

      const message = document.createElement("p");
      message.className = "comment-message";
      message.textContent = comment.message || "";

      item.append(author, date, message);
      list.appendChild(item);
    });

    notifyParent();
  }

  function renderTurnstile() {
    try {
      if (!window.turnstile || !siteKey || widgetId !== null) return;

      widgetId = window.turnstile.render(challenge, {
        sitekey: siteKey,
        theme: "light",

        callback: (value) => {
          token = value;
          showStatus("");
        },

        "expired-callback": () => {
          token = "";
          showStatus(t.security);
        },

        "error-callback": () => {
          token = "";
          showStatus(t.security);
        }
      });

      notifyParent();
    } catch (error) {
      console.error("Turnstile error:", error);
      showStatus(t.unavailable);
    }
  }

  function loadTurnstile() {
    if (window.turnstile) {
      renderTurnstile();
      return;
    }

    let script = get("comments-turnstile-script");

    if (script) {
      script.addEventListener("load", renderTurnstile, { once: true });
      return;
    }

    script = document.createElement("script");
    script.id = "comments-turnstile-script";
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = renderTurnstile;
    script.onerror = () => showStatus(t.unavailable);

    document.head.appendChild(script);
  }

  async function loadComments() {
    try {
      const response = await fetch(
        "/api/comments?slug=" + encodeURIComponent(slug),
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("API response: " + response.status);
      }

      const data = await response.json();

      if (!data.siteKey) {
        throw new Error("Security key missing");
      }

      siteKey = data.siteKey;

      renderComments(
        Array.isArray(data.comments) ? data.comments : []
      );

      loadTurnstile();
    } catch (error) {
      console.error("Comments loading error:", error);
      list.textContent = t.unavailable;

      showStatus(
        "The comments service could not connect. Please refresh and try again."
      );
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showStatus("");

    const displayName = nameInput.value.trim().replace(/\s+/g, " ");
    const message = messageInput.value.trim();

    if (displayName.length < 2 || displayName.length > 40) {
      showStatus(t.nameError);
      return;
    }

    if (message.length < 5 || message.length > 1000) {
      showStatus(t.commentError);
      return;
    }

    if (!token) {
      showStatus(t.security);
      return;
    }

    submit.disabled = true;
    submit.textContent = t.loading;

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          slug,
          language: validLanguage,
          displayName,
          message,
          turnstileToken: token,
          website: websiteInput.value
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || t.failed);
      }

      form.reset();
      token = "";

      if (window.turnstile && widgetId !== null) {
        window.turnstile.reset(widgetId);
      }

      showStatus(t.pending);
    } catch (error) {
      console.error("Comment submission error:", error);
      showStatus(error.message || t.failed);
      token = "";

      if (window.turnstile && widgetId !== null) {
        window.turnstile.reset(widgetId);
      }
    } finally {
      submit.disabled = false;
      submit.textContent = t.submit;
      notifyParent();
    }
  });

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    list.textContent = "Please open comments from an article page.";
    showStatus("");
  } else {
    loadComments();
  }

  if ("ResizeObserver" in window) {
    try {
      const observer = new ResizeObserver(notifyParent);
      observer.observe(panel);
    } catch (_) {}
  }

  window.addEventListener("load", notifyParent);
})();
