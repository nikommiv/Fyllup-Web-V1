"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { FyllupLogo } from "@/components/brand/fyllup-logo";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const mobileMenuDark =
  "relative border-b border-zinc-800 bg-zinc-900 px-6 pb-10 pt-24 text-white shadow-lg";

const partnerNavLinks = [
  { label: "Vorteile", href: "#why-fyllup" },
  { label: "Ablauf", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
] as const;

/**
 * B2B top bar — matches customer header geometry (true-center nav, mobile sheet).
 * Not used on the Club marketing routes (see `SiteHeader`).
 */
export function PartnerHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[100] flex h-20 items-center border-b border-zinc-800 bg-zinc-950 px-6"
      role="banner"
    >
      <div
        className={`relative flex h-full w-full min-w-0 items-center justify-between gap-3 ${
          menuOpen ? "z-[130]" : ""
        }`}
      >
        <div className="relative z-20 flex min-w-0 flex-shrink-0 items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center rounded-2xl border border-zinc-600 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#b1b6f6] hover:text-[#b1b6f6] sm:px-4 sm:text-sm"
          >
            Für Kaffeeliebhaber
          </Link>
          <Link
            href="/partner"
            className="flex min-w-0 items-center gap-2"
            aria-current={pathname === "/partner" ? "page" : undefined}
          >
            <FyllupLogo inverted size="lg" className="shrink-0" priority />
            <span className="truncate text-lg font-semibold text-white">
              Partner
            </span>
          </Link>
        </div>

        <nav
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex md:items-center md:gap-x-8"
          aria-label="Partner-Hauptmenü"
        >
          {partnerNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-zinc-400 transition-colors hover:text-[#b1b6f6]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-20 flex shrink-0 items-center gap-2 md:gap-3">
          <motion.div
            className="hidden md:block"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={spring}
          >
            <Link
              href="#lead-form"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl bg-[#b1b6f6] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:brightness-95 active:scale-95"
            >
              Partner werden
            </Link>
          </motion.div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-zinc-100 transition-all duration-200 hover:bg-white/10 active:scale-95 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="partner-mobile-nav-overlay"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <X className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="partner-mobile-nav-overlay"
            id="partner-mobile-nav-overlay"
            className="fixed inset-0 z-[110] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-slate-900/40"
              aria-label="Menü schließen"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              className={`absolute inset-x-0 top-0 max-h-[min(100dvh,100vh)] overflow-y-auto ${mobileMenuDark}`}
              initial={{ y: "-104%" }}
              animate={{ y: 0 }}
              exit={{ y: "-104%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              aria-label="Mobiles Partner-Menü"
              onClick={(e) => e.stopPropagation()}
            >
              <ul className="flex flex-col gap-1">
                {partnerNavLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-2xl px-3 py-3 text-lg font-medium text-zinc-200 transition-colors hover:text-white"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="#lead-form"
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-[#b1b6f6] px-5 py-3 text-base font-semibold text-slate-950 hover:brightness-95 active:scale-95"
                  onClick={() => setMenuOpen(false)}
                >
                  Partner werden
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
