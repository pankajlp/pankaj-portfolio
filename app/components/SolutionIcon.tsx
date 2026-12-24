import { Award, BookOpen, ChartColumn, Coins, FileInput, FilePenLine, FileSpreadsheet, GitMerge, Inbox, MessageSquareText, ShieldCheck, Sparkles, Split, Workflow, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { Award, BookOpen, ChartColumn, Coins, FileInput, FilePenLine, FileSpreadsheet, GitMerge, Inbox, MessageSquareText, ShieldCheck, Sparkles, Split, Workflow };

// A solution's icon in a steel tile, so the catalogue reads as one set.
export default function SolutionIcon({ name, size = 20, tone = "steel", className = "" }: { name: string; size?: number; tone?: "steel" | "signal"; className?: string }) {
  const Icon = ICONS[name] ?? FileInput;
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-[var(--radius-control)] ${tone === "signal" ? "bg-signal text-[#17202b]" : "bg-accent text-white"} ${className}`}
      style={{ width: size * 2.2, height: size * 2.2 }}
    >
      <Icon size={size} strokeWidth={1.75} />
    </span>
  );
}
