import type { Metadata } from "next";
import { articles } from "./insights";

const SITE = "https://nordneuron.com";
const FALLBACK_IMAGE = "/architecture.png";

// Article pages are client components, so they cannot export metadata themselves and used to inherit the
// homepage's title, URL and image when shared (LinkedIn, Slack, WhatsApp showed the homepage card). Each
// article folder has a small server layout that calls this with its own path.
export function articleMetadata(href: string): Metadata {
  const a = articles.find((x) => x.href === href);
  if (!a) throw new Error(`No article listed in app/lib/insights.ts for ${href}`);
  const url = `${SITE}${a.href}`;
  const image = `${SITE}${a.image || FALLBACK_IMAGE}`;
  const title = `${a.title} | NordNeuron`;
  return {
    title,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: a.title,
      description: a.description,
      url,
      siteName: "NordNeuron",
      type: "article",
      locale: "en_US",
      images: [{ url: image, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [image] },
  };
}
