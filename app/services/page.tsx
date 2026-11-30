import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { services, steps } from "../lib/company";

export const metadata: Metadata = {
  title: "Services: AI agents, data, websites and AI audits | NordNeuron",
  description:
    "Custom AI agents and copilots, data and analytics platforms, websites and web apps, and independent AI evaluation, for teams in any industry.",
  alternates: { canonical: "https://nordneuron.com/services" },
};

const delivers: Record<string, string[]> = {
  agents: ["Document and email reading", "Drafting with human approval", "Hosted or fully local models", "Tool use with set permissions"],
  data: ["Pipelines from Excel, PDFs and systems", "One clean data model", "Dashboards and alerts", "Forecasts and anomaly checks"],
  web: ["Marketing sites and landing pages", "Customer portals and internal tools", "Accessible, fast, mobile first", "Hosting and handover"],
  evaluation: ["Rechecking vendor or published claims", "Benchmarks with frozen test sets", "Bias and leakage checks", "A written report with the code"],
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-16 pb-12 md:pt-24 md:pb-16">
          <h1 className="max-w-[18ch]">What we build</h1>
          <p className="lead mt-6 text-ink-2 max-w-[60ch]">
            Besides our own products, we take on custom work in four areas. Small, senior and hands-on: the person who
            scopes your project builds it.
          </p>
        </section>

        {services.map((s, i) => (
          <section key={s.id} id={s.id} className={`section scroll-mt-[var(--nav-h)] ${i % 2 === 0 ? "band" : ""}`}>
            <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2>{s.title}</h2>
                <p className="lead text-ink-2 mt-5">{s.summary}</p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg">What you get</h3>
                  <ul className="mt-3 m-0 pl-5 text-ink-2 grid gap-1.5">
                    {delivers[s.id].map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg">Built so far</h3>
                  <ul className="mt-3 m-0 pl-5 text-ink-2 grid gap-1.5">
                    {s.examples.map((e) => <li key={e}>{e}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="section">
          <div className="wrap">
            <h2 className="mb-12">How an engagement runs</h2>
            <ol className="m-0 p-0 list-none grid grid-cols-1 gap-[var(--gap-columns)] md:grid-cols-3 [counter-reset:step]">
              {steps.map((step) => (
                <li key={step.title} className="border-t border-rule-2 pt-6 [counter-increment:step] before:content-[counter(step)] before:block before:font-display before:text-[length:var(--text-display-s)] before:leading-none before:text-accent before:mb-5">
                  <h3>{step.title}</h3>
                  <p className="text-ink-2 mt-3 m-0">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-l steel">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[length:var(--text-display)] leading-none max-w-[14ch]">Have something in mind?</h2>
              <p className="lead text-ink-2 mt-6">Tell us the problem in a few lines. We&apos;ll reply with how we&apos;d approach it.</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 grid gap-6 justify-items-start">
              <Link href="/contact" className="btn">Start a project</Link>
              <Link href="/work" className="link">See the work</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
