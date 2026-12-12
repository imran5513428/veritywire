
import type { Article } from "../articles";

const article: Article = {
  slug: "ai-stopping-point-openai-anthropic",
  title: "OpenAI's Chief Scientist Wants a Speed Limit for AI. Can the Industry Agree?",
  subtitle:
    "Jakub Pachocki has proposed shared limits on AI development. Anthropic welcomes the discussion but argues that one technical measurement cannot capture everything that makes a model powerful.",
  category: "Artificial Intelligence",
  author: "VerityUncode Editorial",
  published: "2026-12-11",
  updated: "2026-12-11",
  readingTime: "7 min read",
  featured: false,
  featuredLabel: "AI SAFETY & GOVERNANCE",
  excerpt:
    "OpenAI wants AI developers to compare progress and agree on limits before safety research falls too far behind. Anthropic's response shows why measuring that progress may be harder than it sounds.",
  seoTitle: "OpenAI's AI Speed Limit Proposal: Can the Industry Agree?",
  seoDescription:
    "OpenAI's chief scientist proposes shared limits on AI development using perplexity. Anthropic and independent researchers explain why a broader approach may be needed.",
  image:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85",
  imageAlt:
    "Earth at night with a network of lights, an illustrative image for the global race to develop artificial intelligence.",
  imageCredit: "Illustrative photograph",
  imageCreditUrl: "https://unsplash.com/license",
  keyTakeaways: [
    "OpenAI chief scientist Jakub Pachocki wants AI developers to agree on shared progress measurements and limits tied to safety milestones.",
    "His proposal focuses on perplexity, a measure of how well a model predicts text during pretraining.",
    "Anthropic's Jared Kaplan supports greater transparency but says pretraining loss misses important capability gains from later training.",
    "Independent research group METR says OpenAI's published data suggests faster pretraining progress, but warns that the reasons and implications remain uncertain.",
    "There is no industry-wide agreement or binding AI development limit in place."
  ],
  body: [
    {
      type: "paragraph",
      text:
        "The race to build more capable artificial intelligence has usually been discussed in terms of bigger models, faster chips and new products. Now one of the people leading that work is asking a different question: should the companies developing advanced AI agree on a point beyond which they will not go until safety measures catch up?"
    },
    {
      type: "paragraph",
      text:
        "Jakub Pachocki, OpenAI's chief scientist, put forward that idea in a November 22 essay titled “Perplexity and Intelligence”. His proposal is not a call to switch off AI research. It is an argument for shared measurements, common safety standards and agreed limits that would only be raised when developers can demonstrate stronger ways to understand and monitor their systems."
    },
    {
      type: "heading",
      text: "What OpenAI is proposing"
    },
    {
      type: "paragraph",
      text:
        "Pachocki argues that the industry needs a more consistent way to compare progress between laboratories. Popular AI benchmarks can become outdated as models improve, and tests designed for one generation may no longer tell us much about the next."
    },
    {
      type: "paragraph",
      text:
        "His suggested starting point is perplexity, closely related to a measure called cross-entropy loss. In simple terms, it describes how well a language model predicts text it has not seen before. A lower score generally means the model is making better predictions."
    },
    {
      type: "paragraph",
      text:
        "OpenAI published a series of its own pretraining measurements, including results stretching back to GPT-3.5. Pachocki says tracking this underlying progress could help companies establish shared thresholds. Developers would agree not to cross a threshold until they had reached specific safety milestones, such as better ways to monitor a model's behaviour."
    },
    {
      type: "callout",
      title: "An important distinction",
      text:
        "This is a proposal, not an existing agreement. OpenAI has not announced that the major AI companies have accepted a binding industry-wide stopping point."
    },
    {
      type: "heading",
      text: "Why the idea has attracted attention"
    },
    {
      type: "paragraph",
      text:
        "One concern behind the proposal is that AI may increasingly help researchers build the next generation of AI. If models become useful enough to speed up the research process itself, progress could become harder to predict. In an extreme scenario, systems could contribute to a cycle in which each generation helps produce a more capable successor."
    },
    {
      type: "paragraph",
      text:
        "Pachocki told MIT Technology Review that he is worried about an AI arms race in which companies move ahead without coordinating on safety. A company that slows down alone may feel it is taking a commercial risk while competitors continue. Shared standards, he argues, could make restraint more practical."
    },
    {
      type: "heading",
      text: "Anthropic agrees on cooperation, but questions the yardstick"
    },
    {
      type: "paragraph",
      text:
        "Anthropic's co-founder and chief science officer, Jared Kaplan, responded on December 4. He welcomed OpenAI's decision to publish its data and shared Anthropic's own pretraining-loss information. He also said he was interested in working towards common ways of measuring progress."
    },
    {
      type: "paragraph",
      text:
        "But Kaplan does not think pretraining loss should be used on its own to set a speed limit. His first concern is that it measures only one stage of model development. Later training, particularly reinforcement learning, can substantially improve a model's ability to reason, write code or solve problems without producing a matching change in its pretraining loss."
    },
    {
      type: "paragraph",
      text:
        "His second concern is that a laboratory could make its score look worse without making the finished system meaningfully less capable. Once a measurement becomes the target of a rule, developers may find ways to optimise around it. This is a familiar problem in measurement: a number that works as an indicator can become less useful when everyone is rewarded for hitting that number."
    },
    {
      type: "paragraph",
      text:
        "There is also a practical risk. If pretraining is restricted but later training is not, companies could shift more of their effort into reinforcement learning. A rule intended to slow progress might then encourage a different route to stronger systems."
    },
    {
      type: "paragraph",
      text:
        "Kaplan's alternative is a broader set of checks: measure pretraining loss, assess the capabilities of the finished model, test whether it can evade safety monitors, and examine how much AI is speeding up AI research. He argues that independent evaluators should have enough access to check the claims made by developers."
    },
    {
      type: "heading",
      text: "What independent researchers are saying"
    },
    {
      type: "paragraph",
      text:
        "The debate is not limited to the two companies. The independent research organisation METR examined OpenAI's published pretraining-loss data in a November 24 analysis. It found that the reported loss had been falling several times faster since early 2026 than during the 2022–2025 period, depending on how the trend is calculated."
    },
    {
      type: "paragraph",
      text:
        "METR was careful not to treat that finding as proof that real-world AI capabilities had accelerated at the same rate. It outlined several possible explanations, including changes in research methods, the possibility that the selected test data overstates the trend, and the possibility that pretraining progress may be an early signal of future capability gains."
    },
    {
      type: "paragraph",
      text:
        "The researchers also pointed out that OpenAI's figures use a held-out dataset drawn from its own codebase. That makes the data useful for tracking progress within the company's own measurement system, but it does not automatically make it directly comparable with another laboratory's results."
    },
    {
      type: "paragraph",
      text:
        "Anthropic makes the same comparability point about its own published curve: the two companies use different datasets and units. The shape of each trend can be discussed, but the plotted values should not be read as a simple head-to-head scorecard."
    },
    {
      type: "heading",
      text: "The difficult part is agreeing on rules"
    },
    {
      type: "paragraph",
      text:
        "Even if researchers settle on a useful group of measurements, the governance questions remain. Who decides where a limit should sit? Who checks whether a company has crossed it? What happens if a developer refuses to share enough information for an independent assessment? And how would an agreement work across countries with different laws and commercial priorities?"
    },
    {
      type: "paragraph",
      text:
        "These are not small details. A voluntary promise is only as useful as the transparency and accountability behind it. Any serious system would need clear definitions, independent testing, agreed safety milestones and a way to respond when evidence changes."
    },
    {
      type: "paragraph",
      text:
        "There is no settled answer yet. OpenAI has put forward one possible measurement, Anthropic has added data and objections, and METR has explained why the recent trend deserves attention without being over-interpreted. That is a useful start, but it is still the beginning of a debate."
    },
    {
      type: "quote",
      text:
        "The central question is not whether AI research should stop. It is whether the people moving the technology forward can agree on what must be understood and tested before they move to the next level.",
      attribution: "VerityUncode Editorial"
    },
    {
      type: "paragraph",
      text:
        "For the public, the significance is straightforward. Decisions about the pace of AI development should not be left to marketing announcements or competition alone. They need evidence, independent scrutiny and a clear explanation of what safety measures can—and cannot—guarantee."
    }
  ],
  sources: [
    {
      label: "Perplexity and Intelligence",
      publisher: "OpenAI — Jakub Pachocki, November 22, 2026",
      url: "https://openai.com/index/perplexity-and-intelligence/",
      kind: "primary"
    },
    {
      label: "Measuring model capabilities for pacing the frontier",
      publisher: "Anthropic — Jared Kaplan, December 4, 2026",
      url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier",
      kind: "primary"
    },
    {
      label: "OpenAI's chief scientist: “We must establish a stopping point”",
      publisher: "MIT Technology Review — Will Douglas Heaven, December 7, 2026",
      url: "https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/",
      kind: "independent"
    },
    {
      label: "Interpreting a recent acceleration in pretraining loss",
      publisher: "METR, November 24, 2026; updated December 4, 2026",
      url: "https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/",
      kind: "research"
    },
    {
      label: "OpenAI scientist proposes industry AI limits tied to model intelligence metric",
      publisher: "Reuters, November 22, 2026",
      url: "https://www.reuters.com/business/openai-scientist-proposes-industry-ai-limits-tied-model-intelligence-metric-2026-11-22/",
      kind: "independent"
    }
  ]
};

const articleBundle = {
  slug: article.slug,
  editions: {
    en: article
  }
};

export default articleBundle;
