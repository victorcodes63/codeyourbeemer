"use client";

import { motion } from "framer-motion";

export default function ContactHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-20"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="inline-block mb-8"
      >
        <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
          Contact Us
        </span>
      </motion.div>
      <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
        <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
          Get In Touch
        </span>
      </h1>
      <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
        Ready to unlock your vehicle&apos;s potential? Contact us for bookings, consultations, and inquiries.
      </p>
    </motion.div>
  );
}

