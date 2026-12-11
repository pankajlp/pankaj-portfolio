import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssistant";
import { products, services, shownBuilds, steps, trust, SHOW_SERVICES } from "./lib/company";

const isExternal = (href: string) => href.startsWith("http");
const ext = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

// Company home: what NordNeuron builds at a glance. The product comes first;
// builds and proof follow (services are hidden for now).
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        {/* Hero */}
        <section
          className="steel border-b border-rule pt-[var(--nav-h)] bg-cover bg-[position:68%_center] max-md:bg-[position:24%_center]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(8 20 34 / 88%) 0%, rgb(8 20 34 / 72%) 48%, rgb(8 20 34 / 42%) 100%), url('/nordneuron-intelligence-campus.jpg')",
          }}
        >
          <div className="wrap py-16 md:py-24">
            <h1 className="max-w-[20ch] text-[length:clamp(2.75rem,3.6vw+1rem,4.75rem)] leading-[1.02]">
              We design and build AI systems for operations-heavy work.
            </h1>
            <p className="lead mt-6 text-ink-2 max-w-[56ch]">
              RFQ Intelligence takes freight forwarders from the customer&apos;s RFQ to a filled quote file, with your pricing teams in the loop.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn">Start a project</Link>
              <a href="#products" className="btn btn-quiet">See our product</a>
            </div>
          </div>
        </section>

        {/* Products, shown as equals */}
        <section id="products" className="section band scroll-mt-[var(--nav-h)]">
          <div className="wrap">
            <div className="grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-4 md:grid-cols-12 md:items-end mb-10">
              <h2 className="md:col-span-6">Our product</h2>
              <p className="lead text-ink-2 md:col-span-5 md:col-start-8">
                Built, run and improved by us. Try it on your own RFQs before anyone pays.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-[var(--gap-columns)]">
              {products.map((p) => (
                <article key={p.slug} className="panel steel flex flex-col p-6 md:p-8">
                  <p className="meta m-0">{p.audience}</p>
                  <h3 className="mt-2 text-[length:var(--text-2xl)]">{p.name}</h3>
                  <p className="text-ink-2 mt-3 m-0 max-w-[48ch]">{p.promise}</p>
                  <div className="mt-6 rounded-[var(--radius-card)] bg-paper-2 border border-rule px-4 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <code className="text-sm text-muted">{p.sample.label}</code>
                      <span className="text-xl font-semibold text-accent tabular-nums">{p.sample.value}</span>
                    </div>
                    <p className="meta mt-1 m-0">{p.sample.note}</p>
                  </div>
                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link href={p.cta.href} {...ext(p.cta.href)} className="btn">{p.cta.label}</Link>
                    {p.demo && p.demo !== p.cta.href && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="link">Open the live demo</a>
                    )}
                    <Link href={p.href} className="link">How {p.name} works</Link>
                  </div>
                </article>
              ))}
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

        {/* Selected builds */}
        <section className="section band">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <h2>Selected builds</h2>
              <Link href="/work" className="link">All work</Link>
            </div>
            <ul className="m-0 p-0 list-none grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3">
              {shownBuilds.slice(0, 6).map((b) => (
                <li key={b.name}>
                  <Link href={b.href} {...ext(b.href)} className="group block h-full border-t border-rule-2 pt-5">
                    <p className="meta m-0">{b.industry}</p>
                    <h3 className="mt-1 transition-colors duration-200 group-hover:text-accent">{b.name}</h3>
                    <p className="text-ink-2 text-sm mt-2 m-0">{b.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How we work: a real sequence, so the numbers carry meaning */}
        <section className="section">
          <div className="wrap">
            <h2 className="mb-12">How we work</h2>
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

        {/* Why trust us */}
        <section className="section band">
          <div className="wrap grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
            <h2 className="lg:col-span-4">Why trust us</h2>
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
              <h2 className="text-[length:var(--text-display)] leading-none max-w-[14ch]">Tell us what you need built.</h2>
              <p className="lead text-ink-2 mt-6">Freight, or something else entirely. You&apos;ll hear back within two working days.</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 grid gap-6 justify-items-start">
              <Link href="/contact" className="btn">Start a project</Link>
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
