import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { posts, postBySlug, formatDate } from "../../lib/posts";
import { articleMetadata } from "../../lib/articleMetadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return articleMetadata(`/insights/${slug}`);
}

// Paragraph strings use **bold** for lead-ins; nothing else is parsed.
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") ? <strong key={i} className="text-ink">{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  const more = [...posts]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <main id="main" className="min-h-dvh bg-paper text-ink pt-[var(--nav-h)]">
      <Navbar />

      <article className="max-w-3xl mx-auto px-6 pt-16 pb-20 md:pt-20">
        <p className="meta m-0">
          <Link href="/insights" className="link">Insights</Link>
          <span aria-hidden> / </span>
          {post.category}
        </p>

        <h1 className="mt-6 text-3xl md:text-[46px] leading-[1.1] font-display text-ink">{post.title}</h1>
        <p className="mt-6 text-lg leading-[1.7] text-muted italic">{post.subtitle}</p>

        <p className="mt-8 text-sm text-muted">
          NordNeuron, <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readMin} min read
        </p>
      </article>

      <figure className="max-w-5xl mx-auto px-6 -mt-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-card border border-rule">
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
        </div>
        <figcaption className="mt-3 text-xs text-muted">Illustration generated for NordNeuron.</figcaption>
      </figure>

      <div className="max-w-3xl mx-auto px-6 pb-24">
        <section className="mt-14 space-y-7 text-lg leading-[2] text-ink">
          {post.intro.map((p, i) => (
            <p key={i}><Rich text={p} /></p>
          ))}
        </section>

        {post.sections.map((s) => (
          <section key={s.heading} className="mt-20">
            <h2 className="text-2xl leading-[1.2] font-display text-ink">{s.heading}</h2>
            <div className="mt-8 space-y-7 text-lg leading-[2] text-ink">
              {s.paras.map((p, i) => (
                <p key={i}><Rich text={p} /></p>
              ))}
            </div>
          </section>
        ))}

        {post.sources.length > 0 && (
          <section className="mt-20 rounded-card border border-rule-2 bg-paper-2 p-6 md:p-8">
            <h2 className="text-lg font-display text-ink m-0">Sources</h2>
            <p className="mt-2 text-sm text-muted">
              Figures are as published by the sources below on the dates shown. Company figures are the companies&apos; own claims.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-[1.7] text-ink-2 list-none p-0">
              {post.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-2 underline underline-offset-4">
                    {src.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="h-px bg-paper-3 my-16" />

        <div className="border-l-[3px] border-rule-2 pl-6 text-lg italic leading-[2] text-muted">
          NordNeuron builds RFQ and tender software for freight forwarders: reading customer workbooks into clean lane
          tables, routing lines to pricing teams, suggesting rates from your own history, and keeping every round on record.
        </div>

        <div className="mt-12 rounded-card border border-accent/30 bg-accent-wash p-6 md:p-8">
          <p className="text-md leading-[1.8] text-ink m-0">
            Send us five real RFQs and your rate sheet, and we&apos;ll return clean lane tables with suggested rates from your
            own history within 24 hours. Free.
          </p>
          <a href="/rfq#pilot" className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-ink text-xs hover:bg-accent-2 transition-colors duration-300">
            Try the free pilot
          </a>
        </div>

        <section className="mt-20">
          <h2 className="text-xl font-display text-ink">More insights</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden rounded-card border border-rule">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-3 text-sm leading-[1.5] text-ink group-hover:text-accent-2 m-0">{p.title}</p>
                <p className="meta mt-2 m-0">{formatDate(p.date)}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
