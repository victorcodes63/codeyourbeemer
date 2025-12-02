"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 500, suffix: "+", label: "Vehicles Tuned", color: "text-m-blue" },
  { value: 98, suffix: "%", label: "Customer Satisfaction", color: "text-m-light-blue" },
  { value: 15, suffix: "+", label: "Years Experience", color: "text-m-red" },
  { value: 1000, suffix: "+", label: "Parts Catalogued", color: "text-cool-cyan" },
];

function AnimatedCounter({
  value,
  suffix,
  label,
  color,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useCountUp(value, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className="text-center group"
    >
      <motion.div 
        className={`text-6xl md:text-7xl lg:text-8xl font-black ${color} mb-4 drop-shadow-lg`}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        {count}
        {suffix}
      </motion.div>
      <div className="text-metallic-silver font-semibold text-base md:text-lg tracking-wide">
        {label}
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black relative overflow-hidden">
      {/* Subtle background effect */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(0, 102, 177, 0.2) 0%, transparent 50%),
                            radial-gradient(circle at 70% 50%, rgba(0, 174, 239, 0.2) 0%, transparent 50%)`,
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-semibold text-m-red tracking-[0.2em] uppercase">
              [07] Our Impact
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-black tracking-[-0.02em] mb-6 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              By The Numbers
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-3xl mx-auto leading-relaxed font-light">
            Proven results in automotive performance excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

