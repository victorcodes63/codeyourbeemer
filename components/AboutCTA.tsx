"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/50 to-carbon-black relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 174, 239, 0.15) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 174, 239, 0.15) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Ready to Unlock Your Vehicle&apos;s Potential?
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver mb-12 leading-relaxed font-light">
            Experience the difference that precision engineering and genuine passion make. Let&apos;s discuss how we can elevate your vehicle&apos;s performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-cool-cyan text-white font-semibold rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:glow-blue flex items-center gap-3 text-lg"
              >
                <span>Get Started</span>
                <ArrowRight size={20} />
              </motion.button>
            </Link>
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 glass-strong border-2 border-metallic-silver/30 hover:border-metallic-silver/50 text-pearl-white font-semibold rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl text-lg"
              >
                View Our Services
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

