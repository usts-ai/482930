import React from "react";
import { motion } from "framer-motion";
import { energieSemaine } from "../../data/alviaMock";

const max = Math.max(...energieSemaine.map((d) => d.valeur));

export function EnergyChart() {
  return (
    <div className="rounded-3xl border border-[#ADD8E6]/50 bg-white/90 p-4 shadow-lg shadow-[#40E0D0]/10 backdrop-blur-sm sm:p-5">
      <div className="mb-4 flex items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7B1FA2]">
            Énergie perçue
          </p>
          <p className="font-['Outfit',sans-serif] text-lg font-semibold text-[#1e3a4c]">
            Cette semaine
          </p>
        </div>
        <span className="rounded-full bg-[#98FF98]/40 px-2 py-1 text-[10px] font-medium text-[#2e7d32]">
          Données mockées
        </span>
      </div>
      <div className="flex h-40 items-end justify-between gap-1.5 sm:h-44 sm:gap-2">
        {energieSemaine.map((d, i) => {
          const barPx = Math.max(10, (d.valeur / max) * 128);
          return (
            <div
              key={d.jour}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <motion.div
                className="relative w-full max-w-[2.5rem] overflow-hidden rounded-t-xl bg-gradient-to-t from-[#007BFF]/25 to-[#40E0D0]"
                initial={{ height: 0 }}
                whileInView={{ height: barPx }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#7B1FA2]/20 to-transparent"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                />
              </motion.div>
              <span className="text-[10px] font-medium text-[#607d8b] sm:text-xs">{d.jour}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
