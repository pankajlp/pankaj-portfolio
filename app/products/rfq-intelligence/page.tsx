import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import PilotSteps from "../../components/PilotSteps";
import FeaturedProjects from "../../components/Featuredprojects";
import LatestInsights from "../../components/LatestInsights";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "RFQ Intelligence: RFQs priced from your own rates | NordNeuron",
  description:
    "RFQ Intelligence turns RFQs in any format into clean lane tables priced from your own rate history. Built for Indian freight forwarders and NVOCCs. Try it free on 5 RFQs.",
  alternates: { canonical: "https://nordneuron.com/products/rfq-intelligence" },
};

// The freight product page: what used to be the nordneuron.com homepage.
export default function RfqIntelligencePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        <Hero />
        <PilotSteps />
        <FeaturedProjects />
        <LatestInsights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
