import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import PilotSteps from "../../components/PilotSteps";
import DemoVideo from "../../components/DemoVideo";
import FeaturedProjects from "../../components/Featuredprojects";
import LatestInsights from "../../components/LatestInsights";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "RFQ Intelligence: answer freight tenders from one place | NordNeuron",
  description:
    "RFQ Intelligence takes a customer's RFQ in any format, splits the lanes to your pricing teams, merges their returns and fills in the customer's file, with suggested rates from your own history. For freight forwarders and NVOCCs. Try it free on 5 RFQs.",
  alternates: { canonical: "https://nordneuron.com/products/rfq-intelligence" },
};

// The freight product page: what used to be the nordneuron.com homepage.
export default function RfqIntelligencePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        <Hero />
        <DemoVideo />
        <PilotSteps />
        <FeaturedProjects />
        <LatestInsights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
