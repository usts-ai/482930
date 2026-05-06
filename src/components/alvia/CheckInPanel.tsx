import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const questionsMock = [
  { id: "energie", label: "Niveau d'énergie", valeur: "Bon" },
  { id: "sommeil", label: "Qualité du sommeil", valeur: "Correcte" },
  { id: "douleur", label: "Douleurs ou tensions", valeur: "Légères" },
];

export function CheckInPanel() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E6E6FA] bg-gradient-to-br from-white to-[#E6E6FA]/40 p-1 shadow-md">
      <motion.button
        type="button"
        onClick={() => setOuvert((v) => !v)}
        className="flex w-full items-center justify-between rounded-[1.35rem] bg-white/90 px-4 py-4 text-left sm:px-5"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#007BFF]">
            Check-in quotidien
          </p>
          <p className="font-['Outfit',sans-serif] text-base font-semibold text-[#263238]">
            Ajuster la séance selon votre forme du jour
          </p>
        </div>
        <motion.span
          animate={{ rotate: ouvert ? 180 : 0 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#98FF98]/50 text-lg text-[#1b5e20]"
          aria-hidden
        >
          ▾
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {ouvert && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-3 px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
              {questionsMock.map((q, i) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center justify-between rounded-2xl bg-[#F5F5F5]/90 px-3 py-3 ring-1 ring-[#ADD8E6]/40"
                >
                  <span className="text-sm text-[#455a64]">{q.label}</span>
                  <span className="rounded-full bg-[#40E0D0]/25 px-3 py-1 text-xs font-medium text-[#006064]">
                    {q.valeur}
                  </span>
                </motion.div>
              ))}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center text-xs text-[#78909c]"
              >
                Aperçu visuel — aucune donnée enregistrée
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
