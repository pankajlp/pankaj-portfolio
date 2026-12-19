import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SolutionCard from "../components/SolutionCard";
import { solutionGroups, solutionsIn, solutions } from "../lib/solutions";

export const metadata: Metadata = {
  title: "Solutions for freight forwarders: from RFQ intake to award | NordNeuron",
  description:
    "RFQ and tender intake, tender briefs, pricing desk routing, return checking, suggested rates, multi-currency all-in pricing, customer file fill, tender rounds, lane analytics and more, in one platform for freight forwarders.",
  alternates: { canonical: "https://nordneuron.com/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        <section className="steel pt-[var(--nav-h)]">
          <div className="wrap py-16 md:py-24">
            <p className="meta m-0 uppercase tracking-[0.12em] font-semibold">Solutions</p>
            <h1 className="mt-4 max-w-[22ch] text-[length:var(--text-display-s)] leading-[1.05]">
              {solutions.length} solutions across the life of a freight tender.
            </h1>
            <p className="lead mt-6 text-ink-2 max-w-[60ch]">
              All part of RFQ Intelligence, all working today. Start with the part that costs your team the most
              time, and use the rest when you&apos;re ready.
            </p>
            <nav aria-label="Solution groups" className="mt-10 flex flex-wrap gap-2">
              {solutionGroups.map((g) => (
                <a key={g.id} href={`#${g.id}`} className="btn btn-quiet btn-sm">{g.name}</a>
              ))}
            </nav>
          </div>
        </section>

        {solutionGroups.map((g, i) => (
          <section key={g.id} id={g.id} className={`section scroll-mt-[var(--nav-h)] ${i % 2 ? "band" : ""}`}>
            <div className="wrap">
              <div className="grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-6 md:grid-cols-12 md:items-center mb-10">
                <div className="md:col-span-5">
                  <p className="meta m-0 font-semibold text-accent">0{i + 1}</p>
                  <h2 className="mt-2">{g.name}</h2>
                  <p className="lead text-ink-2 mt-4 mb-0">{g.summary}</p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP, no optimiser needed */}
                <img
                  src={g.image}
                  alt={g.imageAlt}
                  width={1344}
                  height={768}
                  loading={i ? "lazy" : "eager"}
                  className="md:col-span-7 w-full aspect-[16/8] object-cover rounded-[var(--radius-card)] border border-rule"
                />
              </div>
              <div className="grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3">
                {solutionsIn(g.id).map((s) => <SolutionCard key={s.slug} s={s} />)}
              </div>
            </div>
          </section>
        ))}

        <section className="section-l steel">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[length:var(--text-display-s)] leading-none max-w-[16ch]">See it on your own RFQs.</h2>
              <p className="lead text-ink-2 mt-6">Send five real ones, in whatever shape they arrived. Free, with no obligation.</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 flex flex-wrap gap-3">
              <Link href="/rfq#pilot" className="btn">Try it free on 5 RFQs</Link>
              <a href="https://rfq.nordneuron.com" target="_blank" rel="noopener noreferrer" className="btn btn-quiet">Open the live demo</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
