import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = { title: "Page not found | NordNeuron", description: "This page does not exist or has moved." };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink pt-[var(--nav-h)]">
        <section className="wrap py-24 md:py-32">
          <p className="meta m-0 font-semibold">404</p>
          <h1 className="mt-4 max-w-[16ch]">This page isn&apos;t here.</h1>
          <p className="lead mt-6 text-ink-2 max-w-[52ch]">It may have moved, or the address may have a typo. These are the usual places to go next.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn">Go to the home page</Link>
            <Link href="/solutions" className="btn btn-quiet">See all solutions</Link>
            <Link href="/contact" className="btn btn-quiet">Contact us</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
