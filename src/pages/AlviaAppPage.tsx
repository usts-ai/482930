import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedFooter } from "../components/alvia/AnimatedFooter";
import { AlternativeCard } from "../components/alvia/AlternativeCard";
import { BottomNav } from "../components/alvia/BottomNav";
import { CheckInPanel } from "../components/alvia/CheckInPanel";
import { MobileHeader } from "../components/alvia/MobileHeader";
import { ParallaxDecisionCard } from "../components/alvia/ParallaxDecisionCard";
import { ProfilSection } from "../components/alvia/ProfilSection";
import { SuiviSection } from "../components/alvia/SuiviSection";
import { decisionDuJour } from "../data/alviaMock";

export default function AlviaAppPage() {
  const [activeTab, setActiveTab] = useState("accueil");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F5F5F5] font-['Outfit',sans-serif] text-[#263238]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#98FF98]/35 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#ADD8E6]/50 blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 h-64 w-64 rounded-full bg-[#E6E6FA]/60 blur-3xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto min-h-screen max-w-lg shadow-xl shadow-[#007BFF]/5 ring-1 ring-[#ADD8E6]/30 sm:my-4 sm:min-h-[min(100vh,920px)] sm:rounded-[2rem] sm:bg-[#F5F5F5]/70 sm:backdrop-blur-sm lg:max-w-xl">
        <MobileHeader activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="px-4 pb-28 pt-5 sm:px-6 sm:pb-10 sm:pt-6">
          <AnimatePresence mode="wait">
            {activeTab === "accueil" && (
              <motion.div
                key="accueil"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <p className="text-sm font-medium text-[#007BFF]">
                    Bonjour, voici votre feuille de route du jour
                  </p>
                  <h1 className="mt-1 font-['Outfit',sans-serif] text-2xl font-bold leading-tight text-[#1e3a4c] sm:text-3xl">
                    Régularité avant intensité
                  </h1>
                </motion.div>

                <ParallaxDecisionCard />

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="rounded-3xl border border-[#ADD8E6]/40 bg-white/85 p-4 shadow-md backdrop-blur-sm sm:p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7B1FA2]">
                    Justification
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#455a64]">
                    {decisionDuJour.justification}
                  </p>
                  <motion.p
                    className="mt-3 inline-block rounded-full bg-[#E6E6FA]/80 px-3 py-1 text-xs font-medium text-[#4527a0]"
                    whileHover={{ scale: 1.03 }}
                  >
                    {decisionDuJour.regle}
                  </motion.p>
                </motion.div>

                <CheckInPanel />
                <AlternativeCard />
              </motion.div>
            )}

            {activeTab === "suivi" && (
              <motion.div
                key="suivi"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="mb-4 font-['Outfit',sans-serif] text-xl font-bold text-[#1e3a4c]">
                  Tableau de bord personnel
                </h2>
                <SuiviSection />
              </motion.div>
            )}

            {activeTab === "profil" && (
              <motion.div
                key="profil"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
              >
                <h2 className="mb-4 font-['Outfit',sans-serif] text-xl font-bold text-[#1e3a4c]">
                  Profil et onboarding
                </h2>
                <ProfilSection />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatedFooter />
        </main>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
