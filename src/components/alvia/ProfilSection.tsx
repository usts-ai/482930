import React from "react";
import { motion } from "framer-motion";

const etapes = [
  "Objectifs et contraintes santé",
  "Rythme de vie et disponibilités",
  "Équipement et environnement",
  "Historique d'activité récente",
  "Préférences de notifications",
];

export function ProfilSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      <div className="overflow-hidden rounded-3xl border border-[#ADD8E6]/60 bg-white/95 p-5 shadow-lg">
        <div className="flex items-center gap-4">
          <motion.div
            className="h-16 w-16 overflow-hidden rounded-2xl ring-2 ring-[#40E0D0]/50"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=200&q=80"
              alt="Silhouette en mouvement lors d'un échauffement"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div>
            <p className="font-['Outfit',sans-serif] text-lg font-semibold text-[#1e3a4c]">
              Profil coaching
            </p>
            <p className="text-sm text-[#607d8b]">Parcours personnalisé — données fictives</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#455a64]">
          L&apos;onboarding en cinq questions permet d&apos;alimenter le moteur de règles et
          d&apos;ajuster les recommandations sans friction pour les sportifs irréguliers.
        </p>
      </div>
      <div className="rounded-3xl border border-[#E6E6FA] bg-gradient-to-br from-[#F5F5F5] to-white p-4 sm:p-5">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#7B1FA2]">
          Questions d&apos;accueil
        </p>
        <ul className="space-y-2">
          {etapes.map((e, i) => (
            <motion.li
              key={e}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 * i }}
              className="flex items-center gap-3 rounded-2xl bg-white/90 px-3 py-2.5 shadow-sm ring-1 ring-[#ADD8E6]/30"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#98FF98]/60 text-xs font-bold text-[#1b5e20]">
                {i + 1}
              </span>
              <span className="text-sm text-[#37474f]">{e}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
