import React from "react";
import { motion } from "framer-motion";

type BottomNavProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

const items = [
  { id: "accueil", label: "Accueil" },
  { id: "suivi", label: "Suivi" },
  { id: "profil", label: "Profil" },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 flex justify-center pb-safe pb-4 sm:hidden">
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 28, delay: 0.15 }}
        className="pointer-events-auto mx-4 flex w-full max-w-md items-center justify-around rounded-[1.75rem] border border-white/60 bg-[#F5F5F5]/90 px-2 py-2 shadow-2xl shadow-[#007BFF]/15 backdrop-blur-xl"
      >
        {items.map((item) => {
          const actif = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-semibold ${
                actif ? "text-[#0d47a1]" : "text-[#78909c]"
              }`}
              whileTap={{ scale: 0.92 }}
            >
              {actif && (
                <motion.span
                  layoutId="bottomGlow"
                  className="absolute inset-0 -z-10 rounded-2xl bg-white shadow-md ring-1 ring-[#ADD8E6]/80"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="text-base leading-none">{actif ? "●" : "○"}</span>
              {item.label}
            </motion.button>
          );
        })}
      </motion.nav>
    </div>
  );
}
