import { articleMetadata } from "../../lib/articleMetadata";

export const metadata = articleMetadata("/insights/text-to-sql-for-operational-analytics");

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return children;
}
