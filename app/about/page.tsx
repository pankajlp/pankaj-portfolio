import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { trust } from "../lib/company";

export const metadata: Metadata = {
  title: "About NordNeuron",
  description:
    "NordNeuron is a small applied-AI company building products for freight and pharma, and custom AI, data and web systems for teams in any industry.",
  alternates: { canonical: "https://nordneuron.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-16 pb-16 md:pt-24 md:pb-20 grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1>About NordNeuron</h1>
            <div className="mt-8 space-y-5 text-ink-2 text-[length:var(--text-lead)] leading-[1.55] max-w-[60ch]">
              <p>
                NordNeuron is a small applied-AI company. We build software for work that runs on documents, rules and
                deadlines: freight quotes, insurance claims, safety reports, court lists.
              </p>
              <p>
                We started in freight, where most of our founder&apos;s career was spent, and built RFQ Intelligence for
                forwarders. PharmaCare Intelligence applies the same approach to patient access and drug safety. Alongside
                our products we take on custom AI, data and web projects for teams in any industry.
              </p>
              <p>
                Everything we ship is tested against data where the right answer is known, and decisions that matter stay
                with a person.
              </p>
            </div>
          </div>
          <aside className="panel lg:col-span-4 lg:col-start-9 p-6 h-fit">
            <h2 className="text-lg font-semibold">Founder</h2>
            <p className="mt-3 m-0 font-semibold">Pankaj Kumar</p>
            <p className="meta mt-1 m-0">Data scientist. MSc Data Science, Liverpool John Moores University.</p>
            <p className="text-ink-2 mt-4 m-0 text-sm">
              Five years of freight analytics, then AI systems and independent research that rechecks published studies.
            </p>
            <a href="https://pankaj.nordneuron.com/about" className="link mt-4 inline-block">Pankaj&apos;s own site</a>
          </aside>
        </section>

        <section className="section band">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <h2 className="lg:col-span-4">What we stand on</h2>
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

        <section className="section">
          <div className="wrap flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn">Start a project</Link>
            <Link href="/work" className="btn btn-quiet">See the work</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
