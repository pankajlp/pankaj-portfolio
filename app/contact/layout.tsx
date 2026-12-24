import { pageMetadata } from "../lib/metadata";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Contact NordNeuron",
  description: "Ask about RFQ Intelligence, the free pilot or a private install. We reply within 24 to 48 hours.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
