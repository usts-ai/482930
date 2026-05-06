import React from "react";
import { motion } from "framer-motion";
import { alternativeSeance } from "../../data/alviaMock";

export function AlternativeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45 }}
      className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-lg backdrop-blur-md"
    >
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-40 w-full shrink-0 sm:h-auto sm:w-40">
          <img
            src={alternativeSeance.imageUrl}
            alt={alternativeSeance.imageAlt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 sm:bg-gradient-to-l" />
        </div>
        <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7B1FA2]">
            Alternative du jour
          </p>
          <h3 className="font-['Outfit',sans-serif] text-xl font-semibold text-[#1e3a4c]">
            {alternativeSeance.titre}
          </h3>
          <p className="mt-1 text-sm text-[#546e7a]">
            Séance plus courte si vous manquez de temps ou préférez un impact articulaire minimal.
          </p>
          <motion.span
            className="mt-3 inline-flex w-fit items-center rounded-full bg-[#E6E6FA] px-3 py-1 text-xs font-medium text-[#4527a0]"
            whileHover={{ scale: 1.05 }}
          >
            {alternativeSeance.dureeMinutes} minutes · récupération active
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
