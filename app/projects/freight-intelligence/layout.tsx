import { pageMetadata } from "../../lib/metadata";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Freight Intelligence Platform",
  description: "Freight profitability, RFQ trends and carrier performance in one analytics platform, shown with sample data.",
  path: "/projects/freight-intelligence",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
