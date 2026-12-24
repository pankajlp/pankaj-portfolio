import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DemoVideo from "../components/DemoVideo";
import { RFQ_DEMO } from "../lib/company";

const TITLE = "Live Demo: Freight RFQ Software | NordNeuron";
const TEXT =
  "Click through one ocean freight tender in RFQ Intelligence, from the customer's Excel file to the award. Sample data, read-only, no sign-up.";
const IMAGE = { url: "https://nordneuron.com/images/demo/share-demo.png", width: 1200, height: 630, alt: "RFQ Intelligence live demo: the award page of a sample freight tender" };

export const metadata: Metadata = {
  title: TITLE,
  description: TEXT,
  alternates: { canonical: "https://nordneuron.com/demo" },
  openGraph: { title: TITLE, description: TEXT, url: "https://nordneuron.com/demo", siteName: "NordNeuron", type: "website", images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: TEXT, images: [IMAGE.url] },
};

// The six stops of the demo's own guided tour, in its order: ?tour=n opens the demo at that stop
// (frontend/components/demo-tour.tsx in the platform repository). Screenshots are of the demo workspace.
const stops = [
  { image: "rfq", title: "The customer's RFQ", text: "80 lanes, sent in the customer's own Excel layout. Columns and port names are matched on intake; unclear ports are left to a person." },
  { image: "teams", title: "Pricing teams", text: "One file per pricing team, with only its lanes. Legs no team covers are listed, and returned files are checked before they are merged." },
  { image: "rates", title: "Exchange rates and all-in price", text: "Every charge adds up to one all-in price per container. A missing exchange rate is named, never guessed." },
  { image: "customer-file", title: "The customer's own file", text: "Prices go back into the workbook the customer sent, following fill rules you can read and change." },
  { image: "award", title: "The award", text: "Won, lost or shared, line by line, with the winner and the winning rate when the customer tells you." },
  { image: "learn", title: "What you learn from it", text: "Hit rate and price gaps over all awards, by lane, next to rate trends and unusual quotes." },
];

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap pt-16 pb-14 md:pt-24 md:pb-16">
          <h1 className="max-w-[18ch]">Click through a freight tender yourself.</h1>
          <p className="lead mt-6 max-w-[58ch] text-ink-2">
            The live demo is RFQ Intelligence with sample data. A guided tour follows one RFQ from the
            customer&apos;s file to the award in six stops.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`${RFQ_DEMO}/?tour=1`} target="_blank" rel="noopener noreferrer" className="btn">Start the tour</a>
            <Link href="/rfq#pilot" className="btn btn-quiet">Try it free on 5 RFQs</Link>
          </div>
          <p className="meta mt-5">
            Opens at once, no sign-up. Read-only and shared with other visitors, and it works on a phone. The Demo customers, carriers and rates are fictitious.
          </p>
        </section>

        <section className="section border-y border-rule bg-paper-2" aria-labelledby="stops">
          <div className="wrap">
            <h2 id="stops" className="max-w-[24ch]">Six stops, or go straight to one</h2>
            <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-x-[var(--gap-columns)] gap-y-14 p-0 md:grid-cols-2">
              {stops.map((s, i) => (
                <li key={s.image}>
                  <Image
                    src={`/images/demo/${s.image}.webp`}
                    alt={`${s.title}: the page in the live demo`}
                    width={1562}
                    height={977}
                    sizes="(min-width: 768px) 46vw, 92vw"
                    className="block h-auto w-full rounded-[var(--radius-card)] border border-rule"
                  />
                  <h3 className="mt-5 mb-2">{i + 1}. {s.title}</h3>
                  <p className="m-0 max-w-[56ch] text-ink-2">{s.text}</p>
                  <a href={`${RFQ_DEMO}/?tour=${i + 1}`} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block" aria-label={`Open stop ${i + 1} in the demo: ${s.title}`}>
                    Open this stop
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <DemoVideo className="section border-b border-rule" />

        <section className="section">
          <div className="wrap">
            <h2 className="max-w-[22ch]">Then try it on your own RFQs</h2>
            <p className="lead mt-5 max-w-[56ch] text-ink-2">
              Send 5 real RFQs and get clean lane tables back within 24 hours, with suggested rates from your own history. The pilot is free.
            </p>
            <Link href="/rfq#pilot" className="btn mt-8">Send 5 RFQs, free</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
