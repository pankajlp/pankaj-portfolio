import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "PharmaCare Intelligence: patient access, claims and drug-safety intelligence | NordNeuron",
  description:
    "Patient access, claims, prior authorisation, assistance programmes and pharmacovigilance intake in one decision-support platform, built and tested end to end on fully synthetic data.",
  alternates: { canonical: "https://nordneuron.com/products/pharmacare" },
};

const DEMO = "https://pharmacare.nordneuron.com";

const workflows = [
  {
    title: "Patient access",
    description: "Reconstructs each patient's journey, flags stalled cases against stage targets, explains the delay with evidence and suggests the next step.",
  },
  {
    title: "Claims intelligence",
    description: "One model for 837P, 837I and NCPDP claims: missing fields, invalid codes, duplicates, coverage mismatches and decoded rejection reasons.",
  },
  {
    title: "Coverage and prior authorisation",
    description: "Versioned payer policies and formularies, a PA checklist from the policy in force, approval-gated submission and appeal packages.",
  },
  {
    title: "Patient assistance",
    description: "Configurable eligibility rules for copay and free-medicine programmes, duplicates, renewals, and decisions made only by people.",
  },
  {
    title: "Pharmacovigilance intake",
    description: "Source-preserving intake, the four minimum criteria, seriousness and expectedness, 15-day clocks and duplicate linking for review.",
  },
  {
    title: "Market access and analytics",
    description: "Formulary-change tracking, cited market-access reports and 16 defined KPIs, with revenue proxies kept apart from reimbursement.",
  },
];

const results = [
  { value: "98–100%", label: "of seeded claim defects caught", note: "Recall on 2,000+ injected defects" },
  { value: "100%", label: "of seeded safety cases found", note: "Case recall on synthetic adverse-event reports" },
  { value: "12", label: "agents, each with set permissions", note: "Orchestrator, specialists, QA and compliance" },
  { value: "126", label: "automated tests", note: "On SQLite and PostgreSQL" },
];

const controls = [
  { title: "Every decision stays with a person", description: "Coverage, assistance, clinical and regulatory decisions are made by named users, never by the system." },
  { title: "Electronic signatures", description: "Decisions are signed with a password on every signing, plus a second factor when enrolled." },
  { title: "Sign-in and access", description: "Single sign-on, security keys and passkeys, 12 roles, and each client's data kept separate." },
  { title: "Audit and privacy", description: "A hash-chained audit log, logged access to patient fields, field-level encryption and retention sweeps." },
  { title: "Validation package", description: "Validation plan, 43 traceable requirements and generated installation and operational evidence." },
];

export default function PharmaCarePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-16 pb-14 md:pt-24 md:pb-16">
          <p className="meta m-0">For pharma patient-access, reimbursement and drug-safety teams</p>
          <h1 className="mt-3 max-w-[18ch]">PharmaCare Intelligence</h1>
          <p className="lead mt-6 text-ink-2 max-w-[60ch]">
            Patient access, claims, prior authorisation, assistance programmes and safety intake in one decision-support
            platform. It finds the stuck case, the bad claim and the missing form, and leaves every decision with a person.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={DEMO} target="_blank" rel="noopener noreferrer" className="btn">Open the live demo</a>
            <Link href="/contact?topic=PharmaCare%20Intelligence" className="btn btn-quiet">Book a walkthrough</Link>
          </div>
          <p className="meta mt-5 max-w-[70ch]">
            Built and tested end to end on a fully synthetic US healthcare environment: every patient, payer, plan and product
            is fictional. No real patient data is used or requested.
          </p>
        </section>

        <section className="section band">
          <div className="wrap">
            <h2 className="mb-10">Six workflows, one platform</h2>
            <ul className="m-0 p-0 list-none grid grid-cols-1 gap-x-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3">
              {workflows.map((w) => (
                <li key={w.title} className="border-t border-rule-2 pt-6 pb-8">
                  <h3>{w.title}</h3>
                  <p className="text-ink-2 mt-3 m-0">{w.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-4 md:grid-cols-12 md:items-end mb-10">
              <h2 className="md:col-span-6">Tested results</h2>
              <p className="lead text-ink-2 md:col-span-5 md:col-start-8">
                Measured on the synthetic test environment, where every defect and case is planted and known.
              </p>
            </div>
            <ul className="m-0 p-0 list-none grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-4">
              {results.map((r) => (
                <li key={r.label} className="border-t border-rule-2 pt-5">
                  <p className="m-0 font-display text-[length:var(--text-display-s)] leading-none tabular-nums">{r.value}</p>
                  <p className="mt-3 m-0 font-semibold">{r.label}</p>
                  <p className="meta m-0 mt-1">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section band">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2>Built for regulated work</h2>
              <p className="lead text-ink-2 mt-5">The controls a quality or compliance team asks about first.</p>
            </div>
            <dl className="rows lg:col-span-8 m-0">
              {controls.map((c) => (
                <div key={c.title} className="py-6 grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-[var(--gap-columns)]">
                  <dt className="font-semibold">{c.title}</dt>
                  <dd className="m-0 text-ink-2">{c.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section-l steel">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[length:var(--text-display)] leading-none max-w-[14ch]">See it on your workflow.</h2>
              <p className="lead text-ink-2 mt-6">
                We&apos;ll walk through the demo with your team and map one of your workflows onto it. No patient data needed.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 grid gap-6 justify-items-start">
              <Link href="/contact?topic=PharmaCare%20Intelligence" className="btn">Book a walkthrough</Link>
              <a href={DEMO} target="_blank" rel="noopener noreferrer" className="link">Open the live demo</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
