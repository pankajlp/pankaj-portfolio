import Link from "next/link";
import { ArrowRight, Building2, Check, Server } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssistant";
import DemoVideo from "./components/DemoVideo";
import SolutionCard from "./components/SolutionCard";
import ProductShot from "./components/ProductShot";
import SolutionIcon from "./components/SolutionIcon";
import { services, trust, SHOW_SERVICES, RFQ_DEMO } from "./lib/company";
import { lifecycle, roles, solutionBySlug, solutionGroups, solutions, solutionsIn } from "./lib/solutions";

// Company home: one platform for the whole freight tender, shown as a set of solutions.
// Every claim maps to a built feature (app/lib/solutions.ts); there are no invented figures.
const facts = [
  { value: String(solutions.length), label: "solutions in one platform" },
  { value: "5", label: "steps from the customer's file to the quote" },
  { value: "UN/LOCODE", label: "port matching, with unclear names flagged" },
  { value: "Free", label: "pilot on 5 of your own RFQs" },
];

const capabilityTags = ["Excel, CSV and PDF tenders", "Carrier contracts", "Pricing desk routing", "Cell-by-cell merge", "Multi-currency all-in", "Tender rounds", "Award per line", "Audit log", "Private install"];

// Three real screens, in the order a tender meets them.
const showcase = [
  { slug: "carrier-contracts", title: "Start with the rates you already have", text: "Carrier contracts fill the lanes they cover, each cell naming its contract and row. Your desks price only the gaps." },
  { slug: "returns-and-merge", title: "Check every return before it counts", text: "See how many cells each team changed, anything outside its part, and the problems to settle before you merge." },
  { slug: "currency-and-all-in", title: "One all-in price per container", text: "Buy price, margin and price per day on every lane, in one currency. A lane without a rate stays empty." },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://nordneuron.com/#org", name: "NordNeuron", url: "https://nordneuron.com", logo: "https://nordneuron.com/nordneuron-favicon.svg", email: "contact@nordneuron.com", sameAs: ["https://www.linkedin.com/company/nordneuron/", "https://github.com/NordNeuron"] },
    { "@type": "WebSite", url: "https://nordneuron.com", name: "NordNeuron", publisher: { "@id": "https://nordneuron.com/#org" } },
  ],
};

export const metadata = { alternates: { canonical: "https://nordneuron.com" } };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        {/* Hero */}
        <section
          className="steel border-b border-rule pt-[var(--nav-h)] bg-cover bg-[position:right_center]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(8 20 34 / 92%) 0%, rgb(8 20 34 / 74%) 45%, rgb(8 20 34 / 18%) 100%), url('/images/home-hero.webp')",
          }}
        >
          <div className="wrap py-16 md:py-24 lg:py-28">
            <p className="m-0 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-rule-2 px-3 py-1 text-sm text-ink-2">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              RFQ Intelligence for freight forwarders and NVOCCs
            </p>
            <h1 className="mt-6 max-w-[17ch] text-[length:clamp(2.75rem,4vw+1rem,5.25rem)] leading-[1.0]">
              Every freight tender, from the customer&apos;s file to the award.
            </h1>
            <p className="lead mt-6 text-ink-2 max-w-[58ch]">
              One platform for intake, pricing desks, rates, currency, the customer&apos;s own file and what you
              learn afterwards. Built for forwarders who answer RFQs every week.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/rfq#pilot" className="btn">Try it free on 5 RFQs</Link>
              <Link href="/solutions" className="btn btn-quiet">Explore all solutions</Link>
            </div>
            <ul className="mt-12 m-0 p-0 list-none flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
              {capabilityTags.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5"><Check size={14} aria-hidden="true" className="text-accent" />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Facts strip */}
        <section className="border-b border-rule bg-paper-2">
          <dl className="wrap m-0 grid grid-cols-2 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div key={f.label} className={`py-8 pr-4 ${i ? "lg:border-l lg:border-rule lg:pl-8" : ""} ${i % 2 ? "max-lg:border-l max-lg:border-rule max-lg:pl-4" : ""}`}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="m-0 font-display font-semibold text-[length:var(--text-xl)] md:text-[length:var(--text-2xl)] leading-none text-accent">{f.value}</dd>
                <dd className="m-0 mt-2 text-sm text-ink-2">{f.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* The tender lifecycle */}
        <section className="section">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-4 md:grid-cols-12 md:items-end mb-12">
              <h2 className="md:col-span-7 max-w-[18ch]">One flow, from the RFQ in the inbox to the lessons after.</h2>
              <p className="lead text-ink-2 md:col-span-5 m-0">Each stage is a solution of its own. Pick the one that hurts most and start there.</p>
            </div>
            <ol className="m-0 p-0 list-none grid grid-cols-2 gap-[var(--gap-columns)] md:grid-cols-3 lg:grid-cols-6">
              {lifecycle.map((stage, i) => {
                const s = solutionBySlug(stage.slug)!;
                return (
                  <li key={stage.step} className="relative">
                    <Link href={`/solutions/${s.slug}`} className="group block h-full border-t-2 border-accent pt-5">
                      <p className="meta m-0 font-semibold">0{i + 1} &middot; {stage.step}</p>
                      <SolutionIcon name={s.icon} className="mt-4" />
                      <h3 className="mt-4 text-[length:var(--text-md)] font-semibold leading-snug group-hover:text-accent transition-colors">{s.name}</h3>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* The product itself */}
        <section className="section border-t border-rule">
          <div className="wrap">
            <h2 className="max-w-[20ch]">What your team sees</h2>
            <p className="lead text-ink-2 mt-4 mb-14 max-w-[56ch]">Screens from RFQ Intelligence, on fictitious sample data.</p>
            <div className="grid gap-16 md:gap-20">
              {showcase.map((item, i) => {
                const s = solutionBySlug(item.slug)!;
                return (
                  <div key={item.slug} className="grid grid-cols-1 items-center gap-x-[var(--gap-columns)] gap-y-8 lg:grid-cols-12">
                    <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2 lg:col-start-9" : ""}`}>
                      <h3 className="text-[length:var(--text-2xl)] leading-tight">{item.title}</h3>
                      <p className="text-ink-2 mt-4 mb-0">{item.text}</p>
                      <Link href={`/solutions/${s.slug}`} className="link mt-6 inline-flex items-center gap-1.5">{s.name} <ArrowRight size={16} aria-hidden="true" /></Link>
                    </div>
                    <div className={`${i % 2 ? "lg:order-1 lg:col-span-7" : "lg:col-span-7 lg:col-start-6"}`}><ProductShot screen={s.screen!} caption={false} /></div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Solutions catalogue */}
        <section id="solutions" className="section band scroll-mt-[var(--nav-h)]">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
              <div>
                <h2>Solutions for every part of the tender</h2>
                <p className="lead text-ink-2 mt-4 mb-0 max-w-[56ch]">{solutions.length} solutions, all part of RFQ Intelligence, all working today.</p>
              </div>
              <Link href="/solutions" className="link inline-flex items-center gap-1.5">See all solutions <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-y-14">
              {solutionGroups.map((g) => (
                <div key={g.id} className="grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-6 lg:grid-cols-12">
                  <div className="lg:col-span-3">
                    <h3 className="text-[length:var(--text-xl)]">{g.name}</h3>
                    <p className="text-ink-2 mt-2 mb-0 text-sm">{g.summary}</p>
                  </div>
                  <div className="lg:col-span-9 grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-2 xl:grid-cols-3">
                    {solutionsIn(g.id).map((s) => <SolutionCard key={s.slug} s={s} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image band */}
        <section
          className="steel bg-cover bg-[position:85%_center]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(8 20 34 / 90%) 0%, rgb(8 20 34 / 70%) 45%, rgb(8 20 34 / 15%) 100%), url('/images/solutions/home-band.webp')",
          }}
        >
          <div className="wrap py-24 md:py-32">
            <p className="meta m-0 uppercase tracking-[0.12em] font-semibold">From the inbox to the quay</p>
            <h2 className="mt-4 max-w-[18ch] text-[length:var(--text-display-s)] leading-[1.05]">Spend your time on the price, not the spreadsheet.</h2>
            <p className="lead text-ink-2 mt-6 max-w-[48ch]">No retyping the customer&apos;s file, every returned cell checked before it counts, and every quote traceable to who priced it and when.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/rfq#pilot" className="btn">Try it free on 5 RFQs</Link>
              <a href={RFQ_DEMO} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">Open the live demo</a>
            </div>
          </div>
        </section>

        {/* Product walkthrough */}
        <DemoVideo className="section border-b border-rule" />

        {/* Who it's for */}
        <section className="section band">
          <div className="wrap">
            <h2 className="mb-12 max-w-[20ch]">Built for every desk that touches a tender</h2>
            <div className="grid grid-cols-1 gap-[var(--gap-columns)] md:grid-cols-2 xl:grid-cols-4">
              {roles.map((r) => (
                <article key={r.title} className="panel bg-paper p-6 flex flex-col">
                  <h3 className="text-[length:var(--text-lg)]">{r.title}</h3>
                  <p className="text-ink-2 mt-3 mb-0">{r.detail}</p>
                  <ul className="mt-auto pt-6 m-0 p-0 list-none grid gap-2">
                    {r.slugs.map((slug) => {
                      const s = solutionBySlug(slug)!;
                      return (
                        <li key={slug}><Link href={`/solutions/${slug}`} className="link text-sm inline-flex items-center gap-1.5"><ArrowRight size={14} aria-hidden="true" />{s.name}</Link></li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Ways to run it */}
        <section className="section">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2>Run it the way your IT team wants</h2>
              <p className="lead text-ink-2 mt-5 mb-0">Start with a free pilot. Keep it with us, or move it into your own office.</p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 gap-[var(--gap-columns)] md:grid-cols-2">
              <article className="panel p-6">
                <Building2 size={26} aria-hidden="true" className="text-accent" />
                <h3 className="mt-4 text-[length:var(--text-lg)]">Run by us</h3>
                <p className="text-ink-2 mt-2 mb-0">We run the platform; your workspace and data are kept separate from every other customer&apos;s. The fastest way to start.</p>
              </article>
              <article className="panel p-6">
                <Server size={26} aria-hidden="true" className="text-accent" />
                <h3 className="mt-4 text-[length:var(--text-lg)]">In your office</h3>
                <p className="text-ink-2 mt-2 mb-0">A private install for one organisation on its office network, with a local language model and internet access blocked.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Services (hidden for now) */}
        {SHOW_SERVICES && (
        <section className="section">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2>What we build</h2>
              <p className="lead text-ink-2 mt-5">
                Beyond our products, we take on custom work in four areas, for any industry.
              </p>
              <Link href="/services" className="link mt-6 inline-block">All services</Link>
            </div>
            <ul className="lg:col-span-8 m-0 p-0 list-none grid grid-cols-1 gap-x-[var(--gap-columns)] sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.id} className="border-t border-rule-2 pt-6 pb-8">
                  <h3>{s.title}</h3>
                  <p className="text-ink-2 mt-3 m-0">{s.summary}</p>
                  <p className="meta mt-3 m-0">Examples: {s.examples.join(", ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}


        {/* Why trust us */}
        <section className="section band">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <h2 className="lg:col-span-4">Why forwarders can trust it</h2>
            <dl className="rows lg:col-span-8 m-0">
              {trust.map((t) => (
                <div key={t.title} className="py-6 grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-[var(--gap-columns)]">
                  <dt className="font-semibold">{t.title}</dt>
                  <dd className="m-0 text-ink-2">{t.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Closing band */}
        <section className="section-l steel">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[length:var(--text-display)] leading-none max-w-[14ch]">Send us five real RFQs.</h2>
              <p className="lead text-ink-2 mt-6">In whatever shape they arrived. You get priced lane tables back within 24 hours, free, and decide from there.</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 grid gap-5 justify-items-start">
              <Link href="/rfq#pilot" className="btn">Start the free pilot</Link>
              <a href={RFQ_DEMO} target="_blank" rel="noopener noreferrer" className="link">Open the live demo</a>
              <a href="mailto:contact@nordneuron.com" className="link">contact@nordneuron.com</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
