"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { FyllupLogo } from "@/components/brand/fyllup-logo";

const spring = { type: "spring" as const, stiffness: 300, damping: 30 };

const mobileMenuLight =
  "relative border-b border-slate-200 bg-white px-6 pb-10 pt-24 shadow-lg";

const mobileMenuDark =
  "relative border-b border-zinc-800 bg-zinc-900 px-6 pb-10 pt-24 text-white shadow-lg";

const navLinks = [
  { label: "Club", href: "/#hero" },
  { label: "Features", href: "/#features" },
  { label: "Getränke", href: "/#drinks" },
] as const;

export function Header() {
  const pathname = usePathname();
  const isDark = pathname?.startsWith("/partner");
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

  const linkClass = (href: string) =>
    `text-lg font-medium transition-colors ${
      isDark
        ? pathname === "/partner" && href === "/partner"
          ? "text-[#b1b6f6]"
          : "text-zinc-200 hover:text-white"
        : "text-slate-900 hover:text-slate-800"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] flex h-20 items-center border-b px-6 ${
        isDark
          ? "border-zinc-800 bg-zinc-900"
          : "border-slate-200 bg-white"
      }`}
      role="banner"
    >
      <div
        className={`relative flex h-full w-full min-w-0 items-center justify-between gap-3 ${
          menuOpen ? "z-[130]" : ""
        }`}
      >
        <Link
          href="/"
          className="relative z-20 flex shrink-0 items-center"
          aria-label="Fyllup Startseite"
        >
          <FyllupLogo inverted={!!isDark} size="lg" priority />
        </Link>

        <nav
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex md:items-center md:gap-x-8"
          aria-label="Hauptmenü"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-sm font-semibold tracking-tight transition-colors ${
                isDark
                  ? "text-zinc-300 hover:text-white"
                  : "text-slate-900 hover:text-slate-600"
              }`}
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
              href="/#hero"
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-2xl border px-5 py-2 text-sm font-semibold transition-colors active:scale-95 ${
                isDark
                  ? "border-zinc-600 text-white hover:bg-zinc-800"
                  : "border-slate-300 text-slate-900 hover:bg-slate-50"
              }`}
            >
              Mitglied werden
            </Link>
          </motion.div>
          <motion.div
            className="hidden md:block"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={spring}
          >
            <Link
              href="/partner"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-2xl bg-[#b1b6f6] px-6 py-2 text-sm font-semibold text-slate-950 transition-colors hover:brightness-95 active:scale-95"
            >
              Partner werden
            </Link>
          </motion.div>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-200 active:scale-95 md:hidden ${
              isDark
                ? "text-zinc-100 hover:bg-white/10"
                : "text-slate-900 hover:bg-black/5"
            }`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" strokeWidth={2} /> : <Menu className="h-6 w-6" strokeWidth={2} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-nav-overlay"
            id="mobile-nav-overlay"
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
              className={`absolute inset-x-0 top-0 max-h-[min(100dvh,100vh)] overflow-y-auto ${isDark ? mobileMenuDark : mobileMenuLight}`}
              initial={{ y: "-104%" }}
              animate={{ y: 0 }}
              exit={{ y: "-104%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              aria-label="Mobiles Menü"
              onClick={(e) => e.stopPropagation()}
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block rounded-2xl px-3 py-3 ${linkClass(link.href)}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/#hero"
                  className={`inline-flex items-center justify-center rounded-2xl border px-5 py-3 text-base font-semibold active:scale-95 ${
                    isDark
                      ? "border-zinc-600 text-white hover:bg-zinc-800"
                      : "border-slate-300 text-slate-900 hover:bg-slate-50"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  Mitglied werden
                </Link>
                <Link
                  href="/partner"
                  className="inline-flex items-center justify-center rounded-2xl bg-[#b1b6f6] px-5 py-3 text-base font-semibold text-slate-950 hover:brightness-95 active:scale-95"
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

// ─── Fat Footer ─────────────────────────────────────────────────────────────
const footerCols = [
  {
    title: "Club",
    links: [
      { label: "Was ist Fyllup?", href: "/#about" },
      { label: "So funktioniert's", href: "/#features" },
      { label: "Getränkewelten", href: "/#drinks" },
      { label: "Mitglied werden", href: "/#hero" },
      { label: "App Store", href: "/#app-store" },
    ],
  },
  {
    title: "Partner",
    links: [
      { label: "Partner werden", href: "/partner#lead-form" },
      { label: "Vorteile", href: "/partner#why-fyllup" },
      { label: "Ablauf", href: "/partner#how-it-works" },
      { label: "FAQ", href: "/partner#faq" },
      { label: "Kontakt", href: "mailto:partner@fyllup.club" },
    ],
  },
  {
    title: "Rechtliches",
    links: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
      { label: "AGB", href: "/agb" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
  {
    title: "Kontakt",
    links: [
      { label: "hello@fyllup.club", href: "mailto:hello@fyllup.club" },
      { label: "partner@fyllup.club", href: "mailto:partner@fyllup.club" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/fyllup.club",
      },
      { label: "TikTok", href: "https://www.tiktok.com/@fyllup" },
    ],
  },
];

export function Footer() {
  const pathname = usePathname();
  const isDark = pathname?.startsWith("/partner");

  return (
    <footer
      className={`relative border-t ${
        isDark
          ? "border-zinc-800 bg-zinc-900 text-zinc-400"
          : "border-slate-200 bg-white text-slate-600"
      }`}
      role="contentinfo"
    >
      {/* Giant ghosted logo — background brand presence */}
      <div
        className={`pointer-events-none absolute -bottom-6 -right-8 select-none ${
          isDark ? "opacity-[0.025]" : "opacity-[0.04]"
        }`}
        aria-hidden="true"
      >
        <Image
          src="/logo.svg"
          alt=""
          width={540}
          height={174}
          className={`w-[540px] ${isDark ? "brightness-[10]" : ""}`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        {/* Top grid */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5 md:gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-6 flex items-center">
              <FyllupLogo inverted={isDark} size="xl" />
            </div>
            <p
              className={`mt-3 text-sm leading-relaxed ${
                isDark ? "text-zinc-400" : "text-slate-500"
              }`}
            >
              50 % Rabatt auf dein
              <br />
              Lieblingsgetränk – täglich.
            </p>
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-2xl bg-[#b1b6f6]/20 px-3 py-1.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b1b6f6]" />
              <span className={`text-xs font-medium ${isDark ? "text-[#b1b6f6]" : "text-[#6b77d9]"}`}>
                Bald verfügbar
              </span>
            </div>
          </div>

          {/* Link columns */}
          {footerCols.map((col) => (
            <div key={col.title}>
              <h3
                className={`text-xs font-semibold uppercase tracking-widest ${
                  isDark ? "text-zinc-500" : "text-slate-400"
                }`}
              >
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={`${col.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className={`text-sm transition-colors hover:text-[#b1b6f6] ${
                        isDark ? "text-zinc-400" : "text-slate-500"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className={`mt-14 flex flex-col items-start gap-3 border-t pt-8 md:flex-row md:items-center md:justify-between ${
            isDark ? "border-white/5" : "border-black/5"
          }`}
        >
          <p className="text-xs">
            © {new Date().getFullYear()} Fyllup Club GmbH. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-emerald-500">Alle Systeme operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
