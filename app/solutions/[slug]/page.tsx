import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import { RFQ_DEMO } from "../../lib/company";
import ProductShot from "../../components/ProductShot";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SolutionIcon from "../../components/SolutionIcon";
import SolutionCard from "../../components/SolutionCard";
import { solutionBySlug, solutionGroups, solutions, solutionsIn } from "../../lib/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = solutionBySlug((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: `${s.name} for freight forwarders`, description: s.tagline, path: `/solutions/${s.slug}` });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = solutionBySlug((await params).slug);
  if (!s) notFound();
  const group = solutionGroups.find((g) => g.id === s.group)!;
  const groupIndex = solutionGroups.indexOf(group);
  const related = [
    ...solutionsIn(s.group).filter((x) => x.slug !== s.slug),
    ...solutionsIn(solutionGroups[(groupIndex + 1) % solutionGroups.length].id),
  ].slice(0, 3);

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        <section
          className="steel pt-[var(--nav-h)] bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(90deg, rgb(8 20 34 / 94%) 0%, rgb(8 20 34 / 82%) 50%, rgb(8 20 34 / 50%) 100%), url('${group.image}')`,
          }}
        >
          <div className="wrap py-16 md:py-24">
            <nav aria-label="Breadcrumb" className="meta">
              <Link href="/solutions" className="link">Solutions</Link>
              <span aria-hidden="true"> / </span>
              <Link href={`/solutions#${group.id}`} className="link">{group.name}</Link>
            </nav>
            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start">
              <SolutionIcon name={s.icon} size={26} tone="signal" />
              <div>
                <h1 className="max-w-[20ch] text-[length:var(--text-display-s)] leading-[1.05]">{s.name}</h1>
                <p className="lead mt-5 text-ink-2 max-w-[56ch]">{s.tagline}</p>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/rfq#pilot" className="btn">Try it free on 5 RFQs</Link>
              {s.notInDemo
                ? <Link href="/contact?topic=RFQ+Intelligence" className="btn btn-quiet">Ask for a walkthrough</Link>
                : <a href={RFQ_DEMO} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">Open the live demo</a>}
            </div>
            {s.notInDemo && <p className="meta mt-4 mb-0">New release: not in the public demo yet.</p>}
          </div>
        </section>

        {s.screen && (
          <section className="section border-b border-rule" aria-label={`${s.name} in the product`}>
            <div className="wrap max-w-[1100px]"><ProductShot screen={s.screen} sizes="(min-width: 1100px) 1050px, (min-width: 640px) 100vw, 175vw" /></div>
          </section>
        )}

        <section className="section">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="meta m-0 font-semibold uppercase tracking-[0.12em]">The problem</p>
              <p className="text-[length:var(--text-lg)] leading-relaxed mt-4 mb-0">{s.problem}</p>
              <div className="panel mt-8 p-5">
                <p className="meta m-0">Built for</p>
                <p className="m-0 mt-1 font-semibold">{s.forWho}</p>
                <p className="meta m-0 mt-4">Part of</p>
                <p className="m-0 mt-1 font-semibold"><Link href="/products/rfq-intelligence" className="link">RFQ Intelligence</Link></p>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="text-[length:var(--text-2xl)]">What it does</h2>
              <ul className="m-0 mt-6 p-0 list-none rows">
                {s.capabilities.map((c) => (
                  <li key={c.title} className="py-5 flex gap-4">
                    <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <h3 className="text-[length:var(--text-md)] font-semibold">{c.title}</h3>
                      <p className="text-ink-2 mt-1 mb-0">{c.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section band">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <h2 className="text-[length:var(--text-2xl)]">Works well with</h2>
              <Link href="/solutions" className="link">All {solutions.length} solutions</Link>
            </div>
            <div className="grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <SolutionCard key={r.slug} s={r} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
