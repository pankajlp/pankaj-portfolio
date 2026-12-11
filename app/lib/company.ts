// Company-level content for nordneuron.com: the product (RFQ Intelligence;
// PharmaCare is off the site for now), the four services, selected builds and how an engagement runs.
// Every number here has a stated source; nothing claims clients we don't have.

export type Product = {
  slug: string;
  name: string;
  audience: string;
  promise: string;
  sample: { label: string; value: string; note: string };
  href: string;
  cta: { label: string; href: string };
  // A public read-only demo, shown beside the main call to action when that is something else.
  demo?: string;
};

// The public RFQ Intelligence demo (read-only, synthetic freight data).
export const RFQ_DEMO = "https://rfq.nordneuron.com";

export const products: Product[] = [
  {
    slug: "rfq-intelligence",
    name: "RFQ Intelligence",
    audience: "Freight forwarders and NVOCCs",
    promise: "Take in the customer's RFQ in any format, split it to your pricing teams, merge what comes back and fill in the customer's file.",
    sample: { label: "SHA-RTM 4x40HC", value: "$ 1,720", note: "Shanghai to Rotterdam, exact lane (illustrative)" },
    href: "/products/rfq-intelligence",
    cta: { label: "Try it free on 5 RFQs", href: "/rfq#pilot" },
    demo: RFQ_DEMO,
  },
];

// Services are hidden from the site for now (nav, footer, home, contact);
// /services redirects home. Flip this to bring them back.
export const SHOW_SERVICES = false;

export type Service = { id: string; title: string; summary: string; examples: string[] };

export const services: Service[] = [
  {
    id: "agents",
    title: "AI agents and copilots",
    summary:
      "Assistants that read your documents, emails and records, draft the work, and hand decisions to a person. Built on hosted or fully local models.",
    examples: ["RFQ Intelligence", "Hey Buddy", "Voice Twin"],
  },
  {
    id: "data",
    title: "Data and analytics",
    summary:
      "Pipelines that turn messy operational data into one clean model, with dashboards, forecasts and alerts people actually use.",
    examples: ["Freight Intelligence Platform", "Gate Operations Platform"],
  },
  {
    id: "web",
    title: "Websites and web apps",
    summary:
      "Designed and built end to end: marketing sites, customer portals and internal tools, fast, accessible and easy to run.",
    examples: ["Yojana Sahayak", "LawDesk", "YouLearnData", "this website"],
  },
  {
    id: "evaluation",
    title: "AI evaluation and audits",
    summary:
      "Independent checks of whether an AI system, vendor claim or published result actually holds up, with the code to prove it.",
    examples: ["Six public rechecks of published studies", "Answer-checker bias paper"],
  },
];

// For now the site is freight only: builds outside these industries stay in
// the list below but are not shown. Add industries back here to show them.
export const SHOWN_INDUSTRIES = ["Freight", "Logistics"];

export type Build = {
  name: string;
  industry: string;
  summary: string;
  href: string;
};

const builds: Build[] = [
  {
    name: "RFQ Intelligence",
    industry: "Freight",
    summary: "Takes a customer's RFQ in Excel, PDF or email through pricing teams, merged returns and the filled customer file.",
    href: "/products/rfq-intelligence",
  },
  {
    name: "Yojana Sahayak",
    industry: "Public services",
    summary: "Helps people in Jharkhand find and claim welfare schemes: a Hindi-first web app and WhatsApp bot.",
    href: "https://github.com/pankajlp/yojana-sahayak",
  },
  {
    name: "LawDesk",
    industry: "Legal",
    summary: "Case register, daily High Court cause-list alerts, deadlines and judgment search for law firms.",
    href: "https://lawdesk.tail341e11.ts.net",
  },
  {
    name: "Hey Buddy and Voice Twin",
    industry: "On-device AI",
    summary: "A voice assistant for macOS and a voice-clone agent, running entirely on a local machine.",
    href: "https://github.com/pankajlp/hey-buddy",
  },
  {
    name: "YouLearnData",
    industry: "Education",
    summary: "Free, interactive Excel practice in the browser, with sign-in, progress and paid tiers.",
    href: "https://youlearndata.com",
  },
  {
    name: "Freight Intelligence Platform",
    industry: "Freight",
    summary: "Freight profitability, RFQ trends and carrier performance in one analytics platform.",
    href: "/projects/freight-intelligence",
  },
  {
    name: "Gate Operations Platform",
    industry: "Logistics",
    summary: "Vehicle tracking, dock visibility and gate workflows for warehouse operations.",
    href: "/projects/gate-operations",
  },
  {
    name: "Probe",
    industry: "Security",
    summary: "An agent that tests your own web apps and their AI assistants for security flaws, with evidence and fixes.",
    href: "https://github.com/pankajlp/ai-web-security-agent",
  },
];

export const shownBuilds = builds.filter((b) => SHOWN_INDUSTRIES.includes(b.industry));


export const steps = [
  { title: "Pilot on your data", description: "A working result on your own files within days. Free for our products." },
  { title: "Build it properly", description: "Security, tests and documentation are part of the build, not an extra." },
  { title: "Run it and measure", description: "We keep it working and show what it changed, in your numbers." },
];

export const trust = [
  { title: "Built for freight", description: "Made around how forwarders price RFQs: lanes, carrier returns and the customer's own file." },
  { title: "Open research", description: "Six public rechecks of published AI and prediction studies, code included." },
  { title: "Security by default", description: "Audit trails, MFA and each client's data kept separate." },
];
