// The solutions catalogue for nordneuron.com: every entry describes something RFQ Intelligence does
// today (source: the nordneuron-platform repo, its USER_GUIDE and PROJECT_STATUS). Nothing here is
// planned work, and nothing claims a result we have not measured on real customer data.

// Each group has a photo (public/images/solutions/<id>.webp). They were generated on our own
// machine with ComfyUI and show no real company, person or place.
export type SolutionGroup = { id: string; name: string; summary: string; image: string; imageAlt: string };

const img = (id: string) => `/images/solutions/${id}.webp`;

export const solutionGroups: SolutionGroup[] = [
  { id: "receive", name: "Receive the tender", summary: "Read the customer's files and what they ask for, before anyone prices.", image: img("receive"), imageAlt: "Printed tender documents and a laptop on a desk, with port cranes outside the window at dusk" },
  { id: "price", name: "Price it with your teams", summary: "Send each pricing desk its part, check what comes back, settle the numbers.", image: img("price"), imageAlt: "A pricing team at their desks facing large screens of shipping routes" },
  { id: "respond", name: "Respond and follow up", summary: "Answer in the customer's own file, round after round, and record the award.", image: img("respond"), imageAlt: "A container ship being loaded under gantry cranes at blue hour" },
  { id: "learn", name: "Learn from every tender", summary: "Turn the tenders you've answered into lane, carrier and margin insight.", image: img("learn"), imageAlt: "Aerial view of a container yard laid out in a geometric grid" },
  { id: "run", name: "Run it your way", summary: "Reference documents, repeatable routines, and where the platform runs.", image: img("run"), imageAlt: "A server cabinet with blue status lights behind glass in a quiet office" },
];

export type Solution = {
  slug: string;
  group: SolutionGroup["id"];
  icon: string; // a lucide-react icon name, resolved in app/components/SolutionIcon.tsx
  name: string;
  tagline: string;
  problem: string;
  capabilities: { title: string; detail: string }[];
  forWho: string;
  // A real screen of the product, on fictitious sample data (public/images/product).
  screen?: { src: string; alt: string; width: number; height: number };
  // Built and merged, but the public demo still runs the release before it.
  notInDemo?: boolean;
};

const screen = (id: string, alt: string, height = 896) => ({ src: `/images/product/${id}.webp`, alt, width: 1510, height });

export const solutions: Solution[] = [
  {
    slug: "rfq-intake",
    group: "receive",
    icon: "FileInput",
    name: "RFQ and tender intake",
    tagline: "The customer's file, in their layout, read into one standard lane template.",
    problem:
      "Every customer sends a different spreadsheet: their own columns, port spellings and container codes. Someone retypes it before pricing can start.",
    capabilities: [
      { title: "Any layout", detail: "Excel, CSV and PDF tender tables are read without changing the customer's file." },
      { title: "Column mapping you check", detail: "Each column gets a proposed meaning, shown beside the customer's own definition. You confirm or correct it." },
      { title: "UN/LOCODE ports", detail: "Port names that clearly name one port are matched; ambiguous ones, such as inland depots or names used in two countries, are listed for you to pick." },
      { title: "Containers and terms", detail: "Container and movement types are checked. Anything not understood is marked before it reaches a pricing desk." },
      { title: "Remembered per customer", detail: "Save the mapping and the next RFQ from the same customer is mapped for you." },
    ],
    forWho: "Tender and pricing coordinators",
  },
  {
    slug: "rfq-inbox",
    group: "receive",
    icon: "Inbox",
    name: "RFQ inbox",
    tagline: "Customer RFQ emails turned into drafts, ready for a person to review.",
    problem:
      "Tenders land in a shared mailbox between everything else. Someone has to spot them, open the attachment and note the deadline before work can start.",
    capabilities: [
      { title: "Finds the RFQs", detail: "Emails with a lane table are picked out, with the reason each one was taken for an RFQ." },
      { title: "The facts up front", detail: "Lane count, reference and reply-by date are read from the email and its files. An unknown customer is left for you to name." },
      { title: "You create the RFQ", detail: "Each draft goes through the usual intake check. Nothing is created or sent by itself." },
      { title: "Read-only mailbox", detail: "Your IT team gives read-only access and you press the button to check it. Or add emails saved as .eml files." },
    ],
    forWho: "Tender and pricing coordinators",
    screen: screen("rfq-inbox", "The RFQ inbox with two draft RFQs, each showing its lane count, reference and reply-by date", 556),
    notInDemo: true,
  },
  {
    slug: "tender-brief",
    group: "receive",
    icon: "BookOpen",
    name: "Tender brief",
    tagline: "What the tender documents say about the bid, gathered per topic with the exact quote.",
    problem:
      "The conditions that decide how to price hide in a 40-page PDF, extra sheets and the rows above the lane table. Missing one costs the bid or the margin.",
    capabilities: [
      { title: "Topic by topic", detail: "FCL or LCL, what the rate includes, how the bid is evaluated, validity, deadlines, penalties and more." },
      { title: "Quoted, with its place", detail: "Every point quotes the passage word for word, with the page or the sheet and rows it came from." },
      { title: "Never assumes", detail: "A topic the search can't find says so, so a person reads the tender for it. Nothing in the brief changes a rate." },
      { title: "Checked off by your team", detail: "The tender manager marks each topic checked, with a note." },
    ],
    forWho: "Tender managers",
    screen: screen("tender-brief", "A tender brief: passages quoted from the customer's file, each with the sheet and rows it came from"),
  },
  {
    slug: "carrier-contracts",
    group: "price",
    icon: "FilePenLine",
    name: "Carrier contracts and pre-fill",
    tagline: "Lanes your carrier contracts already cover are filled before the pricing desks start.",
    problem:
      "The rate is often already agreed, in a carrier's sheet nobody has opened since it was signed. Desks price the same lane again, or miss that the contract has expired.",
    capabilities: [
      { title: "One contract library", detail: "Carrier rate sheets in Excel, CSV or PDF, in the carrier's own layout, kept with their validity dates." },
      { title: "Pre-fill in one step", detail: "Empty ocean-freight lanes get the cheapest valid contract rate, compared all-in within one currency. You see every lane before saving." },
      { title: "Every cell has a source", detail: "Each filled cell names the contract and the row it came from." },
      { title: "Send only the gaps", detail: "Pricing desks can receive just the lanes no contract covers." },
      { title: "Expired means unused", detail: "Rates that are out of date, or have no validity dates, are never used to fill a lane." },
    ],
    forWho: "Pricing teams and procurement",
    screen: screen("carrier-contracts", "Pre-fill from carrier contracts: six lanes with their contract rate, the contract file and the row it came from", 1036),
    notInDemo: true,
  },
  {
    slug: "pricing-desk-routing",
    group: "price",
    icon: "Split",
    name: "Pricing desk routing",
    tagline: "Each pricing team gets one file with only its lanes and only its columns.",
    problem:
      "Origin, ocean and destination are priced by different desks. Splitting the lanes by hand, emailing them and chasing replies takes days.",
    capabilities: [
      { title: "A routing table", detail: "Set once: which team prices which leg, for which country, subregion or region. Specific rules win over broad ones." },
      { title: "Split in one click", detail: "Team files are prepared per round. Lanes without a team are shown, so none is missed." },
      { title: "Send with a check", detail: "Read each email before it goes, and confirm the number of emails and addresses. Or download every file and send them yourself." },
      { title: "Who you're waiting for", detail: "Each team shows as waiting, with its reply-by date, and turns orange when a reply is late." },
    ],
    forWho: "Pricing coordinators and desk leads",
    screen: screen("teams", "Nine pricing teams with the lanes, legs and volume each one receives"),
  },
  {
    slug: "returns-and-merge",
    group: "price",
    icon: "GitMerge",
    name: "Return checking and merge",
    tagline: "Every returned file compared with what was sent, cell by cell, before it counts.",
    problem:
      "Returned spreadsheets come back with edited lane data, overwritten legs and text in price columns. Merging them by hand is where errors slip in.",
    capabilities: [
      { title: "Cell-by-cell review", detail: "See what each team filled or changed, and any change outside its part." },
      { title: "Problems flagged", detail: "Text in a number column, a missing ocean freight and similar problems are listed before you accept." },
      { title: "Accept, reject, replace", detail: "A corrected file replaces the older one. Two teams changing the same cell blocks the merge until you choose." },
      { title: "A full history", detail: "Each merge creates the next round, and every changed cell keeps the team that changed it." },
      { title: "Shared mailbox", detail: "Where it's set up, returns are read from the pricing mailbox. The mailbox is only read, never changed." },
    ],
    forWho: "Pricing coordinators",
    screen: screen("returns", "Returned team files with the number of changed cells, changes outside the team's part, and problems found"),
  },
  {
    slug: "rate-suggestions",
    group: "price",
    icon: "Sparkles",
    name: "Suggested rates from your history",
    tagline: "A starting rate for each lane, always with the history it came from.",
    problem: "Pricing teams answer the same lanes again and again, but last quarter's quotes are buried in old files.",
    capabilities: [
      { title: "Your own history first", detail: "The exact lane from your own past quotes, then the nearest comparable lane, labelled as such." },
      { title: "Always a named basis", detail: "Every suggested rate says what it's based on, so your team can judge it." },
      { title: "No history, no number", detail: "A lane with no comparable history is returned unpriced, never filled with a guess." },
    ],
    forWho: "Pricing teams",
  },
  {
    slug: "currency-and-all-in",
    group: "price",
    icon: "Coins",
    name: "Currency and all-in pricing",
    tagline: "Every desk's currency converted to one all-in price per container.",
    problem: "Desks quote in different currencies and charge structures, so lanes can't be compared until someone converts them.",
    capabilities: [
      { title: "Rates for the round", detail: "Fetch central-bank rates or enter the rates your company uses, saved per round." },
      { title: "All-in per container", detail: "The total per lane in the target currency, and per day where the transit time is known." },
      { title: "Tender portal check", detail: "Cells the customer's tender portal would reject are listed per lane." },
      { title: "Missing stays missing", detail: "A lane without an exchange rate shows an empty all-in price, never 0." },
    ],
    forWho: "Pricing and tender teams",
    screen: screen("all-in", "All-in price per container for each lane, with buy price, margin and price per day"),
  },
  {
    slug: "customer-file",
    group: "respond",
    icon: "FileSpreadsheet",
    name: "Customer file fill",
    tagline: "The quote goes back in the customer's own file, filled by the customer's conditions.",
    problem: "Copying merged prices back into the customer's template, under their rules, is slow and easy to get wrong.",
    capabilities: [
      { title: "Fill rules per column", detail: "For each column the customer wants filled: where the value comes from, for example ocean freight plus BAF in USD." },
      { title: "Conditions read for you", detail: "Paste or attach the customer's conditions; each sentence becomes a proposal you tick or skip." },
      { title: "Saved per customer", detail: "The rules are reused for the customer's next RFQ." },
      { title: "Problem lanes shown", detail: "Lanes that can't be filled are listed with the reason and left empty, not guessed." },
    ],
    forWho: "Tender and sales teams",
    screen: screen("customer-file", "Fill rules for the customer's file: which charges go into the all-in price"),
  },
  {
    slug: "rounds-and-award",
    group: "respond",
    icon: "Award",
    name: "Tender rounds and award",
    tagline: "Every round kept, and the customer's award recorded line by line.",
    problem: "Tenders run in rounds. Without a record, nobody can say what was quoted when, or which lanes were won.",
    capabilities: [
      { title: "Every round kept", detail: "Look at any earlier round, with how it came in, its files and the change log per cell." },
      { title: "Start the next round", detail: "Prepare team files again from the latest round; each merge creates the next." },
      { title: "Record the award", detail: "Mark the customer's award per RFQ line, with your sell price for each." },
    ],
    forWho: "Tender managers and sales",
  },
  {
    slug: "freight-analytics",
    group: "learn",
    icon: "ChartColumn",
    name: "Lane and carrier analytics",
    tagline: "Margin, carriers and lane trends across every RFQ you've answered.",
    problem: "Each tender is answered and forgotten. The patterns across them, by lane, carrier and customer, never get seen.",
    capabilities: [
      { title: "Per RFQ", detail: "Lines and margin, reasons lanes were not quoted, shipping lines, cost components and a lane breakdown per round." },
      { title: "Across RFQs", detail: "A lane brief, abnormal quotes, price volatility, carriers and recommendations." },
      { title: "One currency", detail: "Every amount is compared in USD using each round's saved exchange rate. Lanes without a rate are listed, not dropped silently." },
      { title: "Only your data", detail: "Every analysis uses the RFQs you uploaded, never sample or invented data." },
    ],
    forWho: "Pricing managers and management",
    screen: screen("analytics", "Analysis of one RFQ round, lane by lane, with volume, decision and shipping line"),
  },
  {
    slug: "ask",
    group: "learn",
    icon: "MessageSquareText",
    name: "Ask your tender data",
    tagline: "Questions in plain words, answered from your RFQ lines, with the working shown.",
    problem: "Answering 'what did we quote to Rotterdam last quarter?' usually means asking an analyst and waiting.",
    capabilities: [
      { title: "Plain-language questions", detail: "Ask by port name or UN/LOCODE, country or customer. Unclear questions are asked back with options." },
      { title: "The working is shown", detail: "Each answer shows the data it used, the SQL it ran and a re-check by a separate QA step." },
      { title: "Numbers from your data", detail: "Figures always come from the RFQ's own lines, never from the language model. If the data can't answer, it says so." },
      { title: "SQL for analysts", detail: "Every lane of every round is in one table, with a view per RFQ, for direct queries." },
    ],
    forWho: "Anyone who needs an answer from past tenders",
  },
  {
    slug: "knowledge-and-workflows",
    group: "run",
    icon: "Workflow",
    name: "Knowledge base and workflows",
    tagline: "Answers from your procedures, tariffs and contracts, and routines chained with approvals.",
    problem: "Reference documents sit in shared drives, and repeated routines depend on someone remembering the steps.",
    capabilities: [
      { title: "Cited answers", detail: "Search your procedures, tariffs and contracts; answers cite the passage they came from." },
      { title: "Who sees what", detail: "Document access follows user roles." },
      { title: "Workflows with approvals", detail: "Chain the steps you repeat, with a person's approval where it matters. Workflows run when you start them." },
    ],
    forWho: "Operations and pricing teams",
  },
  {
    slug: "security-and-deployment",
    group: "run",
    icon: "ShieldCheck",
    name: "Security and private install",
    tagline: "Each customer's data kept apart, every action logged, and an option to run it in your office.",
    problem: "Rates are commercially sensitive. Many forwarders can't send them to a shared cloud tool.",
    capabilities: [
      { title: "Separate by design", detail: "Each organisation's data is isolated; your rates are never shown to or used for anyone else." },
      { title: "Roles, MFA and audit log", detail: "Four user roles, multi-factor sign-in, API keys and an audit log of actions." },
      { title: "Private install", detail: "One organisation on its office network: real accounts, a local language model, internet blocked." },
      { title: "A person decides", detail: "External actions need approval, and during a pilot a person reviews every output before it's sent." },
    ],
    forWho: "IT and management",
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
export const solutionsIn = (group: string) => solutions.filter((s) => s.group === group);

// The tender lifecycle shown on the home page: each stage opens its solution.
export const lifecycle = [
  { step: "Receive", slug: "rfq-intake" },
  { step: "Route", slug: "pricing-desk-routing" },
  { step: "Merge", slug: "returns-and-merge" },
  { step: "Price", slug: "currency-and-all-in" },
  { step: "Respond", slug: "customer-file" },
  { step: "Learn", slug: "freight-analytics" },
];

// Who uses it, and which solutions they open first.
export const roles = [
  { title: "Pricing and tender teams", detail: "Intake, routing, merge and the customer's file, in one place instead of a mailbox and ten spreadsheets.", slugs: ["rfq-intake", "carrier-contracts", "returns-and-merge"] },
  { title: "Sales and key accounts", detail: "Know what was quoted to whom, in which round, and which lanes were won.", slugs: ["rounds-and-award", "ask"] },
  { title: "Management", detail: "Margin, carriers and lane trends across every tender, in one currency.", slugs: ["freight-analytics", "ask"] },
  { title: "IT and security", detail: "Data kept separate per organisation, an audit log, and a private install option.", slugs: ["security-and-deployment"] },
];
