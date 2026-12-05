
import type { Article } from "../articles";
import type { ArticleTranslation } from "../article-translations-ur";

const article: Article = {
  slug: "ai-encryption-quantum-security",
  title:
    "AI, Encryption and the Quantum-Safe Race: What Is Really Happening?",
  subtitle:
    "Recent cryptography research and urgent government warnings have raised difficult questions about digital security. But what has actually been demonstrated, what remains undisclosed, and why are organisations being told to prepare now?",
  category: "Cybersecurity",
  author: "VerityUncode Editorial",
  published: "2026-12-05",
  updated: "2026-12-05",
  readingTime: "9 min read",
  featured: false,
  featuredLabel: "CYBERSECURITY ANALYSIS",
  excerpt:
    "AI-assisted mathematical research has renewed concern about encryption, while US agencies and technology companies are urging faster adoption of post-quantum security. The public evidence does not show that today's widely used encryption has suddenly been broken.",
  seoTitle:
    "AI and Encryption: What the New Quantum-Security Warnings Really Mean",
  seoDescription:
    "Understand the recent AI cryptography research, NSA warnings, NIST's response and the move to post-quantum encryption. What is at risk, what is not, and what organisations should do.",
  image:
    "https://www.nist.gov/sites/default/files/styles/960_x_960_limit/public/images/2023/08/22/PQC_Algo_Pre-standardization-vid.jpg.webp?itok=kgFSbIfO",
  imageAlt:
    "NIST illustration associated with post-quantum cryptography and the transition to quantum-resistant digital security.",
  imageCredit: "J. Wang/NIST and Shutterstock",
  imageCreditUrl:
    "https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography",
  keyTakeaways: [
    "AI has become a more capable tool for mathematical and cryptographic research, but that does not mean it has broken all modern encryption.",
    "Anthropic's recently published theoretical lattice-cryptography results have not demonstrated a practical attack against current NIST ML-KEM and ML-DSA standards.",
    "The NSA has separately referred to undisclosed discoveries affecting some cryptographic systems. The public technical details remain limited.",
    "A joint US government statement says recent advances do not present an immediate and widespread threat to current cryptography.",
    "Post-quantum cryptography is designed to protect systems against future quantum-computing attacks, and organisations should plan the transition carefully.",
    "The practical priorities are identifying vulnerable systems, protecting long-lived sensitive information and making future cryptographic upgrades easier."
  ],
  body: [
    {
      type: "paragraph",
      text:
        "Encryption is one of the invisible systems that makes modern life possible. When someone sends a private message, signs into a bank, pays online or accesses a hospital record, cryptographic technology helps protect the information and verify who is communicating. Most people never see these mathematical systems at work. They simply expect their data to remain private."
    },
    {
      type: "paragraph",
      text:
        "That confidence has come under renewed scrutiny. In late November and early December 2026, new research involving artificial intelligence, public warnings from US security agencies and calls from major technology companies brought cryptography into the headlines. Organisations were urged to accelerate their move towards post-quantum cryptography."
    },
    {
      type: "paragraph",
      text:
        "The headlines can create the impression that AI has suddenly cracked the encryption protecting the internet. That is not what the available public evidence establishes. There are several developments happening at once, and separating them is essential to understanding the real security issue."
    },
    {
      type: "heading",
      text: "First, what does encryption actually protect?"
    },
    {
      type: "paragraph",
      text:
        "Encryption transforms readable information into a form that cannot be understood without the appropriate key. It is used to protect online banking, messaging, email, business networks, government communications and many other digital services."
    },
    {
      type: "paragraph",
      text:
        "A useful everyday example is an online banking session. Your device and the bank need a secure way to establish a shared secret and then use it to protect the information exchanged. Public-key cryptography helps establish trust and exchange keys, while other cryptographic methods protect the actual data."
    },
    {
      type: "paragraph",
      text:
        "Digital signatures perform a related but different job. They help verify that a message, software update or document came from the expected source and has not been altered. If the cryptography behind these systems becomes unreliable, the consequences could extend beyond private messages to software updates, identity systems and critical infrastructure."
    },
    {
      type: "heading",
      text: "What has AI research actually demonstrated?"
    },
    {
      type: "paragraph",
      text:
        "On November 30, Anthropic published a collection of theoretical research results concerning lattice-based cryptography. Lattices are mathematical structures used in the design of several post-quantum cryptographic systems. The research included a theoretical quantum algorithm for certain structured lattice problems."
    },
    {
      type: "paragraph",
      text:
        "This matters because some of the mathematics is related to the foundations of standards that are intended to resist attacks from future quantum computers. It is a reason for cryptographers to study the results carefully, rather than dismiss them."
    },
    {
      type: "paragraph",
      text:
        "However, a theoretical improvement in an algorithm is not the same as a practical method for breaking the encryption used by banks, messaging services or websites today. The Cryptography Incident Review Group, a group of independent cryptographers that assessed the findings, said the reported attack against current NIST structured-lattice standards requires vastly more computation than previously known attacks and remains far beyond practical reach."
    },
    {
      type: "callout",
      title: "The distinction that headlines can miss",
      text:
        "The public Anthropic research does not demonstrate that today's deployed ML-KEM or ML-DSA standards can currently be broken in practice. A theoretical result can still be scientifically important without creating an immediate real-world compromise."
    },
    {
      type: "heading",
      text: "Why did the NSA issue such an urgent warning?"
    },
    {
      type: "paragraph",
      text:
        "A separate development came on December 2. The US National Security Agency said that frontier artificial-intelligence companies had responsibly disclosed discoveries affecting the security of some cryptographic systems currently in use. It described the issue as significant and advised operators of US National Security Systems to accelerate their transition to post-quantum cryptography."
    },
    {
      type: "paragraph",
      text:
        "The public NSA statement did not identify the affected algorithms, explain the discoveries in technical detail or provide enough information for outsiders to reproduce the findings. This is important. The NSA warning should not automatically be treated as a description of the same theoretical lattice attack published by Anthropic."
    },
    {
      type: "paragraph",
      text:
        "A joint statement from the US Office of the National Cyber Director, NSA and Cybersecurity and Infrastructure Security Agency added another important qualification. It said the government's current assessment, made in consultation with technology companies, was that recent advances did not present an immediate and widespread threat to the cryptography currently in use."
    },
    {
      type: "paragraph",
      text:
        "These statements can sound contradictory. They are better understood as two different messages: some discoveries deserve serious attention and faster security modernisation, but the public assessment does not say that the entire internet's encryption has suddenly failed."
    },
    {
      type: "heading",
      text: "Why are technology companies urging action now?"
    },
    {
      type: "paragraph",
      text:
        "On December 2, a group of major technology companies, including OpenAI, Anthropic, Cloudflare, Google, Microsoft, Oracle and Apple, urged organisations to accelerate their adoption of post-quantum cryptography. Reuters reported the companies' call and the surrounding uncertainty about the undisclosed discoveries."
    },
    {
      type: "paragraph",
      text:
        "The warning also reflects a problem that existed before the latest AI research: sufficiently powerful quantum computers could eventually threaten some of the public-key cryptography widely used today. No publicly known quantum computer currently has the capability to carry out such an attack against widely deployed systems."
    },
    {
      type: "paragraph",
      text:
        "The difficulty is that replacing cryptography across the world is a slow and complicated process. Banks, hospitals, government departments, software companies and manufacturers depend on products and devices that may remain in service for many years. A security upgrade can involve software, hardware, certificates, network protocols and suppliers in different countries."
    },
    {
      type: "heading",
      text: "What is post-quantum cryptography?"
    },
    {
      type: "paragraph",
      text:
        "Post-quantum cryptography, usually shortened to PQC, refers to cryptographic methods designed to resist attacks from both conventional computers and future quantum computers. These methods run on ordinary computers. They do not require an organisation to own a quantum computer."
    },
    {
      type: "paragraph",
      text:
        "In August 2024, the US National Institute of Standards and Technology published three important post-quantum standards. ML-KEM is used for establishing shared secret keys. ML-DSA and SLH-DSA are digital-signature standards. They were developed through a lengthy public evaluation process involving cryptographers and researchers."
    },
    {
      type: "paragraph",
      text:
        "NIST has since published transition guidance to help organisations identify older cryptographic systems and plan their replacement. On December 3, following the latest research reports, NIST said it remained confident in the security of its post-quantum standards while urging organisations to accelerate their migration, especially for critical and high-risk systems."
    },
    {
      type: "heading",
      text: "The hidden danger: collect now, decrypt later"
    },
    {
      type: "paragraph",
      text:
        "One reason organisations cannot simply wait for a powerful quantum computer to appear is a strategy often called 'harvest now, decrypt later'. An attacker can collect encrypted information today and store it, hoping that future technology will make it possible to read the data."
    },
    {
      type: "paragraph",
      text:
        "Imagine a company sending confidential research, medical information or government records that must remain private for twenty years. Even if the information cannot be read today, an attacker may consider it valuable enough to store for future analysis."
    },
    {
      type: "paragraph",
      text:
        "This risk depends on the value and useful lifetime of the information. Data that must remain confidential for decades may need protection earlier than information that becomes irrelevant after a few weeks. That is why migration planning should consider how long information needs to remain secure, not only the current threat level."
    },
    {
      type: "heading",
      text: "Why replacing encryption is not a simple software update"
    },
    {
      type: "paragraph",
      text:
        "Cryptography is embedded in more places than most organisations realise. It can be built into websites, mobile applications, identity systems, payment networks, secure messaging, cloud services, hardware devices and the process used to verify software updates."
    },
    {
      type: "paragraph",
      text:
        "A company may update its own servers but still depend on an older device, supplier or software library that cannot support the new standards. Some hardware roots of trust and firmware-signing systems are especially difficult to change after a device has been manufactured and installed."
    },
    {
      type: "paragraph",
      text:
        "Organisations therefore need an inventory of where cryptography is used, which algorithms and protocols are involved, which suppliers support replacements and which systems would be most damaging to leave exposed."
    },
    {
      type: "heading",
      text: "What should organisations do now?"
    },
    {
      type: "list",
      items: [
        "Create an inventory of cryptographic systems, including websites, applications, certificates, devices, digital signatures and software-update processes.",
        "Identify information that must remain confidential for many years and prioritise its protection.",
        "Ask technology suppliers when their products and services will support recognised post-quantum standards.",
        "Prioritise critical systems and equipment that may be difficult to update later.",
        "Build cryptographic agility: the ability to replace an algorithm or protocol without redesigning an entire system.",
        "Test new implementations carefully and use recognised standards rather than unverified products marketed as quantum-proof.",
        "Coordinate migration across security, procurement, engineering, legal and operational teams."
      ]
    },
    {
      type: "paragraph",
      text:
        "The transition should be planned and tested, not rushed through without checking compatibility or security. Replacing a trusted cryptographic component with an untested implementation can introduce new weaknesses. Organisations should follow the standards and migration guidance relevant to their sector and jurisdiction."
    },
    {
      type: "heading",
      text: "What does this mean for ordinary internet users?"
    },
    {
      type: "paragraph",
      text:
        "For most individuals, there is no reason to panic, stop using online banking or assume that private messages have suddenly become readable. The public warnings are primarily directed at organisations responsible for operating and maintaining large digital systems."
    },
    {
      type: "paragraph",
      text:
        "Users can still take sensible steps: install security updates, use reputable services, enable multi-factor authentication where available and be cautious about unexpected requests for passwords or financial details. These measures do not replace post-quantum migration, but they remain useful parts of everyday digital security."
    },
    {
      type: "paragraph",
      text:
        "Over time, service providers will need to update the systems behind websites, apps, devices and communications. Users should pay attention to official security notices from the services they rely on rather than downloading unknown tools that promise instant quantum protection."
    },
    {
      type: "heading",
      text: "A race to modernise, not a reason to panic"
    },
    {
      type: "paragraph",
      text:
        "The recent developments reveal two important changes. AI systems are becoming more useful in advanced mathematical research, including the study of cryptographic weaknesses. At the same time, the arrival of practical quantum computers remains a separate future challenge that requires years of preparation."
    },
    {
      type: "paragraph",
      text:
        "The public evidence does not justify saying that AI has broken the encryption protecting the internet. It does justify taking cryptographic research seriously, sharing discoveries responsibly and accelerating the transition to standards designed for a changing technological environment."
    },
    {
      type: "paragraph",
      text:
        "The real test will not be how dramatic a warning sounds. It will be whether governments, technology providers and organisations can identify vulnerable systems, explain risks clearly and modernise digital infrastructure before weaknesses become practical threats."
    }
  ],
  sources: [
    {
      label: "NIST statement on implications of recent research on cryptographic security",
      publisher: "National Institute of Standards and Technology",
      url: "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security",
      kind: "primary"
    },
    {
      label: "NSA advises immediate transition to post-quantum cryptography",
      publisher: "National Security Agency",
      url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/",
      kind: "primary"
    },
    {
      label: "Joint statement on recent advances in cryptographic and cybersecurity capabilities",
      publisher: "ONCD, NSA and CISA",
      url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/",
      kind: "primary"
    },
    {
      label: "Initial assessment of Anthropic's findings on lattice cryptography",
      publisher: "Cryptography Incident Review Group",
      url: "https://cirg.org/statements/1/",
      kind: "research"
    },
    {
      label: "AI and the future of cryptography",
      publisher: "Australian Cyber Security Centre",
      url: "https://www.cyber.gov.au/blog/ai-and-the-future-of-cryptography",
      kind: "policy"
    },
    {
      label: "Transition to Post-Quantum Cryptography Standards (NIST IR 8547)",
      publisher: "National Institute of Standards and Technology",
      url: "https://csrc.nist.gov/pubs/ir/8547/final",
      kind: "research"
    },
    {
      label: "Explainer: Why the race is on to protect encryption from AI and quantum computers",
      publisher: "Reuters",
      url: "https://www.reuters.com/business/retail-consumer/us-tech-companies-tell-organizations-migrate-advanced-encryption-as-soon-2026-12-03/",
      kind: "independent"
    },
    {
      label: "NCSC statement on recent post-quantum cryptography research",
      publisher: "UK National Cyber Security Centre",
      url: "https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research_0.pdf",
      kind: "policy"
    }
  ]
};

const ur: ArticleTranslation = {
  title:
    "AI، انکرپشن اور کوانٹم سکیورٹی کی دوڑ: حقیقت میں کیا ہو رہا ہے؟",
  subtitle:
    "کرپٹوگرافی کی نئی تحقیق اور حکومتوں کی فوری وارننگز نے ڈیجیٹل سکیورٹی سے متعلق اہم سوالات اٹھا دیے ہیں۔ لیکن حقیقت میں کیا ثابت ہوا ہے، کیا ابھی ظاہر نہیں کیا گیا، اور اداروں کو ابھی سے تیاری کا مشورہ کیوں دیا جا رہا ہے؟",
  category: "سائبر سکیورٹی",
  excerpt:
    "مصنوعی ذہانت کی مدد سے ریاضی اور انکرپشن پر ہونے والی تحقیق نے تشویش بڑھا دی ہے۔ دوسری جانب امریکی ادارے اور بڑی ٹیکنالوجی کمپنیاں پوسٹ کوانٹم سکیورٹی اپنانے کی رفتار تیز کرنے کا کہہ رہی ہیں۔ تاہم دستیاب عوامی شواہد یہ ثابت نہیں کرتے کہ آج استعمال ہونے والی عام انکرپشن اچانک ٹوٹ گئی ہے۔",
  seoTitle:
    "AI اور انکرپشن: کوانٹم سکیورٹی کی نئی وارننگز کی اصل حقیقت",
  seoDescription:
    "AI کی نئی کرپٹوگرافی تحقیق، NSA کی وارننگ، NIST کا ردعمل اور پوسٹ کوانٹم انکرپشن کی منتقلی سمجھیں۔ جانیں کہ کیا خطرے میں ہے اور اداروں کو کیا کرنا چاہیے۔",
  featuredLabel: "سائبر سکیورٹی کا تجزیہ",
  readingTime: "9 منٹ",
  imageAlt:
    "NIST کی جانب سے پوسٹ کوانٹم کرپٹوگرافی اور کوانٹم مزاحم ڈیجیٹل سکیورٹی کی منتقلی سے متعلق ایک وضاحتی تصویر۔",
  keyTakeaways: [
    "AI ریاضی اور کرپٹوگرافی کی تحقیق میں زیادہ قابل ٹول بن رہا ہے، لیکن اس کا مطلب یہ نہیں کہ اس نے تمام جدید انکرپشن توڑ دی ہے۔",
    "Anthropic کی حالیہ نظریاتی تحقیق نے موجودہ NIST ML-KEM اور ML-DSA معیاروں کو عملی طور پر توڑنے کا طریقہ ثابت نہیں کیا۔",
    "NSA نے الگ سے کچھ ایسے انکشافات کا ذکر کیا ہے جو موجودہ کرپٹوگرافی نظاموں کو متاثر کرتے ہیں، لیکن ان کی تکنیکی تفصیلات عوام کے سامنے نہیں آئیں۔",
    "امریکی حکومت کے مشترکہ بیان کے مطابق حالیہ پیش رفت موجودہ کرپٹوگرافی کے لیے فوری اور وسیع پیمانے کا خطرہ نہیں ہے۔",
    "پوسٹ کوانٹم کرپٹوگرافی مستقبل کے کوانٹم کمپیوٹرز کے حملوں سے تحفظ کے لیے تیار کی گئی ہے، اور اداروں کو اس کی منتقلی کی منصوبہ بندی کرنی چاہیے۔",
    "اہم عملی اقدامات میں کمزور نظاموں کی شناخت، طویل عرصے تک محفوظ رہنے والی حساس معلومات کا تحفظ اور مستقبل میں الگورتھم تبدیل کرنے کی صلاحیت شامل ہیں۔"
  ],
  body: [
    {
      type: "paragraph",
      text:
        "انکرپشن جدید زندگی کے ان پوشیدہ نظاموں میں سے ایک ہے جن کے بغیر آج کی ڈیجیٹل دنیا چلنا مشکل ہو جائے۔ جب کوئی شخص نجی پیغام بھیجتا ہے، بینک میں لاگ اِن کرتا ہے، آن لائن ادائیگی کرتا ہے یا ہسپتال کا ریکارڈ دیکھتا ہے تو کرپٹوگرافی معلومات کو محفوظ رکھنے اور رابطہ کرنے والے کی شناخت کی تصدیق میں مدد دیتی ہے۔ زیادہ تر لوگوں کو یہ نظام نظر نہیں آتے۔ وہ صرف یہ توقع رکھتے ہیں کہ ان کا ڈیٹا نجی رہے گا۔"
    },
    {
      type: "paragraph",
      text:
        "نومبر کے آخر اور دسمبر 2026 کے آغاز میں اس اعتماد پر نئی بحث شروع ہوئی۔ مصنوعی ذہانت سے متعلق تحقیق، امریکی سکیورٹی اداروں کی عوامی وارننگز اور بڑی ٹیکنالوجی کمپنیوں کے مطالبات نے انکرپشن کو خبروں کا اہم موضوع بنا دیا۔ اداروں کو پوسٹ کوانٹم کرپٹوگرافی کی طرف منتقلی تیز کرنے کا مشورہ دیا گیا۔"
    },
    {
      type: "paragraph",
      text:
        "خبروں کی سرخیاں یہ تاثر دے سکتی ہیں کہ AI نے اچانک انٹرنیٹ کی انکرپشن توڑ دی ہے۔ لیکن دستیاب عوامی شواہد اس بات کو ثابت نہیں کرتے۔ حقیقت سمجھنے کے لیے ضروری ہے کہ ایک ہی وقت میں ہونے والی مختلف پیش رفتوں کو الگ الگ دیکھا جائے۔"
    },
    {
      type: "heading",
      text: "سب سے پہلے: انکرپشن کن چیزوں کو محفوظ رکھتی ہے؟"
    },
    {
      type: "paragraph",
      text:
        "انکرپشن قابلِ مطالعہ معلومات کو ایسی شکل میں تبدیل کرتی ہے جسے مناسب کلید کے بغیر سمجھنا ممکن نہیں ہوتا۔ آن لائن بینکنگ، پیغام رسانی، ای میل، کاروباری نیٹ ورکس، سرکاری رابطوں اور بہت سی دوسری ڈیجیٹل سروسز میں اس کا استعمال ہوتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "آن لائن بینکنگ کی ایک عام مثال دیکھیے۔ آپ کے موبائل یا کمپیوٹر اور بینک کے نظام کو ایک محفوظ رابطہ قائم کرنا ہوتا ہے۔ پبلک کی کرپٹوگرافی اعتماد قائم کرنے اور کلیدوں کے تبادلے میں مدد دیتی ہے، جبکہ دوسرے کرپٹوگرافک طریقے اصل ڈیٹا کو محفوظ رکھتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "ڈیجیٹل دستخط ایک متعلقہ مگر مختلف کام کرتے ہیں۔ وہ اس بات کی تصدیق میں مدد دیتے ہیں کہ کوئی پیغام، سافٹ ویئر اپ ڈیٹ یا دستاویز متوقع ذریعے سے آئی ہے اور اس میں تبدیلی نہیں کی گئی۔ اگر ان نظاموں کی بنیاد بننے والی کرپٹوگرافی کمزور ہو جائے تو اثر صرف نجی پیغامات تک محدود نہیں رہے گا، بلکہ سافٹ ویئر اپ ڈیٹس، شناختی نظام اور اہم بنیادی ڈھانچے بھی متاثر ہو سکتے ہیں۔"
    },
    {
      type: "heading",
      text: "AI کی تحقیق نے حقیقت میں کیا دکھایا ہے؟"
    },
    {
      type: "paragraph",
      text:
        "30 نومبر کو Anthropic نے لیٹس پر مبنی کرپٹوگرافی سے متعلق نظریاتی تحقیقی نتائج کا ایک مجموعہ شائع کیا۔ لیٹس ریاضیاتی ساختیں ہیں جو کئی پوسٹ کوانٹم کرپٹوگرافی نظاموں کے ڈیزائن میں استعمال ہوتی ہیں۔ اس تحقیق میں مخصوص ساخت والے لیٹس کے مسائل کے لیے ایک نظریاتی کوانٹم الگورتھم بھی شامل تھا۔"
    },
    {
      type: "paragraph",
      text:
        "یہ تحقیق اس لیے اہم ہے کہ اس کی بعض ریاضیاتی بنیادیں ان معیاروں سے متعلق ہیں جنہیں مستقبل کے کوانٹم کمپیوٹرز کے حملوں سے بچانے کے لیے تیار کیا گیا ہے۔ کرپٹوگرافی کے ماہرین کے لیے یہ نتائج سنجیدہ مطالعے کے قابل ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "لیکن کسی الگورتھم میں نظریاتی بہتری آ جانا اس بات کے برابر نہیں کہ آج بینکوں، میسجنگ سروسز یا ویب سائٹس میں استعمال ہونے والی انکرپشن کو عملی طور پر توڑا جا سکتا ہے۔ آزاد کرپٹوگرافرز پر مشتمل Cryptography Incident Review Group نے اپنی ابتدائی جانچ میں کہا کہ موجودہ NIST کے ساختی لیٹس معیاروں پر رپورٹ کیا گیا حملہ پہلے سے معلوم حملوں کے مقابلے میں بہت زیادہ حسابی طاقت مانگتا ہے اور فی الحال عملی طور پر ممکن نہیں۔"
    },
    {
      type: "callout",
      title: "وہ فرق جسے خبروں کی سرخیاں نظر انداز کر سکتی ہیں",
      text:
        "Anthropic کی عوامی تحقیق یہ ثابت نہیں کرتی کہ آج استعمال ہونے والے ML-KEM یا ML-DSA معیاروں کو عملی طور پر توڑا جا سکتا ہے۔ نظریاتی نتیجہ سائنسی اعتبار سے اہم ہو سکتا ہے، لیکن اس کا مطلب فوری حقیقی سکیورٹی بحران نہیں ہوتا۔"
    },
    {
      type: "heading",
      text: "NSA نے اتنی فوری وارننگ کیوں جاری کی؟"
    },
    {
      type: "paragraph",
      text:
        "2 دسمبر کو ایک الگ پیش رفت سامنے آئی۔ امریکی نیشنل سکیورٹی ایجنسی (NSA) نے کہا کہ جدید AI بنانے والی کمپنیوں نے امریکی حکومت کو کچھ ایسے انکشافات ذمہ داری کے ساتھ بتائے ہیں جو اس وقت استعمال ہونے والے بعض کرپٹوگرافی نظاموں کی سکیورٹی کو متاثر کرتے ہیں۔ NSA نے اسے اہم خطرہ قرار دیا اور امریکی قومی سلامتی کے نظام چلانے والے اداروں کو پوسٹ کوانٹم کرپٹوگرافی کی طرف منتقلی تیز کرنے کا مشورہ دیا۔"
    },
    {
      type: "paragraph",
      text:
        "NSA کے عوامی بیان میں متاثر ہونے والے الگورتھم کے نام نہیں بتائے گئے، نہ ہی ان دریافتوں کی مکمل تکنیکی وضاحت دی گئی۔ اس لیے بیرونی ماہرین ان نتائج کو خود دہرا کر جانچ نہیں سکتے۔ یہ بھی ضروری ہے کہ NSA کی وارننگ کو خودبخود Anthropic کی شائع کردہ نظریاتی لیٹس تحقیق کی وضاحت نہ سمجھ لیا جائے۔"
    },
    {
      type: "paragraph",
      text:
        "امریکی دفتر برائے نیشنل سائبر ڈائریکٹر، NSA اور سائبر سکیورٹی اینڈ انفراسٹرکچر سکیورٹی ایجنسی کے مشترکہ بیان میں ایک اہم وضاحت بھی شامل تھی۔ ان اداروں کے مطابق ٹیکنالوجی کمپنیوں سے مشاورت کے بعد حکومت کا موجودہ جائزہ یہ تھا کہ حالیہ پیش رفت موجودہ کرپٹوگرافی کے لیے فوری اور وسیع پیمانے کا خطرہ نہیں ہے۔"
    },
    {
      type: "paragraph",
      text:
        "یہ بیانات بظاہر ایک دوسرے سے متضاد لگ سکتے ہیں۔ انہیں دو الگ پیغامات کے طور پر سمجھنا زیادہ درست ہے: بعض دریافتوں کو سنجیدگی سے لینا اور سکیورٹی کی جدید کاری تیز کرنا ضروری ہے، لیکن عوامی جائزہ یہ نہیں کہتا کہ انٹرنیٹ کی تمام انکرپشن اچانک ناکام ہو گئی ہے۔"
    },
    {
      type: "heading",
      text: "ٹیکنالوجی کمپنیاں ابھی سے کارروائی کا مطالبہ کیوں کر رہی ہیں؟"
    },
    {
      type: "paragraph",
      text:
        "2 دسمبر کو بڑی ٹیکنالوجی کمپنیوں کے ایک گروپ نے اداروں پر زور دیا کہ وہ پوسٹ کوانٹم کرپٹوگرافی اپنانے کا عمل تیز کریں۔ اس گروپ میں OpenAI، Anthropic، Cloudflare، Google، Microsoft، Oracle اور Apple شامل تھے۔ Reuters نے کمپنیوں کے اس مطالبے اور غیر ظاہر شدہ دریافتوں سے پیدا ہونے والی غیر یقینی صورتِ حال کی رپورٹ دی۔"
    },
    {
      type: "paragraph",
      text:
        "اس وارننگ کی ایک وجہ وہ خطرہ بھی ہے جو حالیہ AI تحقیق سے پہلے سے موجود تھا۔ مستقبل میں کافی طاقتور کوانٹم کمپیوٹر آج عام استعمال ہونے والی پبلک کی کرپٹوگرافی کے بعض طریقوں کو خطرے میں ڈال سکتے ہیں۔ تاہم عوامی طور پر معلوم کسی کوانٹم کمپیوٹر میں فی الحال اتنی صلاحیت نہیں کہ وہ بڑے پیمانے پر استعمال ہونے والے نظاموں کے خلاف ایسا حملہ کر سکے۔"
    },
    {
      type: "paragraph",
      text:
        "اصل مشکل یہ ہے کہ پوری دنیا کے کرپٹوگرافی نظاموں کو تبدیل کرنا وقت طلب اور پیچیدہ کام ہے۔ بینک، ہسپتال، سرکاری محکمے، سافٹ ویئر کمپنیاں اور مشینیں ایسے آلات اور سروسز پر انحصار کرتی ہیں جو کئی سال تک استعمال میں رہ سکتی ہیں۔ اس تبدیلی میں سافٹ ویئر، ہارڈویئر، سرٹیفکیٹس، نیٹ ورک پروٹوکول اور مختلف ملکوں کے سپلائرز شامل ہوتے ہیں۔"
    },
    {
      type: "heading",
      text: "پوسٹ کوانٹم کرپٹوگرافی کیا ہے؟"
    },
    {
      type: "paragraph",
      text:
        "پوسٹ کوانٹم کرپٹوگرافی، جسے مختصراً PQC کہا جاتا ہے، ایسے کرپٹوگرافک طریقوں کا نام ہے جنہیں عام کمپیوٹرز اور مستقبل کے کوانٹم کمپیوٹرز دونوں کے حملوں کے خلاف محفوظ رکھنے کے لیے ڈیزائن کیا گیا ہے۔ یہ طریقے عام کمپیوٹرز پر چلتے ہیں۔ ان کے استعمال کے لیے کسی ادارے کو اپنا کوانٹم کمپیوٹر خریدنے کی ضرورت نہیں۔"
    },
    {
      type: "paragraph",
      text:
        "اگست 2024 میں امریکی ادارے NIST نے تین اہم پوسٹ کوانٹم معیار شائع کیے۔ ML-KEM مشترکہ خفیہ کلید قائم کرنے کے لیے استعمال ہوتا ہے۔ ML-DSA اور SLH-DSA ڈیجیٹل دستخط کے معیار ہیں۔ ان معیاروں کی تیاری میں کئی سال تک کرپٹوگرافی کے ماہرین اور محققین کی جانچ اور عوامی جائزہ شامل رہا۔"
    },
    {
      type: "paragraph",
      text:
        "اس کے بعد NIST نے اداروں کو پرانے کرپٹوگرافی نظاموں کی شناخت اور انہیں تبدیل کرنے کی منصوبہ بندی میں مدد دینے کے لیے رہنما رپورٹ بھی جاری کی۔ 3 دسمبر کو نئی تحقیق پر ردعمل دیتے ہوئے NIST نے کہا کہ اسے اپنے پوسٹ کوانٹم معیاروں کی سکیورٹی پر اعتماد ہے، لیکن اداروں کو خاص طور پر اہم اور زیادہ خطرے والے نظاموں میں منتقلی تیز کرنی چاہیے۔"
    },
    {
      type: "heading",
      text: "پوشیدہ خطرہ: آج ڈیٹا جمع کرو، بعد میں اسے پڑھو"
    },
    {
      type: "paragraph",
      text:
        "ایک وجہ یہ ہے کہ ادارے کسی طاقتور کوانٹم کمپیوٹر کے ظاہر ہونے تک انتظار نہیں کر سکتے۔ اس خطرے کو اکثر 'ابھی ڈیٹا جمع کرو، بعد میں انکرپشن کھولو' کہا جاتا ہے۔ حملہ آور آج انکرپٹ شدہ معلومات جمع کر کے محفوظ رکھ سکتے ہیں، اس امید میں کہ مستقبل کی ٹیکنالوجی انہیں پڑھنے کے قابل بنا دے گی۔"
    },
    {
      type: "paragraph",
      text:
        "تصور کریں کہ کوئی کمپنی ایسی خفیہ تحقیق، طبی معلومات یا سرکاری ریکارڈ بھیج رہی ہے جسے اگلے بیس سال تک نجی رہنا چاہیے۔ ممکن ہے حملہ آور آج اس معلومات کو نہ پڑھ سکیں، لیکن وہ اسے مستقبل میں استعمال کے لیے محفوظ کر سکتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "اس خطرے کا انحصار معلومات کی اہمیت اور اس مدت پر ہے جس کے دوران اسے محفوظ رہنا ضروری ہے۔ جو ڈیٹا کئی دہائیوں تک خفیہ رہنا چاہیے، اسے اس معلومات سے پہلے تحفظ کی ضرورت ہو سکتی ہے جو چند ہفتوں بعد غیر اہم ہو جائے۔ اسی لیے منتقلی کی منصوبہ بندی میں یہ دیکھنا ضروری ہے کہ معلومات کتنے عرصے تک محفوظ رہنی چاہییں۔"
    },
    {
      type: "heading",
      text: "انکرپشن بدلنا ایک عام سافٹ ویئر اپ ڈیٹ کیوں نہیں؟"
    },
    {
      type: "paragraph",
      text:
        "کرپٹوگرافی اداروں کے خیال سے کہیں زیادہ جگہوں پر موجود ہوتی ہے۔ یہ ویب سائٹس، موبائل ایپس، شناختی نظام، ادائیگی کے نیٹ ورکس، محفوظ پیغام رسانی، کلاؤڈ سروسز، ہارڈویئر آلات اور سافٹ ویئر اپ ڈیٹس کی تصدیق کے عمل میں شامل ہو سکتی ہے۔"
    },
    {
      type: "paragraph",
      text:
        "کوئی کمپنی اپنے سرورز اپ ڈیٹ کر سکتی ہے، لیکن پھر بھی کسی پرانے آلے، سپلائر یا سافٹ ویئر لائبریری پر انحصار کر سکتی ہے جو نئے معیاروں کو سپورٹ نہ کرے۔ ہارڈویئر کی بعض بنیادی سکیورٹی اور فرم ویئر دستخط کے نظام کسی آلے کی تیاری اور تنصیب کے بعد تبدیل کرنا خاص طور پر مشکل ہو سکتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "اسی لیے اداروں کو یہ فہرست بنانی چاہیے کہ کرپٹوگرافی کہاں استعمال ہو رہی ہے، کون سے الگورتھم اور پروٹوکول موجود ہیں، کون سے سپلائر متبادل فراہم کر سکتے ہیں اور کن نظاموں کو غیر محفوظ چھوڑنے سے سب سے زیادہ نقصان ہو سکتا ہے۔"
    },
    {
      type: "heading",
      text: "اداروں کو اب کیا کرنا چاہیے؟"
    },
    {
      type: "list",
      items: [
        "تمام کرپٹوگرافی نظاموں کی فہرست بنائیں، جن میں ویب سائٹس، ایپس، سرٹیفکیٹس، آلات، ڈیجیٹل دستخط اور سافٹ ویئر اپ ڈیٹس شامل ہوں۔",
        "ان معلومات کی شناخت کریں جنہیں کئی سال تک خفیہ رکھنا ضروری ہے اور ان کے تحفظ کو ترجیح دیں۔",
        "ٹیکنالوجی فراہم کرنے والوں سے معلوم کریں کہ ان کی مصنوعات اور سروسز تسلیم شدہ پوسٹ کوانٹم معیار کب سپورٹ کریں گی۔",
        "اہم نظاموں اور ایسے آلات کو پہلے ترجیح دیں جنہیں بعد میں اپ ڈیٹ کرنا مشکل ہو سکتا ہے۔",
        "کرپٹوگرافک لچک پیدا کریں تاکہ پورے نظام کو دوبارہ بنائے بغیر الگورتھم یا پروٹوکول تبدیل کیا جا سکے۔",
        "نئے نظاموں کو اچھی طرح آزمائیں اور غیر تصدیق شدہ ایسی مصنوعات سے بچیں جو خود کو مکمل طور پر کوانٹم محفوظ قرار دیتی ہیں۔",
        "سکیورٹی، خریداری، انجینئرنگ، قانونی اور انتظامی ٹیموں کے درمیان منتقلی کا کام مربوط رکھیں۔"
      ]
    },
    {
      type: "paragraph",
      text:
        "اس منتقلی کی منصوبہ بندی اور جانچ ضروری ہے۔ صرف جلدی میں تبدیلی کرنے سے مطابقت یا سکیورٹی کے نئے مسائل پیدا ہو سکتے ہیں۔ اداروں کو اپنے شعبے اور ملک کے متعلقہ معیاروں اور رہنما اصولوں پر عمل کرنا چاہیے۔"
    },
    {
      type: "heading",
      text: "عام انٹرنیٹ صارفین کے لیے اس کا کیا مطلب ہے؟"
    },
    {
      type: "paragraph",
      text:
        "عام افراد کے لیے گھبرانے، آن لائن بینکنگ بند کرنے یا یہ سمجھنے کی ضرورت نہیں کہ ان کے نجی پیغامات اچانک پڑھے جا سکتے ہیں۔ عوامی وارننگز کا بنیادی ہدف ان اداروں کو بنانا ہے جو بڑے ڈیجیٹل نظام چلاتے اور ان کی دیکھ بھال کرتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "صارفین معمول کی مفید احتیاطیں جاری رکھ سکتے ہیں: سکیورٹی اپ ڈیٹس انسٹال کریں، قابلِ اعتماد سروسز استعمال کریں، جہاں ممکن ہو ملٹی فیکٹر تصدیق فعال کریں اور پاس ورڈ یا مالی معلومات مانگنے والے غیر متوقع پیغامات سے محتاط رہیں۔ یہ اقدامات پوسٹ کوانٹم منتقلی کا متبادل نہیں، لیکن روزمرہ ڈیجیٹل تحفظ میں اب بھی اہم ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "وقت کے ساتھ سروس فراہم کرنے والی کمپنیوں کو ویب سائٹس، ایپس، آلات اور رابطوں کے پیچھے موجود نظام اپ ڈیٹ کرنا ہوں گے۔ صارفین کو غیر معروف ٹولز ڈاؤن لوڈ کرنے کے بجائے اپنی استعمال کردہ سروسز کی سرکاری سکیورٹی ہدایات پر توجہ دینی چاہیے۔"
    },
    {
      type: "heading",
      text: "یہ جدید کاری کی دوڑ ہے، گھبرانے کی وجہ نہیں"
    },
    {
      type: "paragraph",
      text:
        "حالیہ پیش رفت دو اہم تبدیلیاں دکھاتی ہے۔ AI نظام جدید ریاضیاتی تحقیق میں زیادہ مفید ہوتے جا رہے ہیں، جس میں کرپٹوگرافی کی کمزوریوں کا مطالعہ بھی شامل ہے۔ دوسری جانب عملی کوانٹم کمپیوٹرز کا خطرہ ایک الگ مستقبل کا چیلنج ہے جس کے لیے کئی سال پہلے سے تیاری ضروری ہے۔"
    },
    {
      type: "paragraph",
      text:
        "عوامی شواہد یہ کہنے کی اجازت نہیں دیتے کہ AI نے انٹرنیٹ کو محفوظ رکھنے والی انکرپشن توڑ دی ہے۔ البتہ یہ ضرور واضح کرتے ہیں کہ کرپٹوگرافی کی تحقیق کو سنجیدگی سے لیا جائے، دریافتوں کو ذمہ داری کے ساتھ شیئر کیا جائے اور بدلتی ہوئی ٹیکنالوجی کے مطابق تیار کردہ معیاروں کی طرف منتقلی تیز کی جائے۔"
    },
    {
      type: "paragraph",
      text:
        "اصل امتحان یہ نہیں ہوگا کہ کوئی وارننگ کتنی خوفناک دکھائی دیتی ہے۔ اصل بات یہ ہے کہ حکومتیں، ٹیکنالوجی فراہم کرنے والے اور ادارے کمزور نظاموں کی شناخت، خطرات کی واضح وضاحت اور ڈیجیٹل بنیادی ڈھانچے کی جدید کاری کتنی مؤثر طریقے سے کرتے ہیں، اس سے پہلے کہ کمزوریاں عملی خطرہ بن جائیں۔"
    }
  ],
  sources: [
    {
      label: "کرپٹوگرافی سکیورٹی پر نئی تحقیق کے اثرات سے متعلق NIST کا بیان",
      publisher: "نیشنل انسٹی ٹیوٹ آف اسٹینڈرڈز اینڈ ٹیکنالوجی"
    },
    {
      label: "پوسٹ کوانٹم کرپٹوگرافی کی طرف فوری منتقلی کا NSA کا مشورہ",
      publisher: "نیشنل سکیورٹی ایجنسی"
    },
    {
      label: "کرپٹوگرافی اور سائبر سکیورٹی کی نئی صلاحیتوں پر مشترکہ بیان",
      publisher: "ONCD، NSA اور CISA"
    },
    {
      label: "لیٹس کرپٹوگرافی پر Anthropic کی تحقیق کا ابتدائی جائزہ",
      publisher: "کرپٹوگرافی انسیڈنٹ ریویو گروپ"
    },
    {
      label: "AI اور کرپٹوگرافی کا مستقبل",
      publisher: "آسٹریلین سائبر سکیورٹی سینٹر"
    },
    {
      label: "پوسٹ کوانٹم کرپٹوگرافی معیاروں کی طرف منتقلی",
      publisher: "نیشنل انسٹی ٹیوٹ آف اسٹینڈرڈز اینڈ ٹیکنالوجی"
    },
    {
      label: "AI اور کوانٹم کمپیوٹرز سے انکرپشن کے تحفظ کی دوڑ",
      publisher: "Reuters"
    },
    {
      label: "پوسٹ کوانٹم کرپٹوگرافی کی نئی تحقیق پر NCSC کا بیان",
      publisher: "برطانیہ کا نیشنل سائبر سکیورٹی سینٹر"
    }
  ]
};

export const articleBundle = {
  slug: article.slug,
  editions: {
    en: article,
    ur
  }
};

export default articleBundle;
