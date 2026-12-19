// Single source of truth for the Insights article list.
// Both the /insights index and the homepage "Latest Insights" section
// read from here, so the newest entry only has to be added in one place.
// The dated articles live in ./posts (rendered by app/insights/[slug]); the four older
// hand-built pages are listed below. `articles` merges both, newest first.
import { posts, formatDate } from "./posts";

export type Article = {
  href: string;
  title: string;
  category: string;
  description: string;
  image: string; // empty string renders a dark brand tile instead of a photo
  meta: string; // e.g. "September 2026, 8 min read"
  sortDate: string; // ISO date used only for ordering
};

const handBuilt: Article[] = [
  {
    href: "/insights/reading-a-psu-freight-tender",
    title: "Inside a 49-page PSU freight tender: what a forwarder actually has to quote",
    category: "Freight Tenders",
    description: "A walk through BHEL's public ocean-freight tender the way a pricing desk would: 55 priced lines, an all-in rate held for up to 15 months, buyer-fixed THC and haulage, and a winner-takes-all weighted total.",
    image: "/images/insights/psu-tender.webp",
    meta: "November 2026, 8 min read",
    sortDate: "2026-11-02"
  },
  {
    href: "/insights/text-to-sql-for-operational-analytics",
    title: "Text-to-SQL for Operational Analytics: Beyond the Toy Examples",
    category: "Analytics Engineering",
    description: "Making natural language querying work against real freight and procurement data requires hybrid search, metadata filters, self-correction loops, and context budgeting.",
    image: "/images/insights/text-to-sql.webp",
    meta: "June 2026, 7 min read",
    sortDate: "2026-06-15"
  },
  {
    href: "/insights/from-dashboards-to-intelligence-systems",
    title: "From Dashboards to Intelligence Systems",
    category: "Enterprise AI",
    description: "Why visualizing data is no longer enough, and what comes after the dashboard era.",
    image: "/images/insights/dashboards.webp",
    meta: "May 2026, 6 min read",
    sortDate: "2026-05-20"
  },
  {
    href: "/insights/building-ai-procurement-intelligence-systems",
    title: "Building AI Procurement Intelligence Systems",
    category: "Enterprise AI",
    description: "Procurement workflows are fragmented by design. RFQs arrive as spreadsheets, PDFs, emails, pricing tables, carrier notes, and operational updates, usually spread across disconnected systems.",
    image: "/images/insights/procurement.webp",
    meta: "May 2026, 6 min read",
    sortDate: "2026-05-10"
  }
];

export const articles: Article[] = [
  ...posts.map((p) => ({
    href: `/insights/${p.slug}`,
    title: p.title,
    category: p.category,
    description: p.description,
    image: p.image,
    meta: `${formatDate(p.date)}, ${p.readMin} min read`,
    sortDate: p.date,
  })),
  ...handBuilt,
].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
