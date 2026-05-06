import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { decisionDuJour } from "../../data/alviaMock";

export function ParallaxDecisionCard() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 1]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-[1.75rem] shadow-2xl shadow-[#007BFF]/15 ring-1 ring-white/60">
      <motion.div style={{ y, scale }} className="relative h-56 w-full sm:h-64">
        <img
          src={decisionDuJour.imageUrl}
          alt={decisionDuJour.imageAlt}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/85 via-[#0d1b2a]/25 to-transparent" />
      </motion.div>
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mb-1 text-xs font-medium uppercase tracking-[0.25em] text-[#98FF98]"
        >
          Décision du jour
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.5 }}
          className="font-['Outfit',sans-serif] text-2xl font-bold leading-tight sm:text-3xl"
        >
          {decisionDuJour.titre}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-2 flex flex-wrap gap-2"
        >
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-sm">
            {decisionDuJour.dureeMinutes} minutes
          </span>
          <span className="rounded-full bg-[#40E0D0]/30 px-3 py-1 text-xs backdrop-blur-sm">
            Intensité {decisionDuJour.intensite.toLowerCase()}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
