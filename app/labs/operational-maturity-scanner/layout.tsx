import { pageMetadata } from "../../lib/metadata";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Operational maturity scanner",
  description: "Ten questions on data, reporting and automation that show where your operations team stands today.",
  path: "/labs/operational-maturity-scanner",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
