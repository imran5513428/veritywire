
import type { Article } from "../articles";
import type { ArticleTranslation } from "../article-translations-ur";

const article: Article = {
  slug: "ai-agents-privacy-permissions",
  title:
    "Personal AI Agents Are Becoming More Capable. But How Much Access Should You Give Them?",
  subtitle:
    "An assistant that can monitor information and carry out tasks may save time. It can also create new privacy and security risks if its permissions are too broad.",
  category: "Artificial Intelligence",
  author: "VerityUncode Editorial",
  published: "2026-12-05",
  updated: "2026-12-05",
  readingTime: "8 min read",
  featured: true,
  featuredLabel: "AI & PRIVACY",
  excerpt:
    "Personal AI agents are moving beyond answering questions. They can help monitor ongoing work and, with appropriate permissions, take actions. Understanding the difference between reading information and changing something is essential.",
  seoTitle:
    "Personal AI Agents: Permissions, Privacy and Security Explained",
  seoDescription:
    "Learn how personal AI agents work, what account access means, why approval controls matter and how to reduce privacy risks when connecting your apps.",
  image:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85",
  imageAlt:
    "Person working at a laptop in a digital workspace, representing the use of personal AI assistants.",
  imageCredit: "Illustrative technology photograph",
  imageCreditUrl: "https://unsplash.com/license",
  video: {
    label: "Introducing Dots and ongoing AI assistance",
    publisher: "OpenAI",
    url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
  },
  keyTakeaways: [
    "Personal agents can help with ongoing tasks rather than only responding to one question at a time.",
    "Connecting an app may allow an agent to access information available through that connection.",
    "Reading information and taking actions are different levels of permission.",
    "Background research and monitoring should not be confused with permission to send messages, change files or control a computer.",
    "Users should review connected accounts, approvals and the scope of access before relying on an agent."
  ],
  body: [
    {
      type: "paragraph",
      text:
        "Most people are familiar with asking an AI assistant a question and receiving an answer. A newer generation of tools is designed to do something more ambitious: stay involved in a task over time, monitor information and help make progress without requiring the user to repeat every instruction."
    },
    {
      type: "paragraph",
      text:
        "These systems are often called AI agents or personal agents. They can be useful, but the phrase can make them sound more independent than they really are. Their abilities depend on the software, the connected accounts, the permissions granted and the safeguards built around them."
    },
    {
      type: "paragraph",
      text:
        "The important question is not simply whether an agent is intelligent. It is what information it can access, what it is allowed to change and when a person must approve an action."
    },
    {
      type: "heading",
      text: "From answering questions to ongoing work"
    },
    {
      type: "paragraph",
      text:
        "Consider a simple example. You ask an ordinary chatbot to summarise a meeting. It can work with the notes you provide. An agent connected to an authorised calendar and document service might also help locate the relevant meeting, gather the associated notes and prepare a summary."
    },
    {
      type: "paragraph",
      text:
        "A more proactive assistant could monitor a project for changes, remind you about an approaching deadline or prepare a research brief when new information appears. This changes the relationship: instead of using AI only when you remember to ask, you may allow it to follow a task over time."
    },
    {
      type: "heading",
      text: "What does connecting an account actually mean?"
    },
    {
      type: "paragraph",
      text:
        "When you connect an email, calendar, cloud storage or other service, you are authorising a technical connection. The precise access depends on the permissions requested and approved. A connection may allow reading selected information, searching records or performing particular actions."
    },
    {
      type: "paragraph",
      text:
        "For example, an assistant connected to a calendar might be able to read event details and help identify a free time. A connection to email might allow it to search messages or summarise a thread. Those abilities should not automatically be interpreted as permission to send an email, delete a message or change an appointment."
    },
    {
      type: "callout",
      title: "A simple rule",
      text:
        "Access to information is not the same as permission to act on it. Always check the actual permissions and approval requirements shown by the service."
    },
    {
      type: "heading",
      text: "The difference between monitoring and taking action"
    },
    {
      type: "paragraph",
      text:
        "Some agent systems distinguish between background research and actions that change something. A system may be allowed to monitor information or prepare a recommendation without having authority to send a message or edit a document."
    },
    {
      type: "paragraph",
      text:
        "OpenAI's Dots product information describes proactive background work and an activity view that allows users to inspect what the system has been doing. Its safety documentation also explains that background research is read-only and that actions require appropriate authorisation."
    },
    {
      type: "paragraph",
      text:
        "This distinction is important because a summary can be checked before it is used, while a sent email, changed record or deleted file may have consequences that are difficult to reverse."
    },
    {
      type: "heading",
      text: "An everyday example: travel planning"
    },
    {
      type: "paragraph",
      text:
        "Imagine you are preparing for a trip. An agent with suitable access might monitor your itinerary, identify a change in a flight notification and prepare a summary of what has changed. It could also suggest alternative arrangements if you ask it to research them."
    },
    {
      type: "paragraph",
      text:
        "That is different from allowing the agent to cancel a booking, pay for a new ticket or send messages to other people. Those actions involve money, commitments and personal information. They should require explicit authority and, where appropriate, a final human approval."
    },
    {
      type: "heading",
      text: "Why businesses are paying attention to permissions"
    },
    {
      type: "paragraph",
      text:
        "The same issue becomes more serious in a workplace. An employee may have access to confidential customer records, financial documents or internal discussions. If an AI agent is connected to those systems, its effective access can become an extension of the employee's existing permissions."
    },
    {
      type: "paragraph",
      text:
        "Google has been developing controls for AI agents using Workspace services. Its announcements describe administrative safeguards, user approvals, activity records and ways to restrict external agents from selected Gmail messages or Drive files and folders."
    },
    {
      type: "paragraph",
      text:
        "The broader lesson is that organisations need to treat AI agents as software that interacts with business data, not as harmless chat windows. Access should be limited to the information and tasks required."
    },
    {
      type: "heading",
      text: "The main risks users should understand"
    },
    {
      type: "list",
      items: [
        "Over-permission: an agent receives access to more accounts or information than its task requires.",
        "Sensitive information: private messages, financial records or confidential documents may be exposed through a connected service.",
        "Incorrect interpretation: an agent may misunderstand a message, instruction or document and prepare a misleading recommendation.",
        "Unwanted actions: a poorly configured workflow may change or send something the user did not intend.",
        "Third-party exposure: information may pass through services or integrations whose privacy and retention practices need to be understood.",
        "Prompt injection: malicious instructions hidden in a webpage, email or document may try to manipulate an agent that can access other tools."
      ]
    },
    {
      type: "heading",
      text: "How to use personal agents more safely"
    },
    {
      type: "paragraph",
      text:
        "The safest approach is to begin with a narrow task. Connect only the account needed for that task, review the permission screen and avoid granting broad access simply because it is convenient."
    },
    {
      type: "list",
      items: [
        "Start with read-only tasks such as summarising or monitoring.",
        "Keep approval requirements for sending, deleting, purchasing or editing.",
        "Review the agent's activity history and investigate unexpected behaviour.",
        "Disconnect services that you no longer use.",
        "Avoid connecting sensitive accounts unless there is a clear benefit.",
        "Use separate workspaces or accounts when possible to limit exposure.",
        "Check the provider's privacy, data retention and security documentation."
      ]
    },
    {
      type: "paragraph",
      text:
        "For businesses, administrators should also establish which agents are permitted, which data they can access and how actions are logged. Employees need clear guidance about what information may be shared with external tools."
    },
    {
      type: "heading",
      text: "Convenience should not mean unlimited trust"
    },
    {
      type: "paragraph",
      text:
        "Personal AI agents could become useful assistants for research, administration and routine work. Their value will depend not only on how well they understand instructions, but also on how safely they interact with the services people already use."
    },
    {
      type: "paragraph",
      text:
        "The best design is not an agent that can do absolutely everything. It is one that has enough access to complete a clearly defined task, explains what it is doing and asks for approval before taking consequential actions."
    },
    {
      type: "paragraph",
      text:
        "As these tools become more capable, users should think less about whether they trust AI in general and more about whether they trust a particular system with a particular permission. That is a much more practical way to protect privacy while still benefiting from automation."
    }
  ],
  sources: [
    {
      label: "Bringing Dots to more people in ChatGPT",
      publisher: "OpenAI",
      url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/",
      kind: "primary"
    },
    {
      label: "Dots privacy, security and safety FAQ",
      publisher: "OpenAI Help Center",
      url: "https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs",
      kind: "policy"
    },
    {
      label: "Privacy and security information for Dots",
      publisher: "OpenAI",
      url: "https://openai.com/security-and-privacy/dots-privacy/",
      kind: "policy"
    },
    {
      label: "New AI agent protections and developer tools in Google Workspace",
      publisher: "Google Workspace",
      url: "https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace",
      kind: "primary"
    },
    {
      label: "Google Workspace developer release notes",
      publisher: "Google",
      url: "https://developers.google.com/workspace/release-notes",
      kind: "primary"
    }
  ]
};

const ur: ArticleTranslation = {
  title:
    "ذاتی AI ایجنٹس زیادہ قابل ہو رہے ہیں، لیکن انہیں کتنی رسائی دینی چاہیے؟",
  subtitle:
    "ایسا معاون جو معلومات پر نظر رکھ سکے اور کام انجام دے سکے، وقت بچا سکتا ہے۔ لیکن ضرورت سے زیادہ اجازتیں نئی رازداری اور سکیورٹی کے خطرات بھی پیدا کر سکتی ہیں۔",
  category: "مصنوعی ذہانت",
  excerpt:
    "ذاتی AI ایجنٹس اب صرف سوالوں کے جواب دینے تک محدود نہیں رہے۔ مناسب اجازتوں کے ساتھ وہ جاری کاموں پر نظر رکھ سکتے ہیں اور بعض اقدامات بھی کر سکتے ہیں۔ یہ سمجھنا ضروری ہے کہ معلومات پڑھنے اور ان میں تبدیلی کرنے کی اجازت ایک جیسی نہیں ہوتی۔",
  seoTitle:
    "ذاتی AI ایجنٹس: اجازتوں، رازداری اور سکیورٹی کی آسان وضاحت",
  seoDescription:
    "جانیں کہ ذاتی AI ایجنٹس کیسے کام کرتے ہیں، اکاؤنٹ تک رسائی کا کیا مطلب ہے، منظوری کے کنٹرول کیوں اہم ہیں اور ایپس منسلک کرتے وقت رازداری کے خطرات کیسے کم کیے جا سکتے ہیں۔",
  featuredLabel: "مصنوعی ذہانت اور رازداری",
  readingTime: "8 منٹ",
  imageAlt:
    "ایک شخص ڈیجیٹل ماحول میں لیپ ٹاپ پر کام کر رہا ہے، جو ذاتی AI معاونین کے استعمال کی نمائندگی کرتا ہے۔",
  keyTakeaways: [
    "ذاتی AI ایجنٹس صرف ایک سوال کا جواب دینے کے بجائے جاری کاموں میں مدد کر سکتے ہیں۔",
    "کسی ایپ کو منسلک کرنے سے ایجنٹ کو اس کنکشن کے ذریعے دستیاب معلومات تک رسائی مل سکتی ہے۔",
    "معلومات پڑھنے اور عملی اقدامات کرنے کی اجازت دو مختلف سطحیں ہیں۔",
    "پس منظر میں تحقیق یا نگرانی کرنے کا مطلب یہ نہیں کہ ایجنٹ کو پیغامات بھیجنے، فائلیں بدلنے یا کمپیوٹر کنٹرول کرنے کی اجازت بھی حاصل ہے۔",
    "کسی ایجنٹ پر انحصار کرنے سے پہلے منسلک اکاؤنٹس، منظوری کے تقاضوں اور رسائی کی حدود کا جائزہ لینا چاہیے۔"
  ],
  video: {
    label: "Dots کا تعارف اور مسلسل AI معاونت",
    publisher: "OpenAI"
  },
  sources: [
    {
      label: "ChatGPT میں Dots کو مزید لوگوں تک پہنچانا",
      publisher: "OpenAI"
    },
    {
      label: "Dots کی رازداری، سکیورٹی اور حفاظت سے متعلق سوالات",
      publisher: "OpenAI ہیلپ سینٹر"
    },
    {
      label: "Dots کے لیے رازداری اور سکیورٹی کی معلومات",
      publisher: "OpenAI"
    },
    {
      label: "Google Workspace میں AI ایجنٹس کے لیے نئے حفاظتی کنٹرولز اور ڈویلپر ٹولز",
      publisher: "Google Workspace"
    },
    {
      label: "Google Workspace کے ڈویلپر ریلیز نوٹس",
      publisher: "Google"
    }
  ],
  body: [
    {
      type: "paragraph",
      text:
        "زیادہ تر لوگ AI معاون سے سوال پوچھنے اور جواب حاصل کرنے کے طریقے سے واقف ہیں۔ لیکن اب ایسے نئے ٹولز سامنے آ رہے ہیں جنہیں اس سے زیادہ کام کے لیے بنایا جا رہا ہے۔ یہ کسی کام کے ساتھ طویل عرصے تک منسلک رہ سکتے ہیں، معلومات پر نظر رکھ سکتے ہیں اور ہر ہدایت بار بار دینے کی ضرورت کے بغیر پیش رفت میں مدد کر سکتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "ان نظاموں کو عموماً AI ایجنٹس یا ذاتی AI ایجنٹس کہا جاتا ہے۔ یہ مفید ہو سکتے ہیں، لیکن ان کا نام بعض اوقات انہیں حقیقت سے زیادہ خودمختار ظاہر کرتا ہے۔ ان کی صلاحیتوں کا انحصار سافٹ ویئر، منسلک اکاؤنٹس، دی گئی اجازتوں اور ان کے گرد موجود حفاظتی انتظامات پر ہوتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "اصل سوال صرف یہ نہیں کہ کوئی ایجنٹ کتنا ذہین ہے۔ اہم بات یہ ہے کہ وہ کون سی معلومات دیکھ سکتا ہے، کن چیزوں میں تبدیلی کر سکتا ہے اور کسی اقدام سے پہلے انسان کی منظوری کب ضروری ہے۔"
    },
    {
      type: "heading",
      text: "سوالوں کے جواب سے مسلسل کام تک"
    },
    {
      type: "paragraph",
      text:
        "ایک سادہ مثال دیکھیے۔ آپ کسی عام چیٹ بوٹ سے کہتے ہیں کہ ایک میٹنگ کا خلاصہ بنا دے۔ وہ آپ کے فراہم کردہ نوٹس کی مدد سے یہ کام کر سکتا ہے۔ لیکن اگر کوئی AI ایجنٹ آپ کے مجاز کیلنڈر اور دستاویزات کی سروس سے منسلک ہو تو وہ متعلقہ میٹنگ تلاش کرنے، اس کے نوٹس جمع کرنے اور خلاصہ تیار کرنے میں بھی مدد دے سکتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "زیادہ فعال معاون کسی منصوبے میں ہونے والی تبدیلیوں پر نظر رکھ سکتا ہے، قریب آتی ہوئی آخری تاریخ یاد دلا سکتا ہے یا نئی معلومات سامنے آنے پر تحقیقی خلاصہ تیار کر سکتا ہے۔ اس سے AI کے استعمال کا انداز بدل جاتا ہے۔ اب آپ کو ہر بار خود سوال یاد کر کے پوچھنے کے بجائے کسی کام پر مسلسل نظر رکھنے کی اجازت دینی پڑ سکتی ہے۔"
    },
    {
      type: "heading",
      text: "اکاؤنٹ منسلک کرنے کا اصل مطلب کیا ہے؟"
    },
    {
      type: "paragraph",
      text:
        "جب آپ اپنا ای میل، کیلنڈر، کلاؤڈ اسٹوریج یا کوئی دوسری سروس منسلک کرتے ہیں تو آپ ایک تکنیکی کنکشن کی اجازت دے رہے ہوتے ہیں۔ ایجنٹ کو کتنی رسائی ملے گی، اس کا انحصار ان اجازتوں پر ہے جن کی درخواست کی گئی اور جنہیں آپ نے منظور کیا۔ اس کنکشن سے منتخب معلومات پڑھنے، ریکارڈ تلاش کرنے یا مخصوص اقدامات کرنے کی اجازت مل سکتی ہے۔"
    },
    {
      type: "paragraph",
      text:
        "مثال کے طور پر، کیلنڈر سے منسلک معاون تقریبات کی تفصیلات پڑھ کر آپ کے لیے خالی وقت تلاش کر سکتا ہے۔ ای میل سے منسلک ہونے پر وہ پیغامات تلاش یا کسی گفتگو کا خلاصہ تیار کر سکتا ہے۔ لیکن ان صلاحیتوں کا خودبخود یہ مطلب نہیں کہ اسے ای میل بھیجنے، پیغام حذف کرنے یا ملاقات کا وقت تبدیل کرنے کی اجازت بھی حاصل ہے۔"
    },
    {
      type: "callout",
      title: "ایک آسان اصول",
      text:
        "معلومات تک رسائی حاصل ہونا اور ان کی بنیاد پر کوئی اقدام کرنے کی اجازت ملنا دو الگ باتیں ہیں۔ سروس کی جانب سے دکھائی جانے والی اصل اجازتوں اور منظوری کے تقاضوں کو ضرور دیکھیں۔"
    },
    {
      type: "heading",
      text: "نگرانی اور عملی اقدام میں فرق"
    },
    {
      type: "paragraph",
      text:
        "کچھ AI ایجنٹ نظام پس منظر میں تحقیق کرنے اور کسی چیز میں تبدیلی لانے والے اقدامات کے درمیان فرق رکھتے ہیں۔ کسی نظام کو معلومات کی نگرانی یا سفارش تیار کرنے کی اجازت ہو سکتی ہے، لیکن اسے پیغام بھیجنے یا دستاویز میں ترمیم کرنے کا اختیار حاصل نہ ہو۔"
    },
    {
      type: "paragraph",
      text:
        "OpenAI کی Dots سے متعلق معلومات میں پس منظر میں فعال کام کرنے اور سرگرمیوں کا ریکارڈ دیکھنے کی سہولت بیان کی گئی ہے، جس سے صارف جان سکتا ہے کہ نظام کیا کرتا رہا ہے۔ اس کی حفاظتی دستاویزات یہ بھی واضح کرتی ہیں کہ پس منظر میں ہونے والی تحقیق صرف معلومات پڑھنے تک محدود ہے، جبکہ عملی اقدامات کے لیے مناسب اجازت درکار ہوتی ہے۔"
    },
    {
      type: "paragraph",
      text:
        "یہ فرق اس لیے اہم ہے کہ کسی خلاصے کو استعمال کرنے سے پہلے جانچا جا سکتا ہے۔ لیکن ایک بار ای میل بھیج دی جائے، ریکارڈ تبدیل ہو جائے یا فائل حذف ہو جائے تو اس کے نتائج واپس لینا مشکل ہو سکتا ہے۔"
    },
    {
      type: "heading",
      text: "روزمرہ کی مثال: سفر کی منصوبہ بندی"
    },
    {
      type: "paragraph",
      text:
        "تصور کریں کہ آپ کسی سفر کی تیاری کر رہے ہیں۔ مناسب اجازت رکھنے والا AI ایجنٹ آپ کے سفری شیڈول پر نظر رکھ سکتا ہے، پرواز سے متعلق اطلاع میں تبدیلی کی نشاندہی کر سکتا ہے اور آپ کو بتا سکتا ہے کہ کیا بدلا ہے۔ اگر آپ کہیں تو وہ متبادل انتظامات کے بارے میں تحقیق بھی کر سکتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "لیکن یہ بات کسی ایجنٹ کو آپ کی بکنگ منسوخ کرنے، نیا ٹکٹ خریدنے یا دوسرے لوگوں کو پیغامات بھیجنے کی اجازت دینے سے مختلف ہے۔ ایسے اقدامات میں پیسہ، وعدے اور ذاتی معلومات شامل ہوتی ہیں۔ ان کے لیے واضح اختیار اور، جہاں ضروری ہو، انسان کی آخری منظوری ہونی چاہیے۔"
    },
    {
      type: "heading",
      text: "کاروباری ادارے اجازتوں پر توجہ کیوں دے رہے ہیں؟"
    },
    {
      type: "paragraph",
      text:
        "دفتر یا کاروباری ماحول میں یہی معاملہ زیادہ حساس ہو جاتا ہے۔ کسی ملازم کو صارفین کے خفیہ ریکارڈ، مالی دستاویزات یا اندرونی گفتگو تک رسائی حاصل ہو سکتی ہے۔ اگر AI ایجنٹ ان نظاموں سے منسلک ہو تو اسے ملنے والی رسائی ملازم کی پہلے سے موجود اجازتوں کا دائرہ آگے بڑھا سکتی ہے۔"
    },
    {
      type: "paragraph",
      text:
        "Google اپنی Workspace سروسز استعمال کرنے والے AI ایجنٹس کے لیے کنٹرولز تیار کر رہا ہے۔ کمپنی کے اعلانات میں انتظامی حفاظتی اقدامات، صارف کی منظوری، سرگرمیوں کا ریکارڈ اور بیرونی ایجنٹس کی منتخب Gmail ای میلز یا Drive کی فائلوں اور فولڈرز تک رسائی محدود کرنے کے طریقے بیان کیے گئے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "اس سے ایک وسیع تر سبق ملتا ہے: اداروں کو AI ایجنٹس کو ایسا سافٹ ویئر سمجھنا چاہیے جو کاروباری معلومات کے ساتھ کام کرتا ہے، نہ کہ محض ایک بے ضرر چیٹ ونڈو۔ ایجنٹ کو صرف اسی معلومات اور کام تک رسائی ملنی چاہیے جس کی واقعی ضرورت ہو۔"
    },
    {
      type: "heading",
      text: "وہ اہم خطرات جنہیں صارفین کو سمجھنا چاہیے"
    },
    {
      type: "list",
      items: [
        "ضرورت سے زیادہ اجازتیں: ایجنٹ کو اس کے کام کی ضرورت سے زیادہ اکاؤنٹس یا معلومات تک رسائی دے دی جائے۔",
        "حساس معلومات: نجی پیغامات، مالی ریکارڈ یا خفیہ دستاویزات منسلک سروس کے ذریعے ظاہر ہو سکتی ہیں۔",
        "غلط تشریح: ایجنٹ کسی پیغام، ہدایت یا دستاویز کو غلط سمجھ کر گمراہ کن سفارش تیار کر سکتا ہے۔",
        "غیر مطلوب اقدامات: غلط طریقے سے ترتیب دیا گیا ورک فلو ایسی چیز بھیج یا تبدیل کر سکتا ہے جس کا صارف نے ارادہ نہیں کیا تھا۔",
        "تیسرے فریق تک معلومات پہنچنا: ڈیٹا ایسی سروسز یا انضمامی ٹولز سے گزر سکتا ہے جن کی رازداری اور ڈیٹا محفوظ رکھنے کی پالیسی سمجھنا ضروری ہے۔",
        "پرامپٹ انجیکشن: ویب پیج، ای میل یا دستاویز میں چھپی ہوئی بدنیتی پر مبنی ہدایات ایسے ایجنٹ کو گمراہ کرنے کی کوشش کر سکتی ہیں جسے دوسرے ٹولز تک بھی رسائی حاصل ہو۔"
      ]
    },
    {
      type: "heading",
      text: "ذاتی AI ایجنٹس کو زیادہ محفوظ طریقے سے کیسے استعمال کریں؟"
    },
    {
      type: "paragraph",
      text:
        "سب سے محفوظ طریقہ یہ ہے کہ ابتدا ایک محدود کام سے کی جائے۔ صرف وہی اکاؤنٹ منسلک کریں جس کی اس کام کے لیے ضرورت ہو، اجازتوں والی اسکرین غور سے پڑھیں اور صرف سہولت کی خاطر بہت وسیع رسائی نہ دیں۔"
    },
    {
      type: "list",
      items: [
        "ابتدا ایسے کاموں سے کریں جن میں صرف معلومات پڑھنے، خلاصہ بنانے یا نگرانی کرنے کی ضرورت ہو۔",
        "پیغام بھیجنے، فائل حذف کرنے، خریداری کرنے یا ترمیم کے لیے منظوری لازمی رکھیں۔",
        "ایجنٹ کی سرگرمیوں کا ریکارڈ دیکھیں اور کسی غیر متوقع عمل کی وجہ معلوم کریں۔",
        "جن سروسز کی اب ضرورت نہیں، انہیں منقطع کر دیں۔",
        "حساس اکاؤنٹس اس وقت تک منسلک نہ کریں جب تک اس کا واضح فائدہ نہ ہو۔",
        "ممکن ہو تو معلومات کے غیر ضروری پھیلاؤ کو محدود رکھنے کے لیے الگ ورک اسپیس یا اکاؤنٹس استعمال کریں۔",
        "سروس فراہم کرنے والی کمپنی کی رازداری، ڈیٹا محفوظ رکھنے اور سکیورٹی سے متعلق دستاویزات پڑھیں۔"
      ]
    },
    {
      type: "paragraph",
      text:
        "کاروباری اداروں میں منتظمین کو یہ بھی طے کرنا چاہیے کہ کون سے AI ایجنٹس استعمال کیے جا سکتے ہیں، انہیں کس ڈیٹا تک رسائی حاصل ہوگی اور ان کے اقدامات کا ریکارڈ کیسے رکھا جائے گا۔ ملازمین کو واضح رہنمائی ملنی چاہیے کہ کون سی معلومات بیرونی ٹولز کے ساتھ شیئر کی جا سکتی ہیں۔"
    },
    {
      type: "heading",
      text: "سہولت کا مطلب لامحدود اعتماد نہیں ہونا چاہیے"
    },
    {
      type: "paragraph",
      text:
        "ذاتی AI ایجنٹس تحقیق، انتظامی امور اور روزمرہ کے کاموں میں مفید معاون بن سکتے ہیں۔ ان کی افادیت صرف اس بات پر منحصر نہیں ہوگی کہ وہ ہدایات کتنی اچھی طرح سمجھتے ہیں، بلکہ اس پر بھی کہ وہ لوگوں کی استعمال کردہ سروسز کے ساتھ کتنی محفوظ طریقے سے کام کرتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "بہترین نظام وہ نہیں جو ہر کام کرنے کی مکمل آزادی رکھتا ہو۔ بہتر ایجنٹ وہ ہے جسے ایک واضح کام مکمل کرنے کے لیے کافی مگر محدود رسائی دی جائے، جو بتائے کہ وہ کیا کر رہا ہے اور اہم اقدام سے پہلے منظوری طلب کرے۔"
    },
    {
      type: "paragraph",
      text:
        "جیسے جیسے یہ ٹولز زیادہ قابل ہوتے جائیں گے، صارفین کے لیے یہ سوچنا زیادہ مفید ہوگا کہ آیا وہ AI پر عمومی طور پر اعتماد کرتے ہیں یا نہیں، اس کے بجائے یہ دیکھیں کہ کیا وہ کسی خاص نظام کو کسی خاص اجازت کے ساتھ استعمال کرنے پر مطمئن ہیں۔ رازداری محفوظ رکھتے ہوئے خودکار سہولت سے فائدہ اٹھانے کا یہ زیادہ عملی طریقہ ہے۔"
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
