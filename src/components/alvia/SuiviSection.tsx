import React from "react";
import { motion } from "framer-motion";
import { indicateursSuivi } from "../../data/alviaMock";
import { EnergyChart } from "./EnergyChart";

export function SuiviSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-4"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {indicateursSuivi.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 22 }}
            whileHover={{ y: -4, boxShadow: "0 20px 40px -20px rgba(0,123,255,0.35)" }}
            className="rounded-2xl border border-[#ADD8E6]/50 bg-white/95 p-4 shadow-md"
          >
            <p className="text-[11px] font-medium uppercase tracking-wide text-[#78909c]">
              {k.label}
            </p>
            <p className="mt-1 font-['Outfit',sans-serif] text-2xl font-bold text-[#0d47a1]">
              {k.valeur}
            </p>
            <p className="text-xs text-[#607d8b]">{k.sous}</p>
            <p className="mt-2 text-xs font-semibold text-[#2e7d32]">{k.tendance}</p>
          </motion.div>
        ))}
      </div>
      <EnergyChart />
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="rounded-3xl border border-[#E6E6FA] bg-gradient-to-r from-[#98FF98]/25 via-white to-[#ADD8E6]/30 p-4 sm:p-5"
      >
        <p className="text-sm font-medium text-[#37474f]">Courbe d&apos;engagement (aperçu)</p>
        <motion.svg
          viewBox="0 0 320 96"
          className="mt-3 h-24 w-full"
          preserveAspectRatio="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <defs>
            <linearGradient id="gEngagement" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#007BFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#40E0D0" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M0,70 C40,72 60,40 90,48 C120,56 140,28 170,36 C200,44 230,20 260,30 C290,40 310,24 320,18 L320,96 L0,96 Z"
            fill="url(#gEngagement)"
          />
          <motion.path
            d="M0,70 C40,72 60,40 90,48 C120,56 140,28 170,36 C200,44 230,20 260,30 C290,40 310,24 320,18"
            fill="none"
            stroke="#7B1FA2"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </motion.svg>
        <p className="text-center text-[11px] text-[#78909c]">
          Visualisation décorative — connecteurs TryTerra et règles N1 à N4 en production
        </p>
      </motion.div>
    </motion.div>
  );
}
