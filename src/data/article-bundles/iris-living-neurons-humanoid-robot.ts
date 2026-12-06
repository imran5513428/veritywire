
import type { Article } from "../articles";
import type { ArticleTranslation } from "../article-translations-ur";

const article: Article = {
  slug: "iris-living-neurons-humanoid-robot",
  title:
    "A Humanoid Robot Is Connected to Living Human Neurons. What Does That Actually Mean?",
  subtitle:
    "OpenMind's Iris experiment brings biological cells into a robot's information loop. It is an intriguing research step, but not evidence that a machine can think or feel like a person.",
  category: "Science & Technology",
  author: "VerityUncode Editorial",
  published: "2026-12-06",
  updated: "2026-12-06",
  readingTime: "9 min read",
  featured: true,
  featuredLabel: "SCIENCE FEATURE",
  excerpt:
    "A humanoid robot called Iris has been remotely connected to laboratory-grown human neurons. The experiment explores how living cells can influence a machine's behaviour, while raising important questions about biological computing, reliability and the limits of artificial intelligence.",
  seoTitle:
    "A Humanoid Robot Connected to Living Human Neurons: What It Means",
  seoDescription:
    "OpenMind's Iris robot is connected remotely to lab-grown human neurons. Discover how the experiment works, what the cells actually do and why it does not mean the robot is conscious.",
  image:
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1600&q=85",
  imageAlt:
    "Humanoid robot representing research into the connection between living neural cells and robotics.",
  imageCredit: "Illustrative humanoid robot photograph",
  imageCreditUrl: "https://unsplash.com/license",
  keyTakeaways: [
    "OpenMind demonstrated Iris, a humanoid robot remotely connected to laboratory-grown human neural cultures.",
    "The neurons are not inside the robot. They remain in laboratories in Australia and Switzerland.",
    "Camera information from Iris is sent to the neural cultures through an API, and recorded electrical activity is converted into signals that influence selected robot responses.",
    "Conventional computing still handles the robot's main perception, language processing and control systems.",
    "The reported experiment does not demonstrate consciousness, human emotions or a human brain inside a machine.",
    "The work is an early research demonstration. Reliability, culture lifespan, reproducibility and practical advantages remain open questions."
  ],
  body: [
    {
      type: "paragraph",
      text:
        "A humanoid robot connected to living human neurons sounds like the beginning of a science-fiction story. But a San Francisco robotics company has reported an experiment that brings a limited version of this idea into the real world. The robot is called Iris, and its developer, OpenMind, has connected it remotely to laboratory-grown human neurons."
    },
    {
      type: "paragraph",
      text:
        "The purpose is to explore whether electrical activity from living neural cells can influence how a robot responds to people. The detail that matters most is also the one most easily lost in dramatic headlines: the neurons do not live inside Iris, and they do not run the robot. They remain in laboratories, connected to the machine through a digital communication system."
    },
    {
      type: "heading",
      text: "How does the connection work?"
    },
    {
      type: "paragraph",
      text:
        "According to reporting by The Scientist and TechTarget, OpenMind founder Jan Liphardt and his team connected Iris to two laboratory neural-culture systems. The cells were derived from human induced pluripotent stem cells and developed into neurons associated with the cerebral cortex."
    },
    {
      type: "paragraph",
      text:
        "One system used flat, two-dimensional cultures supplied by an Australian company. The other used three-dimensional clusters, known as spheroids, from a Swiss company. Both types of culture were grown on electrode arrays. These arrays can send electrical signals to the cells and record the activity they produce."
    },
    {
      type: "paragraph",
      text:
        "The connection was remote. Cameras on Iris captured information about its surroundings. That information travelled through an application programming interface, or API, to the laboratory systems. Researchers recorded electrical activity from the neurons and converted it into signals that could be sent back to the robot."
    },
    {
      type: "callout",
      title: "The essential distinction",
      text:
        "The neurons are laboratory-grown biological cultures connected remotely to Iris. They are not installed inside the robot, and they do not replace its conventional computer systems."
    },
    {
      type: "heading",
      text: "What do the neurons actually do?"
    },
    {
      type: "paragraph",
      text:
        "The reported demonstration focused on basic social responses. OpenMind described situations in which Iris could respond differently depending on whether a person appeared to be engaging with it or ignoring it. The company's founder used words such as warm, happy and cool to describe these changes."
    },
    {
      type: "paragraph",
      text:
        "That language can make the system sound more human than it is. In this context, mood is best understood as a convenient description of changes in selected behavioural settings. The experiment does not show that Iris experiences happiness, disappointment, loneliness or any other human emotion."
    },
    {
      type: "paragraph",
      text:
        "Conventional computing remains responsible for the robot's main operations, including perception, language processing and control. The biological component contributes a limited stream of signals that can influence how the robot responds. Liphardt has described the neurons as being less like a brain and more like a reflex."
    },
    {
      type: "heading",
      text: "What did the early results show?"
    },
    {
      type: "paragraph",
      text:
        "The Scientist reported that fresh two-dimensional cultures decoded signals with accuracy of up to 94 percent, with response times of 150 to 240 milliseconds. The three-dimensional spheroids reportedly reached up to 91 percent accuracy, with delays of up to two seconds."
    },
    {
      type: "paragraph",
      text:
        "These are figures from the reported experiment, not proof that biological computing is ready to replace conventional processors. The reports differ on the number of stimulations used, so that figure should not be treated as settled. An expert quoted by The Scientist described the work as an important early step, while noting that the response times were slow compared with ordinary human movement."
    },
    {
      type: "paragraph",
      text:
        "The lifespan of the cultures also matters. The reporting says the two-dimensional cultures remained viable for more than 100 days, while the spheroids survived only for a few days. As the cultures aged, the response delay increased. This highlights one of the practical difficulties of connecting living systems to machines: biological material needs maintenance and can change over time."
    },
    {
      type: "heading",
      text: "Why use living cells in computing?"
    },
    {
      type: "paragraph",
      text:
        "The wider field is often called biological computing or biocomputing. Instead of relying only on silicon-based processors, researchers investigate whether living cells and neural networks could perform certain information-processing tasks."
    },
    {
      type: "paragraph",
      text:
        "There is an earlier precedent. In 2022, researchers at Cortical Labs reported an experiment known as DishBrain, in which laboratory-grown neurons learned to respond to a simplified version of the video game Pong. That work did not create a human-like brain in a dish, but it helped draw attention to the possibility of using living neural networks in computing research."
    },
    {
      type: "paragraph",
      text:
        "Supporters of biological computing point to possible advantages, including energy efficiency and the ability to adapt to information in different ways. But these are research possibilities, not guaranteed benefits. A fair comparison must count the whole system: computers, networking, laboratory equipment and the resources needed to keep cells alive."
    },
    {
      type: "paragraph",
      text:
        "Living cultures also introduce practical difficulties. They need carefully controlled conditions and ongoing maintenance. Their behaviour can change over time, and researchers must establish how reliable and reproducible the results are. A robot that depends on a remote laboratory connection also faces questions about network interruptions and the replacement of ageing cultures."
    },
    {
      type: "heading",
      text: "Does this bring us closer to conscious machines?"
    },
    {
      type: "paragraph",
      text:
        "The presence of human-derived neurons does not automatically create a human mind. The cultures used in this experiment are far simpler than a human brain. They do not contain the complex structures and networks associated with human perception, memory, thought and conscious experience."
    },
    {
      type: "paragraph",
      text:
        "The researchers quoted by The Scientist stressed that there is no evidence that these synthetic biological systems experience sensations or awareness. Liphardt also said that there is no awareness inside Iris. It would therefore be inaccurate to describe Iris as a conscious robot or to suggest that a person's brain has been placed inside a machine."
    },
    {
      type: "paragraph",
      text:
        "There are nevertheless legitimate ethical questions. Researchers need clear standards for donor consent, permitted uses of human-derived cells, independent ethical review and responsible oversight as the science develops. These questions deserve attention without exaggerating what the current system can do."
    },
    {
      type: "heading",
      text: "Why the social rules matter"
    },
    {
      type: "paragraph",
      text:
        "Humanoid robots are increasingly being designed to interact with people in homes, shops and care settings. People may respond emotionally to machines that look, speak or behave in human-like ways, even when those machines do not have feelings of their own."
    },
    {
      type: "paragraph",
      text:
        "In December 2026, China's Ministry of Industry and Information Technology announced a public consultation on proposed ethical design requirements for humanoid robots. Reporting on the proposal describes measures such as requiring robots to identify themselves as machines, seeking active consent before intimate physical contact, limiting excessive emotional companionship and providing a way to switch off emotional features."
    },
    {
      type: "paragraph",
      text:
        "These requirements are at the proposal and consultation stage; they should not be described as final rules already in force. Their importance lies in the questions they raise: how should a robot present itself, what boundaries should govern physical interaction, and how can users avoid being misled into believing that a machine has human emotions?"
    },
    {
      type: "heading",
      text: "What needs to happen next?"
    },
    {
      type: "paragraph",
      text:
        "The most useful next step is careful testing. Researchers would need to compare Iris's behaviour with and without the neural cultures connected. They would need to show whether the biological signals improve performance over software alone, whether the results can be repeated, and whether the cultures remain stable for long periods."
    },
    {
      type: "paragraph",
      text:
        "They would also need to account for the full cost and energy use of maintaining the living cells. If a biological component makes a robot more complicated without providing a clear benefit, the approach may remain a scientific curiosity rather than a practical technology."
    },
    {
      type: "paragraph",
      text:
        "For now, Iris is best understood as an early experiment at the intersection of robotics, neuroscience and computing. It shows that laboratory-grown human neurons can be connected to a robot's information loop and can influence selected responses. That is a meaningful research step. It is not a machine with a human brain, and it is not evidence that robots have begun to feel."
    },
    {
      type: "quote",
      text:
        "The real story is not that a robot has become more human. It is that researchers are testing how far biology and electronics can work together — and discovering how carefully that boundary must be understood.",
      attribution: "VerityUncode Editorial"
    }
  ],
  sources: [
    {
      label: "Lab-Grown Human Neurons Power a Humanoid Robot",
      publisher: "The Scientist",
      url: "https://www.the-scientist.com/lab-grown-human-neurons-power-a-humanoid-robot-75267",
      kind: "independent"
    },
    {
      label: "Silicon Valley startup showcases humanoid robot with human neurons",
      publisher: "TechTarget",
      url: "https://www.techtarget.com/news/silicon-valley-startup-showcases-humanoid-robot-with-human-neurons/874770/",
      kind: "independent"
    },
    {
      label: "OpenMind's Iris robot connects to living human neurons in remote labs",
      publisher: "The Rundown AI",
      url: "https://www.therundown.ai/news/openmind-iris-robot-living-human-neurons",
      kind: "independent"
    },
    {
      label: "China plans a mandatory humanoid ethics standard requiring robots to disclose they are robots",
      publisher: "MekaWire",
      url: "https://mekawire.com/news/china-miit-mandatory-humanoid-robot-ethics-design-standard-plan-identity-disclosure-emotional-dependence-reported-20261202",
      kind: "policy"
    }
  ]
};

const ur: ArticleTranslation = {
  title:
    "زندہ انسانی نیورونز سے منسلک ہیومنائڈ روبوٹ: اس تجربے کا اصل مطلب کیا ہے؟",
  subtitle:
    "OpenMind کا Iris تجربہ زندہ حیاتیاتی خلیات کو روبوٹ کے معلوماتی نظام سے جوڑتا ہے۔ یہ ایک دلچسپ تحقیقی قدم ہے، لیکن اس بات کا ثبوت نہیں کہ کوئی مشین انسانوں کی طرح سوچ یا محسوس کر سکتی ہے۔",
  category: "سائنس اور ٹیکنالوجی",
  excerpt:
    "Iris نامی ہیومنائڈ روبوٹ کو دور دراز تجربہ گاہوں میں تیار کیے گئے انسانی نیورونز سے منسلک کیا گیا ہے۔ یہ تجربہ جانچتا ہے کہ زندہ خلیات مشین کے رویے پر کس طرح اثر انداز ہو سکتے ہیں، جبکہ حیاتیاتی کمپیوٹنگ، نظام کی قابلِ اعتماد کارکردگی اور مصنوعی ذہانت کی حدود سے متعلق اہم سوالات بھی اٹھاتا ہے۔",
  seoTitle:
    "انسانی نیورونز سے منسلک ہیومنائڈ روبوٹ: اس تجربے کی حقیقت کیا ہے؟",
  seoDescription:
    "OpenMind کے Iris روبوٹ کو تجربہ گاہ میں تیار کردہ انسانی نیورونز سے دور دراز طریقے سے منسلک کیا گیا ہے۔ جانیے یہ تجربہ کیسے کام کرتا ہے، خلیات کیا کردار ادا کرتے ہیں اور روبوٹ کے شعور سے اس کا کیا تعلق نہیں۔",
  featuredLabel: "سائنس کی خصوصی رپورٹ",
  readingTime: "9 منٹ مطالعہ",
  imageAlt:
    "زندہ عصبی خلیات اور روبوٹکس کے باہمی تعلق پر تحقیق کی نمائندگی کرتا ہوا ہیومنائڈ روبوٹ۔",
  keyTakeaways: [
    "OpenMind نے Iris نامی ہیومنائڈ روبوٹ کا مظاہرہ کیا جسے دور دراز تجربہ گاہوں میں تیار کردہ انسانی عصبی خلیات سے منسلک کیا گیا ہے۔",
    "یہ نیورونز روبوٹ کے اندر موجود نہیں بلکہ آسٹریلیا اور سوئٹزرلینڈ کی تجربہ گاہوں میں رکھے گئے ہیں۔",
    "Iris کے کیمروں سے حاصل ہونے والی معلومات API کے ذریعے عصبی خلیات تک پہنچتی ہیں اور ان کی برقی سرگرمی سے بننے والے سگنلز روبوٹ کے بعض ردِعمل پر اثر انداز ہوتے ہیں۔",
    "روبوٹ کے بنیادی ادراکی، لسانی اور کنٹرول کے کام اب بھی روایتی کمپیوٹر نظام انجام دیتے ہیں۔",
    "یہ تجربہ شعور، انسانی جذبات یا مشین کے اندر انسانی دماغ کی موجودگی ثابت نہیں کرتا۔",
    "یہ ابتدائی تحقیقی مظاہرہ ہے؛ قابلِ اعتماد کارکردگی، خلیات کی عمر، نتائج کو دہرانے اور عملی فائدے کے سوالات ابھی باقی ہیں۔"
  ],
  body: [
    {
      type: "paragraph",
      text:
        "زندہ انسانی نیورونز سے منسلک ہیومنائڈ روبوٹ کا تصور کسی سائنس فکشن فلم کی کہانی لگتا ہے۔ لیکن سان فرانسسکو کی ایک روبوٹکس کمپنی نے ایسے تجربے کی اطلاع دی ہے جس میں اس خیال کی ایک محدود شکل حقیقی دنیا میں آزمائی گئی۔ اس روبوٹ کا نام Iris ہے اور اسے تیار کرنے والی کمپنی OpenMind نے دور دراز طریقے سے تجربہ گاہ میں تیار کردہ انسانی نیورونز سے منسلک کیا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "اس تجربے کا مقصد یہ جانچنا ہے کہ زندہ عصبی خلیات کی برقی سرگرمی کسی روبوٹ کے انسانی تعاملات پر مبنی ردِعمل کو کس حد تک متاثر کر سکتی ہے۔ یہاں سب سے اہم بات یہ ہے کہ یہ نیورونز Iris کے اندر موجود نہیں اور نہ ہی وہ پورا روبوٹ چلاتے ہیں۔ یہ خلیات تجربہ گاہوں میں رکھے گئے ہیں اور ڈیجیٹل رابطے کے ذریعے مشین سے منسلک ہیں۔"
    },
    {
      type: "heading",
      text: "یہ رابطہ کیسے کام کرتا ہے؟"
    },
    {
      type: "paragraph",
      text:
        "The Scientist اور TechTarget کی رپورٹس کے مطابق OpenMind کے بانی Jan Liphardt اور ان کی ٹیم نے Iris کو عصبی خلیات کے دو تجرباتی نظاموں سے منسلک کیا۔ یہ خلیات انسانی induced pluripotent stem cells سے تیار کیے گئے اور دماغی قشر سے تعلق رکھنے والے نیورونز میں تبدیل کیے گئے۔"
    },
    {
      type: "paragraph",
      text:
        "ایک نظام میں آسٹریلوی کمپنی کے فراہم کردہ دو جہتی یعنی 2D خلیاتی مجموعے استعمال ہوئے، جبکہ دوسرے نظام میں سوئٹزرلینڈ کی کمپنی کے تیار کردہ تین جہتی مجموعے استعمال کیے گئے جنہیں spheroids کہا جاتا ہے۔ دونوں طرح کے خلیات الیکٹروڈز کی سطح پر رکھے گئے تھے۔ یہ الیکٹروڈز خلیات کو برقی سگنل بھیج سکتے ہیں اور ان کی سرگرمی ریکارڈ بھی کر سکتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "Iris اور خلیات کے درمیان رابطہ دور دراز تھا۔ روبوٹ کے کیمرے اس کے اردگرد کے ماحول کی معلومات حاصل کرتے تھے۔ یہ معلومات API یعنی ایپلی کیشن پروگرامنگ انٹرفیس کے ذریعے تجربہ گاہ کے نظام تک پہنچتی تھیں۔ محققین نیورونز کی برقی سرگرمی ریکارڈ کرتے اور اسے ایسے سگنلز میں تبدیل کرتے جو دوبارہ روبوٹ کو بھیجے جا سکتے تھے۔"
    },
    {
      type: "callout",
      title: "سب سے اہم فرق",
      text:
        "یہ نیورونز تجربہ گاہ میں تیار کردہ حیاتیاتی خلیات ہیں جو دور سے Iris سے منسلک ہیں۔ یہ روبوٹ کے اندر نصب نہیں اور نہ ہی اس کے روایتی کمپیوٹر نظاموں کی جگہ لیتے ہیں۔"
    },
    {
      type: "heading",
      text: "یہ نیورونز حقیقت میں کیا کرتے ہیں؟"
    },
    {
      type: "paragraph",
      text:
        "اس تجربے میں بنیادی سماجی ردِعمل پر توجہ دی گئی۔ OpenMind کے مطابق Iris کسی شخص کے اس کے ساتھ دلچسپی لینے یا اسے نظر انداز کرنے کی صورت میں مختلف انداز سے ردِعمل دے سکتا ہے۔ کمپنی کے بانی نے ان تبدیلیوں کو بیان کرنے کے لیے گرم جوش، خوش اور سرد مہری جیسے الفاظ استعمال کیے۔"
    },
    {
      type: "paragraph",
      text:
        "ایسی زبان سے یہ نظام حقیقت سے زیادہ انسانی محسوس ہو سکتا ہے۔ یہاں موڈ سے مراد روبوٹ کے مخصوص رویوں میں تبدیلی ہے، نہ کہ حقیقی جذبات۔ یہ تجربہ ثابت نہیں کرتا کہ Iris خوشی، مایوسی، تنہائی یا انسانوں جیسے کسی دوسرے احساس کا تجربہ کرتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "روبوٹ کے بنیادی کام اب بھی روایتی کمپیوٹر نظام انجام دیتے ہیں، جن میں ماحول کو سمجھنا، زبان کی پراسیسنگ اور کنٹرول شامل ہیں۔ حیاتیاتی حصہ صرف محدود برقی سگنلز فراہم کرتا ہے جو روبوٹ کے بعض ردِعمل کو متاثر کر سکتے ہیں۔ Liphardt نے ان نیورونز کو دماغ کے بجائے ایک محدود انعکاسی ردِعمل سے تشبیہ دی ہے۔"
    },
    {
      type: "heading",
      text: "ابتدائی نتائج سے کیا معلوم ہوا؟"
    },
    {
      type: "paragraph",
      text:
        "The Scientist کی رپورٹ کے مطابق تازہ دو جہتی خلیاتی مجموعوں نے سگنلز کو زیادہ سے زیادہ 94 فیصد درستگی کے ساتھ سمجھا، جبکہ ردِعمل کا وقت 150 سے 240 ملی سیکنڈ تھا۔ تین جہتی spheroids میں درستگی 91 فیصد تک رہی اور تاخیر دو سیکنڈ تک پہنچ سکتی تھی۔"
    },
    {
      type: "paragraph",
      text:
        "یہ اعداد اسی رپورٹ کردہ تجربے کے نتائج ہیں۔ ان سے یہ ثابت نہیں ہوتا کہ حیاتیاتی کمپیوٹنگ روایتی پروسیسرز کی جگہ لینے کے لیے تیار ہے۔ مختلف رپورٹس میں استعمال ہونے والی آزمائشوں کی تعداد بھی مختلف بیان ہوئی ہے، اس لیے اس تعداد کو حتمی نہیں سمجھنا چاہیے۔ The Scientist سے بات کرنے والے ایک ماہر نے اسے اہم ابتدائی قدم قرار دیا، تاہم بتایا کہ ردِعمل کی رفتار عام انسانی حرکت کے مقابلے میں سست تھی۔"
    },
    {
      type: "paragraph",
      text:
        "خلیات کی عمر بھی اہم ہے۔ رپورٹ کے مطابق دو جہتی خلیاتی مجموعے 100 دن سے زیادہ زندہ اور قابلِ استعمال رہے، جبکہ تین جہتی spheroids صرف چند دن برقرار رہے۔ خلیات کی عمر بڑھنے کے ساتھ ردِعمل میں تاخیر بھی بڑھ گئی۔ اس سے واضح ہوتا ہے کہ زندہ نظاموں کو مشینوں سے جوڑنے میں عملی مشکلات موجود ہیں: حیاتیاتی مواد کی دیکھ بھال ضروری ہے اور وقت کے ساتھ اس کا رویہ بدل سکتا ہے۔"
    },
    {
      type: "heading",
      text: "کمپیوٹنگ میں زندہ خلیات کیوں استعمال کیے جا رہے ہیں؟"
    },
    {
      type: "paragraph",
      text:
        "اس وسیع تحقیقی شعبے کو حیاتیاتی کمپیوٹنگ یا biocomputing کہا جاتا ہے۔ اس میں محققین صرف سلیکون پر مبنی پروسیسرز پر انحصار کرنے کے بجائے یہ جانچتے ہیں کہ زندہ خلیات اور عصبی نیٹ ورکس معلومات پراسیس کرنے کے بعض کام انجام دے سکتے ہیں یا نہیں۔"
    },
    {
      type: "paragraph",
      text:
        "اس شعبے میں پہلے بھی تجربات ہو چکے ہیں۔ 2022 میں Cortical Labs کے محققین نے DishBrain نامی تجربے کی اطلاع دی تھی، جس میں تجربہ گاہ میں تیار کردہ نیورونز نے ویڈیو گیم Pong کی ایک سادہ شکل پر ردِعمل دینا سیکھا۔ اس تجربے نے کسی برتن میں انسانی دماغ تیار نہیں کیا تھا، لیکن اس نے کمپیوٹنگ کی تحقیق میں زندہ عصبی نیٹ ورکس کے ممکنہ استعمال پر توجہ ضرور بڑھائی۔"
    },
    {
      type: "paragraph",
      text:
        "حیاتیاتی کمپیوٹنگ کے حامی توانائی کی ممکنہ بچت اور معلومات کے مطابق ڈھلنے کی صلاحیت جیسے فوائد کی نشاندہی کرتے ہیں۔ لیکن یہ ابھی تحقیقی امکانات ہیں، یقینی فوائد نہیں۔ منصفانہ موازنے میں پورے نظام کو شامل کرنا ہوگا: کمپیوٹر، نیٹ ورک، تجربہ گاہ کے آلات اور خلیات کو زندہ رکھنے کے وسائل۔"
    },
    {
      type: "paragraph",
      text:
        "زندہ خلیات کے ساتھ عملی مشکلات بھی آتی ہیں۔ انہیں مخصوص حالات میں رکھنا اور مسلسل دیکھ بھال کرنا ضروری ہے۔ وقت کے ساتھ ان کا رویہ بدل سکتا ہے اور محققین کو یہ ثابت کرنا ہوگا کہ نتائج قابلِ اعتماد اور دوبارہ حاصل کیے جا سکتے ہیں۔ دور دراز تجربہ گاہ پر انحصار کرنے والے روبوٹ کے لیے انٹرنیٹ کی بندش اور پرانے خلیات کی تبدیلی جیسے سوالات بھی اہم ہیں۔"
    },
    {
      type: "heading",
      text: "کیا یہ ہمیں باشعور مشینوں کے قریب لے جاتا ہے؟"
    },
    {
      type: "paragraph",
      text:
        "انسانی خلیات سے حاصل کردہ نیورونز کی موجودگی خود بخود انسانی ذہن پیدا نہیں کرتی۔ اس تجربے میں استعمال ہونے والے خلیاتی مجموعے انسانی دماغ کے مقابلے میں بہت سادہ ہیں۔ ان میں وہ پیچیدہ ساختیں اور نیٹ ورکس موجود نہیں جو انسانی ادراک، یادداشت، سوچ اور شعوری تجربے سے تعلق رکھتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "The Scientist سے بات کرنے والے محققین نے واضح کیا کہ ایسے مصنوعی حیاتیاتی نظاموں میں احساس یا شعور ہونے کا کوئی ثبوت موجود نہیں۔ Liphardt نے بھی کہا کہ Iris کے اندر کوئی شعور موجود نہیں۔ اس لیے اسے باشعور روبوٹ کہنا یا یہ دعویٰ کرنا درست نہیں کہ کسی انسان کا دماغ مشین کے اندر نصب کر دیا گیا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "اس کے باوجود اخلاقی سوالات اہم ہیں۔ انسانی خلیات عطیہ کرنے والوں کی رضامندی، ان خلیات کے مجاز استعمال، آزادانہ اخلاقی جائزے اور ذمہ دارانہ نگرانی کے لیے واضح اصول درکار ہوں گے۔ ان سوالات پر بات کرتے ہوئے موجودہ نظام کی صلاحیتوں کو بڑھا چڑھا کر بیان نہیں کرنا چاہیے۔"
    },
    {
      type: "heading",
      text: "سماجی اصول کیوں اہم ہیں؟"
    },
    {
      type: "paragraph",
      text:
        "ہیومنائڈ روبوٹس کو تیزی سے گھروں، دکانوں اور نگہداشت کے مراکز میں لوگوں سے رابطے کے لیے تیار کیا جا رہا ہے۔ لوگ ایسی مشینوں سے جذباتی تعلق محسوس کر سکتے ہیں جو انسانوں جیسی دکھائی دیتی، بولتی یا برتاؤ کرتی ہیں، چاہے ان مشینوں کے اپنے جذبات نہ ہوں۔"
    },
    {
      type: "paragraph",
      text:
        "دسمبر 2026 میں چین کی وزارتِ صنعت و انفارمیشن ٹیکنالوجی نے ہیومنائڈ روبوٹس کے اخلاقی ڈیزائن سے متعلق مجوزہ تقاضوں پر عوامی رائے طلب کرنے کا اعلان کیا۔ رپورٹس کے مطابق ان تجاویز میں روبوٹس کے لیے اپنی مشینی شناخت ظاہر کرنا، قریبی جسمانی رابطے سے پہلے واضح رضامندی لینا، حد سے زیادہ جذباتی وابستگی کی حوصلہ افزائی محدود کرنا اور جذباتی خصوصیات بند کرنے کا طریقہ فراہم کرنا شامل ہے۔"
    },
    {
      type: "paragraph",
      text:
        "یہ تقاضے ابھی تجویز اور مشاورت کے مرحلے میں ہیں؛ انہیں نافذ شدہ حتمی قانون یا اصول نہیں کہنا چاہیے۔ ان کی اہمیت ان سوالات میں ہے جو یہ اٹھاتے ہیں: روبوٹ کو اپنی شناخت کس طرح ظاہر کرنی چاہیے؟ جسمانی رابطے کی حدود کیا ہوں؟ اور صارفین کو یہ غلط فہمی ہونے سے کیسے بچایا جائے کہ مشین میں انسانی جذبات موجود ہیں؟"
    },
    {
      type: "heading",
      text: "اب آگے کیا ہونا چاہیے؟"
    },
    {
      type: "paragraph",
      text:
        "اگلا مفید قدم محتاط سائنسی جانچ ہے۔ محققین کو Iris کے رویے کا موازنہ اس وقت کرنا ہوگا جب نیورونز منسلک ہوں اور جب وہ منسلک نہ ہوں۔ انہیں دکھانا ہوگا کہ آیا حیاتیاتی سگنلز صرف سافٹ ویئر کے مقابلے میں کوئی حقیقی بہتری لاتے ہیں، نتائج دوبارہ حاصل کیے جا سکتے ہیں اور خلیات طویل عرصے تک مستحکم رہتے ہیں یا نہیں۔"
    },
    {
      type: "paragraph",
      text:
        "زندہ خلیات کی دیکھ بھال کے مکمل اخراجات اور توانائی کے استعمال کو بھی شمار کرنا ہوگا۔ اگر حیاتیاتی حصہ روبوٹ کو زیادہ پیچیدہ بنا دے لیکن واضح فائدہ فراہم نہ کرے تو یہ طریقہ عملی ٹیکنالوجی کے بجائے ایک تحقیقی دلچسپی تک محدود رہ سکتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "فی الحال Iris کو روبوٹکس، نیورو سائنس اور کمپیوٹنگ کے سنگم پر ایک ابتدائی تجربہ سمجھنا زیادہ درست ہے۔ یہ دکھاتا ہے کہ تجربہ گاہ میں تیار کردہ انسانی نیورونز کو روبوٹ کے معلوماتی نظام سے منسلک کر کے اس کے بعض ردِعمل پر اثر انداز کیا جا سکتا ہے۔ یہ ایک معنی خیز تحقیقی قدم ہے، لیکن یہ انسانی دماغ رکھنے والی مشین نہیں اور نہ ہی اس بات کا ثبوت ہے کہ روبوٹس نے محسوس کرنا شروع کر دیا ہے۔"
    },
    {
      type: "quote",
      text:
        "اصل کہانی یہ نہیں کہ کوئی روبوٹ زیادہ انسانی بن گیا ہے۔ اصل بات یہ ہے کہ محققین جانچ رہے ہیں کہ حیاتیات اور الیکٹرانکس کس حد تک مل کر کام کر سکتے ہیں، اور اس تعلق کی حدود کو سمجھنا کیوں ضروری ہے۔",
      attribution: "VerityUncode کا اداریہ"
    }
  ],
  sources: [
    {
      label: "زندہ انسانی نیورونز ایک ہیومنائڈ روبوٹ کو طاقت فراہم کرتے ہیں",
      publisher: "The Scientist"
    },
    {
      label: "سلیکان ویلی کی کمپنی نے انسانی نیورونز سے منسلک ہیومنائڈ روبوٹ پیش کیا",
      publisher: "TechTarget"
    },
    {
      label: "OpenMind کا Iris روبوٹ دور دراز تجربہ گاہوں میں زندہ انسانی نیورونز سے منسلک",
      publisher: "The Rundown AI"
    },
    {
      label: "چین کا ہیومنائڈ روبوٹس کے لیے مجوزہ اخلاقی معیار",
      publisher: "MekaWire"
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
