/* ============================================================
   Portfolio data — the single source of truth for MUHIB.OS
   Edit this file to make the OS your own.
   ============================================================ */

export const profile = {
  name: "Muhib",
  handle: "muhib",
  os: "MUHIB.OS",
  role: "Senior Full-Stack & AI Product Engineer",
  title: "Senior Full-Stack & AI Product Engineer",
  // Cycled through by the hero typewriter.
  roles: [
    "Senior Full-Stack Engineer",
    "AI Product Engineer",
    "Founder of Vyspero",
    "React · Node.js · NestJS",
  ],
  tagline:
    "7+ years shipping SaaS and enterprise web apps in React, Next.js, Node.js and NestJS. Principal Software Engineer at NorthBay Solutions, and founder of Vyspero, a live AI support agent for Shopify stores.",
  location: "Lahore, Pakistan · open to remote",
  email: "muhib.bakar@gmail.com",
  resume: "/resume.pdf",
  availability: "Open to senior, staff & founding engineer roles",
  yearsExperience: 7,
  shipped: 15,
  bootLines: [
    "Full-Stack Engineering",
    "AI Products",
    "SaaS Architecture",
    "Production Deploys",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/bakar-dev", handle: "@bakar-dev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bakardev", handle: "/in/bakardev" },
    { label: "X", href: "https://x.com/bakardev", handle: "@bakardev" },
    { label: "Email", href: "mailto:muhib.bakar@gmail.com", handle: "muhib.bakar@gmail.com" },
  ],
} as const;

/* ---------------------------------------------------------- */
/* Career timeline                                            */
/* ---------------------------------------------------------- */

export type TimelineNode = {
  id: string;
  year: string;
  range: string;
  title: string;
  org: string;
  summary: string;
  stack: string[];
  metrics: { label: string; value: number; suffix?: string; prefix?: string }[];
  highlights: string[];
};

export const timeline: TimelineNode[] = [
  {
    id: "frontend",
    year: "2017",
    range: "2017 — 2021",
    title: "Web & Frontend Developer",
    org: "Async Soft Tech · B4U Soft · freelance",
    summary:
      "Started with customer-facing websites and custom WordPress themes, then moved into React: building and maintaining web applications and shared UI components at B4U Soft, alongside freelance WordPress work for agencies, law firms and nonprofits.",
    stack: ["React", "JavaScript", "WordPress", "PHP", "CSS"],
    metrics: [
      { label: "Projects", value: 18, suffix: "+" },
      { label: "Years", value: 4 },
    ],
    highlights: [
      "Built and maintained React web apps and a shared component set at B4U Soft.",
      "Refactored a legacy frontend for performance and maintainability.",
      "Delivered custom WordPress themes for TechnoTweak, Bend Law Group and Love Beyond Autism.",
    ],
  },
  {
    id: "fiverivers",
    year: "2021",
    range: "2021 — 2022",
    title: "Senior Software Engineer",
    org: "FiveRivers Technologies",
    summary:
      "Built React and TypeScript applications for international clients, including work for SparkCognition (USA). Owned requirements with clients and wrote the project plans.",
    stack: ["React", "TypeScript", "Redux Toolkit", "Node.js", "Dashboards"],
    metrics: [
      { label: "Users served", value: 60, suffix: "k+" },
      { label: "Uptime", value: 99, suffix: ".9%" },
    ],
    highlights: [
      "Delivered enterprise dashboards and analytics used by 60,000+ users.",
      "Gathered requirements directly with clients and planned delivery.",
    ],
  },
  {
    id: "northbay",
    year: "2022",
    range: "2022 — Now",
    title: "Principal Software Engineer",
    org: "NorthBay Solutions · Intelligize (LexisNexis)",
    summary:
      "Leading frontend product work on Intelligize+ AI: an AI chatbot with streaming, cited answers, AI-assisted search and smart filters, and virtualized grids over millions of SEC filings. Also delivered KPI and production dashboards for PepsiCo.",
    stack: ["React", "TypeScript", "AI Integrations", "Virtualized UI", "Highcharts"],
    metrics: [
      { label: "Am Law 100 using it", value: 87, suffix: "%" },
      { label: "Big Four using it", value: 100, suffix: "%" },
    ],
    highlights: [
      "Shipped the AI chatbot, automatic search and smart-filter experiences.",
      "Virtualized huge result sets and comparison matrices so they scroll smoothly.",
      "Set frontend architecture, reviewed code and planned releases.",
    ],
  },
  {
    id: "vyspero",
    year: "2026",
    range: "2026 — Now",
    title: "Founder & Sole Engineer",
    org: "Vyspero · AI support agent for Shopify",
    summary:
      "Designed, built and run a production AI product on my own: crawler and vector knowledge base, a streaming agent with tool calling, an embeddable chat widget, Shopify order lookup, live human takeover and WhatsApp order confirmation. Live with its first paying merchant.",
    stack: ["NestJS", "PostgreSQL", "pgvector", "LLM tool calling", "React", "Docker"],
    metrics: [
      { label: "Automated tests", value: 435 },
      { label: "Widget, gzipped", value: 14, suffix: " kB" },
    ],
    highlights: [
      "From empty repo to paying customer in about two months.",
      "Answers are grounded in the store's own data, with guardrails enforced in code.",
      "Deployed with Docker Compose and Caddy on a Hetzner server, with nightly backups.",
    ],
  },
];

/* ---------------------------------------------------------- */
/* Skills galaxy                                              */
/* ---------------------------------------------------------- */

export type Skill = {
  id: string;
  label: string;
  group: "AI" | "Frontend" | "Backend" | "Infra";
  level: number; // 0..1 — affects node size
  projects: string[]; // project ids using this skill
};

export const skills: Skill[] = [
  // Frontend
  { id: "react", label: "React", group: "Frontend", level: 0.97, projects: ["vyspero", "intelligize", "wxw", "visalay", "yellowschool", "mountaintop"] },
  { id: "typescript", label: "TypeScript", group: "Frontend", level: 0.96, projects: ["vyspero", "proofvault", "intelligize", "mountaintop", "yellowschool", "visalay", "wxw"] },
  { id: "nextjs", label: "Next.js", group: "Frontend", level: 0.9, projects: ["proofvault"] },
  { id: "tailwind", label: "Tailwind", group: "Frontend", level: 0.9, projects: ["visalay", "yellowschool", "wxw"] },
  { id: "widget", label: "Embeddable widgets", group: "Frontend", level: 0.86, projects: ["vyspero"] },
  { id: "virtualized", label: "Virtualized UI", group: "Frontend", level: 0.9, projects: ["intelligize"] },
  { id: "perf", label: "Web Performance", group: "Frontend", level: 0.9, projects: ["intelligize", "mountaintop", "vyspero"] },
  { id: "dataviz", label: "Data Viz", group: "Frontend", level: 0.86, projects: ["mountaintop", "intelligize"] },
  { id: "scheduling", label: "Scheduling / Calendar", group: "Frontend", level: 0.85, projects: ["yellowschool", "wxw"] },
  { id: "wordpress", label: "WordPress", group: "Frontend", level: 0.8, projects: ["technotweak", "lovebeyondautism", "bendlawgroup"] },
  // Backend
  { id: "node", label: "Node.js", group: "Backend", level: 0.93, projects: ["vyspero", "proofvault", "visalay", "wxw"] },
  { id: "nestjs", label: "NestJS", group: "Backend", level: 0.9, projects: ["vyspero", "wxw"] },
  { id: "postgres", label: "PostgreSQL", group: "Backend", level: 0.9, projects: ["vyspero", "proofvault", "visalay", "wxw"] },
  { id: "prisma", label: "Prisma", group: "Backend", level: 0.86, projects: ["vyspero", "visalay"] },
  { id: "redis", label: "Redis / BullMQ", group: "Backend", level: 0.82, projects: ["visalay", "wxw"] },
  { id: "realtime", label: "SSE / WebSockets", group: "Backend", level: 0.86, projects: ["vyspero", "wxw", "visalay"] },
  { id: "rest", label: "REST APIs", group: "Backend", level: 0.92, projects: ["vyspero", "intelligize", "visalay", "wxw"] },
  { id: "php", label: "PHP", group: "Backend", level: 0.7, projects: ["technotweak", "lovebeyondautism", "bendlawgroup"] },
  // AI
  { id: "rag", label: "RAG / pgvector", group: "AI", level: 0.92, projects: ["vyspero", "proofvault"] },
  { id: "tools", label: "LLM tool calling", group: "AI", level: 0.9, projects: ["vyspero"] },
  { id: "streaming", label: "Streaming chat", group: "AI", level: 0.9, projects: ["vyspero", "intelligize"] },
  { id: "guardrails", label: "AI guardrails", group: "AI", level: 0.86, projects: ["vyspero", "proofvault"] },
  { id: "aisearch", label: "AI Search & Filters", group: "AI", level: 0.88, projects: ["intelligize"] },
  { id: "ocr", label: "Document OCR", group: "AI", level: 0.82, projects: ["visalay"] },
  // Infra
  { id: "docker", label: "Docker / Caddy", group: "Infra", level: 0.88, projects: ["vyspero", "visalay"] },
  { id: "shopify", label: "Shopify API", group: "Infra", level: 0.84, projects: ["vyspero"] },
  { id: "whatsapp", label: "WhatsApp API", group: "Infra", level: 0.78, projects: ["vyspero"] },
  { id: "stripe", label: "Stripe / Payments", group: "Infra", level: 0.85, projects: ["wxw"] },
  { id: "maps", label: "Maps / PostGIS", group: "Infra", level: 0.82, projects: ["wxw"] },
  { id: "ci", label: "GitHub Actions", group: "Infra", level: 0.82, projects: ["proofvault"] },
  { id: "aws", label: "AWS", group: "Infra", level: 0.78, projects: ["intelligize", "wxw"] },
];

export const skillGroupColor: Record<Skill["group"], string> = {
  AI: "#56e1c7",
  Frontend: "#6d8bff",
  Backend: "#b07bff",
  Infra: "#ffb86b",
};

/* ---------------------------------------------------------- */
/* Projects — mission cards + case studies                    */
/* ---------------------------------------------------------- */

export type Project = {
  id: string;
  code: string; // MISSION 01
  name: string;
  tagline: string;
  status: "COMPLETED" | "ACTIVE" | "SCALING";
  year: string;
  accent: string;
  role: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  overview: string;
  problem: string;
  architecture: string[];
  decisions: { title: string; body: string }[];
  challenges: { title: string; body: string }[];
  results: string[];
  /** Public link, if any (used by the card + modal CTA). */
  url?: string;
  /** Live screenshot URL OR a local path like /projects/wxw.png.
      Leave undefined to fall back to the generated gradient. */
  shot?: string;
  links?: { label: string; href: string }[];
};

/**
 * Case studies grounded in each product's public site + Muhib's own account
 * of his contributions. Drop real screenshots at /public/projects/<id>.png and
 * point `shot` at them to replace the live previews where needed.
 */
export const projects: Project[] = [
  {
    id: "vyspero",
    code: "MISSION 01",
    name: "Vyspero",
    tagline: "AI customer-support agent for Shopify stores — built, shipped and run solo",
    status: "SCALING",
    year: "2026 — Now",
    accent: "#56e1c7",
    role: "Founder & sole engineer",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "pgvector", "LLM tool calling", "React", "Docker", "Caddy"],
    url: "https://vyspero.com",
    shot: "/projects/vyspero.png",
    metrics: [
      { label: "Status", value: "Live, paying" },
      { label: "Widget", value: "14 kB gz" },
      { label: "Tests", value: "435" },
    ],
    overview:
      "Vyspero gives a Shopify store an AI support agent with one script tag. It reads the store's public products, policies and FAQ pages into a vector knowledge base, answers shoppers in their own language, looks up orders securely and hands the conversation to a person when it does not know. I designed, built and operate all of it: the crawler, the agent, the widget, the owner panel, WhatsApp order confirmation and the Hetzner deployment.",
    problem:
      "Small Shopify merchants complain that existing chat apps cap conversations, hallucinate answers, loop customers through bots with no human, and cover the mobile add-to-cart bar. The agent had to answer only from the store's own data, say \"I don't know\" instead of guessing, and fit into any theme.",
    architecture: [
      "Crawler: products.json paging, policy and FAQ pages, robots.txt, SSRF checks on every redirect; unchanged content skipped by hash",
      "Knowledge base in PostgreSQL + pgvector, every query scoped by store id",
      "Retrieval-first agent loop with tool calling (search, order status, human handoff) and Server-Sent Events streaming",
      "Model fallback chain across OpenAI, Gemini and Groq, with token usage and cost tracked per reply",
      "Dependency-free TypeScript widget in Shadow DOM: product cards, Shopify \"Buy now\" links, page awareness",
      "Owner panel: conversations, live takeover with typing and read receipts, taught answers, weekly summary email",
      "WhatsApp cash-on-delivery confirmation via per-store Shopify OAuth apps; secrets encrypted with AES-256-GCM",
      "Docker Compose + Caddy (automatic HTTPS) on Hetzner, nightly database backups",
    ],
    decisions: [
      {
        title: "Guardrails in code, not only in the prompt",
        body: "The store id is bound on the server, links that are not in the store's data are stripped from replies (even mid-stream, word by word), and the handoff flag is only set when a record really exists.",
      },
      {
        title: "Retrieval first, tools second",
        body: "Every message is searched against the store before the model is called, so answers are grounded even when a model forgets to call its search tool. The tool stays available for follow-up searches.",
      },
      {
        title: "Order verification the model cannot bypass",
        body: "Shopify is searched by order number only; the number and the email are then compared in our code. A wrong number and a wrong email get the same reply, failed attempts are rate limited, and only safe fields are ever fetched.",
      },
      {
        title: "Boring infrastructure",
        body: "One NestJS process, Postgres, polling instead of WebSockets for live chat, Docker Compose on one server. Cheap to run and easy to reason about at this stage.",
      },
    ],
    challenges: [
      {
        title: "Fast replies on free-tier models",
        body: "Free tiers fail with quota and overload errors. A fallback chain with a time budget, streaming and a paced typewriter keep replies quick and readable.",
      },
      {
        title: "A widget that never breaks the store",
        body: "Shadow DOM isolation, a plain-ASCII bundle (some stores serve non-UTF-8 pages), configurable offsets for sticky add-to-cart bars, and keyboard and screen-reader support.",
      },
      {
        title: "Tenant isolation everywhere",
        body: "Chat, knowledge search, the owner panel and order lookups are all scoped by store, with end-to-end tests that try to read another store's data.",
      },
    ],
    results: [
      "Live at vyspero.com with its first paying merchant.",
      "From empty repository to paying customer in about two months, built alone.",
      "435 automated tests covering search scoping, order verification and guardrails.",
    ],
    links: [{ label: "Visit Vyspero", href: "https://vyspero.com" }],
  },
  {
    id: "intelligize",
    code: "MISSION 02",
    name: "Intelligize+ AI",
    tagline: "AI legal & SEC-filings research — chatbot, smart search & analytics",
    status: "ACTIVE",
    year: "2022 — Now",
    accent: "#6d8bff",
    role: "Principal Software Engineer (frontend lead) · NorthBay Solutions for Intelligize, a LexisNexis company",
    stack: ["React", "TypeScript", "AI Integrations", "Virtualized UI", "Web Performance", "Analytics"],
    url: "https://apps.intelligize.com",
    shot: "/projects/intelligize.png",
    metrics: [
      { label: "Am Law 100", value: "87%" },
      { label: "Big Four", value: "100%" },
      { label: "UI", value: "Virtualized" },
    ],
    overview:
      "Intelligize+ AI consolidates SEC filings, regulatory guidance and accounting standards into one searchable platform with 'Protégé' conversational AI. I lead frontend product work: the AI chatbot interface, AI-assisted automatic search and smart filters, virtualized lists for massive result sets, performance tuning of large data matrices, and the analytics views that compliance, legal and accounting teams use daily.",
    problem:
      "Users work over enormous filing datasets and dense data tables. They don't just need an answer — they need to explore millions of records fast, with AI assistance, in a UI that never stalls.",
    architecture: [
      "AI chatbot UI with streaming responses and inline, citable sources",
      "AI-assisted automatic search + smart, faceted filters wired into one context",
      "Virtualized (windowed) lists & grids rendering tens of thousands of filings smoothly",
      "Performance-tuned data matrices — memoization, windowing and lazy loading",
      "Interactive analytics dashboards over the filing corpus",
    ],
    decisions: [
      {
        title: "Virtualize everything large",
        body: "Filing result sets and comparison matrices are huge. Windowed rendering keeps scrolling and interaction at 60fps no matter how many rows or columns are in play.",
      },
      {
        title: "AI in the flow, not in a sidebar",
        body: "Search, filters and the chatbot share one context so the AI augments the research the user is already doing — rather than being a disconnected box.",
      },
      {
        title: "Perceived performance first",
        body: "Debounced AI search, optimistic UI and skeleton states keep the experience feeling instant even when the work behind it is heavy.",
      },
    ],
    challenges: [
      {
        title: "Rendering at scale without jank",
        body: "Tens of thousands of rows and wide data matrices will kill a naïve React tree. Virtualization plus careful memoization and render-budgeting were what made it usable.",
      },
      {
        title: "Streaming, trustworthy chat UI",
        body: "Rendering tokens progressively while attaching verifiable citations — and keeping the layout stable as content streams in — was a core frontend problem.",
      },
    ],
    results: [
      "Serves a platform used by ~87% of Am Law 100 firms and all Big Four accounting firms.",
      "Made dense, large-scale filing data fast and explorable on the frontend.",
      "AI chatbot, automatic search and smart filters that augment expert research in-flow.",
    ],
    links: [{ label: "Visit Intelligize", href: "https://www.intelligize.com" }],
  },
  {
    id: "wxw",
    code: "MISSION 03",
    name: "Delivery Delight",
    tagline: "On-demand delivery — maps, ordering, payments & scheduling",
    status: "SCALING",
    year: "2024",
    accent: "#56e1c7",
    role: "Full-Stack Engineer (NestJS · React)",
    stack: ["NestJS", "React", "Node.js", "PostgreSQL", "Google Maps", "Stripe"],
    url: "https://app.wxwdelivery.com",
    // Falls back to the branded gradient until you add /public/projects/wxw.png
    shot: "/projects/wxw.png",
    metrics: [
      { label: "Role", value: "Full-Stack" },
      { label: "Stack", value: "NestJS · React" },
      { label: "Maps", value: "Live routing" },
    ],
    overview:
      "Delivery Delight is an on-demand delivery platform. I built it across the stack — a NestJS backend and a React frontend — covering Google Maps for discovery and routing, the full ordering flow, payments, transactional mailing, order scheduling and analytics for operators.",
    problem:
      "A delivery product is a web of moving parts — location, ordering, payments, notifications and timing — that all have to feel like one smooth, reliable experience for customers and operators alike.",
    architecture: [
      "NestJS backend: modular services for orders, payments, scheduling and notifications",
      "React frontend with Google Maps for discovery, addresses and live routing",
      "Ordering flow end-to-end, with online payments",
      "Scheduled / future orders with reliable background processing",
      "Transactional mailing for order lifecycle + analytics dashboards for operators",
    ],
    decisions: [
      {
        title: "Modular NestJS backend",
        body: "Orders, payments, mailing and scheduling each became their own module — clear boundaries that kept a feature-dense backend maintainable as it grew.",
      },
      {
        title: "Maps as a first-class surface",
        body: "Discovery, address entry and live routing all run on Google Maps, so location is woven through the product rather than bolted on.",
      },
      {
        title: "Scheduling as real infrastructure",
        body: "‘Order for later’ means durable scheduled jobs and notifications — built to fire reliably, not as a fragile cron afterthought.",
      },
    ],
    challenges: [
      {
        title: "Many moving parts, one smooth flow",
        body: "Maps, ordering, payments, mailing and scheduling each have failure modes. The work was making them compose into one dependable experience.",
      },
      {
        title: "Payments + scheduled orders",
        body: "Coordinating payment state with orders that execute in the future took careful handling of timing, retries and edge cases.",
      },
    ],
    results: [
      "Shipped a full delivery platform end-to-end — backend and UI.",
      "Maps, ordering, payments, mailing, scheduling and analytics in one product.",
    ],
    links: [{ label: "Visit Delivery Delight", href: "https://wxwdelivery.com" }],
  },
  {
    id: "proofvault",
    code: "MISSION 04",
    name: "ProofVault AI",
    tagline: "Multi-tenant document Q&A where authorization is part of retrieval",
    status: "ACTIVE",
    year: "2026",
    accent: "#b07bff",
    role: "Solo build · open source",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "pgvector", "RAG", "GitHub Actions"],
    url: "https://github.com/bakar-dev/proofvault",
    metrics: [
      { label: "Type", value: "Open source" },
      { label: "Focus", value: "Secure RAG" },
      { label: "CI", value: "GitHub Actions" },
    ],
    overview:
      "ProofVault is a document intelligence workspace: an organization uploads private PDF and DOCX files, they are processed into page-aligned, embedded chunks, and users ask questions that are answered only from documents they are allowed to see, with every claim pointing back to its page.",
    problem:
      "Most \"chat with your PDF\" systems retrieve first and filter permissions afterwards, which can leak a forbidden passage into the model's context. In a multi-tenant product that is a data breach.",
    architecture: [
      "Authentication and session security built first, before any document handling",
      "Multi-tenancy with an isolation invariant tested in CI",
      "Authorization applied inside the retrieval query, not after it",
      "Page-aligned chunks so every answer cites a specific page",
    ],
    decisions: [
      {
        title: "Authorization inside retrieval",
        body: "The vector query itself only sees chunks the user may read, so no amount of prompt manipulation can surface another tenant's text.",
      },
      {
        title: "Built in phases with CI from day one",
        body: "Security foundations (auth, sessions, tenancy) are finished and tested before the AI features are layered on.",
      },
    ],
    challenges: [
      {
        title: "Proving isolation",
        body: "Tenant isolation is an invariant with its own tests, not a convention, so a regression fails the build.",
      },
    ],
    results: [
      "Authentication, sessions and multi-tenant isolation complete, with CI green.",
      "Upload, processing pipeline and cited answers are the next phases.",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/bakar-dev/proofvault" }],
  },
  {
    id: "mountaintop",
    code: "MISSION 05",
    name: "PepsiCo · MountainTop",
    tagline: "Production insights, KPI & analytics dashboards for PepsiCo",
    status: "COMPLETED",
    year: "2022",
    accent: "#8aa2ff",
    role: "Frontend Developer (TypeScript) · MountainTop Technologies",
    stack: ["React", "TypeScript", "Data Viz", "Analytics", "Dashboards"],
    // Falls back to the branded gradient until you add /public/projects/mountaintop.png
    shot: "/projects/mountaintop.png",
    metrics: [
      { label: "Client", value: "PepsiCo" },
      { label: "Focus", value: "KPIs · Analytics" },
      { label: "Role", value: "Frontend" },
    ],
    overview:
      "At MountainTop Technologies I worked as a frontend developer (TypeScript) on PepsiCo's products — building the interfaces for production insights, data-production KPIs and analytics. The job was turning large operational datasets into clear, fast, decision-ready dashboards.",
    problem:
      "Operational and production data is only valuable if the people running the business can read it at a glance. PepsiCo's teams needed insight surfaces that made KPIs and production analytics immediately legible.",
    architecture: [
      "React + TypeScript front end for production-insights and KPI dashboards",
      "Data-visualization components for production and operational metrics",
      "Filtering, drill-down and comparison across KPI views",
      "Performance-minded rendering for large analytics datasets",
    ],
    decisions: [
      {
        title: "KPIs that read at a glance",
        body: "Dashboards were designed so the headline number lands first and the detail is one interaction away — clarity over density.",
      },
      {
        title: "Strict typing for data-heavy UI",
        body: "TypeScript across the analytics layer caught whole classes of data-shape bugs before they ever reached a chart.",
      },
    ],
    challenges: [
      {
        title: "Making big data legible",
        body: "Production analytics can overwhelm. The challenge was distilling large datasets into views that drive decisions without burying them.",
      },
    ],
    results: [
      "Delivered production-insights, KPI and analytics dashboards used on PepsiCo's products.",
      "Turned large operational datasets into clear, decision-ready interfaces.",
    ],
  },
  {
    id: "visalay",
    code: "MISSION 06",
    name: "Visalay",
    tagline: "Visa platform with AI document OCR — built end to end",
    status: "COMPLETED",
    year: "2023",
    accent: "#ffb86b",
    role: "Full-Stack Engineer (Node.js · React) — solo build",
    stack: ["React", "Node.js", "PostgreSQL", "AI Integrations", "Document OCR", "Tailwind"],
    url: "https://visalay.pk",
    metrics: [
      { label: "Role", value: "Solo full-stack" },
      { label: "AI", value: "Document OCR" },
      { label: "Region", value: "Pakistan" },
    ],
    overview:
      "Visalay is a Pakistan-based visa & immigration platform I built entirely on my own — Node.js backend and React frontend — including AI integrations with document OCR that read applicants' documents to auto-fill and validate their applications.",
    problem:
      "Visa applications are document-heavy and error-prone. Applicants re-type details off passports and papers by hand, and a single mistake can derail a submission.",
    architecture: [
      "React frontend with a guided, multi-step application flow",
      "Node.js backend owning data, validation and the application lifecycle",
      "AI document OCR: extract fields from uploaded documents to auto-fill forms",
      "Validation that cross-checks OCR output against entered data",
      "PostgreSQL data layer with application status tracking",
    ],
    decisions: [
      {
        title: "OCR to kill manual data entry",
        body: "Instead of making applicants transcribe documents, OCR reads them and pre-fills the form — fewer errors, far less friction on the most painful step.",
      },
      {
        title: "Owned the full stack",
        body: "Building both backend and frontend meant the data model, the API and the UX could be designed as one coherent system, end to end.",
      },
      {
        title: "Guided flows over blank forms",
        body: "For high-stakes, unfamiliar paperwork, a validated step-by-step flow beats a long form — the product reduces ambiguity at every step.",
      },
    ],
    challenges: [
      {
        title: "Reliable OCR on messy documents",
        body: "Real-world scans and photos are noisy. Extracting trustworthy fields and gracefully handling low-confidence reads was the core AI problem.",
      },
      {
        title: "Clarity in a high-stakes domain",
        body: "Immigration is stressful and error-intolerant — the UX had to surface exactly what's needed and catch mistakes before submission.",
      },
    ],
    results: [
      "Shipped a complete visa platform solo — backend, frontend and AI OCR.",
      "OCR-powered auto-fill cut manual data entry and reduced application errors.",
    ],
    links: [{ label: "Visit Visalay", href: "https://visalay.pk" }],
  },
  {
    id: "yellowschool",
    code: "MISSION 07",
    name: "Yellow School",
    tagline: "Tutoring marketplace — calendar scheduling & booking UI",
    status: "COMPLETED",
    year: "2023",
    accent: "#b07bff",
    role: "Frontend Developer (TypeScript)",
    stack: ["React", "TypeScript", "Calendar / Scheduling", "Booking UI", "Tailwind"],
    url: "https://yellowschool.world",
    shot: "/projects/yellowschool.png",
    metrics: [
      { label: "Focus", value: "Scheduling" },
      { label: "Apps", value: "iOS · Android" },
      { label: "Role", value: "Frontend" },
    ],
    overview:
      "Yellow School is an online tutoring platform connecting students with professional language tutors. As a frontend developer (TypeScript), I focused on the calendar — the scheduling and booking experience where students and tutors find a time, reserve lessons and manage their availability.",
    problem:
      "The heart of a tutoring marketplace is scheduling. If picking a slot, booking a lesson and managing availability isn't effortless, the whole product stalls.",
    architecture: [
      "React + TypeScript calendar and scheduling interface",
      "Availability management for tutors and slot selection for students",
      "Booking flow from open slot → reserved lesson",
      "Timezone-correct rendering of availability and lessons",
    ],
    decisions: [
      {
        title: "Calendar as the core surface",
        body: "Discover → book → teach all converge on the calendar, so it had to be the most polished, reliable part of the UI.",
      },
      {
        title: "Typed scheduling logic",
        body: "Slots, availability and bookings are easy to get subtly wrong. TypeScript modeled them precisely to keep the scheduling logic trustworthy.",
      },
    ],
    challenges: [
      {
        title: "Timezones done right",
        body: "Booking live lessons across regions means availability and reminders have to be timezone-correct — a deceptively tricky surface that I owned on the frontend.",
      },
    ],
    results: [
      "Built the calendar scheduling & booking UI at the center of the marketplace.",
      "Shipped across web and native iOS/Android.",
    ],
    links: [{ label: "Visit Yellow School", href: "https://yellowschool.world" }],
  },
  {
    id: "technotweak",
    code: "MISSION 08",
    name: "TechnoTweak",
    tagline: "Web & app development agency (Pakistan & USA) — WordPress, Shopify & custom software",
    status: "COMPLETED",
    year: "2020",
    accent: "#56e1c7",
    role: "WordPress Developer (Frontend)",
    stack: ["WordPress", "PHP", "Custom Theme", "Shopify", "SEO", "Web Performance"],
    url: "https://technotweak.com",
    shot: "/projects/technotweak.jpg",
    metrics: [
      { label: "Region", value: "PK · USA" },
      { label: "Stack", value: "WP · Shopify" },
      { label: "Clients", value: "Global" },
    ],
    overview:
      "TechnoTweak is a web & app development agency operating across Pakistan and the USA, delivering WordPress, Shopify, mobile app and custom software solutions for startups and enterprises worldwide. I contributed as a WordPress developer, building and maintaining client sites to the agency's delivery standards.",
    problem:
      "An agency serving global clients across industries needs WordPress builds that are fast, maintainable and easy for clients to manage — delivered consistently and on schedule.",
    architecture: [
      "Custom WordPress themes built to agency and client specifications",
      "Shopify storefronts for e-commerce clients",
      "ACF-powered page layouts for non-technical client content management",
      "Performance-optimised builds — minified assets, caching and clean markup",
      "SEO-ready structure: semantic HTML, Open Graph and sitemaps across all deliverables",
    ],
    decisions: [
      {
        title: "Custom themes over page builders",
        body: "Keeping themes hand-coded gave clients faster sites, cleaner code and less technical debt to manage after handoff.",
      },
      {
        title: "ACF for client independence",
        body: "Advanced Custom Fields let clients update content, images and layouts on their own without needing developer involvement for routine changes.",
      },
      {
        title: "Consistent delivery standards",
        body: "Working within an agency means every build follows a shared quality bar — performance, SEO and maintainability were non-negotiable across all projects.",
      },
    ],
    challenges: [
      {
        title: "Diverse client requirements",
        body: "Serving startups and enterprises across different industries meant adapting quickly — each client had distinct design, functionality and handoff requirements.",
      },
      {
        title: "Quality at agency pace",
        body: "Agency timelines are tight. Delivering clean, performant WordPress builds consistently under deadline pressure was the core professional challenge.",
      },
    ],
    results: [
      "Delivered WordPress and Shopify projects for a multi-regional agency serving global clients.",
      "Custom themes, ACF-powered CMS setups and SEO-ready builds across multiple client industries.",
    ],
    links: [{ label: "Visit TechnoTweak", href: "https://technotweak.com" }],
  },
  {
    id: "lovebeyondautism",
    code: "MISSION 09",
    name: "Love Beyond Autism",
    tagline: "Nonprofit advocacy site — accessible, emotionally resonant WordPress build",
    status: "COMPLETED",
    year: "2020",
    accent: "#b07bff",
    role: "WordPress Developer (Frontend)",
    stack: ["WordPress", "PHP", "Custom Theme", "Accessibility", "ACF", "Contact Forms"],
    url: "https://lovebeyondautism.org",
    shot: "/projects/lovebeyondautism.png",
    metrics: [
      { label: "Type", value: "Nonprofit" },
      { label: "Focus", value: "Accessibility" },
      { label: "CMS", value: "WordPress" },
    ],
    overview:
      "Love Beyond Autism is a nonprofit dedicated to supporting autistic individuals and their families. I built their WordPress site with a strong emphasis on accessibility and warm, clear design — making it easy for families in often-stressful circumstances to find resources, events and ways to connect.",
    problem:
      "A nonprofit site must be deeply accessible and immediately trustworthy. Its audience may include caregivers under stress, people with disabilities and first-time visitors — the site must communicate care at first glance and never get in the way.",
    architecture: [
      "Custom WordPress theme built for warmth, clarity and accessibility",
      "WCAG-aligned markup: semantic HTML, ARIA labels, keyboard navigation",
      "Advanced Custom Fields for non-technical staff to update content easily",
      "Events section for community programmes and workshops",
      "Contact and donation CTAs woven through key pages",
    ],
    decisions: [
      {
        title: "Accessibility first, not last",
        body: "For an autism-focused nonprofit, accessibility is not a nice-to-have. Every component was built with WCAG guidelines as a baseline constraint.",
      },
      {
        title: "Empowering non-technical staff",
        body: "ACF-powered page sections let the team update programmes, events and stories without a developer — the site needed to work for them long after handoff.",
      },
      {
        title: "Design that communicates empathy",
        body: "Typography, whitespace and colour were chosen to feel calm and welcoming — technical choices in service of emotional goals.",
      },
    ],
    challenges: [
      {
        title: "Accessible across all devices and abilities",
        body: "Ensuring the site works well with screen readers, has sufficient colour contrast and stays navigable by keyboard took careful, deliberate implementation.",
      },
      {
        title: "Content that stays current",
        body: "Nonprofits have small teams. The CMS structure had to be simple enough that anyone on staff could keep events, news and resources up to date.",
      },
    ],
    results: [
      "Delivered an accessible, warm nonprofit site that empowers the team to self-manage content.",
      "WCAG-aligned and built to serve families finding the organisation for the first time.",
    ],
    links: [{ label: "Visit Love Beyond Autism", href: "https://lovebeyondautism.org" }],
  },
  {
    id: "bendlawgroup",
    code: "MISSION 10",
    name: "Bend Law Group",
    tagline: "Legal services firm — professional WordPress site with lead-capture focus",
    status: "COMPLETED",
    year: "2021",
    accent: "#ffb86b",
    role: "WordPress Developer (Frontend)",
    stack: ["WordPress", "PHP", "Custom Theme", "SEO", "Web Performance", "Contact Forms"],
    url: "https://www.bendlawgroup.com",
    shot: "/projects/bendlawgroup.jpg",
    metrics: [
      { label: "Type", value: "Legal Services" },
      { label: "Focus", value: "Lead Generation" },
      { label: "CMS", value: "WordPress" },
    ],
    overview:
      "Bend Law Group is a legal services firm. I built their WordPress presence with a professional, trust-first design — clear practice area pages, attorney profiles and prominent contact CTAs to convert site visitors into qualified leads for the firm.",
    problem:
      "A law firm website has one primary job: build trust quickly and make it easy for potential clients to get in touch. Every design and structure decision must serve that conversion goal without looking generic.",
    architecture: [
      "Custom WordPress theme with a clean, authoritative visual identity",
      "Practice area pages structured for both conversion and local SEO",
      "Attorney profile pages with structured schema markup",
      "Multi-step contact forms with lead routing and notification emails",
      "Performance-optimised build for fast Core Web Vitals — a ranking signal",
    ],
    decisions: [
      {
        title: "Trust signals at every scroll depth",
        body: "Attorney credentials, bar memberships and client testimonials are woven through the layout — not buried on a single page — so trust builds as users read.",
      },
      {
        title: "Local SEO structure built in",
        body: "Practice area pages, location schema and structured attorney data were built to help the firm rank for the queries that bring in clients.",
      },
      {
        title: "CTAs that are never more than a click away",
        body: "Consultation request forms appear in the header, at the end of every practice page and as a sticky mobile element — reducing friction to the first contact.",
      },
    ],
    challenges: [
      {
        title: "Professional without being stiff",
        body: "Legal sites can feel cold and interchangeable. The design challenge was conveying authority while remaining approachable to clients in stressful situations.",
      },
      {
        title: "Lead forms that convert",
        body: "Contact forms for legal services need the right fields, the right copy and low friction — too much information too early loses the lead.",
      },
    ],
    results: [
      "Shipped a professional, conversion-focused WordPress site for a legal services firm.",
      "Practice area pages, attorney profiles and lead-capture forms optimised for local SEO.",
    ],
    links: [{ label: "Visit Bend Law Group", href: "https://www.bendlawgroup.com" }],
  },
];

/* ---------------------------------------------------------- */
/* Architecture playground — interactive system diagram       */
/* ---------------------------------------------------------- */

export type ArchNode = {
  id: string;
  label: string;
  kind: "client" | "edge" | "service" | "ai" | "data" | "queue";
  col: number; // 0..4 layer
  row: number;
  detail: string;
  scaling: string;
};

export type ArchEdge = { from: string; to: string; label?: string };

export const archNodes: ArchNode[] = [
  { id: "widget", label: "Chat widget", kind: "client", col: 0, row: 1, detail: "One script tag on any Shopify store. Dependency-free TypeScript in Shadow DOM, so store CSS cannot break it; streams replies and shows product and order cards.", scaling: "14 kB gzipped, served by Caddy with long caching; config cached for 5 minutes." },
  { id: "panel", label: "Owner panel", kind: "client", col: 0, row: 2.4, detail: "React + Vite. Owners see conversations, take over live chats, teach answers and edit the widget; the admin runs ingestion and prospecting.", scaling: "Static build; sessions are opaque tokens stored hashed, so they can be revoked." },
  { id: "edge", label: "Caddy", kind: "edge", col: 1, row: 1.7, detail: "Automatic HTTPS for the site and the API, noindex headers on private pages, no compression on the API so streamed replies are not buffered.", scaling: "One reverse proxy in front of the API; the API trusts forwarded IPs only from it, so per-IP limits count customers." },
  { id: "api", label: "NestJS API", kind: "service", col: 2, row: 1.7, detail: "Validated DTOs, per-session and per-IP rate limits, CORS open only for widget routes. Every query is scoped by store id.", scaling: "Single stateless-enough process; in-memory limits and typing state are documented as one-instance decisions." },
  { id: "agent", label: "Agent loop", kind: "ai", col: 3, row: 1, detail: "Retrieval first, then tool calling: searchKnowledge, getOrderStatus, requestHuman. Replies stream through a guard that drops links not found in the store's data.", scaling: "At most 4 model calls and 3 extra searches per message; fallback chain stops after a 15 s budget." },
  { id: "jobs", label: "Background jobs", kind: "queue", col: 3, row: 2.4, detail: "Store crawling and 6-hourly refresh, WhatsApp order confirmations, outreach sending and weekly summaries, run inside the API process.", scaling: "One store at a time; a job cut off by a restart is marked failed and retried, never left half-done." },
  { id: "llm", label: "LLMs", kind: "ai", col: 4, row: 1, detail: "OpenAI, Gemini and Groq behind one provider interface; models chosen by environment variables, token cost recorded per reply.", scaling: "A failed or rate-limited model hands over to the next one in the chain." },
  { id: "db", label: "pgvector DB", kind: "data", col: 4, row: 2, detail: "Stores, documents, chunks (1536-dim vectors), conversations, handoffs and audit logs. Unchanged documents are skipped by content hash.", scaling: "Exact search within one store's chunks; an HNSW index is ready to add when a store gets big." },
  { id: "ext", label: "Integrations", kind: "service", col: 4, row: 3, detail: "Shopify Admin API for orders (OAuth, expiring tokens), WhatsApp Cloud API for confirmations, SMTP/IMAP and Brevo for email.", scaling: "Polling instead of webhooks where it is safer: nothing is lost while the API restarts." },
];

export const archEdges: ArchEdge[] = [
  { from: "widget", to: "edge", label: "SSE" },
  { from: "panel", to: "edge" },
  { from: "edge", to: "api" },
  { from: "api", to: "agent", label: "answer" },
  { from: "api", to: "jobs", label: "schedule" },
  { from: "agent", to: "llm", label: "stream" },
  { from: "agent", to: "db", label: "retrieve" },
  { from: "agent", to: "ext", label: "order lookup" },
  { from: "jobs", to: "llm", label: "embed" },
  { from: "jobs", to: "db" },
  { from: "jobs", to: "ext" },
];

export const archKindColor: Record<ArchNode["kind"], string> = {
  client: "#6d8bff",
  edge: "#8aa2ff",
  service: "#9aa3c0",
  ai: "#56e1c7",
  data: "#b07bff",
  queue: "#ffb86b",
};
