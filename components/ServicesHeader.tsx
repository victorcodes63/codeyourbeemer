"use client";

import { motion } from "framer-motion";

export default function ServicesHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-32"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="inline-block mb-8"
      >
        <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
          Our Services
        </span>
      </motion.div>
      <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
        <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
          Precision Engineering
        </span>
      </h1>
      <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
        Comprehensive automotive performance services tailored for German engineering excellence. From ECU tuning to custom builds, we deliver results.
      </p>
    </motion.div>
  );
}

