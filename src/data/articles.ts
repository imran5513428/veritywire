
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "callout"; title: string; text: string }
  | { type: "list"; items: string[] };

export type ArticleSource = {
  label: string;
  publisher: string;
  url: string;
  kind: "primary" | "research" | "independent" | "policy";
};

export type Article = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  author: string;
  published: string;
  updated: string;
  readingTime: string;
  featured: boolean;
  featuredLabel: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  imageCreditUrl: string;
  video?: {
    label: string;
    publisher: string;
    url: string;
  };
  keyTakeaways: string[];
  body: ArticleBlock[];
  sources: ArticleSource[];
};

export const articles: Article[] = [
  {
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
  },

  {
    slug: "instagram-ai-labels-tidal-music",
    title:
      "Who Decides What Counts as AI Content? Instagram and Tidal Are Drawing New Lines",
    subtitle:
      "Social platforms and music services are taking different approaches to synthetic media. Their decisions could affect creators, audiences and the future economics of digital content.",
    category: "Technology & Digital Culture",
    author: "VerityUncode Editorial",
    published: "2026-12-05",
    updated: "2026-12-05",
    readingTime: "7 min read",
    featured: true,
    featuredLabel: "DIGITAL CULTURE",
    excerpt:
      "Instagram is tightening disclosure expectations for realistic AI-generated posts, while Tidal plans to reject wholly AI-generated tracks from December 9. Neither policy means that all AI-assisted creativity is prohibited.",
    seoTitle:
      "Instagram AI Labels and Tidal's AI Music Policy Explained",
    seoDescription:
      "Understand Instagram's new approach to undisclosed realistic AI content and Tidal's December 9 policy on wholly AI-generated music, including what creators need to know.",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1600&q=85",
    imageAlt:
      "Social media applications displayed on a smartphone, representing the debate over digital content and authenticity.",
    imageCredit: "Illustrative social media photograph",
    imageCreditUrl: "https://unsplash.com/license",
    video: {
      label: "Read Meta's explanation of AI-content labels",
      publisher: "Meta",
      url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/"
    },
    keyTakeaways: [
      "Instagram says realistic AI-generated content that is not properly disclosed may become ineligible for recommendations.",
      "Creators can disclose AI use or request a review if they believe a label or restriction is wrong.",
      "Clearly stylised work and minor AI-assisted edits are not treated in the same way as realistic synthetic media.",
      "Tidal says it will reject and remove tracks it determines are wholly AI-generated from December 9, 2026.",
      "Tidal says music made with AI assistance, rather than generated entirely by AI, can remain eligible."
    ],
    body: [
      {
        type: "paragraph",
        text:
          "A photograph of a public figure, a song that sounds like a famous singer and a video showing an event that never happened can all look or sound convincing. As generative AI improves, the challenge is no longer limited to making synthetic content. It is helping people understand what they are seeing and hearing."
      },
      {
        type: "paragraph",
        text:
          "Two recent policy decisions illustrate how the digital industry is responding. Meta is changing how Instagram handles realistic AI-generated content that is not disclosed. Tidal, meanwhile, has announced that it will reject and remove music it determines to be wholly AI-generated."
      },
      {
        type: "paragraph",
        text:
          "These are not identical policies. One focuses on transparency and recommendation eligibility; the other focuses on which recordings can be delivered to a music catalogue. Both raise a larger question: how should platforms protect trust without unfairly restricting creative work?"
      },
      {
        type: "heading",
        text: "Instagram: disclosure can affect whether content is recommended"
      },
      {
        type: "paragraph",
        text:
          "Meta announced an updated approach on December 2, 2026. It says realistic AI-generated images, videos and audio that require disclosure may become ineligible for recommendations if they are posted without the appropriate label."
      },
      {
        type: "paragraph",
        text:
          "This distinction matters. A post that is not eligible for recommendations is not necessarily deleted or banned from the platform. It may still be visible to people who visit the account or otherwise encounter it, but it may not be promoted to new audiences through recommendation systems."
      },
      {
        type: "paragraph",
        text:
          "Meta also says that, in some circumstances, profiles repeatedly posting undisclosed realistic AI content may lose recommendation eligibility. Creators can add the required disclosure or request a review if they believe the platform has made a mistake."
      },
      {
        type: "heading",
        text: "Does this mean Instagram is banning AI creativity?"
      },
      {
        type: "paragraph",
        text:
          "No. The policy is aimed at transparency around realistic content that could be mistaken for an authentic photograph, recording or event. It is not a blanket prohibition on using AI tools."
      },
      {
        type: "paragraph",
        text:
          "A creator using AI to generate a clearly illustrated fantasy landscape is in a different situation from an account posting a photorealistic video of a real politician apparently making a statement that never happened."
      },
      {
        type: "paragraph",
        text:
          "Meta's approach also recognises that some edits are relatively minor. Retouching, cropping or other limited changes are not necessarily equivalent to generating a realistic scene or person from scratch."
      },
      {
        type: "callout",
        title: "What creators should remember",
        text:
          "If a realistic image, video or audio clip was generated with AI and could be mistaken for an authentic recording, disclosure is the safer approach. Keep original files and project records in case you need to explain how content was created or request a review."
      },
      {
        type: "heading",
        text: "The difficult part: detecting AI content reliably"
      },
      {
        type: "paragraph",
        text:
          "AI detection is not a perfect science. Platforms may rely on technical signals embedded in files, information supplied by creators and their own detection systems. Those signals can be missing, removed or misread."
      },
      {
        type: "paragraph",
        text:
          "Meta acknowledges that it cannot identify every AI-generated image, video or audio clip. A detection system may also make mistakes. This creates a difficult balance: failing to identify synthetic content can mislead audiences, while incorrectly labelling genuine work can damage a creator's reach and reputation."
      },
      {
        type: "heading",
        text: "Tidal: a different line for fully AI-generated music"
      },
      {
        type: "paragraph",
        text:
          "Tidal announced on November 25 that, starting December 9, 2026, it will reject newly submitted tracks that it determines are wholly AI-generated and remove such tracks from its platform. The company also says distributors will be prohibited from delivering these tracks."
      },
      {
        type: "paragraph",
        text:
          "Tidal draws a distinction between music generated entirely by AI and music made with AI assistance. Under its announcement, tracks involving AI tools as part of a wider creative process can still be allowed."
      },
      {
        type: "paragraph",
        text:
          "For example, a musician might use an AI tool to experiment with a melody, clean up background noise or help arrange a recording, while remaining responsible for the composition and performance. That is not necessarily the same as submitting a complete AI-generated track with no meaningful human creative contribution."
      },
      {
        type: "heading",
        text: "Why is Tidal taking this position?"
      },
      {
        type: "paragraph",
        text:
          "Tidal argues that a large volume of fully AI-generated tracks can make it harder for listeners to discover human artists and can create opportunities for impersonation or manipulation of royalty systems."
      },
      {
        type: "paragraph",
        text:
          "The company reports that 43% of deliveries it received over a recent 90-day period were detected as wholly AI-generated. It also says around 27 million catalogue tracks had been tagged in this way, and that 96% of those tracks received no streams during the period it examined."
      },
      {
        type: "paragraph",
        text:
          "These are figures reported by Tidal. They should be understood as the company's own measurements, not as independently audited industry-wide statistics. They nevertheless show the scale of the problem the company says it is trying to address."
      },
      {
        type: "heading",
        text: "What happens when the platform gets it wrong?"
      },
      {
        type: "paragraph",
        text:
          "The hardest cases may involve musicians who use AI tools as part of a genuine creative process. A detection system may identify technical characteristics associated with generated audio without fully understanding the human work behind a recording."
      },
      {
        type: "paragraph",
        text:
          "Tidal's policy documentation discusses the limits of detection and the possibility of disputes. This makes clear policies, evidence and a meaningful appeal process important. A platform should not assume that a technical signal alone tells the complete story of how a song was made."
      },
      {
        type: "heading",
        text: "A wider debate about ownership, trust and creative work"
      },
      {
        type: "paragraph",
        text:
          "The debate is not simply about whether AI-generated content is good or bad. It is about attribution, consent, audience expectations and the economics of platforms that distribute enormous amounts of material."
      },
      {
        type: "paragraph",
        text:
          "A viewer may want to know whether a realistic video is synthetic. A musician may want protection against someone copying their voice. A listener may not mind AI-assisted production but may object to a platform being flooded with anonymous, automatically generated recordings."
      },
      {
        type: "paragraph",
        text:
          "The next challenge will be consistency. Different services may set different rules, use different detection technologies and define human creative contribution differently. Creators working across platforms will need to understand those distinctions."
      },
      {
        type: "paragraph",
        text:
          "For now, the practical message is straightforward: be transparent about realistic synthetic media, understand the rules of the service where you publish and keep evidence of your creative process. AI tools are becoming part of everyday production, but trust still depends on how people use them."
      }
    ],
    sources: [
      {
        label: "Meta's updated policy announcement",
        publisher: "Meta",
        url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
        kind: "primary"
      },
      {
        label: "Reporting on Instagram's updated recommendation rules",
        publisher: "TechCrunch",
        url: "https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/",
        kind: "independent"
      },
      {
        label: "Tidal's announcement on fully AI-generated music",
        publisher: "Tidal",
        url: "https://tidal.com/magazine/article/ai-music-is-banned/1-99745",
        kind: "primary"
      },
      {
        label: "Tidal's AI policy and enforcement information",
        publisher: "Tidal Support",
        url: "https://support.tidal.com/hc/en-us/articles/48031883413521-AI-Policy",
        kind: "policy"
      }
    ]
  },

  {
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
  },

  {
    slug: "cursor-grok-build-ai-coding",
    title:
      "From Cursor to Grok Build: What the Rebranding Means for AI Coding Tools",
    subtitle:
      "The coding product formerly known as Cursor has moved under SpaceX's Grok identity. The change raises questions about ownership, model choice and how much control developers have over the tools they use.",
    category: "Technology & Business",
    author: "VerityUncode Editorial",
    published: "2026-12-05",
    updated: "2026-12-05",
    readingTime: "7 min read",
    featured: true,
    featuredLabel: "TECHNOLOGY ANALYSIS",
    excerpt:
      "Cursor's transition to Grok Build is more than a name change. It reflects a changing AI software market in which ownership, model access, platform rules and developer choice are increasingly connected.",
    seoTitle:
      "Cursor Becomes Grok Build: What Developers Need to Know",
    seoDescription:
      "Explore Cursor's transition to Grok Build after its SpaceX acquisition, the OpenAI model agreement and Google's rules on third-party access to Antigravity.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85",
    imageAlt:
      "Computer hardware and circuit board representing software development and AI infrastructure.",
    imageCredit: "Illustrative technology photograph",
    imageCreditUrl: "https://unsplash.com/license",
    video: {
      label: "Read the official Grok Build announcement",
      publisher: "Grok",
      url: "https://grok.com/news/cursor-is-now-grok-build"
    },
    keyTakeaways: [
      "Cursor was acquired by SpaceX in August 2026 and later rebranded as Grok Build.",
      "The product's identity and ownership changed, but the wider question is how its model ecosystem will develop.",
      "OpenAI and SpaceX announced an arrangement that keeps OpenAI models available in Grok Build.",
      "Google's Antigravity terms restrict unsupported third-party use of its credentials and runtime.",
      "These developments do not amount to a universal ban on third-party AI models or all interoperability."
    ],
    body: [
      {
        type: "paragraph",
        text:
          "AI coding tools have become an important part of software development. They can explain unfamiliar code, suggest fixes, generate functions and help developers work across large projects. As these tools become more capable, the companies behind them are competing not only on model quality but also on the platforms, integrations and services surrounding those models."
      },
      {
        type: "paragraph",
        text:
          "That is the context for the transformation of Cursor into Grok Build. The product that developers knew as Cursor was acquired by SpaceX in August 2026 and was subsequently rebranded under the Grok Build name in November."
      },
      {
        type: "paragraph",
        text:
          "For developers, the change is worth understanding because it touches several issues at once: who owns the product, which AI models it can use, how its tools are integrated and how much freedom users retain when choosing a development environment."
      },
      {
        type: "heading",
        text: "What happened to Cursor?"
      },
      {
        type: "paragraph",
        text:
          "Cursor built its reputation as an AI-focused coding environment. It offered developers a way to work with code while using AI assistance for tasks such as editing, debugging, understanding project structure and generating changes."
      },
      {
        type: "paragraph",
        text:
          "SpaceX announced its acquisition of Cursor in August 2026. In late November, the product's public identity changed to Grok Build, bringing it into the wider Grok software ecosystem."
      },
      {
        type: "paragraph",
        text:
          "A rebrand does not automatically mean that every feature, workflow or user experience changes overnight. It does, however, signal a change in corporate ownership and strategic direction. Developers should pay attention to product documentation, pricing, model availability and account terms as the transition continues."
      },
      {
        type: "heading",
        text: "Does Grok Build mean developers must use Grok?"
      },
      {
        type: "paragraph",
        text:
          "Not necessarily. A notable part of the story is the agreement announced between OpenAI and SpaceX in December 2026. The arrangement allows OpenAI models to remain available through Grok Build."
      },
      {
        type: "paragraph",
        text:
          "This matters because developers often want to choose a model based on the task. One model may be better suited to reasoning through a complicated codebase, another may be faster for routine edits, and another may fit a team's cost or privacy requirements."
      },
      {
        type: "paragraph",
        text:
          "A development environment that supports more than one model can give users flexibility. But compatibility alone does not guarantee that every model will have the same features, performance, context limits or commercial terms."
      },
      {
        type: "callout",
        title: "What developers should check",
        text:
          "Look at the current model list, supported features, usage limits, pricing and data-handling terms. Do not assume that a model available today will remain available under identical conditions after a product transition."
      },
      {
        type: "heading",
        text: "Why ownership and platform control matter"
      },
      {
        type: "paragraph",
        text:
          "When a coding tool becomes part of a larger technology company, the product may gain access to new infrastructure, distribution and investment. It may also become more closely tied to the owner's wider services and commercial strategy."
      },
      {
        type: "paragraph",
        text:
          "For developers, the practical questions are straightforward. Will existing workflows continue to work? Will the product remain compatible with external models? Will pricing change? How will code and prompts be handled? Can teams move their work to another tool if they need to?"
      },
      {
        type: "paragraph",
        text:
          "These are not reasons to assume the rebrand is bad. They are sensible questions whenever a tool that developers depend on changes ownership."
      },
      {
        type: "heading",
        text: "Google Antigravity and the limits of credential sharing"
      },
      {
        type: "paragraph",
        text:
          "A separate development has highlighted another part of the AI tools debate: the difference between supporting external models and using a service's credentials in an unsupported way."
      },
      {
        type: "paragraph",
        text:
          "Google's Antigravity documentation warns that using third-party software, tools or services to access Antigravity through its credentials is not permitted and may lead to account suspension or termination."
      },
      {
        type: "paragraph",
        text:
          "This is an important restriction, but it should not be exaggerated. It is not a blanket statement that developers may never use third-party AI models, nor does it mean every external agent or supported integration is prohibited."
      },
      {
        type: "paragraph",
        text:
          "The concern is the unsupported reuse or exposure of Antigravity credentials and access mechanisms. Developers should use documented interfaces and supported integrations rather than copying authentication tokens into unrelated tools or wrapping a service's command-line access in an unsupported workflow."
      },
      {
        type: "heading",
        text: "The bigger issue: interoperability versus lock-in"
      },
      {
        type: "paragraph",
        text:
          "AI development environments are becoming platforms in their own right. They connect models, code editors, cloud services, agents, repositories and development workflows. That creates convenience, but it can also make it harder for users to move between providers."
      },
      {
        type: "paragraph",
        text:
          "Interoperability means that different tools can work together through supported interfaces. Lock-in happens when switching becomes difficult because a user depends on proprietary features, account systems, data formats or commercial arrangements."
      },
      {
        type: "paragraph",
        text:
          "The two are not opposites in every situation. A company can offer a well-integrated product while still supporting external models. Equally, a product can advertise flexibility while limiting important features to its own services."
      },
      {
        type: "heading",
        text: "A practical checklist for developers"
      },
      {
        type: "list",
        items: [
          "Check which models are supported and whether their capabilities differ inside the product.",
          "Review subscription costs, usage limits and any separate model charges.",
          "Understand whether prompts, code snippets or repository data are stored or used for service improvement.",
          "Use official integrations and documented authentication methods.",
          "Keep important code in repositories and formats that are not tied to one editor.",
          "Review product changes after an acquisition or rebrand before relying on new features in a production workflow."
        ]
      },
      {
        type: "heading",
        text: "What comes next?"
      },
      {
        type: "paragraph",
        text:
          "The transition from Cursor to Grok Build is part of a wider contest over the future of AI-assisted software development. Companies want to offer complete environments where models, agents and developer tools work together. Developers, meanwhile, want reliable tools, predictable costs and the freedom to choose the technology that suits their work."
      },
      {
        type: "paragraph",
        text:
          "The strongest products will need to balance integration with choice. A coding assistant should make development easier without forcing users to surrender control over their code, accounts or model preferences."
      },
      {
        type: "paragraph",
        text:
          "For now, the sensible response is neither to celebrate every rebrand nor to assume that platform restrictions signal the end of open choice. Developers should follow the actual product terms, test the tools they depend on and keep their work portable."
      }
    ],
    sources: [
      {
        label: "Cursor is now Grok Build",
        publisher: "Grok",
        url: "https://grok.com/news/cursor-is-now-grok-build",
        kind: "primary"
      },
      {
        label: "Cursor joins SpaceX",
        publisher: "Cursor",
        url: "https://prod.cursor.com/blog/joining-spacex",
        kind: "primary"
      },
      {
        label: "OpenAI and SpaceX agreement concerning Grok Build",
        publisher: "OpenAI",
        url: "https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/",
        kind: "primary"
      },
      {
        label: "Reporting on the OpenAI and SpaceX agreement",
        publisher: "Reuters",
        url: "https://www.reuters.com/business/media-telecom/openai-spacex-reach-deal-bring-openai-models-grok-build-2026-12-03/",
        kind: "independent"
      },
      {
        label: "Antigravity frequently asked questions and usage restrictions",
        publisher: "Google",
        url: "https://antigravity.google/docs/faq",
        kind: "policy"
      }
    ]
  }
];

export const getArticle = (slug: string): Article | undefined =>
  articles.find((article) => article.slug === slug);

export const getFeaturedArticles = (): Article[] =>
  articles.filter((article) => article.featured);
