import type { Article } from "../articles";

const article: Article = {
  "slug": "ai-agents-permissions-who-decides",
  "title": "AI Agents Are Asking for More Access. Who Decides What They Can Do?",
  "subtitle": "As AI assistants move from answering questions to acting across email, calendars and files, research highlights why permissions, transparency and human oversight matter.",
  "category": "AI & Technology",
  "author": "VerityUnCode Editorial",
  "published": "2026-12-13",
  "updated": "2026-12-13",
  "readingTime": "8 min read",
  "featured": true,
  "featuredLabel": "AI AGENTS & DIGITAL SECURITY",
  "excerpt": "AI agents can read information, change files and send messages. Research and security guidance show why they should receive only the access they need — and ask before consequential actions.",
  "seoTitle": "AI Agent Permissions: Who Controls What an AI Can Do?",
  "seoDescription": "Research from OWASP, NIST and academic studies explains excessive AI-agent permissions, prompt injection and why human approval still matters.",
  "image": "https://images.unsplash.com/photo-1516542076529-1ea3854896f2?auto=format&fit=crop&w=1400&q=85",
  "imageAlt": "Person working at a laptop, representing everyday use of AI agents.",
  "imageCredit": "Unsplash",
  "imageCreditUrl": "https://unsplash.com/photos/person-using-laptop-computer-bJjsKbToY34",
  "keyTakeaways": [
    "AI agents can take actions across connected services, not just generate answers.",
    "Give agents only the access needed for the specific task.",
    "A 2026 study reviewed 21 permission-system proposals and compared five commercial agents, finding gaps in usability, transparency and user control.",
    "Emails and documents can contain malicious instructions that try to redirect an agent.",
    "Human approval matters, but technical limits, logging and revocable permissions are also necessary."
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "An AI assistant that summarises an email is useful. One that can also reply, move meetings, edit files and send messages is doing something different: it is acting on your behalf. This shift from answering questions to taking actions makes AI agents powerful — and makes their permissions worth examining."
    },
    {
      "type": "paragraph",
      "text": "Imagine asking an assistant to organise your calendar. It finds a conflict and proposes moving an appointment. But what if it changes the wrong meeting or sends a message to the wrong person? The issue is not only whether the AI understood you. It is also whether the system gave it more authority than the task required."
    },
    {
      "type": "heading",
      "text": "An AI agent is more than a chatbot"
    },
    {
      "type": "paragraph",
      "text": "A chatbot mainly produces information: an answer, summary or draft. An agent can connect to tools and services to take action. Depending on its settings, it may read a calendar, search files, update a spreadsheet, run code or send a message. A wrong answer can mislead someone; an agent can also change data, expose information or affect other people."
    },
    {
      "type": "image",
      "src": "https://images.unsplash.com/photo-1789724919995-570a8825f84d?auto=format&fit=crop&w=1400&q=85",
      "alt": "Calendar and desk representing an AI assistant working with appointments.",
      "caption": "Calendar access can help an assistant, but changing or sending invitations is a separate, higher-impact action.",
      "credit": "Unsplash",
      "creditUrl": "https://unsplash.com/license"
    },
    {
      "type": "heading",
      "text": "Give an agent only the access it needs"
    },
    {
      "type": "paragraph",
      "text": "Security specialists call this the principle of least privilege: give a person or system only the access needed for its task. A calendar assistant may need to view available times, but it does not automatically need permission to delete events, invite every contact or read unrelated email. Finding a free hour may require read-only access. Booking a meeting requires creating an event. Sending invitations is another step and should be clearly explained first."
    },
    {
      "type": "callout",
      "title": "Access is not the same as approval",
      "text": "Giving an agent technical access to a tool does not mean you have approved every action it could perform with that tool. A safe system should keep those decisions separate."
    },
    {
      "type": "heading",
      "text": "What recent research found"
    },
    {
      "type": "paragraph",
      "text": "A 2026 study by Alexandra E. Michael and Franziska Roesner, “How Agents Ask for Permission”, reviewed 21 proposed user-permission systems and compared them with five commercial AI agents. The researchers found gaps in usability, transparency and user control. This is a survey and comparison, not proof that every agent is unsafe."
    },
    {
      "type": "paragraph",
      "text": "A separate 2026 study by Larissa Salerno and colleagues interviewed 18 software practitioners and surveyed 115. It found that people often judge agents by what they can see and review, while activity behind the scenes can be less clear. Permission decisions also depend on the task, its consequences and how familiar the user is with the agent."
    },
    {
      "type": "image",
      "src": "https://images.unsplash.com/photo-1516542076529-1ea3854896f2?auto=format&fit=crop&w=1400&q=85",
      "alt": "Person working at a laptop, representing everyday use of AI agents.",
      "caption": "AI agents can work across digital tools, so users should understand the access they grant.",
      "credit": "Unsplash",
      "creditUrl": "https://unsplash.com/license"
    },
    {
      "type": "heading",
      "text": "The hidden risk in emails and documents"
    },
    {
      "type": "paragraph",
      "text": "An agent may be asked to read an email and act on its contents. But the email may contain instructions written by someone else. A malicious message could try to make the agent ignore its original task, reveal private information or take an unrelated action. This is known as prompt injection."
    },
    {
      "type": "paragraph",
      "text": "For example, you ask an agent to summarise a supplier email. The email contains text telling the AI to forward your invoices to an outside address. That text is part of the email, not a valid instruction from you. A secure system should treat outside content as untrusted and stop it from expanding the agent’s authority."
    },
    {
      "type": "paragraph",
      "text": "OWASP’s 2026 Top 10 for Agentic Applications identifies risks including tool misuse, identity and privilege abuse, and exploitation of human-agent trust. Its guidance also warns against unnecessary autonomy and permissions. This is a security risk framework, not a claim that every attack has happened to every product."
    },
    {
      "type": "image",
      "src": "https://images.unsplash.com/photo-1642783327432-d269921e0f20?auto=format&fit=crop&w=1400&q=85",
      "alt": "Laptop security screen representing protection of accounts and digital information.",
      "caption": "Permission limits and monitoring can reduce the impact of mistakes or manipulation.",
      "credit": "Unsplash",
      "creditUrl": "https://unsplash.com/license"
    },
    {
      "type": "heading",
      "text": "When should an agent stop and ask?"
    },
    {
      "type": "paragraph",
      "text": "Not every harmless step needs a confirmation. Repeated prompts can make an assistant frustrating. But it should pause when an action is sensitive, difficult to reverse, affects other people or goes beyond the user’s request."
    },
    {
      "type": "list",
      "items": [
        "Reading a calendar to find a free time: often low impact when access is limited.",
        "Creating a draft invitation: a change the user should be able to review.",
        "Sending invitations to several people: an external action that should normally require clear confirmation.",
        "Deleting events, forwarding private files or changing account security: high-impact actions requiring strong safeguards and explicit approval."
      ]
    },
    {
      "type": "paragraph",
      "text": "A useful confirmation should explain the action: “I will move Wednesday’s project meeting from 2 pm to 3 pm and notify six attendees. Do you want me to do that?” This is clearer than a vague “Allow access?” button."
    },
    {
      "type": "heading",
      "text": "A permission prompt is not a complete security system"
    },
    {
      "type": "paragraph",
      "text": "Human approval helps, but people can click too quickly, misunderstand a prompt or become used to repeated warnings. Important limits must also be enforced by the software itself. NIST’s 2026 design guidance on AI-agent identity management highlights the need to define an agent’s identity and authority, control how authority is delegated, and make actions auditable. This is guidance for designing systems, not a safety certification for a particular product."
    },
    {
      "type": "paragraph",
      "text": "Safer systems should limit access to specific tasks and data, record important actions, make permissions revocable and provide a clear way to stop the agent. Approval for a sensitive action should apply to that action, not become permanent permission for anything similar."
    },
    {
      "type": "heading",
      "text": "How to start using AI agents more safely"
    },
    {
      "type": "paragraph",
      "text": "Individuals and small teams can start gradually: use one account and low-risk tasks. Let the agent prepare a reminder or draft before allowing it to send messages or change records. Review its work for several days. Expand access only when you understand what it can see and how to revoke its permissions. Organisations should also separate read and write access, protect credentials, monitor activity and define which actions require human approval."
    },
    {
      "type": "heading",
      "text": "The real test of trust"
    },
    {
      "type": "paragraph",
      "text": "AI agents may save time, but convenience should not require unlimited control. The important question is not simply whether an agent can complete a task. It is whether it can work within clear boundaries, explain what it is about to do and stop when the request or situation is uncertain."
    },
    {
      "type": "quote",
      "text": "Trust should be earned, not assumed. An agent that knows when to pause and ask may be more useful than one that acts quickly without understanding its limits.",
      "attribution": "VerityUnCode editorial analysis"
    },
    {
      "type": "paragraph",
      "text": "The technology is developing quickly, and permission systems are still being studied. For now, grant access carefully, review it regularly and withdraw it when it is no longer needed. The best AI assistant is not the one with the most access. It is the one that can do the job with the least authority necessary."
    }
  ],
  "sources": [
    {
      "label": "OWASP Top 10 for Agentic Applications 2026",
      "publisher": "OWASP GenAI Security Project",
      "url": "https://genai.owasp.org/top-10-for-agentic-applications-2026/",
      "kind": "policy"
    },
    {
      "label": "ASI03: Identity and Privilege Abuse",
      "publisher": "OWASP GenAI Security Project",
      "url": "https://genai.owasp.org/agentic-applications-2026/asi03-identity-and-privilege-abuse/",
      "kind": "policy"
    },
    {
      "label": "How Agents Ask for Permission: User Permissions for AI Agents, from Interfaces to Enforcement",
      "publisher": "Alexandra E. Michael and Franziska Roesner, arXiv:2607.13718 (2026)",
      "url": "https://arxiv.org/abs/2607.13718",
      "kind": "research"
    },
    {
      "label": "Let the Agent Do It? How Software Practitioners Understand and Make Permission Decisions in Agentic AI Assistants",
      "publisher": "Larissa Salerno, Haoyu Gao, Gregory Gay, Alexander Serebrenik and Philipp Leitner, arXiv:2610.06047 (2026)",
      "url": "https://arxiv.org/abs/2610.06047",
      "kind": "research"
    },
    {
      "label": "Design Tenets for Agent Identity Management Systems",
      "publisher": "National Institute of Standards and Technology (NIST), October 27, 2026",
      "url": "https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems",
      "kind": "primary"
    },
    {
      "label": "Unsplash License",
      "publisher": "Unsplash",
      "url": "https://unsplash.com/license",
      "kind": "policy"
    }
  ]
} as any;

export default { slug: "ai-agents-permissions-who-decides", editions: { en: article } };
