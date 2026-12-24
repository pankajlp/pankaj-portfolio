import type { NextConfig } from "next";

// Personal tools and general-AI writing moved off nordneuron.com so the site
// stays focused on freight / supply-chain AI. Paths are identical on the new
// site, so each old URL forwards to its exact counterpart.
const PERSONAL_SITE = "https://pankaj.nordneuron.com";

const movedPaths = [
  "/labs/job-tailor",
  "/labs/visa-report",
  "/insights/the-horse-or-the-cart",
  "/insights/whose-safety-are-you-buying",
  "/insights/the-decision-only-model",
  "/insights/the-accountability-gap",
  "/insights/when-agents-cant-forget",
  "/insights/the-slm-default",
  "/insights/the-allowlist-illusion",
  "/insights/stale-by-default",
  "/insights/why-rag-fails-in-production",
  "/insights/fine-tuning-vs-prompting-the-real-tradeoff",
  "/insights/llmops-what-enterprise-teams-miss",
  "/insights/mcp-in-production-what-it-takes-to-ship-reliable-agents",
];

// The public product demos run on their own machine behind Tailscale Funnel; this project only forwards each demo
// host's requests there (Funnel cannot serve a custom domain itself).
const DEMOS = [
  // PharmaCare is off the site for now: its demo host redirects to the freight product (see redirects below).
  // To bring it back, restore: { host: "pharmacare.nordneuron.com", origin: "https://pharmacare.tail341e11.ts.net" },
  // The RFQ demo node was renamed from nordneuron to nordneuron-rfq on 6 Dec 2026: Tailscale stopped publishing public DNS
  // for the old name (authoritative NXDOMAIN while Funnel was on), which made this rewrite fail with DNS_HOSTNAME_NOT_FOUND.
  { host: "rfq.nordneuron.com", origin: "https://nordneuron-rfq.tail341e11.ts.net" },
];
// The site's own redirects must not touch the demo hosts.
const notDemo = DEMOS.map((d) => ({ type: "host" as const, value: d.host }));

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        ...DEMOS.map((d) => ({ source: "/:path*", has: [{ type: "host" as const, value: d.host }], destination: `${d.origin}/:path*` })),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    // Permanent (308): pankaj.nordneuron.com is the personal site's final address.
    const personal = movedPaths.map((path) => ({
      source: path,
      missing: notDemo,
      destination: `${PERSONAL_SITE}${path}`,
      permanent: true,
    }));
    // Labs became Services; the old test page is gone.
    const site = [
      { source: "/labs", destination: "/", permanent: false },
      // Services are hidden for now (SHOW_SERVICES in app/lib/company.ts).
      { source: "/services", destination: "/", permanent: false },
      { source: "/test-ai", destination: "/", permanent: true },
      // The old mock-up of the product; the real one has its own page.
      { source: "/projects/rfq-intelligence", destination: "/products/rfq-intelligence", permanent: true },
      { source: "/freight", destination: "/products/rfq-intelligence", permanent: true },
      // PharmaCare is off the site for now: send old links to the freight product.
      { source: "/pharma", destination: "/products/rfq-intelligence", permanent: false },
      { source: "/products/pharmacare", destination: "/products/rfq-intelligence", permanent: false },
    ].map((r) => ({ ...r, missing: notDemo }));
    // The PharmaCare demo host is hidden for now: every path goes to the freight product.
    const pharmaDemo = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "pharmacare.nordneuron.com" }],
      destination: "https://nordneuron.com/products/rfq-intelligence",
      permanent: false,
    };
    return [pharmaDemo, ...personal, ...site];
  },
};

export default nextConfig;
