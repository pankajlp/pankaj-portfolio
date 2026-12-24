import { pageMetadata } from "../lib/metadata";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { articles } from "../lib/insights";

export const metadata = pageMetadata({
  title: "Insights: freight market, tenders and applied AI",
  description:
    "Notes on the ocean freight market, tender practice and applied AI, written for the people who price ocean freight.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-20 pb-12 md:pt-24 md:pb-16">
          <h1>Insights</h1>
          <p className="lead mt-6 text-ink-2">
            Weekly notes on the freight market, tender practice and applied AI,
            written for the people who price ocean freight.
          </p>
        </section>

        <section className="wrap pb-[var(--section-gap-s)]">
          <div className="rows">
            {articles.map((article, i) => (
              <Link key={article.href} href={article.href} className="group grid grid-cols-1 gap-x-[var(--gap-columns)] gap-y-5 md:grid-cols-12 py-10 items-start">
                <div className="md:col-span-8">
                  <h2 className="text-3xl md:text-4xl max-w-[26ch] transition-colors duration-200 group-hover:text-accent-2 group-active:text-accent">
                    {article.title}
                  </h2>
                  <p className="text-ink-2 mt-4 max-w-[60ch] line-clamp-3">{article.description}</p>
                  <p className="meta mt-4 m-0">{article.category}, {article.meta}</p>
                </div>
                {article.image && (
                  <div className="relative md:col-span-4 aspect-[3/2] overflow-hidden rounded-card border border-rule">
                    <Image src={article.image} alt="" fill loading={i < 2 ? "eager" : "lazy"} sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                )}
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
