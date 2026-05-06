import React from "react";
import { motion } from "framer-motion";

const liensSociaux = [
  { id: "in", label: "LinkedIn", href: "#" },
  { id: "ig", label: "Instagram", href: "#" },
  { id: "yt", label: "YouTube", href: "#" },
];

const liensLegaux = [
  { label: "Mentions légales", href: "#" },
  { label: "Politique de confidentialité", href: "#" },
  { label: "CGU", href: "#" },
];

export function AnimatedFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="mt-8 border-t border-[#ADD8E6]/50 bg-gradient-to-b from-transparent to-[#E6E6FA]/40 px-4 py-8 sm:px-5"
    >
      <div className="mx-auto max-w-lg">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-['Outfit',sans-serif] text-lg font-bold text-[#1e3a4c]">ALVIA</p>
            <p className="mt-1 max-w-xs text-sm text-[#546e7a]">
              Coaching décisionnel sport-santé pour une régularité durable, sans surcharge.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {liensSociaux.map((s) => (
              <motion.a
                key={s.id}
                href={s.href}
                className="rounded-full border border-[#40E0D0]/40 bg-white/80 px-4 py-2 text-xs font-semibold text-[#006064] shadow-sm"
                whileHover={{
                  scale: 1.06,
                  backgroundColor: "rgba(152, 255, 152, 0.45)",
                  borderColor: "rgba(0, 123, 255, 0.45)",
                }}
                whileTap={{ scale: 0.96 }}
              >
                {s.label}
              </motion.a>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t border-[#ADD8E6]/40 pt-5 sm:flex-row sm:flex-wrap sm:gap-x-4">
          {liensLegaux.map((l) => (
            <motion.a
              key={l.label}
              href={l.href}
              className="text-xs text-[#607d8b] underline-offset-4 hover:text-[#7B1FA2]"
              whileHover={{ x: 4, textDecorationLine: "underline" }}
            >
              {l.label}
            </motion.a>
          ))}
        </div>
        <p className="mt-4 text-center text-[10px] text-[#90a4ae]">
          © {new Date().getFullYear()} ALVIA — démonstration interface sans backend
        </p>
      </div>
    </motion.footer>
  );
}
