import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SolutionIcon from "./SolutionIcon";
import type { Solution } from "../lib/solutions";

// One solution in the catalogue grid: the whole card is the link.
export default function SolutionCard({ s }: { s: Solution }) {
  return (
    <Link
      href={`/solutions/${s.slug}`}
      className="group panel flex h-full flex-col p-6 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_12px_28px_rgb(23_32_43/0.10)]"
    >
      <div className="flex items-start justify-between gap-3">
        <SolutionIcon name={s.icon} />
        {s.notInDemo && <span className="rounded-[var(--radius-pill)] bg-signal px-2.5 py-0.5 text-xs font-semibold text-[#17202b]">New</span>}
      </div>
      <h3 className="mt-5 text-[length:var(--text-lg)] leading-snug">{s.name}</h3>
      <p className="text-ink-2 mt-2 mb-0 text-[0.95rem]">{s.tagline}</p>
      <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Learn more <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
