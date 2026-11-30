"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import TransitionLink from "./TransitionLink";

const PRODUCTS = [
  { label: "RFQ Intelligence", detail: "For freight forwarders", href: "/products/rfq-intelligence" },
  { label: "PharmaCare Intelligence", detail: "For pharma access and safety teams", href: "/products/pharmacare" },
];

const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

// Freight pages keep the pilot as the one action; everywhere else it's a project enquiry.
const FREIGHT_PATHS = ["/products/rfq-intelligence", "/rfq", "/projects", "/case-studies"];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement | null>(null);

  const freight = FREIGHT_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const cta = freight ? { label: "Try it free", href: "/rfq#pilot" } : { label: "Start a project", href: "/contact" };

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

  // Close the Products menu on outside click or Escape.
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
  const productsActive = PRODUCTS.some((p) => isActive(p.href)) || pathname === "/rfq";

  return (
    <>
      <a href="#main" className="skip btn btn-sm">Skip to content</a>
      <nav
        aria-label="Primary"
        className={`fixed top-0 left-0 w-full z-[300] bg-paper border-b transition-colors duration-200 ${scrolled || menuOpen ? "border-rule-2" : "border-rule"}`}
      >
        <div className="wrap flex items-center justify-between h-[var(--nav-h)]">
          <TransitionLink href="/" onClick={() => setMenuOpen(false)} className="flex items-center shrink-0" aria-label="NordNeuron home">
            <NordNeuronMark />
          </TransitionLink>

          <div className="hidden lg:flex items-center gap-1">
            <div ref={productsRef} className="relative">
              <button
                type="button"
                className="nav-link gap-1"
                aria-expanded={productsOpen}
                aria-controls="products-menu"
                aria-current={productsActive ? "true" : undefined}
                onClick={() => setProductsOpen((v) => !v)}
              >
                Products <ChevronDown size={14} aria-hidden="true" className={`transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`} />
              </button>
              {productsOpen && (
                <div id="products-menu" className="panel absolute left-0 top-full mt-2 w-80 p-2 shadow-[0_12px_32px_rgb(23_32_43/0.12)]">
                  {PRODUCTS.map((p) => (
                    <TransitionLink
                      key={p.href}
                      href={p.href}
                      onClick={() => setProductsOpen(false)}
                      className="block rounded-[var(--radius-control)] px-3 py-2.5 hover:bg-paper-3"
                      aria-current={isActive(p.href) ? "page" : undefined}
                    >
                      <span className="block font-semibold text-ink">{p.label}</span>
                      <span className="block meta">{p.detail}</span>
                    </TransitionLink>
                  ))}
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
              <p className="meta m-0 mb-1">Products</p>
              <div className="rows mb-6">
                {PRODUCTS.map((p) => (
                  <TransitionLink
                    key={p.href}
                    href={p.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3 font-display text-2xl ${isActive(p.href) ? "text-accent" : "text-ink"}`}
                  >
                    {p.label}
                  </TransitionLink>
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
