
export const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "ur", name: "Urdu", native: "اردو" },
  { code: "ar", name: "Arabic", native: "العربية" },
  { code: "es", name: "Spanish", native: "Español" },
  { code: "fr", name: "French", native: "Français" },
  { code: "zh", name: "Chinese", native: "中文" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "bn", name: "Bengali", native: "বাংলা" }
] as const;

export const topics = [
  { slug: "technology", title: "Technology", description: "The tools and systems shaping our connected world." },
  { slug: "artificial-intelligence", title: "Artificial Intelligence", description: "AI developments, capabilities, limits and real-world impact." },
  { slug: "cybersecurity", title: "Cybersecurity", description: "Digital safety, privacy, threats and resilience." },
  { slug: "science-research", title: "Science & Research", description: "Discoveries, evidence and ideas advancing knowledge." },
  { slug: "business-economy", title: "Business & Economy", description: "Markets, companies, work and the changing global economy." },
  { slug: "world-society", title: "World & Society", description: "The events and social changes influencing everyday life." },
  { slug: "innovation", title: "Innovation", description: "New approaches, products and solutions to important problems." },
  { slug: "education-future", title: "Education & Future", description: "Learning, skills and the forces shaping tomorrow." }
] as const;

export const copy: Record<string, Record<string, string>> = {
  en: {
    eyebrow: "INDEPENDENT • MULTILINGUAL • EXPLAINED",
    headline: "The world, explained with clarity.",
    intro: "Understand the ideas, discoveries and developments shaping our world — with context, evidence and clear language.",
    explore: "Explore our coverage",
    latest: "From the editorial desk",
    latestText: "Our first stories are being researched and prepared. We publish only when the facts, sources and context are ready.",
    preparing: "Stories in preparation",
    preparingText: "No articles have been published in this section yet.",
    about: "About",
    standards: "Editorial Standards",
    contact: "Contact",
    home: "Home",
    topics: "Topics",
    readMore: "Explore topic",
    language: "Language",
    footer: "Independent perspective. Clear explanations. A world of languages."
  },
  ur: {
    eyebrow: "آزاد • کثیراللسانی • آسان وضاحت",
    headline: "دنیا کو واضح انداز میں سمجھیں۔",
    intro: "دنیا کو بدلنے والے خیالات، دریافتوں اور پیش رفت کو سیاق و سباق، شواہد اور آسان زبان میں سمجھیں۔",
    explore: "ہمارے موضوعات",
    latest: "ادارتی ڈیسک سے",
    latestText: "ہماری پہلی تحریریں تحقیق اور تیاری کے مراحل میں ہیں۔ ہم صرف تصدیق شدہ معلومات اور مناسب سیاق و سباق کے ساتھ شائع کرتے ہیں۔",
    preparing: "تحریریں زیرِ تیاری",
    preparingText: "اس حصے میں ابھی کوئی مضمون شائع نہیں ہوا۔",
    about: "تعارف",
    standards: "ادارتی اصول",
    contact: "رابطہ",
    home: "صفحۂ اول",
    topics: "موضوعات",
    readMore: "موضوع دیکھیں",
    language: "زبان",
    footer: "آزاد نقطۂ نظر۔ واضح وضاحت۔ دنیا کی زبانوں میں۔"
  },
  ar: {
    eyebrow: "مستقل • متعدد اللغات • شرح واضح",
    headline: "العالم، كما نفهمه بوضوح.",
    intro: "افهم الأفكار والاكتشافات والتطورات التي تشكّل عالمنا، من خلال السياق والأدلة واللغة الواضحة.",
    explore: "استكشف موضوعاتنا",
    latest: "من مكتب التحرير",
    latestText: "يجري البحث عن مقالاتنا الأولى وإعدادها. لا ننشر إلا بعد التحقق من المعلومات والمصادر والسياق.",
    preparing: "مقالات قيد الإعداد",
    preparingText: "لم تُنشر مقالات في هذا القسم بعد.",
    about: "من نحن",
    standards: "المعايير التحريرية",
    contact: "اتصل بنا",
    home: "الرئيسية",
    topics: "الموضوعات",
    readMore: "استكشف الموضوع",
    language: "اللغة",
    footer: "رؤية مستقلة. شروحات واضحة. بلغات العالم."
  },
  es: {
    eyebrow: "INDEPENDIENTE • MULTILINGÜE • EXPLICADO",
    headline: "El mundo, explicado con claridad.",
    intro: "Comprende las ideas, los descubrimientos y los cambios que dan forma a nuestro mundo, con contexto y evidencia.",
    explore: "Explora nuestros temas",
    latest: "Desde la redacción",
    latestText: "Nuestros primeros artículos están en investigación y preparación. Publicamos cuando los datos, las fuentes y el contexto están listos.",
    preparing: "Artículos en preparación",
    preparingText: "Todavía no se han publicado artículos en esta sección.",
    about: "Quiénes somos",
    standards: "Normas editoriales",
    contact: "Contacto",
    home: "Inicio",
    topics: "Temas",
    readMore: "Explorar tema",
    language: "Idioma",
    footer: "Perspectiva independiente. Explicaciones claras. En muchos idiomas."
  },
  fr: {
    eyebrow: "INDÉPENDANT • MULTILINGUE • EXPLIQUÉ",
    headline: "Le monde, expliqué avec clarté.",
    intro: "Comprenez les idées, les découvertes et les évolutions qui façonnent notre monde, avec du contexte et des preuves.",
    explore: "Explorer nos thèmes",
    latest: "À la rédaction",
    latestText: "Nos premiers articles sont en cours de recherche et de préparation. Nous publions lorsque les faits, les sources et le contexte sont prêts.",
    preparing: "Articles en préparation",
    preparingText: "Aucun article n’a encore été publié dans cette rubrique.",
    about: "À propos",
    standards: "Normes éditoriales",
    contact: "Contact",
    home: "Accueil",
    topics: "Thèmes",
    readMore: "Explorer le thème",
    language: "Langue",
    footer: "Un regard indépendant. Des explications claires. Plusieurs langues."
  },
  zh: {
    eyebrow: "独立 • 多语言 • 清晰解读",
    headline: "清晰解读世界。",
    intro: "以清晰的语言、背景信息和证据，理解正在塑造世界的思想、发现与发展。",
    explore: "探索我们的主题",
    latest: "编辑部动态",
    latestText: "我们的首批文章正在研究和准备中。只有在事实、来源和背景得到核实后，我们才会发布。",
    preparing: "文章准备中",
    preparingText: "本栏目尚未发布文章。",
    about: "关于我们",
    standards: "编辑准则",
    contact: "联系我们",
    home: "首页",
    topics: "主题",
    readMore: "探索主题",
    language: "语言",
    footer: "独立视角。清晰解读。多种语言。"
  },
  hi: {
    eyebrow: "स्वतंत्र • बहुभाषी • स्पष्ट व्याख्या",
    headline: "दुनिया को स्पष्टता के साथ समझें।",
    intro: "हमारी दुनिया को आकार देने वाले विचारों, खोजों और बदलावों को संदर्भ, प्रमाण और सरल भाषा में समझें।",
    explore: "हमारे विषय देखें",
    latest: "संपादकीय डेस्क से",
    latestText: "हमारी पहली कहानियों पर शोध और तैयारी जारी है। हम तथ्यों, स्रोतों और संदर्भ की जाँच के बाद ही प्रकाशित करते हैं।",
    preparing: "लेख तैयार हो रहे हैं",
    preparingText: "इस अनुभाग में अभी कोई लेख प्रकाशित नहीं हुआ है।",
    about: "हमारे बारे में",
    standards: "संपादकीय मानक",
    contact: "संपर्क",
    home: "मुखपृष्ठ",
    topics: "विषय",
    readMore: "विषय देखें",
    language: "भाषा",
    footer: "स्वतंत्र दृष्टिकोण। स्पष्ट व्याख्या। अनेक भाषाएँ।"
  },
  bn: {
    eyebrow: "স্বাধীন • বহুভাষিক • সহজ ব্যাখ্যা",
    headline: "বিশ্বকে বুঝুন স্পষ্টভাবে।",
    intro: "প্রেক্ষাপট, প্রমাণ ও সহজ ভাষায় আমাদের বিশ্বকে গড়ে তোলা ধারণা, আবিষ্কার ও পরিবর্তনগুলো বুঝুন।",
    explore: "আমাদের বিষয়গুলো দেখুন",
    latest: "সম্পাদনা বিভাগ থেকে",
    latestText: "আমাদের প্রথম প্রতিবেদনগুলোর গবেষণা ও প্রস্তুতি চলছে। তথ্য, সূত্র ও প্রেক্ষাপট যাচাইয়ের পরই আমরা প্রকাশ করি।",
    preparing: "প্রতিবেদন প্রস্তুত হচ্ছে",
    preparingText: "এই বিভাগে এখনো কোনো প্রতিবেদন প্রকাশিত হয়নি।",
    about: "আমাদের সম্পর্কে",
    standards: "সম্পাদনা নীতিমালা",
    contact: "যোগাযোগ",
    home: "হোম",
    topics: "বিষয়",
    readMore: "বিষয় দেখুন",
    language: "ভাষা",
    footer: "স্বাধীন দৃষ্টিভঙ্গি। স্পষ্ট ব্যাখ্যা। বহু ভাষা।"
  }
};

export const pageContent: Record<string, Record<string, { title: string; paragraphs: string[] }>> = {
  about: {
    en: {
      title: "About VerityUncode",
      paragraphs: [
        "VerityUncode is an independent, multilingual publication built to make important developments easier to understand.",
        "We cover technology, artificial intelligence, cybersecurity, science, business, society, innovation and education. Our aim is not simply to report what happened, but to explain why it matters and what is known.",
        "We value accuracy, context, transparency and accessible language. Our work is prepared for readers across languages and regions."
      ]
    },
    ur: {
      title: "ویریٹی اَن کوڈ کے بارے میں",
      paragraphs: [
        "ویریٹی اَن کوڈ ایک آزاد کثیراللسانی اشاعت ہے جس کا مقصد اہم پیش رفت کو آسانی سے سمجھانا ہے۔",
        "ہم ٹیکنالوجی، مصنوعی ذہانت، سائبر سکیورٹی، سائنس، کاروبار، معاشرے، جدت اور تعلیم کا احاطہ کرتے ہیں۔",
        "ہم درستگی، سیاق و سباق، شفافیت اور آسان زبان کو اہمیت دیتے ہیں۔"
      ]
    },
    ar: {
      title: "عن VerityUncode",
      paragraphs: [
        "VerityUncode منصة نشر مستقلة ومتعددة اللغات تهدف إلى جعل التطورات المهمة أسهل فهماً.",
        "نغطي التكنولوجيا والذكاء الاصطناعي والأمن السيبراني والعلوم والأعمال والمجتمع والابتكار والتعليم.",
        "نلتزم بالدقة والسياق والشفافية واللغة الواضحة."
      ]
    }
  },
  standards: {
    en: {
      title: "Editorial Standards",
      paragraphs: [
        "Accuracy comes first. We seek reliable sources, verify important claims and correct material errors transparently.",
        "We distinguish established facts from allegations, analysis, forecasts and opinion. Where possible, we link to primary documents, research papers, official data and direct statements.",
        "Translations should preserve meaning and context, not merely word-for-word phrasing. Material published in each language should be reviewed before release.",
        "Sponsored or partner content must be clearly identified. We do not invent quotes, sources, statistics or news events."
      ]
    },
    ur: {
      title: "ادارتی اصول",
      paragraphs: [
        "درستگی ہماری پہلی ترجیح ہے۔ ہم قابلِ اعتماد ذرائع تلاش کرتے ہیں، اہم دعووں کی تصدیق کرتے ہیں اور نمایاں غلطیوں کی اصلاح واضح انداز میں کرتے ہیں۔",
        "ہم مصدقہ حقائق کو الزامات، تجزیے، پیش گوئی اور رائے سے الگ رکھتے ہیں۔",
        "ترجمے میں صرف الفاظ نہیں بلکہ اصل مفہوم اور سیاق و سباق برقرار رکھا جاتا ہے۔",
        "اشتہاری یا شراکتی مواد کی واضح نشاندہی کی جائے گی۔ ہم خبریں، اعداد و شمار یا ذرائع خود سے نہیں بناتے۔"
      ]
    },
    ar: {
      title: "المعايير التحريرية",
      paragraphs: [
        "الدقة أولويتنا. نعتمد على مصادر موثوقة ونتحقق من الادعاءات المهمة ونصحح الأخطاء الجوهرية بشفافية.",
        "نميز بين الحقائق المثبتة والادعاءات والتحليل والتوقعات والآراء.",
        "ينبغي أن تحافظ الترجمات على المعنى والسياق، وأن تتم مراجعة المحتوى قبل نشره بكل لغة.",
        "يُشار بوضوح إلى المحتوى المدعوم أو المنشور بالشراكة. لا نختلق اقتباسات أو مصادر أو إحصاءات أو أخباراً."
      ]
    }
  },
  contact: {
    en: {
      title: "Contact VerityUncode",
      paragraphs: [
        "For editorial enquiries, corrections, research suggestions or partnership proposals, contact the VerityUncode team.",
        "Email: hello@veritywire.com (planned contact address — activate an email service before publishing it).",
        "Until a dedicated contact address is active, please use the project's GitHub repository to raise a question or issue."
      ]
    },
    ur: {
      title: "ویریٹی اَن کوڈ سے رابطہ",
      paragraphs: [
        "ادارتی سوالات، اصلاحات، تحقیق کی تجاویز یا شراکت داری کے لیے ویریٹی اَن کوڈ ٹیم سے رابطہ کریں۔",
        "ای میل: hello@veritywire.com (مجوزہ پتہ ہے؛ شائع کرنے سے پہلے اسے فعال کرنا ضروری ہے)۔",
        "مخصوص ای میل فعال ہونے تک منصوبے کے GitHub ریپوزٹری میں سوال یا مسئلہ درج کیا جا سکتا ہے۔"
      ]
    },
    ar: {
      title: "تواصل مع VerityUncode",
      paragraphs: [
        "للاستفسارات التحريرية أو التصحيحات أو اقتراحات البحث أو الشراكات، يرجى التواصل مع فريق VerityUncode.",
        "البريد الإلكتروني: hello@veritywire.com (عنوان مقترح، ويجب تفعيله قبل نشره).",
        "إلى حين تفعيل بريد مخصص، يمكنكم إرسال الأسئلة عبر مستودع المشروع على GitHub."
      ]
    }
  }
};
