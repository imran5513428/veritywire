import type { Article } from "../articles";
import type { ArticleTranslation } from "../article-translations-ur";

const article: Article = {
  slug: "ai-chemistry-lab-discovery",
  title:
    "AI and a Robotic Lab Tested a New Chemistry Process in 31 Days. What Does That Actually Mean?",
  subtitle:
    "A collaboration involving Google DeepMind and Molecule.one shows how AI can help scientists move from a research idea to laboratory testing faster. It also reveals why human judgement remains essential.",
  category: "Science & Research",
  author: "VerityUncode Editorial",
  published: "2026-12-05",
  updated: "2026-12-05",
  readingTime: "8 min read",
  featured: true,
  featuredLabel: "SCIENCE FEATURE",
  excerpt:
    "Gemini 4 and Molecule.one’s Maria platform helped develop and test a one-pot chemical process in 31 days. The achievement is significant, but the failed experiments and human interventions tell an equally important story.",
  seoTitle:
    "AI Chemistry Discovery in 31 Days: What the Experiment Really Proved",
  seoDescription:
    "Google DeepMind and Molecule.one used AI and laboratory automation to test a new one-pot chemistry process in 31 days. Explore the results, limitations and role of human scientists.",
  image:
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=85",
  imageAlt:
    "Scientific laboratory equipment and glassware representing modern chemical research.",
  imageCredit: "Illustrative laboratory photograph",
  imageCreditUrl: "https://unsplash.com/license",
  video: {
    label: "Explore the original research announcement",
    publisher: "Molecule.one and Google DeepMind",
    url: "https://www.molecule.one/posts/near-autonomous-chemical-reaction-discovery-with-gemini-and-maria"
  },
  keyTakeaways: [
    "The project combined Google’s Gemini 4 models with Molecule.one’s Maria research and laboratory platform.",
    "The team reported moving from an initial research idea to a tested chemical process in 31 days.",
    "An early experiment failed because of a solvent incompatibility that human scientists had to diagnose.",
    "The work builds on earlier nitrogen-deletion chemistry; it did not discover a medicine or prove a new treatment.",
    "The technical preprint is not the same as independent scientific replication or peer-reviewed confirmation."
  ],
  body: [
    {
      type: "paragraph",
      text:
        "Scientific discovery is often described as a moment of inspiration: a researcher notices something unusual, forms a hypothesis and finds a way to prove it. In reality, much of science is slower and less glamorous. Researchers read existing studies, design experiments, prepare samples, test conditions, analyse results and repeat the process when something goes wrong."
    },
    {
      type: "paragraph",
      text:
        "A new collaboration between Google DeepMind and chemistry technology company Molecule.one offers a glimpse of how artificial intelligence and laboratory automation might shorten parts of that process. The companies say their Gemini 4 and Maria systems helped develop and test a new one-pot chemical process in 31 days."
    },
    {
      type: "paragraph",
      text:
        "The headline is impressive. But the more useful story is not that AI has replaced chemists. It is that AI systems, robotic equipment and human specialists can work together to explore a large number of scientific possibilities more quickly."
    },
    {
      type: "heading",
      text: "What were the researchers trying to achieve?"
    },
    {
      type: "paragraph",
      text:
        "The project focused on a problem in organic chemistry: creating carbon–carbon links between molecular building blocks that are relevant to drug-like chemical structures. Such structures can be useful in medicinal chemistry research, but making them can require several separate chemical steps."
    },
    {
      type: "paragraph",
      text:
        "The researchers explored whether two operations could be combined in one vessel. The first step, reductive amination, connects an amine and an aldehyde. The second removes a nitrogen atom from an intermediate molecule, allowing a new carbon–carbon connection to form."
    },
    {
      type: "paragraph",
      text:
        "Nitrogen deletion is not a discovery invented from scratch by this AI system. Earlier researchers had already developed and published methods for removing nitrogen atoms from molecules. The new work sought to combine established chemistry into a more direct one-pot process."
    },
    {
      type: "callout",
      title: "A useful distinction",
      text:
        "A new way of combining known chemical reactions can be a meaningful research advance. It should not be confused with discovering a new medicine, proving a treatment works or inventing the underlying chemistry from nothing."
    },
    {
      type: "heading",
      text: "How did AI and the robotic laboratory work together?"
    },
    {
      type: "paragraph",
      text:
        "Gemini 4 was used to generate and develop research proposals. Molecule.one’s Maria platform provided the software and laboratory automation environment used to plan and run many small-scale chemical experiments."
    },
    {
      type: "paragraph",
      text:
        "The systems did not simply receive a question and independently operate a laboratory without supervision. Expert chemists reviewed the proposals, selected which ideas were worth testing and checked the experimental plans. Human specialists also helped interpret the results and decide what should happen next."
    },
    {
      type: "paragraph",
      text:
        "According to the project account, the AI workflow produced ten candidate research directions. Human experts selected three for further consideration, taking novelty, literature accuracy and laboratory safety into account."
    },
    {
      type: "heading",
      text: "The first experiment failed. That was important."
    },
    {
      type: "paragraph",
      text:
        "One of the most revealing parts of the project came during the first experimental cycle. Maria planned a 384-well screening campaign, allowing many tiny reactions to be tested in parallel."
    },
    {
      type: "paragraph",
      text:
        "The first chemical step worked in a substantial portion of the tested wells. The second step, however, failed to produce the intended final product in those experiments. The problem was traced to an incompatibility involving DMSO, a solvent used in the screening setup, and the reagent required for the next reaction."
    },
    {
      type: "paragraph",
      text:
        "Human chemists diagnosed the issue by examining the analytical results. The team changed the experimental approach and tested a corrected procedure. The project account reports that an early bench experiment then produced an isolated, verified product, although the initial isolated yield was only 5.2%."
    },
    {
      type: "quote",
      text:
        "The failed first screen is not a footnote. It is evidence that automated scientific workflows still need careful interpretation, troubleshooting and expert oversight.",
      attribution: "VerityUncode analysis"
    },
    {
      type: "heading",
      text: "What happened in the second round?"
    },
    {
      type: "paragraph",
      text:
        "The researchers revised the experimental setup and expanded the testing campaign. The second cycle involved 1,728 microscale reactions, exploring combinations of chemical building blocks and reaction conditions."
    },
    {
      type: "paragraph",
      text:
        "The project report says that several combinations showed promising results. The team then selected seven successful substrate combinations for further scale-up testing. Six of the seven produced results that reproduced the earlier screening findings."
    },
    {
      type: "paragraph",
      text:
        "The company and research team report that selected reactions achieved yields of up to 76.3% in their scale-up work. That is an encouraging result for the tested chemical combinations, but it does not mean every possible combination will work equally well."
    },
    {
      type: "heading",
      text: "Why does 31 days matter?"
    },
    {
      type: "paragraph",
      text:
        "The significance is partly about speed. High-throughput experimentation allows researchers to test many possible conditions in parallel rather than preparing and analysing each experiment separately. AI can help propose experiments, organise information and identify patterns in the results."
    },
    {
      type: "paragraph",
      text:
        "Imagine a research team trying to find the right recipe for a complex chemical reaction. Instead of testing one recipe at a time, an automated system can prepare hundreds of tiny variations. Software can help organise the results, while scientists decide which patterns are chemically meaningful and which experiments deserve further investigation."
    },
    {
      type: "paragraph",
      text:
        "This approach could make some stages of chemical research faster and more systematic. It does not eliminate the need for laboratory equipment, reliable measurements, safe procedures or independent scientific scrutiny."
    },
    {
      type: "heading",
      text: "What the announcement does not prove"
    },
    {
      type: "paragraph",
      text:
        "The announcement should be read with appropriate caution. The project is a research demonstration, not evidence that an AI system can independently discover and manufacture medicines ready for patients."
    },
    {
      type: "list",
      items: [
        "It does not demonstrate a new approved drug or medical treatment.",
        "It does not show that the AI system can safely run a laboratory without human oversight.",
        "It does not establish that the reported results will work across all chemical substrates or manufacturing settings.",
        "It does not replace the need for independent replication and peer review.",
        "The research team itself reports errors in chemical reasoning and literature interpretation during the work."
      ]
    },
    {
      type: "paragraph",
      text:
        "The technical details are available in a ChemRxiv preprint. A preprint makes research available for scrutiny before formal peer review, but readers should not treat it as equivalent to a completed independent validation process."
    },
    {
      type: "heading",
      text: "The bigger picture: scientists may gain a faster research partner"
    },
    {
      type: "paragraph",
      text:
        "The most realistic future for AI-assisted chemistry is not a laboratory without people. It is a laboratory where software helps researchers explore more possibilities, robotic systems carry out carefully designed tests and human specialists remain responsible for scientific judgement and safety."
    },
    {
      type: "paragraph",
      text:
        "The 31-day project is a useful example of that direction. Its promise lies in the combination of AI, experimental automation and human expertise. Its limitations are equally instructive: a plausible computer-generated plan can still fail when it meets the physical behaviour of real chemicals."
    },
    {
      type: "paragraph",
      text:
        "That is why the most important question is not whether AI can replace scientists. It is whether scientists can use these systems to ask better questions, test ideas faster and produce results that stand up to independent examination."
    }
  ],
  sources: [
    {
      label: "Original project announcement and experimental account",
      publisher: "Molecule.one and Google DeepMind",
      url: "https://www.molecule.one/posts/near-autonomous-chemical-reaction-discovery-with-gemini-and-maria",
      kind: "primary"
    },
    {
      label: "Technical research preprint",
      publisher: "ChemRxiv",
      url: "https://doi.org/10.26434/chemrxiv.15012886/v2",
      kind: "research"
    },
    {
      label: "Earlier research on nitrogen deletion",
      publisher: "Nature",
      url: "https://doi.org/10.1038/s41586-021-03448-9",
      kind: "research"
    },
    {
      label: "Research on carbon–carbon bond formation through nitrogen deletion",
      publisher: "Nature Synthesis",
      url: "https://doi.org/10.1038/s44160-024-00559-9",
      kind: "research"
    }
  ]
};

const ur: ArticleTranslation = {
  title:
    "مصنوعی ذہانت اور روبوٹک لیبارٹری نے 31 دن میں کیمسٹری کا نیا طریقہ آزمایا — اس کا اصل مطلب کیا ہے؟",
  subtitle:
    "گوگل ڈیپ مائنڈ اور Molecule.one کے اشتراک سے ہونے والی تحقیق دکھاتی ہے کہ مصنوعی ذہانت سائنس دانوں کو تحقیقی خیال سے تجربہ گاہ میں عملی آزمائش تک تیزی سے پہنچنے میں مدد دے سکتی ہے۔ لیکن یہ بھی واضح ہوتا ہے کہ انسانی فیصلہ سازی اب بھی کیوں ضروری ہے۔",
  category: "سائنس اور تحقیق",
  excerpt:
    "Gemini 4 اور Molecule.one کے Maria پلیٹ فارم نے 31 دن میں ایک ایسا کیمیائی عمل تیار کرنے اور آزمانے میں مدد دی جس میں متعدد مراحل ایک ہی برتن میں انجام دیے جاتے ہیں۔ یہ پیش رفت اہم ہے، لیکن ناکام تجربات اور انسانی مداخلت بھی اس کہانی کا اتنا ہی اہم حصہ ہیں۔",
  seoTitle:
    "31 دن میں کیمسٹری کی تحقیق: مصنوعی ذہانت کے تجربے نے حقیقتاً کیا ثابت کیا؟",
  seoDescription:
    "گوگل ڈیپ مائنڈ اور Molecule.one نے مصنوعی ذہانت اور خودکار لیبارٹری نظام کی مدد سے 31 دن میں ایک نیا کیمیائی عمل آزمایا۔ نتائج، حدود اور سائنس دانوں کے کردار کو سمجھیں۔",
  featuredLabel: "سائنس کی خصوصی رپورٹ",
  readingTime: "8 منٹ مطالعہ",
  imageAlt:
    "جدید کیمیائی تحقیق کی نمائندگی کرتے ہوئے سائنسی آلات اور شیشے کے برتنوں والی تجربہ گاہ۔",
  keyTakeaways: [
    "اس منصوبے میں گوگل کے Gemini 4 ماڈلز کو Molecule.one کے Maria تحقیقی اور لیبارٹری پلیٹ فارم کے ساتھ استعمال کیا گیا۔",
    "تحقیقاتی ٹیم کے مطابق ابتدائی خیال سے لے کر کیمیائی عمل کی آزمائش تک کا کام 31 دن میں مکمل ہوا۔",
    "ابتدائی تجربہ محلول اور کیمیائی مادے کی عدم مطابقت کے باعث ناکام ہوا، جس کی وجہ انسانی سائنس دانوں نے معلوم کی۔",
    "یہ تحقیق نائٹروجن کے اخراج سے متعلق پہلے سے موجود کیمسٹری پر مبنی ہے؛ اس میں کوئی نئی دوا دریافت نہیں کی گئی اور نہ ہی کسی علاج کی افادیت ثابت ہوئی۔",
    "تحقیقی مقالے کا ابتدائی مسودہ آزادانہ سائنسی تصدیق یا مکمل ہم مرتبہ جائزے کے برابر نہیں ہوتا۔"
  ],
  body: [
    {
      type: "paragraph",
      text:
        "سائنسی دریافت کو اکثر ایک ایسے لمحے کے طور پر بیان کیا جاتا ہے جب کوئی محقق ایک غیر معمولی بات دیکھتا ہے، ایک مفروضہ قائم کرتا ہے اور اسے ثابت کرنے کا طریقہ تلاش کر لیتا ہے۔ حقیقت میں سائنس کا بڑا حصہ اس سے کہیں زیادہ وقت لیتا ہے اور اتنا دلکش بھی نہیں ہوتا۔ محققین پہلے سے موجود مطالعات پڑھتے ہیں، تجربات تیار کرتے ہیں، نمونے بناتے ہیں، مختلف حالات میں نتائج آزماتے ہیں، ان کا تجزیہ کرتے ہیں اور غلطی ہونے پر عمل دوبارہ دہراتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "گوگل ڈیپ مائنڈ اور کیمسٹری ٹیکنالوجی کمپنی Molecule.one کا ایک نیا اشتراک اس بات کی جھلک پیش کرتا ہے کہ مصنوعی ذہانت اور خودکار لیبارٹری نظام اس عمل کے بعض مراحل کو کس طرح تیز کر سکتے ہیں۔ دونوں اداروں کے مطابق ان کے Gemini 4 اور Maria نظاموں نے 31 دن میں ایک نیا کیمیائی عمل تیار کرنے اور آزمانے میں مدد دی۔"
    },
    {
      type: "paragraph",
      text:
        "یہ خبر بظاہر بہت متاثر کن ہے۔ لیکن اصل اہمیت اس بات میں نہیں کہ مصنوعی ذہانت نے کیمسٹوں کی جگہ لے لی ہے۔ زیادہ اہم بات یہ ہے کہ مصنوعی ذہانت کے نظام، روبوٹک آلات اور ماہر انسان مل کر سائنسی امکانات کی بڑی تعداد کو پہلے سے زیادہ تیزی سے آزما سکتے ہیں۔"
    },
    {
      type: "heading",
      text: "محققین کیا حاصل کرنا چاہتے تھے؟"
    },
    {
      type: "paragraph",
      text:
        "اس منصوبے میں نامیاتی کیمسٹری کے ایک مسئلے پر توجہ دی گئی: ایسے سالماتی اجزا کے درمیان کاربن کے بند بنانا جو ادویات سے ملتی جلتی کیمیائی ساختوں کی تحقیق میں اہم ہو سکتے ہیں۔ اس نوعیت کی ساختیں ادویاتی تحقیق میں مفید ہوتی ہیں، لیکن انہیں تیار کرنے کے لیے اکثر کئی الگ الگ کیمیائی مراحل درکار ہوتے ہیں۔"
    },
    {
      type: "paragraph",
      text:
        "محققین نے یہ جانچنے کی کوشش کی کہ آیا دو کیمیائی مراحل ایک ہی برتن میں مکمل کیے جا سکتے ہیں۔ پہلے مرحلے کو ریڈکٹیو امینیشن کہا جاتا ہے، جس میں ایک امائن اور ایک ایلڈیہائیڈ کو آپس میں ملایا جاتا ہے۔ دوسرے مرحلے میں درمیانی سالمے سے نائٹروجن کا ایک ایٹم نکالا جاتا ہے، جس سے نیا کاربن-کاربن بند بننے کا راستہ کھلتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "نائٹروجن کو سالمے سے نکالنے کا طریقہ اس مصنوعی ذہانت نے صفر سے ایجاد نہیں کیا۔ اس سے پہلے محققین اس نوعیت کے طریقے تیار کر کے شائع کر چکے تھے۔ نئی تحقیق کا مقصد پہلے سے معلوم کیمیائی طریقوں کو ملا کر ایک زیادہ براہِ راست عمل تیار کرنا تھا جس میں دونوں مراحل ایک ہی برتن میں انجام پائیں۔"
    },
    {
      type: "callout",
      title: "ایک اہم فرق سمجھنا ضروری ہے",
      text:
        "پہلے سے معلوم کیمیائی تعاملات کو ایک نئے انداز میں یکجا کرنا ایک اہم تحقیقی پیش رفت ہو سکتی ہے۔ لیکن اسے نئی دوا کی دریافت، کسی علاج کی کامیابی کے ثبوت یا بنیادی کیمسٹری کی مکمل نئی ایجاد نہیں سمجھنا چاہیے۔"
    },
    {
      type: "heading",
      text: "مصنوعی ذہانت اور روبوٹک لیبارٹری نے مل کر کیسے کام کیا؟"
    },
    {
      type: "paragraph",
      text:
        "Gemini 4 کو تحقیقی تجاویز تیار کرنے اور انہیں آگے بڑھانے کے لیے استعمال کیا گیا۔ Molecule.one کے Maria پلیٹ فارم نے ایسا سافٹ ویئر اور لیبارٹری خودکاری کا ماحول فراہم کیا جس کی مدد سے چھوٹے پیمانے پر متعدد کیمیائی تجربات کی منصوبہ بندی اور انجام دہی ممکن ہوئی۔"
    },
    {
      type: "paragraph",
      text:
        "یہ ایسا نظام نہیں تھا جسے صرف ایک سوال دیا گیا اور پھر اس نے انسانی نگرانی کے بغیر خود ہی پوری لیبارٹری چلانا شروع کر دی۔ ماہر کیمسٹوں نے تجاویز کا جائزہ لیا، قابلِ آزمائش خیالات منتخب کیے اور تجرباتی منصوبوں کی جانچ کی۔ انسانی ماہرین نے نتائج سمجھنے اور اگلا قدم طے کرنے میں بھی کردار ادا کیا۔"
    },
    {
      type: "paragraph",
      text:
        "منصوبے کی رپورٹ کے مطابق مصنوعی ذہانت کے عمل سے تحقیق کی دس ممکنہ سمتیں سامنے آئیں۔ انسانی ماہرین نے ان میں سے تین کو مزید غور کے لیے منتخب کیا۔ اس انتخاب میں تحقیق کی جدت، سائنسی لٹریچر کی درستگی اور لیبارٹری کی حفاظت کو مدنظر رکھا گیا۔"
    },
    {
      type: "heading",
      text: "پہلا تجربہ ناکام ہوا — اور یہ بات اہم تھی"
    },
    {
      type: "paragraph",
      text:
        "اس منصوبے کا ایک اہم پہلو پہلے تجرباتی مرحلے میں سامنے آیا۔ Maria نے 384 کنوؤں پر مشتمل ایک تجرباتی اسکریننگ کا منصوبہ بنایا، جس کے ذریعے بہت چھوٹے پیمانے پر کئی تعاملات بیک وقت آزمائے جا سکتے تھے۔"
    },
    {
      type: "paragraph",
      text:
        "آزمائے گئے کنوؤں کے ایک بڑے حصے میں پہلا کیمیائی مرحلہ کامیاب رہا۔ تاہم دوسرے مرحلے میں مطلوبہ آخری مادہ حاصل نہیں ہو سکا۔ بعد میں معلوم ہوا کہ اسکریننگ میں استعمال ہونے والے DMSO نامی محلول اور اگلے تعامل کے لیے درکار کیمیائی مادے کے درمیان عدم مطابقت اس ناکامی کی وجہ تھی۔"
    },
    {
      type: "paragraph",
      text:
        "انسانی کیمسٹوں نے تجزیاتی نتائج کا جائزہ لے کر مسئلے کی نشاندہی کی۔ ٹیم نے تجربے کا طریقہ تبدیل کیا اور درست کیے گئے طریقۂ کار کو دوبارہ آزمایا۔ منصوبے کی رپورٹ کے مطابق بعد کے ایک ابتدائی تجربے میں مطلوبہ مادہ الگ کر کے تصدیق کیا جا سکا، تاہم اس ابتدائی کوشش میں حاصل شدہ مقدار صرف 5.2 فیصد تھی۔"
    },
    {
      type: "quote",
      text:
        "پہلی اسکریننگ کی ناکامی محض ایک معمولی تفصیل نہیں۔ یہ اس بات کا ثبوت ہے کہ خودکار سائنسی نظاموں کو بھی درست تشریح، خرابیوں کی شناخت اور ماہر انسانی نگرانی کی ضرورت رہتی ہے۔",
      attribution: "VerityUncode کا تجزیہ"
    },
    {
      type: "heading",
      text: "دوسرے مرحلے میں کیا ہوا؟"
    },
    {
      type: "paragraph",
      text:
        "محققین نے تجرباتی نظام میں تبدیلیاں کیں اور آزمائش کا دائرہ بڑھا دیا۔ دوسرے مرحلے میں 1,728 نہایت چھوٹے پیمانے کے تجربات کیے گئے، جن میں مختلف کیمیائی اجزا اور ردِعمل کی شرائط کو آزمایا گیا۔"
    },
    {
      type: "paragraph",
      text:
        "منصوبے کی رپورٹ کے مطابق کئی امتزاجوں کے نتائج حوصلہ افزا تھے۔ اس کے بعد ٹیم نے مزید بڑے پیمانے پر جانچ کے لیے سات کامیاب امتزاج منتخب کیے۔ ان میں سے چھ کے نتائج پہلے کی گئی ابتدائی آزمائشوں سے مطابقت رکھتے تھے۔"
    },
    {
      type: "paragraph",
      text:
        "کمپنی اور تحقیقی ٹیم کے مطابق بڑے پیمانے پر کی گئی آزمائشوں میں منتخب تعاملات کی پیداوار 76.3 فیصد تک پہنچی۔ یہ آزمائے گئے کیمیائی امتزاجوں کے لیے ایک حوصلہ افزا نتیجہ ہے، لیکن اس کا مطلب یہ نہیں کہ ہر ممکن امتزاج اسی طرح کامیاب ہو گا۔"
    },
    {
      type: "heading",
      text: "31 دن کا دورانیہ کیوں اہم ہے؟"
    },
    {
      type: "paragraph",
      text:
        "اس پیش رفت کی اہمیت کا ایک حصہ رفتار ہے۔ زیادہ تعداد میں تجربات بیک وقت کرنے کی ٹیکنالوجی محققین کو کئی ممکنہ حالات ایک ساتھ آزمانے دیتی ہے، بجائے اس کے کہ ہر تجربہ الگ تیار اور تجزیہ کیا جائے۔ مصنوعی ذہانت تجربات کی تجاویز دینے، معلومات منظم کرنے اور نتائج میں ممکنہ نمونے شناخت کرنے میں مدد دے سکتی ہے۔"
    },
    {
      type: "paragraph",
      text:
        "تصور کریں کہ ایک تحقیقی ٹیم کسی پیچیدہ کیمیائی تعامل کے لیے درست ترکیب تلاش کر رہی ہے۔ ایک وقت میں صرف ایک ترکیب آزمانے کے بجائے خودکار نظام سینکڑوں چھوٹی تبدیلیوں کے ساتھ تجربات تیار کر سکتا ہے۔ سافٹ ویئر نتائج کو منظم کرنے میں مدد دے سکتا ہے، جبکہ سائنس دان فیصلہ کرتے ہیں کہ کون سے نتائج واقعی کیمیائی اعتبار سے اہم ہیں اور کن تجربات پر مزید کام ہونا چاہیے۔"
    },
    {
      type: "paragraph",
      text:
        "یہ طریقہ کیمیائی تحقیق کے بعض مراحل کو زیادہ تیز اور منظم بنا سکتا ہے۔ تاہم اس سے لیبارٹری آلات، درست پیمائش، محفوظ طریقۂ کار یا آزاد سائنسی جانچ کی ضرورت ختم نہیں ہوتی۔"
    },
    {
      type: "heading",
      text: "اس اعلان سے کیا ثابت نہیں ہوتا؟"
    },
    {
      type: "paragraph",
      text:
        "اس اعلان کو مناسب احتیاط کے ساتھ سمجھنا چاہیے۔ یہ ایک تحقیقی مظاہرہ ہے، اس بات کا ثبوت نہیں کہ مصنوعی ذہانت کا کوئی نظام خود مختار طور پر ایسی ادویات دریافت اور تیار کر سکتا ہے جو مریضوں کے استعمال کے لیے تیار ہوں۔"
    },
    {
      type: "list",
      items: [
        "یہ کسی نئی منظور شدہ دوا یا طبی علاج کی دریافت ثابت نہیں کرتا۔",
        "یہ نہیں دکھاتا کہ مصنوعی ذہانت انسانی نگرانی کے بغیر محفوظ طریقے سے لیبارٹری چلا سکتی ہے۔",
        "یہ ثابت نہیں کرتا کہ نتائج ہر قسم کے کیمیائی اجزا یا صنعتی تیاری کے حالات میں یکساں طور پر کامیاب ہوں گے۔",
        "یہ آزادانہ طور پر تجربات دہرانے اور تحقیقی مقالے کے ہم مرتبہ جائزے کی ضرورت ختم نہیں کرتا۔",
        "تحقیقی ٹیم نے خود بھی کام کے دوران کیمیائی استدلال اور سائنسی لٹریچر کی تشریح میں غلطیوں کی نشاندہی کی ہے۔"
      ]
    },
    {
      type: "paragraph",
      text:
        "اس تحقیق کی تکنیکی تفصیلات ChemRxiv پر شائع کیے گئے ایک ابتدائی تحقیقی مقالے میں دستیاب ہیں۔ ایسا ابتدائی مقالہ باقاعدہ ہم مرتبہ جائزے سے پہلے تحقیق کو دوسروں کے مطالعے اور تنقید کے لیے پیش کرتا ہے۔ اسے مکمل آزادانہ سائنسی تصدیق کے برابر نہیں سمجھنا چاہیے۔"
    },
    {
      type: "heading",
      text: "بڑی تصویر: سائنس دانوں کو ایک تیز رفتار تحقیقی معاون مل سکتا ہے"
    },
    {
      type: "paragraph",
      text:
        "مصنوعی ذہانت کی مدد سے کیمسٹری کا زیادہ حقیقت پسندانہ مستقبل ایسی لیبارٹری نہیں جہاں انسان موجود نہ ہوں۔ زیادہ ممکنہ منظرنامہ یہ ہے کہ سافٹ ویئر محققین کو زیادہ امکانات تلاش کرنے میں مدد دے، روبوٹک نظام احتیاط سے تیار کیے گئے تجربات انجام دیں اور انسانی ماہرین سائنسی فیصلوں اور حفاظت کے ذمہ دار رہیں۔"
    },
    {
      type: "paragraph",
      text:
        "31 دن کا یہ منصوبہ اسی سمت کی ایک مفید مثال ہے۔ اس کی اہمیت مصنوعی ذہانت، خودکار تجربات اور انسانی مہارت کے امتزاج میں ہے۔ اس کی حدود بھی اتنی ہی سبق آموز ہیں: کمپیوٹر پر تیار کیا گیا بظاہر درست منصوبہ حقیقی کیمیائی مادوں کے رویے سے ٹکرا کر ناکام ہو سکتا ہے۔"
    },
    {
      type: "paragraph",
      text:
        "اسی لیے اصل سوال یہ نہیں کہ آیا مصنوعی ذہانت سائنس دانوں کی جگہ لے سکتی ہے۔ اصل سوال یہ ہے کہ کیا سائنس دان ان نظاموں کی مدد سے بہتر سوالات پوچھ سکتے ہیں، خیالات کو زیادہ تیزی سے آزما سکتے ہیں اور ایسے نتائج حاصل کر سکتے ہیں جو آزادانہ سائنسی جانچ پر پورے اتریں۔"
    }
  ],
  video: {
    label: "اصل تحقیقی اعلان اور تجربات کی تفصیل پڑھیں",
    publisher: "Molecule.one اور Google DeepMind"
  },
  sources: [
    {
      label: "اصل منصوبے کا اعلان اور تجرباتی تفصیلات",
      publisher: "Molecule.one اور Google DeepMind"
    },
    {
      label: "تکنیکی تحقیقی مقالے کا ابتدائی مسودہ",
      publisher: "ChemRxiv"
    },
    {
      label: "نائٹروجن کے اخراج سے متعلق سابقہ تحقیق",
      publisher: "Nature"
    },
    {
      label: "نائٹروجن کے اخراج کے ذریعے کاربن-کاربن بند بنانے پر تحقیق",
      publisher: "Nature Synthesis"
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