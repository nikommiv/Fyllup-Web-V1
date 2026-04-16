"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("fyllup_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("fyllup_cookie_consent", "accepted");
    setIsVisible(false);
    // Note: Initialize Google Analytics here in production
  };

  const handleDecline = () => {
    localStorage.setItem("fyllup_cookie_consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 md:max-w-sm bg-white border border-gray-100 shadow-2xl p-6 rounded-2xl z-[9999]"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Dein Kaffee-Erlebnis braucht ein paar Cookies ☕️
          </h3>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            Wir nutzen Google Analytics, um Fyllup für dich noch besser zu machen. Keine
            Sorge, wir haben keinen Durst auf deine privaten Daten – wir rüsten nur unsere
            Technik auf.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleAccept}
              className="w-full rounded-xl bg-[#b1b6f6] py-2.5 px-4 font-semibold text-slate-950 transition-colors hover:bg-[#9fa5f5]"
            >
              Bin dabei
            </button>
            <button
              type="button"
              onClick={handleDecline}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 px-4 font-medium text-gray-600 transition-colors hover:bg-gray-100"
            >
              Nur das Nötigste
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
