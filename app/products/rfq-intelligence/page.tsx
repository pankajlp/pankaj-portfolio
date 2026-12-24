import { pageMetadata } from "../../lib/metadata";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import PilotSteps from "../../components/PilotSteps";
import DemoVideo from "../../components/DemoVideo";
import SolutionCard from "../../components/SolutionCard";
import { solutions } from "../../lib/solutions";
import LatestInsights from "../../components/LatestInsights";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export const metadata = pageMetadata({
  title: "RFQ Intelligence: answer freight tenders from one place",
  description:
    "Take in a customer RFQ in any format, split it to your pricing teams, merge their returns and fill in the customer's file. Free to try on 5 RFQs.",
  path: "/products/rfq-intelligence",
});

// The freight product page: what used to be the nordneuron.com homepage.
export default function RfqIntelligencePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        <Hero />
        <DemoVideo />
        <PilotSteps />
        <section className="section">
          <div className="wrap">
            <h2>Everything in the product</h2>
            <p className="lead text-ink-2 mt-4 mb-12 max-w-[56ch]">{solutions.length} solutions, from the RFQ in the inbox to the lessons after the award.</p>
            <div className="grid grid-cols-1 gap-[var(--gap-columns)] sm:grid-cols-2 lg:grid-cols-3">
              {solutions.map((s) => <SolutionCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
        <LatestInsights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
