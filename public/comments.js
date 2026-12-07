
(() => {
  "use strict";

  // Run only on supported article pages.
  const route = window.location.pathname.match(
    /^\/(en|ur|ar|es|fr|zh|hi|bn)\/articles\/([a-z0-9-]+)\/?$/
  );

  if (!route) return;

  const language = route[1];
  const slug = route[2];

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

  const t = translations[language] || translations.en;

  function startComments() {
    try {
      if (document.getElementById("reader-comments")) return;

      const articleLayout = document.querySelector(".article-layout");
      if (!articleLayout) return;

      const section = document.createElement("section");
      section.id = "reader-comments";
      section.className = "reader-comments";
      section.dir = ["ur", "ar"].includes(language) ? "rtl" : "auto";

      const style = document.createElement("style");
      style.textContent = `
        #reader-comments {
          box-sizing: border-box;
          max-width: 1100px;
          margin: 46px auto 54px;
          padding: 30px;
          border: 1px solid #e5e8ec;
          background: #fff;
          color: #182536;
          font-family: inherit;
        }
        #reader-comments * { box-sizing: border-box; }
        #reader-comments h2 {
          margin: 0 0 8px;
          color: #14243A;
          font: 600 30px/1.4 "Source Serif 4", Georgia, serif;
        }
        #reader-comments p { line-height: 1.8; }
        #reader-comments .comments-intro {
          color: #687586;
          font-size: 14px;
        }
        #reader-comments label {
          display: block;
          margin: 15px 0 7px;
          color: #263445;
          font-size: 14px;
          font-weight: 700;
        }
        #reader-comments input,
        #reader-comments textarea {
          display: block;
          width: 100%;
          max-width: 100%;
          padding: 12px;
          border: 1px solid #d8dee6;
          border-radius: 4px;
          background: #fff;
          color: #182536;
          font: inherit;
        }
        #reader-comments textarea {
          min-height: 125px;
          resize: vertical;
        }
        #reader-comments button {
          margin-top: 15px;
          padding: 12px 20px;
          border: 1px solid #14243A;
          border-radius: 3px;
          background: #14243A;
          color: #fff;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
        }
        #reader-comments button:disabled {
          opacity: .55;
          cursor: wait;
        }
        #reader-comments .comments-status {
          min-height: 24px;
          margin-top: 12px;
          color: #687586;
          font-size: 14px;
        }
        #reader-comments .comment-item {
          margin: 18px 0;
          padding: 18px;
          border: 1px solid #2D4B6B;
          border-left: 4px solid #CBA157;
          border-radius: 5px;
          background: #1F3A5C;
          color: #fff;
        }
        #reader-comments[dir="rtl"] .comment-item {
          border-left: 1px solid #2D4B6B;
          border-right: 4px solid #CBA157;
        }
        #reader-comments .comment-author {
          margin: 0 0 5px;
          color: #E8C98F;
          font-size: 16px;
        }
        #reader-comments .comment-date {
          margin-bottom: 12px;
          color: #C0CCDA;
          font-size: 12px;
        }
        #reader-comments .comment-message {
          margin: 0;
          color: #fff;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }
        #reader-comments .website-field {
          position: absolute !important;
          left: -10000px !important;
          width: 1px !important;
          height: 1px !important;
          overflow: hidden !important;
        }
        #reader-comments .turnstile-holder {
          margin-top: 15px;
          min-height: 65px;
        }
        @media (max-width: 700px) {
          #reader-comments {
            margin: 30px 16px 42px;
            padding: 22px 18px;
          }
          #reader-comments h2 { font-size: 26px; }
        }
      `;

      const heading = document.createElement("h2");
      heading.textContent = t.title;

      const intro = document.createElement("p");
      intro.className = "comments-intro";
      intro.textContent = t.intro;

      const list = document.createElement("div");
      list.className = "comments-list";
      list.setAttribute("aria-live", "polite");
      list.textContent = t.loading;

      const form = document.createElement("form");
      form.noValidate = true;

      const nameLabel = document.createElement("label");
      nameLabel.textContent = t.name;

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.maxLength = 40;
      nameInput.autocomplete = "name";
      nameInput.required = true;
      nameInput.id = "reader-comment-name";
      nameLabel.htmlFor = nameInput.id;

      const commentLabel = document.createElement("label");
      commentLabel.textContent = t.comment;

      const commentInput = document.createElement("textarea");
      commentInput.maxLength = 1000;
      commentInput.required = true;
      commentInput.placeholder = t.placeholder;
      commentInput.id = "reader-comment-message";
      commentLabel.htmlFor = commentInput.id;

      const trapLabel = document.createElement("label");
      trapLabel.className = "website-field";
      trapLabel.textContent = "Website";

      const trapInput = document.createElement("input");
      trapInput.type = "text";
      trapInput.tabIndex = -1;
      trapInput.autocomplete = "off";
      trapLabel.append(trapInput);

      const challenge = document.createElement("div");
      challenge.className = "turnstile-holder";

      const submit = document.createElement("button");
      submit.type = "submit";
      submit.textContent = t.submit;

      const status = document.createElement("div");
      status.className = "comments-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");

      form.append(
        nameLabel,
        nameInput,
        commentLabel,
        commentInput,
        trapLabel,
        challenge,
        submit,
        status
      );

      section.append(heading, intro, list, form);
      articleLayout.after(section);
      document.head.append(style);

      let siteKey = "";
      let token = "";
      let widgetId = null;

      function showStatus(message) {
        status.textContent = message;
      }

      function renderComments(comments) {
        list.replaceChildren();

        if (!comments.length) {
          const empty = document.createElement("p");
          empty.className = "comments-intro";
          empty.textContent = t.empty;
          list.append(empty);
          return;
        }

        comments.forEach((comment) => {
          const item = document.createElement("article");
          item.className = "comment-item";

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
          list.append(item);
        });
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
        } catch (error) {
          console.error("Comments security widget error:", error);
          showStatus(t.unavailable);
        }
      }

      function loadTurnstile() {
        if (window.turnstile) {
          renderTurnstile();
          return;
        }

        let script = document.getElementById("comments-turnstile-script");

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
        document.head.append(script);
      }

      async function loadComments() {
        try {
          const response = await fetch(
            "/api/comments?slug=" + encodeURIComponent(slug),
            { cache: "no-store" }
          );

          const data = await response.json();

          if (!response.ok || !data.siteKey) {
            throw new Error("Comments API unavailable");
          }

          siteKey = data.siteKey;
          renderComments(Array.isArray(data.comments) ? data.comments : []);
          loadTurnstile();
        } catch (error) {
          console.error("Could not load comments:", error);
          list.textContent = t.unavailable;
          form.hidden = true;
        }
      }

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        showStatus("");

        const displayName = nameInput.value.trim().replace(/\s+/g, " ");
        const message = commentInput.value.trim();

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
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              slug,
              language,
              displayName,
              message,
              turnstileToken: token,
              website: trapInput.value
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
        }
      });

      loadComments();
    } catch (error) {
      // A comments error must never interrupt the article itself.
      console.error("Reader comments could not start:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startComments, { once: true });
  } else {
    startComments();
  }
})();
