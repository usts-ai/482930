import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const menuParcours = [
  { id: "onboarding", label: "Onboarding en 5 questions" },
  { id: "checkin", label: "Check-in quotidien" },
  { id: "decision", label: "Décision du jour" },
];

type MobileHeaderProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export function MobileHeader({ activeTab, onTabChange }: MobileHeaderProps) {
  const [parcoursOpen, setParcoursOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="sticky top-0 z-50 border-b border-white/20 bg-[#F5F5F5]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#F5F5F5]/65"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <motion.div
            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#40E0D0] to-[#007BFF] shadow-lg shadow-[#40E0D0]/30"
            whileHover={{ scale: 1.06, rotate: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="text-sm font-bold tracking-tight text-white">A</span>
          </motion.div>
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#5c6b7a]">
              Sport-santé
            </p>
            <p className="font-['Outfit',sans-serif] text-lg font-semibold leading-none text-[#1e3a4c]">
              ALVIA
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 sm:flex">
          {[
            { id: "accueil", label: "Accueil" },
            { id: "suivi", label: "Suivi" },
            { id: "profil", label: "Profil" },
          ].map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? "text-[#0d47a1]"
                  : "text-[#455a64] hover:text-[#0d47a1]"
              }`}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              {activeTab === item.id && (
                <motion.span
                  layoutId="navPill"
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-[#ADD8E6]/80"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {item.label}
            </motion.button>
          ))}

          <div
            className="relative ml-1"
            onMouseEnter={() => setParcoursOpen(true)}
            onMouseLeave={() => setParcoursOpen(false)}
          >
            <motion.button
              type="button"
              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-[#455a64] hover:text-[#7B1FA2]"
              whileHover={{ y: -1 }}
            >
              Parcours
              <motion.span animate={{ rotate: parcoursOpen ? 180 : 0 }} className="text-xs">
                ▾
              </motion.span>
            </motion.button>
            <AnimatePresence>
              {parcoursOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-[#E6E6FA] bg-white/95 p-2 shadow-xl shadow-[#7B1FA2]/10 backdrop-blur-md"
                >
                  {menuParcours.map((link, i) => (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex w-full rounded-xl px-3 py-2 text-left text-sm text-[#37474f] hover:bg-[#E6E6FA]/80 hover:text-[#7B1FA2]"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <motion.button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-2xl border border-[#ADD8E6]/60 bg-white/90 sm:hidden"
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Ouvrir le menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 rounded-full bg-[#1e3a4c]"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block h-0.5 w-5 rounded-full bg-[#1e3a4c]"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 rounded-full bg-[#1e3a4c]"
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#ADD8E6]/40 bg-[#F5F5F5]/95 sm:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {[
                { id: "accueil", label: "Accueil" },
                { id: "suivi", label: "Suivi" },
                { id: "profil", label: "Profil" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onTabChange(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-3 py-3 text-left text-sm font-medium ${
                    activeTab === item.id
                      ? "bg-white text-[#0d47a1] shadow-sm"
                      : "text-[#455a64]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <p className="px-3 pt-2 text-[10px] font-semibold uppercase tracking-wider text-[#78909c]">
                Parcours
              </p>
              {menuParcours.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  className="rounded-xl px-3 py-2 text-left text-sm text-[#546e7a]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
