"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle,
  Coffee,
  CupSoda,
  Leaf,
  Loader2,
  MapPin,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { FyllupLogo } from "@/components/brand/fyllup-logo";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { HowItWorksCarousel } from "@/components/landing/how-it-works-carousel";
import { PhoneMockup } from "@/components/ui/phone-mockup";

/**
 * B2C landing — app-first: solid surfaces, clean typography, photography-led hero.
 * Waitlist multi-step logic preserved (email → name → done).
 */

const cardSpring = {
  type: "spring" as const,
  stiffness: 400,
  damping: 28,
};

const formShell =
  "mx-auto w-full max-w-md rounded-2xl border border-zinc-200/80 bg-white p-6 md:p-8";
const fieldClass =
  "w-full rounded-2xl border-0 bg-zinc-100 px-4 py-3.5 text-sm font-medium text-zinc-950 placeholder:text-zinc-500 outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-2 focus:ring-[#b1b6f6]";
const labelClass =
  "mb-2 block text-left text-xs font-bold uppercase tracking-wide text-zinc-950";
const btnPrimary =
  "flex h-12 w-full items-center justify-center rounded-2xl bg-[#b1b6f6] text-sm font-bold text-slate-950 transition hover:brightness-95 active:scale-[0.98]";
const btnSecondary =
  "flex h-12 w-full items-center justify-center rounded-2xl border-2 border-zinc-950 bg-white text-sm font-bold text-zinc-950 transition hover:bg-zinc-50 active:scale-[0.98]";

const btnTactile = "active:scale-95 transition-transform duration-200";

function WaitlistMultiStep({ idPrefix }: { idPrefix: "hero" | "bottom" }) {
  const [step, setStep] = useState<1 | 2 | "done">(1);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const submitTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const emailId = `waitlist-email-${idPrefix}`;
  const nameId = `waitlist-name-${idPrefix}`;

  useEffect(() => {
    return () => {
      submitTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  const queueSubmitTimer = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    submitTimersRef.current.push(id);
  };

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().includes("@")) setStep(2);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length === 0 || isSubmitting || isSuccess) return;
    setIsSubmitting(true);
    queueSubmitTimer(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      queueSubmitTimer(() => {
        setStep("done");
        setIsSuccess(false);
      }, 800);
    }, 1500);
  };

  if (step === "done") {
    return (
      <div className={`${formShell} text-center`} role="status">
        <p className="text-lg font-bold text-zinc-950">
          Du bist auf der Liste.
        </p>
        <p className="mt-2 text-sm font-medium text-zinc-600">
          Wir melden uns mit Early-Access-Infos an deine E-Mail.
        </p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <form
        onSubmit={handleStep2}
        className={`${formShell} flex flex-col gap-4`}
        aria-label="Warteliste Schritt 2"
      >
        <label htmlFor={nameId} className={labelClass}>
          Vorname
        </label>
        <input
          id={nameId}
          name="given-name"
          type="text"
          autoComplete={
            idPrefix === "hero"
              ? "section-hero given-name"
              : "section-bottom given-name"
          }
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Dein Vorname"
          required
          disabled={isSubmitting || isSuccess}
          className={`${fieldClass} disabled:opacity-60`}
        />
        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          aria-busy={isSubmitting}
          className={`${btnPrimary} ${btnTactile} relative overflow-hidden disabled:opacity-70`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {!isSubmitting && !isSuccess ? (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                Platz sichern
              </motion.span>
            ) : null}
            {isSubmitting ? (
              <motion.span
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-2"
              >
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                <span className="sr-only">Wird gesendet…</span>
              </motion.span>
            ) : null}
            {isSuccess ? (
              <motion.span
                key="success"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2"
              >
                <CheckCircle className="h-5 w-5 shrink-0" aria-hidden />
                Erfolgreich!
              </motion.span>
            ) : null}
          </AnimatePresence>
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleStep1}
      className={`${formShell} flex flex-col gap-4`}
      aria-label="Warteliste Schritt 1"
    >
      <label htmlFor={emailId} className={labelClass}>
        E-Mail-Adresse
      </label>
      <input
        id={emailId}
        name="email"
        type="email"
        autoComplete={
          idPrefix === "hero" ? "section-hero email" : "section-bottom email"
        }
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Deine E-Mail"
        required
        className={fieldClass}
      />
      <button type="submit" className={`${btnSecondary} ${btnTactile}`}>
        Weiter
      </button>
    </form>
  );
}

function AppStoreBadgesRow({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 ${className}`}
      aria-label="App Store und Google Play"
    >
      <a
        href="https://www.apple.com/app-store/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-transform duration-200 hover:scale-105"
      >
        <img
          src="/app-store-badge.svg"
          alt="Download on the App Store"
          className="h-12 w-auto"
        />
      </a>
      <a
        href="https://play.google.com/store/games"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-transform duration-200 hover:scale-105"
      >
        <img
          src="/google-play-badge.svg"
          alt="Get it on Google Play"
          className="h-12 w-auto"
        />
      </a>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="relative bg-white text-zinc-950 antialiased">
      <div className="relative">
        {/* ── Hero: copy + CSS phone map mockup ─ */}
        <section
          id="hero"
          className="scroll-mt-20 border-b border-zinc-100 bg-white pb-20 pt-24 md:pb-28 md:pt-28"
          aria-labelledby="hero-heading"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
            <div className="order-1 max-w-xl md:max-w-none">
              <div className="flex flex-col">
                <ScrollReveal
                  delay={0}
                  className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-600"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-zinc-950" aria-hidden />
                  <span>Deutschland</span>
                  <span className="text-zinc-400" aria-hidden>
                    ·
                  </span>
                  <span className="border-b border-zinc-950 font-semibold text-zinc-950">
                    Partnercafés
                  </span>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <h1
                    id="hero-heading"
                    className="text-5xl md:text-7xl font-bold text-slate-950 tracking-tight text-balance"
                  >
                    Dein Kaffee.<br />
                    <span className="text-primary">Halber Preis.</span>
                    <br />
                    Überall.
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-zinc-600 md:text-xl">
                    Mitgliedschaft für Liebhaber von Kaffee, Matcha &amp; mehr —
                    täglich Vorteile in Partnercafés deutschlandweit.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="mt-6 max-w-xl text-sm font-semibold leading-snug text-zinc-800">
                    Early Access: Die ersten 3 Fyllups geschenkt (ohne Abo).
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.3} className="mt-10 w-full max-w-md">
                  <WaitlistMultiStep idPrefix="hero" />
                </ScrollReveal>

                <ScrollReveal delay={0.3} className="mt-10">
                  <AppStoreBadgesRow className="flex w-full max-w-md flex-col sm:flex-row sm:flex-wrap" />
                </ScrollReveal>

                <ScrollReveal delay={0.35}>
                  <p className="mt-8 max-w-md text-center text-sm font-semibold text-zinc-600 md:text-left">
                    Über 10.000 Kaffeeliebhaber sind schon dabei.
                  </p>
                </ScrollReveal>
              </div>
            </div>

            <ScrollReveal
              delay={0.25}
              className="order-2 flex w-full justify-center md:justify-end"
            >
              <div role="img" aria-label="Fyllup App — Startseite">
                <PhoneMockup
                  imageSrc="/app-home.jpg"
                  alt="Fyllup App Startseite"
                  className="md:max-w-none"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── So funktioniert die App — sticky scroll stack ─────── */}
        <section
          id="features"
          className="scroll-mt-20 border-t border-zinc-100 bg-white pb-12 pt-24 md:pb-16 md:pt-28"
          aria-labelledby="features-heading"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <ScrollReveal>
                <p className="inline-flex rounded-2xl bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-zinc-700 ring-1 ring-zinc-200">
                  So einfach wie 1-2-3
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05}>
                <h2
                  id="features-heading"
                  className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-zinc-950 md:text-4xl lg:text-5xl"
                >
                  So funktioniert Fyllup
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <p className="mt-5 text-lg font-medium leading-relaxed text-zinc-600">
                  Von der Karte bis zur Theke — drei klare Schritte in der Fyllup
                  App.
                </p>
              </ScrollReveal>
            </div>

            <HowItWorksCarousel />

            <ScrollReveal delay={0.1}>
              <p className="mx-auto mt-16 max-w-2xl border-t border-zinc-200 pt-12 text-center text-base font-semibold text-zinc-950 md:mt-20 md:text-lg">
                <span className="font-normal text-zinc-600">Preis:</span>{" "}
                5,99&nbsp;€ mtl. (jährlich) oder 6,99&nbsp;€ mtl. (monatlich).
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Was ist Fyllup? ──────────────────────────────────── */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-zinc-100 bg-white"
          aria-labelledby="about-heading"
        >
          <div className="mx-auto max-w-4xl px-6 py-24 text-center md:py-28">
            <ScrollReveal>
              <h2
                id="about-heading"
                className="mb-8 text-3xl font-bold tracking-tight text-slate-950 md:text-5xl"
              >
                Die Mitgliedschaft für dein{" "}
                <span className="text-primary">tägliches Ritual.</span>
              </h2>
            </ScrollReveal>

            <div className="mx-auto max-w-3xl space-y-8 text-lg leading-relaxed text-slate-600 md:text-xl">
              <ScrollReveal delay={0.1}>
                <p>
                  Warum für richtig guten Kaffee ein Vermögen ausgeben? Mit Fyllup
                  holst du dir{" "}
                  <strong>jeden Tag dein Lieblingsgetränk zum halben Preis</strong>
                  . Ob Flat White, Iced Matcha oder Chai Latte – du zahlst in den
                  besten Partnercafés deiner Stadt immer nur 50%.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p>
                  <strong>Treue, die sich auszahlt:</strong> Sammle mit der
                  integrierten digitalen Stempelkarte bei jedem Besuch Punkte
                  und steige in unserem Level-System auf. Je aktiver du bist,
                  desto exklusivere Rewards und Status-Vorteile schaltest du frei.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6 text-base text-slate-500 shadow-sm">
                  <p className="mb-0">
                    <strong>Win-Win für die Kaffeekultur:</strong> Fyllup ist
                    100% fair. Du sparst massiv im Alltag, und lokale Cafés
                    gewinnen über unsere App neue, treue Gäste dazu – ganz ohne
                    Risiko oder teure Hardware.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── App Store copy (launch) ──────────────────────────── */}
        <section
          id="app-store"
          className="scroll-mt-20 border-t border-zinc-100 bg-white py-24 md:py-28"
          aria-labelledby="app-store-heading"
        >
          <div className="mx-auto max-w-3xl px-6 text-center">
            <ScrollReveal>
              <h2
                id="app-store-heading"
                className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 md:text-4xl"
              >
                Bald im App Store &amp; bei Google Play
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mx-auto mt-8 max-w-2xl text-lg font-medium leading-relaxed text-zinc-600">
                Die Fyllup App startet in Kürze. Trag dich oben ein — Early
                Access sichert dir die Startaktion und Infos zum Launch.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Bald verfügbar
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="mt-8 flex justify-center">
              <AppStoreBadgesRow />
            </ScrollReveal>
          </div>
        </section>

        {/* ── Getränkewelten ───────────────────────────────────── */}
        <section
          id="drinks"
          className="scroll-mt-20 border-t border-zinc-100 bg-zinc-50 py-24 md:py-28"
          aria-labelledby="drinks-heading"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <ScrollReveal>
                <h2
                  id="drinks-heading"
                  className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 md:text-4xl lg:text-5xl"
                >
                  Getränkewelten
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.05}>
                <p className="mt-6 text-lg font-medium text-zinc-600">
                  Von Espresso bis Iced Matcha — eine Mitgliedschaft, viele
                  Lieblingsgetränke.
                </p>
              </ScrollReveal>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {[
                {
                  title: "Kaffee",
                  text: "Espresso, Cappuccino, Flat White und mehr.",
                  Icon: Coffee,
                  shell:
                    "border border-white/60 bg-gradient-to-br from-amber-50/50 via-white/30 to-amber-100/30 shadow-sm shadow-amber-900/[0.06] transition-all duration-300 hover:shadow-md",
                  iconClass: "text-amber-600",
                },
                {
                  title: "Matcha",
                  text: "Cremige Matcha-Lattes, klassisch oder mit Milchalternativen.",
                  Icon: Leaf,
                  shell:
                    "border border-white/60 bg-gradient-to-br from-emerald-50/50 via-white/30 to-emerald-100/30 shadow-sm shadow-emerald-900/[0.06] transition-all duration-300 hover:shadow-md",
                  iconClass: "text-emerald-600",
                },
                {
                  title: "Chai Latte",
                  text: "Würzig, warm oder auf Eis — wie du magst.",
                  Icon: CupSoda,
                  shell:
                    "border border-white/60 bg-gradient-to-br from-orange-50/50 via-white/30 to-orange-100/30 shadow-sm shadow-orange-900/[0.06] transition-all duration-300 hover:shadow-md",
                  iconClass: "text-orange-600",
                },
                {
                  title: "Iced Drinks",
                  text: "Cold Brew, Iced Chai und saisonale Kreationen.",
                  Icon: Snowflake,
                  shell:
                    "border border-white/60 bg-gradient-to-br from-sky-50/50 via-white/30 to-sky-100/30 shadow-sm shadow-sky-900/[0.06] transition-all duration-300 hover:shadow-md",
                  iconClass: "text-sky-600",
                },
              ].map((card, index) => {
                const { Icon } = card;
                return (
                  <ScrollReveal key={card.title} delay={index * 0.1}>
                    <motion.article
                      className={`flex min-h-[180px] flex-col rounded-2xl p-8 ${card.shell}`}
                      whileHover={{ y: -3 }}
                      transition={cardSpring}
                    >
                      <Icon
                        className={`mb-4 h-8 w-8 shrink-0 ${card.iconClass}`}
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      <h3 className="text-xl font-bold text-slate-900">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                        {card.text}
                      </p>
                    </motion.article>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal delay={0.4}>
              <motion.aside
                className="relative mt-10 overflow-hidden rounded-2xl bg-primary p-6 text-center text-slate-950 shadow-lg shadow-primary/25"
                aria-labelledby="partner-offers-heading"
                whileHover={{ y: -3 }}
                transition={cardSpring}
              >
                <div
                  className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-40 bg-[linear-gradient(104deg,transparent_20%,rgba(255,255,255,0.9)_40%,rgba(177,182,246,0.6)_50%,rgba(255,255,255,0.9)_60%,transparent_80%)] bg-[length:200%_200%] animate-[background-position_3s_ease-in-out_infinite_alternate] z-0"
                  aria-hidden
                />
                <div className="relative z-10">
                  <Sparkles
                    className="mx-auto mb-4 h-8 w-8 text-indigo-600"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <h3
                    id="partner-offers-heading"
                    className="text-balance text-xl font-extrabold text-slate-950 md:text-2xl"
                  >
                    Exklusive Partner-Angebote
                  </h3>
                  <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-relaxed text-slate-900/90">
                    Das Angebot variiert je nach Partnercafé. Freue dich auf
                    exklusive Specials und Angebote von ausgewählten Partnern —
                    ergänzend zu deinen festen Mitgliedschaftsvorteilen.
                  </p>
                </div>
              </motion.aside>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Bottom CTA ─────────────────────────────────────── */}
        <section
          id="bottom-cta"
          className="scroll-mt-20 border-t border-zinc-100 bg-white py-24 md:py-28"
          aria-labelledby="bottom-cta-heading"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <ScrollReveal>
              <h2
                id="bottom-cta-heading"
                className="text-balance text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl"
              >
                Bereit für deinen ersten{" "}
                <span className="text-primary">halben Preis</span>?
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mt-8 max-w-xl text-lg font-medium text-zinc-600">
                Gleicher Ablauf wie oben: E-Mail, dann Name — und du bist für
                Early Access dabei.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="mt-10 w-full max-w-md">
              <WaitlistMultiStep idPrefix="bottom" />
            </ScrollReveal>
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer
          className="border-t border-zinc-200 bg-white py-20 text-sm font-medium text-zinc-600"
          role="contentinfo"
        >
          <div className="mx-auto mb-6 max-w-6xl px-6">
            <Link
              href="/"
              aria-label="Fyllup Startseite"
              className="inline-flex items-center"
            >
              <FyllupLogo size="xl" />
            </Link>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4 md:gap-12">
            <ScrollReveal delay={0}>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950">
                  Produkt
                </h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link
                      href="#about"
                      className="transition hover:text-zinc-950"
                    >
                      Was ist Fyllup?
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#features"
                      className="transition hover:text-zinc-950"
                    >
                      So funktioniert&apos;s
                    </Link>
                  </li>
                  <li>
                    <Link href="#drinks" className="transition hover:text-zinc-950">
                      Getränkewelten
                    </Link>
                  </li>
                  <li>
                    <Link href="#hero" className="transition hover:text-zinc-950">
                      Mitglied werden
                    </Link>
                  </li>
                  <li>
                    <Link href="#app-store" className="transition hover:text-zinc-950">
                      App Store
                    </Link>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950">
                  Partner
                </h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link
                      href="/partner#lead-form"
                      className="transition hover:text-zinc-950"
                    >
                      Café werden
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/partner#why-fyllup"
                      className="transition hover:text-zinc-950"
                    >
                      Vorteile
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/partner#how-it-works"
                      className="transition hover:text-zinc-950"
                    >
                      Ablauf
                    </Link>
                  </li>
                  <li>
                    <Link href="/partner#faq" className="transition hover:text-zinc-950">
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/partner#lead-form"
                      className="transition hover:text-zinc-950"
                    >
                      Kontakt / Lead
                    </Link>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950">
                  Rechtliches
                </h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <Link href="/impressum" className="transition hover:text-zinc-950">
                      Impressum
                    </Link>
                  </li>
                  <li>
                    <Link href="/datenschutz" className="transition hover:text-zinc-950">
                      Datenschutz
                    </Link>
                  </li>
                  <li>
                    <Link href="/agb" className="transition hover:text-zinc-950">
                      AGB
                    </Link>
                  </li>
                  <li>
                    <Link href="/cookies" className="transition hover:text-zinc-950">
                      Cookies
                    </Link>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-950">
                  Socials
                </h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <a
                      href="https://www.tiktok.com/@fyllup"
                      className="transition hover:text-zinc-950"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      TikTok
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.instagram.com/fyllup.club"
                      className="transition hover:text-zinc-950"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.15}>
            <p className="mx-auto mt-14 max-w-6xl border-t border-zinc-200 px-6 pt-8 text-center text-xs font-medium text-zinc-500">
              © {new Date().getFullYear()} Fyllup. Alle Rechte vorbehalten.
            </p>
          </ScrollReveal>
        </footer>
      </div>
    </main>
  );
}
