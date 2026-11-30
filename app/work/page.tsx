import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { builds } from "../lib/company";

export const metadata: Metadata = {
  title: "Work: products and builds across industries | NordNeuron",
  description:
    "Products and custom builds by NordNeuron across freight, pharma, public services, legal, education, security and on-device AI.",
  alternates: { canonical: "https://nordneuron.com/work" },
};

const isExternal = (href: string) => href.startsWith("http");

export default function WorkPage() {
  const industries = Array.from(new Set(builds.map((b) => b.industry)));
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-16 pb-10 md:pt-24 md:pb-14">
          <h1>Work</h1>
          <p className="lead mt-6 text-ink-2 max-w-[60ch]">
            Products we run and systems we&apos;ve built, across {industries.length} industries. Several are open source,
            so you can read the code before you talk to us.
          </p>
          <nav aria-label="Industries" className="mt-8 flex flex-wrap gap-x-1 -ml-2">
            {industries.map((ind) => (
              <a key={ind} href={`#${ind.toLowerCase().replace(/\s+/g, "-")}`} className="nav-link">{ind}</a>
            ))}
          </nav>
        </section>

        <section className="wrap pb-[var(--section-gap-s)]">
          {industries.map((ind) => (
            <div key={ind} id={ind.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-[calc(var(--nav-h)+16px)] mt-10 first:mt-0">
              <h2 className="text-[length:var(--text-2xl)] mb-2">{ind}</h2>
              <div className="rows">
                {builds.filter((b) => b.industry === ind).map((b) => (
                  <Link
                    key={b.name}
                    href={b.href}
                    {...(isExternal(b.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="row-link"
                  >
                    <h3 className="text-xl md:text-2xl">{b.name}</h3>
                    <p className="text-ink-2 m-0 max-w-[60ch]">{b.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <p className="meta mt-12">
            Research and personal projects, including six public rechecks of published studies, are on{" "}
            <a href="https://pankaj.nordneuron.com/work" className="link">Pankaj&apos;s site</a>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
