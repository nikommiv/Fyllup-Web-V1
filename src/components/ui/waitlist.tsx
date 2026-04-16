"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { InView } from "react-intersection-observer";

type Mode = "light" | "dark";
interface Props {
  mode: Mode;
}

export const Waitlist = ({ mode }: Props) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim() === "" || !email.includes("@")) return;
    setSubmitted(true);
    setEmail("");
  };

  const isEmailValid = email.trim() !== "" && email.includes("@");
  const isLight = mode === "light";

  return (
    <div className="relative z-50 flex w-full items-center justify-center py-10">
      <InView triggerOnce threshold={0.5}>
        {({ inView, ref }) => (
          <div
            ref={ref}
            className={`mx-auto w-full max-w-md rounded-xl ${
              isLight ? "bg-transparent" : "border border-zinc-600 bg-black"
            } ${submitted ? "p-1" : "p-6"}`}
          >
            {!submitted ? (
              <div className="rounded-2xl border border-slate-100 bg-white/90 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.06),0_2px_8px_rgba(177,182,246,0.1)] backdrop-blur-sm">
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: inView ? 1 : 0,
                    y: inView ? 0 : 20,
                  }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex overflow-hidden rounded-full border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                  onSubmit={handleSubmit}
                >
                  <input
                    type="email"
                    placeholder="Deine E-Mail für die Warteliste"
                    className="w-full flex-1 rounded-l-full border-0 bg-white/50 py-4 pl-6 pr-4 text-slate-900 backdrop-blur-md placeholder:text-slate-400 transition-all duration-300 focus:bg-white/80 focus:outline-none focus:ring-4 focus:ring-[#b1b6f6]/20"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    type="submit"
                    disabled={!isEmailValid}
                    className="rounded-r-full bg-[#b1b6f6] px-8 py-4 font-bold text-white transition-all duration-200 hover:bg-[#9fa4e8] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#b1b6f6]/50 active:scale-95 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
                  >
                    Platz sichern
                  </button>
                </motion.form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: inView ? 1 : 0,
                  y: inView ? 0 : 20,
                }}
                className="text-center"
              >
                <h2 className="mb-2 text-2xl font-bold text-[#b1b6f6]">
                  Willkommen im Club!
                </h2>
                <p className="text-slate-600">
                  Wir melden uns bald.
                </p>
              </motion.div>
            )}
          </div>
        )}
      </InView>
    </div>
  );
};
