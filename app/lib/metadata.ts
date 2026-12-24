import type { Metadata } from "next";

export const SITE = "https://nordneuron.com";
export const OG_IMAGE = { url: `${SITE}/og.png`, width: 1200, height: 630, alt: "NordNeuron: every freight tender, from the customer's file to the award" };

// Title, description, canonical URL and share card for one page. Without this a page inherits the home page's.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE}${path === "/" ? "" : path}`;
  const full = title.includes("NordNeuron") ? title : `${title} | NordNeuron`;
  return {
    title: full,
    description,
    alternates: { canonical: url || SITE },
    openGraph: { title: full, description, url, siteName: "NordNeuron", type: "website", locale: "en_US", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [OG_IMAGE.url] },
  };
}
