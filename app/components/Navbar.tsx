"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import TransitionLink from "./TransitionLink";
import SolutionIcon from "./SolutionIcon";
import { solutionGroups, solutionsIn } from "../lib/solutions";

const NAV_ITEMS = [
  { label: "Product", href: "/products/rfq-intelligence" },
  { label: "Live demo", href: "/demo" },
  { label: "Free pilot", href: "/rfq" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];


export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement | null>(null);

  // The site is freight only for now, so the one action everywhere is the pilot.
  const cta = { label: "Try it free", href: "/rfq#pilot" };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close the Solutions menu on outside click or Escape.
  useEffect(() => {
    if (!productsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!productsRef.current?.contains(e.target as Node)) setProductsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProductsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [productsOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const productsActive = isActive("/solutions");

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <nav
        aria-label="Primary"
        className={`fixed top-0 left-0 w-full z-[300] bg-paper border-b transition-colors duration-200 ${scrolled || menuOpen ? "border-rule-2" : "border-rule"}`}
      >
        <div className="wrap flex items-center justify-between h-[var(--nav-h)]">
          <TransitionLink href="/" onClick={() => setMenuOpen(false)} className="flex items-center shrink-0" aria-label="NordNeuron home">
            <NordNeuronMark />
          </TransitionLink>

          <div className="hidden lg:flex items-center gap-1">
            <div ref={productsRef}>
              <button
                type="button"
                className="nav-link gap-1"
                aria-expanded={productsOpen}
                aria-controls="solutions-menu"
                aria-current={productsActive ? "true" : undefined}
                onClick={() => setProductsOpen((v) => !v)}
              >
                Solutions <ChevronDown size={14} aria-hidden="true" className={`transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`} />
              </button>
              {productsOpen && (
                <div id="solutions-menu" className="absolute left-0 right-0 top-full border-y border-rule-2 bg-paper shadow-[0_18px_40px_rgb(23_32_43/0.14)]">
                  <div className="wrap grid grid-cols-5 gap-6 py-8">
                    {solutionGroups.map((g) => (
                      <div key={g.id}>
                        <p className="meta m-0 mb-3 font-semibold uppercase tracking-[0.1em] text-[0.72rem]">{g.name}</p>
                        <ul className="m-0 p-0 list-none grid gap-1">
                          {solutionsIn(g.id).map((s) => (
                            <li key={s.slug}>
                              <TransitionLink
                                href={`/solutions/${s.slug}`}
                                onClick={() => setProductsOpen(false)}
                                className="flex items-start gap-3 rounded-[var(--radius-control)] p-2 -ml-2 hover:bg-paper-3"
                                aria-current={isActive(`/solutions/${s.slug}`) ? "page" : undefined}
                              >
                                <SolutionIcon name={s.icon} size={14} />
                                <span className="text-sm font-semibold leading-snug text-ink">{s.name}</span>
                              </TransitionLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-rule bg-paper-2">
                    <div className="wrap flex items-center justify-between gap-6 py-3">
                      <p className="meta m-0">All part of RFQ Intelligence, for freight forwarders and NVOCCs.</p>
                      <TransitionLink href="/solutions" onClick={() => setProductsOpen(false)} className="link text-sm inline-flex items-center gap-1.5">
                        See all solutions <ArrowRight size={14} aria-hidden="true" />
                      </TransitionLink>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {NAV_ITEMS.map((item) => (
              <TransitionLink key={item.label} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </TransitionLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <TransitionLink href={cta.href} className="hidden sm:inline-flex btn btn-sm">{cta.label}</TransitionLink>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden btn btn-quiet btn-sm w-11 px-0"
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[290] lg:hidden bg-paper pt-[var(--nav-h)] overflow-y-auto"
          >
            <nav aria-label="Menu" className="wrap flex flex-col py-8">
              <TransitionLink
                href="/solutions"
                onClick={() => setMenuOpen(false)}
                className={`block py-3 font-display text-2xl ${isActive("/solutions") ? "text-accent" : "text-ink"}`}
              >
                Solutions
              </TransitionLink>
              <div className="mb-6 grid gap-4 border-t border-rule pt-4">
                {solutionGroups.map((g) => (
                  <div key={g.id}>
                    <p className="meta m-0 mb-1 font-semibold">{g.name}</p>
                    <ul className="m-0 p-0 list-none">
                      {solutionsIn(g.id).map((s) => (
                        <li key={s.slug}>
                          <TransitionLink href={`/solutions/${s.slug}`} onClick={() => setMenuOpen(false)} className="block py-1.5 text-ink-2">
                            {s.name}
                          </TransitionLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="rows">
                {NAV_ITEMS.map((item) => (
                  <TransitionLink
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block py-3 font-display text-2xl ${isActive(item.href) ? "text-accent" : "text-ink"}`}
                  >
                    {item.label}
                  </TransitionLink>
                ))}
              </div>
              <TransitionLink href={cta.href} onClick={() => setMenuOpen(false)} className="btn mt-10 self-start">{cta.label}</TransitionLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Brand mark: hexagon network with a signal-yellow core. */
function NordNeuronMark() {
  const edges = [[24, 10, 24, 23], [24, 23, 35, 29], [24, 23, 13, 29], [35, 17, 24, 23], [13, 17, 24, 23]];
  const nodes = [[24, 10], [35, 17], [35, 29], [24, 36], [13, 29], [13, 17]];
  return (
    <svg width="200" height="40" viewBox="0 0 240 48" xmlns="http://www.w3.org/2000/svg" role="img" className="h-8 w-auto">
      <title>NordNeuron</title>
      <polygon points="24,5 40,14 40,32 24,41 8,32 8,14" fill="none" stroke="var(--color-muted)" strokeWidth="1.1" />
      {edges.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-muted)" strokeWidth="0.9" />)}
      {nodes.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.5" fill="var(--color-paper-2)" stroke="var(--color-ink-2)" strokeWidth="1.1" />)}
      <circle cx="24" cy="23" r="5.5" fill="var(--color-signal)" />
      <circle cx="24" cy="23" r="2.6" fill="var(--color-ink)" />
      <text x="54" y="30" fontFamily="var(--font-display)" fontSize="20" fontWeight="600" fill="var(--color-ink)">
        Nord<tspan dx="6" fontWeight="500" fill="var(--color-ink-2)">Neuron</tspan>
      </text>
    </svg>
  );
}
