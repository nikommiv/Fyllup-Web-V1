"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Loader2 } from "lucide-react";
import { FyllupLogo } from "@/components/brand/fyllup-logo";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { PartnerFeaturesCarousel } from "@/components/partner-features-carousel";
/**
 * Phase 1.9 — Partner: conversion funnel, study pitch, FAQ, multi-step form.
 * App-first B2B: solid zinc shell, no mesh / glass.
 */

const b2bCard =
  "rounded-2xl border border-zinc-800 bg-zinc-950 text-white shadow-sm";

const b2bFieldClass =
  "w-full min-h-[2.75rem] rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-[#b1b6f6] focus:ring-2 focus:ring-[#b1b6f6]/25 [color-scheme:dark]";

const btnTactile = "active:scale-95 transition-all duration-200";

const cardSpring = {
  type: "spring" as const,
  stiffness: 400,
  damping: 25,
};

const faqItems = [
  {
    q: "Ist Fyllup für mein Café wirklich kostenlos?",
    a: "Ja, zu 100%. Es gibt keine Setup-Gebühren, keine monatlichen Fixkosten und wir verlangen keine Provision auf deine Umsätze. Unser Ziel ist es, die lokale Kaffeekultur zu stärken und dir ohne finanzielles Risiko neue, treue Gäste zu bringen.",
  },
  {
    q: "Was ist mit meinen Stammkunden?",
    a: "Studien belegen, dass nur 5–15 % zur Rabattaktion wechseln. Der Neukundenzuwachs übersteigt diesen Effekt massiv.",
  },
  {
    q: "Welche Technik brauche ich am Tresen?",
    a: "Ein Smartphone oder Tablet mit der Fyllup Partner-App reicht. Keine zusätzliche Hardware und kein Kassensystem-Zwang.",
  },
  {
    q: "Wie funktioniert die Abrechnung?",
    a: "Gäste zahlen wie gewohnt direkt bei dir vor Ort. Sobald ein Gast seinen Vorteil per App vorzeigt und einlöst, rechnest du den 50% Rabatt einfach manuell über dein bestehendes Kassensystem ab (z.B. als Rabatt-Taste). Fyllup greift nicht in deine Zahlungsströme ein — wir liefern dir lediglich die Gäste und die digitale Validierung.",
  },
  {
    q: "Wie schnell kann ich starten?",
    a: "Nach deiner Anmeldung meldet sich unser Team zeitnah für ein kurzes Setup. Da keine Hardware-Installation nötig ist, sind viele Partner bereits nach wenigen Tagen startklar für die ersten Einlösungen per Long-Press.",
  },
] as const;

const processSteps = [
  {
    step: "1",
    title: "Kostenlose Anmeldung",
    body: "Du meldest dich an — wir schicken dir alle Unterlagen und Vertragsdokumente digital zu. Keine versteckten Gebühren vor dem Start.",
  },
  {
    step: "2",
    title: "Persönliches Onboarding",
    body: "Wir richten mit dir das Partner-Dashboard auf PC und App ein und schulen dein Team: manuelle Steuerung über Getränke, Aktionen und Sichtbarkeit — du behältst die Kontrolle.",
  },
  {
    step: "3",
    title: "Member-Empfang",
    body: "Mitglieder lösen den Vorteil in der App vor dem Service ein — 50 % Rabatt auf das Heißgetränk. Die Erfassung erfolgt in deiner bestehenden Kasse/POS, ohne Parallelprozesse.",
  },
  {
    step: "4",
    title: "Reporting & Support",
    body: "Im Dashboard erhältst du PDF-Reports täglich, wöchentlich und monatlich. Das Fyllup Partner-Team begleitet dich fortlaufend — von Fragen bis zur Optimierung.",
  },
] as const;

const referralOptions = [
  { value: "", label: "Bitte wählen …" },
  { value: "empfehlung", label: "Empfehlung / Mundpropaganda" },
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "google", label: "Google / Suche" },
  { value: "messe", label: "Messe / Event" },
  { value: "sonstiges", label: "Sonstiges" },
] as const;

export default function PartnerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [formStep, setFormStep] = useState<1 | 2 | 3 | 4>(1);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const leadTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [cafeName, setCafeName] = useState("");
  const [city, setCity] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [startDate, setStartDate] = useState("");
  const [drinksBand, setDrinksBand] = useState("");
  const [referral, setReferral] = useState("");

  useEffect(() => {
    return () => {
      leadTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  const queueLeadTimer = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    leadTimersRef.current.push(id);
  };

  const goStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (cafeName.trim() && city.trim()) setFormStep(2);
  };

  const goStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      contactName.trim() &&
      email.trim().includes("@") &&
      phone.trim().length > 3
    ) {
      setFormStep(3);
    }
  };

  const submitStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !drinksBand || !referral || leadSubmitting || leadSuccess) {
      return;
    }
    setLeadSubmitting(true);
    queueLeadTimer(() => {
      setLeadSubmitting(false);
      setLeadSuccess(true);
      queueLeadTimer(() => {
        setFormStep(4);
        setLeadSuccess(false);
      }, 800);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 pt-20 text-white">
      <div className="relative z-10">
      {/* ── B2B Hero — copy + single CTA only ─────────────────── */}
      <section
        id="b2b-hero"
        className="scroll-mt-20 bg-zinc-950"
        aria-labelledby="b2b-hero-heading"
      >
        <div className="mx-auto max-w-3xl px-6 pb-20 pt-16 text-center md:pb-24 md:pt-20">
          <ScrollReveal delay={0.1}>
            <h1
              id="b2b-hero-heading"
              className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Mehr Gäste. Mehr Umsatz.{" "}
              <span className="text-primary">Ohne Risiko.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-zinc-400">
              Fyllup bringt dir aktive Kaffeeliebhaber aus der App — mit klarer
              Kontrolle am Tresen und standortbasierter Einlösung für deine Gäste.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3} className="mt-10 flex justify-center">
            <Link
              href="#lead-form"
              className={`inline-flex items-center justify-center rounded-2xl bg-primary px-10 py-3.5 text-sm font-semibold text-primary-foreground ${btnTactile}`}
            >
              Partner werden
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Warum Fyllup — Studien + Dashboard ───────────────── */}
      <section
        id="why-fyllup"
        className="scroll-mt-20 border-t border-white/10 py-32"
        aria-labelledby="why-heading"
      >
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2
              id="why-heading"
              className="text-center text-balance text-3xl font-bold tracking-tight md:text-4xl"
            >
              Warum Fyllup?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.05}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-400">
              Datenbasiert statt Bauchgefühl — so argumentieren erfolgreiche
              Partnerprogramme im Einzelhandel und Gastronomie.
            </p>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ScrollReveal delay={0}>
              <motion.article
                className={`rounded-2xl p-8 ${b2bCard}`}
                whileHover={{ scale: 1.01, y: -2 }}
                transition={cardSpring}
              >
                <div>
                  <h3 className="mb-2 text-xl font-bold text-white">
                    Loyalty &amp; Frequenz
                  </h3>
                  <div className="mb-4 text-3xl font-extrabold text-primary">
                    4× häufigere Besuche
                  </div>
                  <p className="leading-relaxed text-zinc-400">
                    Auswertungen aktueller Kassendaten (POS) im Gastgewerbe zeigen:
                    Gäste, die eine aktive, digitale Mitgliedschaft nutzen, kommen
                    deutlich öfter vorbei. Studien belegen eine bis zu vierfach
                    höhere Besuchsfrequenz im Vergleich zu spontaner Laufkundschaft.
                    Fyllup bringt genau diese planbare, hohe Wiederkehr-Frequenz
                    direkt in dein Café – vollautomatisch und ohne Aufwand an der
                    Kasse.
                  </p>
                </div>
              </motion.article>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <motion.article
                className={`rounded-2xl p-8 ${b2bCard}`}
                whileHover={{ scale: 1.01, y: -2 }}
                transition={cardSpring}
              >
                <div>
                  <h3 className="mb-2 text-xl font-bold text-white">
                    Zusatzumsatz &amp; Upsell
                  </h3>
                  <div className="mb-4 text-3xl font-extrabold text-primary">
                    Höherer Durchschnittsbon
                  </div>
                  <p className="leading-relaxed text-zinc-400">
                    Der psychologische Vorteil beim Lieblingsgetränk wirkt direkt
                    auf den Rest der Bestellung: Gäste investieren das gesparte
                    Budget häufig in ergänzende Produkte wie Snacks, Gebäck oder
                    eine zweite Spezialität. So steigt der durchschnittliche Umsatz
                    pro Gast organisch an, ohne dass dein Personal aktiv für
                    jeden Upsell werben muss – die Ersparnis schafft den Kaufanreiz
                    von ganz allein.
                  </p>
                </div>
              </motion.article>
            </ScrollReveal>
          </div>

          {/* Partner App — scroll-snap card stack + features */}
          <div
            id="partner-app-showcase"
            className="mt-20 border-t border-white/10 pt-20 md:pt-24"
          >
            <div className="mx-auto max-w-6xl px-6 pb-12">
              <ScrollReveal>
                <p className="max-w-2xl text-pretty text-lg font-medium leading-relaxed text-zinc-300 md:text-xl">
                  Dein Café in deiner Hosentasche. Verwalte Umsätze, Gäste und
                  Kapazitäten in Echtzeit – direkt in der Fyllup Partner App.
                </p>
              </ScrollReveal>
            </div>
            <PartnerFeaturesCarousel />
          </div>

          {/* Kompakte Zusatz-Vorteile — ausgewogene 4er-Grid */}
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
            {[
              {
                key: "kostenlos",
                title: "Kostenlos starten",
                body: "Starte komplett ohne Setup-Gebühren oder Fixkosten. Du hast kein finanzielles Risiko und profitierst vom ersten Tag an von neuen Gästen.",
              },
              {
                key: "reichweite",
                title: "Lokale Reichweite",
                body: "Dein Café wird sofort für tausende aktive, kaufkräftige Kaffeeliebhaber in deiner direkten Umgebung sichtbar, die nach neuen Spots suchen.",
              },
              {
                key: "einloesung",
                title: "Digitale Einlösung",
                body: "Keine Scanner oder Hardware nötig — Gäste lösen Angebote direkt per Long-Press auf ihrem Smartphone ein. Schnell und unkompliziert.",
              },
              {
                key: "fair",
                title: "Fair & Transparent",
                body: "Volle Kontrolle über dein Angebot. Klare Abläufe, keine versteckten Klauseln und immer ein persönlicher Ansprechpartner für dein Team.",
              },
            ].map((card, index) => (
              <ScrollReveal key={card.key} delay={index * 0.1}>
                <motion.article
                  className={`flex h-full flex-col rounded-2xl p-6 ${b2bCard}`}
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={cardSpring}
                >
                  <div className="flex h-full flex-col">
                    <h3 className="mb-2 font-bold text-white">{card.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </motion.article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── So funktioniert&apos;s — 4 Schritte ───────────────── */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-t border-white/10 py-32"
        aria-labelledby="how-heading"
      >
        <div className="mx-auto max-w-2xl px-6">
          <ScrollReveal>
            <h2
              id="how-heading"
              className="text-center text-balance text-3xl font-bold tracking-tight md:text-4xl"
            >
              So funktioniert&apos;s
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.05}>
            <p className="mt-4 text-center text-zinc-400">
              Vier Phasen — von der Anmeldung bis zum laufenden Reporting.
            </p>
          </ScrollReveal>

          <ol className="mt-16 flex flex-col gap-8">
            {processSteps.map((item, index) => (
              <li key={item.step}>
                <ScrollReveal delay={index * 0.1}>
                  <motion.article
                    className={`rounded-2xl p-8 ${b2bCard}`}
                    whileHover={{ scale: 1.01, y: -2 }}
                    transition={cardSpring}
                  >
                    <span className="text-sm font-bold text-[#b1b6f6]">
                      Schritt {item.step}
                    </span>
                    <h3 className="mt-2 text-balance text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.body}
                    </p>
                  </motion.article>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-white/10 py-32"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto max-w-2xl px-6">
          <ScrollReveal>
            <h2
              id="faq-heading"
              className="text-center text-balance text-3xl font-bold tracking-tight md:text-4xl"
            >
              Häufige Fragen
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.05}>
            <p className="mt-4 text-center text-zinc-400">
              Antworten für deine Entscheidung — inkl. Cannibalization &amp;
              Stammkunden.
            </p>
          </ScrollReveal>

          <div className="mt-12 space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <ScrollReveal key={item.q} delay={index * 0.1}>
                <motion.div
                  className={`rounded-2xl ${b2bCard}`}
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={cardSpring}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-white ${btnTactile}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-trigger-${index}`}
                  >
                    {item.q}
                    <span className="shrink-0 text-zinc-500" aria-hidden>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      className="border-t border-zinc-800 px-6 py-5"
                    >
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {item.a}
                      </p>
                    </div>
                  )}
                </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Multi-Step Lead Form ────────────────────────────── */}
      <section
        id="lead-form"
        className="scroll-mt-20 border-t border-white/10 py-32"
        aria-labelledby="lead-heading"
      >
        <div className="mx-auto flex max-w-md flex-col px-6">
          <ScrollReveal>
            <h2
              id="lead-heading"
              className="text-center text-balance text-2xl font-bold tracking-tight md:text-3xl"
            >
              Partner werden
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mt-3 text-center text-sm text-zinc-400">
              Drei kurze Schritte — wir melden uns in Kürze persönlich.
            </p>
          </ScrollReveal>

          {formStep === 4 ? (
            <ScrollReveal delay={0.2}>
              <div
                className={`mt-10 rounded-2xl p-8 text-center ${b2bCard} border-[#b1b6f6]/30`}
                role="status"
              >
                <p className="font-semibold text-white">
                  Danke für deine Anfrage! Wir melden uns in Kürze.
                </p>
              </div>
            </ScrollReveal>
          ) : (
            <ScrollReveal delay={0.2}>
            <div className={`mt-10 rounded-2xl p-8 ${b2bCard}`}>
              {formStep === 1 && (
                <form onSubmit={goStep1} className="flex flex-col gap-4">
                  <h3 className="text-balance text-lg font-semibold text-white">
                    Dein Café
                  </h3>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Café-Name
                    <input
                      type="text"
                      value={cafeName}
                      onChange={(e) => setCafeName(e.target.value)}
                      required
                      className={b2bFieldClass}
                      placeholder="z. B. Café Sonnenaufgang"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Stadt
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className={b2bFieldClass}
                      placeholder="z. B. Berlin"
                    />
                  </label>
                  <button
                    type="submit"
                    className={`mt-2 h-11 rounded-2xl bg-[#b1b6f6] text-sm font-semibold text-slate-950 ${btnTactile}`}
                  >
                    Weiter
                  </button>
                </form>
              )}

              {formStep === 2 && (
                <form onSubmit={goStep2} className="flex flex-col gap-4">
                  <h3 className="text-balance text-lg font-semibold text-white">
                    Wie können wir dich erreichen?
                  </h3>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Name Ansprechpartner
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                      className={b2bFieldClass}
                      placeholder="Vor- und Nachname"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    E-Mail
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className={b2bFieldClass}
                      placeholder="partner@cafe.de"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Telefon
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className={b2bFieldClass}
                      placeholder="+49 …"
                    />
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormStep(1)}
                      className={`h-11 flex-1 rounded-2xl border border-zinc-600 text-sm font-semibold text-white hover:bg-zinc-800 ${btnTactile}`}
                    >
                      Zurück
                    </button>
                    <button
                      type="submit"
                      className={`h-11 flex-1 rounded-2xl bg-[#b1b6f6] text-sm font-semibold text-slate-950 ${btnTactile}`}
                    >
                      Weiter
                    </button>
                  </div>
                </form>
              )}

              {formStep === 3 && (
                <form onSubmit={submitStep3} className="flex flex-col gap-4">
                  <h3 className="text-balance text-lg font-semibold text-white">
                    Fast geschafft
                  </h3>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Frühestes Startdatum
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                      disabled={leadSubmitting || leadSuccess}
                      className={`${b2bFieldClass} disabled:opacity-60`}
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Geschätzte Heißgetränke pro Tag
                    <select
                      value={drinksBand}
                      onChange={(e) => setDrinksBand(e.target.value)}
                      required
                      disabled={leadSubmitting || leadSuccess}
                      className={`${b2bFieldClass} disabled:opacity-60`}
                    >
                      <option value="">Bitte wählen …</option>
                      <option value="0-50">0–50</option>
                      <option value="50-100">50–100</option>
                      <option value="100+">100+</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-2 text-left text-sm font-medium text-zinc-300">
                    Wie bist du auf uns aufmerksam geworden?
                    <select
                      value={referral}
                      onChange={(e) => setReferral(e.target.value)}
                      required
                      disabled={leadSubmitting || leadSuccess}
                      className={`${b2bFieldClass} disabled:opacity-60`}
                    >
                      {referralOptions.map((o) => (
                        <option
                          key={o.value || "empty"}
                          value={o.value}
                          disabled={o.value === ""}
                        >
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormStep(2)}
                      className={`h-11 flex-1 rounded-2xl border border-zinc-600 text-sm font-semibold text-white hover:bg-zinc-800 ${btnTactile}`}
                    >
                      Zurück
                    </button>
                    <button
                      type="submit"
                      disabled={leadSubmitting || leadSuccess}
                      aria-busy={leadSubmitting}
                      className={`relative flex h-11 flex-1 items-center justify-center overflow-hidden rounded-2xl text-sm font-semibold ${btnTactile} ${
                        leadSuccess
                          ? "bg-emerald-500 text-white"
                          : "bg-[#b1b6f6] text-slate-950"
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {!leadSubmitting && !leadSuccess ? (
                          <motion.span
                            key="idle"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center justify-center"
                          >
                            Anfrage senden
                          </motion.span>
                        ) : null}
                        {leadSubmitting ? (
                          <motion.span
                            key="loading"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center justify-center"
                          >
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                            <span className="sr-only">Wird gesendet…</span>
                          </motion.span>
                        ) : null}
                        {leadSuccess ? (
                          <motion.span
                            key="success"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.22 }}
                            className="inline-flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="h-5 w-5 shrink-0" aria-hidden />
                            Erfolgreich!
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </button>
                  </div>
                </form>
              )}
            </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer
        className={`border-t border-white/10 py-16 text-sm text-zinc-400 ${b2bCard}`}
        role="contentinfo"
      >
        <div className="mx-auto mb-6 max-w-6xl px-6">
          <Link
            href="/"
            aria-label="Fyllup Startseite"
            className="inline-flex items-center"
          >
            <FyllupLogo inverted size="xl" />
          </Link>
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4 md:gap-8">
          <ScrollReveal delay={0}>
            <div>
              <h3 className="text-balance text-xs font-semibold uppercase tracking-wider text-white">
                Produkt
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/" className="hover:text-[#b1b6f6]">
                    Fyllup Club
                  </Link>
                </li>
                <li>
                  <Link href="/partner#why-fyllup" className="hover:text-[#b1b6f6]">
                    Partner-Vorteile
                  </Link>
                </li>
                <li>
                  <Link href="/partner#how-it-works" className="hover:text-[#b1b6f6]">
                    Ablauf
                  </Link>
                </li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div>
              <h3 className="text-balance text-xs font-semibold uppercase tracking-wider text-white">
                Partner
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/partner#lead-form" className="hover:text-[#b1b6f6]">
                    Jetzt anfragen
                  </Link>
                </li>
                <li>
                  <Link href="/partner#faq" className="hover:text-[#b1b6f6]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div>
              <h3 className="text-balance text-xs font-semibold uppercase tracking-wider text-white">
                Rechtliches
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <Link href="/impressum" className="hover:text-[#b1b6f6]">
                    Impressum
                  </Link>
                </li>
                <li>
                  <Link href="/datenschutz" className="hover:text-[#b1b6f6]">
                    Datenschutz
                  </Link>
                </li>
                <li>
                  <Link href="/agb" className="hover:text-[#b1b6f6]">
                    AGB
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="hover:text-[#b1b6f6]">
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div>
              <h3 className="text-balance text-xs font-semibold uppercase tracking-wider text-white">
                Socials
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="https://www.tiktok.com/@fyllup"
                    className="hover:text-[#b1b6f6]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    TikTok
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/fyllup.club"
                    className="hover:text-[#b1b6f6]"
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
          <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-6 pt-8 text-center text-xs text-zinc-500">
            © {new Date().getFullYear()} Fyllup Partner. Alle Rechte vorbehalten.
          </p>
        </ScrollReveal>
      </footer>
      </div>
    </div>
  );
}
