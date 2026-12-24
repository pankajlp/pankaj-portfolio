import { pageMetadata } from "../lib/metadata";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { trust } from "../lib/company";

export const metadata = pageMetadata({
  title: "About NordNeuron",
  description:
    "NordNeuron is a small applied-AI company building RFQ Intelligence, tender software for freight forwarders and NVOCCs.",
  path: "/about",
});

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
                NordNeuron is a small applied-AI company. We build software for freight work that runs on documents, rules
                and deadlines.
              </p>
              <p>
                Our product, RFQ Intelligence, takes a customer&apos;s tender from the file in the inbox to the award, for forwarders and NVOCCs.
              </p>
              <p>
                Everything we ship is tested against data where the right answer is known, and decisions that matter stay
                with a person.
              </p>
            </div>
          </div>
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
            <Link href="/rfq#pilot" className="btn">Try it free on 5 RFQs</Link>
            <Link href="/contact" className="btn btn-quiet">Talk to us</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
