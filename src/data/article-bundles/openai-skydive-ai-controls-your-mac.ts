
import type { Article } from "../articles";

const article: Article = {
  slug: "openai-skydive-ai-controls-your-mac",
  title: "OpenAI's Skydive: When AI Starts Using Your Computer",
  subtitle:
    "ChatGPT's new Mac feature can see what's on your screen and carry out tasks when you ask. It could make everyday computer work easier—but how much control should we give it?",
  category: "Artificial Intelligence",
  author: "VerityUnCode Editorial",
  published: "2026-12-15",
  updated: "2026-12-15",
  readingTime: "3 min read",
  featured: true,
  featuredLabel: "THE NEXT STEP IN AI",
  excerpt:
    "ChatGPT is moving beyond answering questions. OpenAI's Skydive can watch your Mac screen and interact with apps, raising new possibilities—and important questions—about privacy and control.",
  seoTitle:
    "OpenAI Skydive: ChatGPT Can Now Control Your Mac",
  seoDescription:
    "Discover OpenAI Skydive, a new ChatGPT feature that can see your Mac screen, click, type and carry out tasks, along with its privacy and safety limits.",
  image:
    "https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=1400&q=85",
  imageAlt:
    "A person working at a laptop in a modern workspace.",
  imageCredit: "Unsplash",
  imageCreditUrl: "https://unsplash.com/license",
  keyTakeaways: [
    "Skydive lets ChatGPT interact with a Mac through voice or typed instructions.",
    "It can see the screen, click buttons, type and move between applications.",
    "OpenAI reports faster performance, but real-world speed depends on the apps being used.",
    "The feature includes ways to interrupt it and safety checks for certain sensitive actions.",
    "At launch, access is limited to eligible paid users and Mac computers."
  ],
  body: ([
    {
      type: "paragraph",
      text:
        "Imagine asking your computer to organise a document, prepare an email or make changes in an app—and watching it do the work on your screen. That is the idea behind Skydive, a new feature announced by OpenAI on December 14."
    },
    {
      type: "paragraph",
      text:
        "It brings ChatGPT a step closer to becoming more than a tool that answers questions. It can now interact with your computer and perform certain tasks for you. But what does that actually mean for an ordinary user? And should we trust an AI system to operate our computer?"
    },
    {
      type: "image",
      src:
        "https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=1400&q=85",
      alt:
        "A person using a laptop at a desk.",
      caption:
        "AI tools are beginning to take a more active role in everyday computer work.",
      credit: "Unsplash",
      creditUrl: "https://unsplash.com/license"
    },
    {
      type: "heading",
      text: "From answering questions to doing the work"
    },
    {
      type: "paragraph",
      text:
        "Most people use ChatGPT by typing a question and reading its answer. Skydive takes this a step further. You can tell it what you want by speaking or typing. It can then look at your computer screen, click buttons, type text and move between applications."
    },
    {
      type: "paragraph",
      text:
        "For example, you might ask it to help format a document, organise information or guide you through an unfamiliar design tool. Instead of simply explaining the steps, Skydive can carry out some of them on your screen."
    },
    {
      type: "paragraph",
      text:
        "You can watch what it is doing and give further instructions while it works. You can also interrupt it or take control with your mouse."
    },
    {
      type: "heading",
      text: "Why is this different?"
    },
    {
      type: "paragraph",
      text:
        "Earlier computer-use tools often worked by taking a screenshot, analysing it, making a move and then taking another screenshot. Repeating this process could be slow."
    },
    {
      type: "paragraph",
      text:
        "OpenAI says Skydive uses a continuous live view of the computer screen, allowing it to respond more quickly as things happen."
    },
    {
      type: "paragraph",
      text:
        "The company reports that its response time is up to 17 times faster at the Default setting and 26 times faster at the Fastest setting than its existing computer-use system. In a separate desktop-task test, OpenAI says the average task took around two minutes instead of 11."
    },
    {
      type: "paragraph",
      text:
        "These are results reported by OpenAI, not a promise that every task will be completed at that speed. Apps and websites can still take time to load or respond."
    },
    {
      type: "heading",
      text: "What about privacy and safety?"
    },
    {
      type: "paragraph",
      text:
        "This is where the questions become important. Skydive can see what is on your screen, so users need to understand what they are allowing it to do."
    },
    {
      type: "paragraph",
      text:
        "OpenAI says screen images, video and microphone audio are not stored during use. However, if its safety systems flag a concern, it may retain a transcript, a text summary of the screen and a record of the actions taken."
    },
    {
      type: "paragraph",
      text:
        "The feature also includes ways to stop it. You can interrupt a session, and it pauses for review before certain sensitive actions, such as sending a message or permanently deleting files."
    },
    {
      type: "paragraph",
      text:
        "That is useful, but it does not mean users should leave an AI assistant unattended with important documents, accounts or private information."
    },
    {
      type: "image",
      src:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85",
      alt:
        "A digital cybersecurity illustration representing online privacy and security.",
      caption:
        "Giving AI access to your computer makes privacy and safety essential considerations.",
      credit: "Unsplash",
      creditUrl: "https://unsplash.com/license"
    },
    {
      type: "heading",
      text: "Who can use Skydive?"
    },
    {
      type: "paragraph",
      text:
        "At launch, Skydive is available through the ChatGPT desktop app on Mac for eligible Pro users outside the European Economic Area, the UK and Switzerland, and for Business Premium users globally. OpenAI says it is working on bringing it to Windows."
    },
    {
      type: "paragraph",
      text:
        "So this is not yet a feature available to everyone using ChatGPT."
    },
    {
      type: "heading",
      text: "The bigger change"
    },
    {
      type: "paragraph",
      text:
        "Skydive points towards a future in which we may not need to learn every button, menu or shortcut in a computer program. We could simply explain what we want, while an AI assistant handles some of the steps."
    },
    {
      type: "paragraph",
      text:
        "That could be especially helpful for people who find complicated software difficult to use. But speed alone is not enough. The real test will be whether these tools can work reliably, protect our information and keep people in control."
    },
    {
      type: "quote",
      text:
        "The interesting question is no longer only what AI can tell us. It is how much of our everyday computer work we are ready to let it do.",
      attribution: "VerityUnCode Editorial"
    }
  ] as any),
  sources: [
    {
      label: "Meet Skydive",
      publisher: "OpenAI",
      url: "https://openai.com/index/meet-skydive/",
      kind: "primary"
    },
    {
      label: "Using Skydive on your Mac",
      publisher: "OpenAI Help Center",
      url: "https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac",
      kind: "support"
    },
    {
      label: "Introducing Skydive: Safety assessment",
      publisher: "OpenAI Deployment Safety Hub",
      url: "https://deploymentsafety.openai.com/gpt-6-1-terra/introducing-skydive",
      kind: "research"
    },
    {
      label: "OpenAI's Skydive offers high-speed voice-controlled computer use",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/",
      kind: "independent"
    }
  ]
};

export default {
  slug: "openai-skydive-ai-controls-your-mac",
  editions: {
    en: article
  }
};
