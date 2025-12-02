"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

export default function OurStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black relative overflow-hidden"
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="mb-6">
              <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
                Our Story
              </span>
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
              <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
                Built on Passion
              </span>
            </h2>
            <div className="space-y-6 text-lg text-metallic-silver leading-relaxed font-light">
              <p>
                Founded in 2010, CodeYourBeemer began as a vision to bring world-class automotive performance tuning to Kenya. What started as a passion project for German engineering excellence has evolved into Nairobi&apos;s premier destination for ECU/TCU tuning, diagnostics, and custom automotive solutions.
              </p>
              <p>
                Our journey has been driven by an unwavering commitment to precision, innovation, and customer satisfaction. We&apos;ve worked with over 500 vehicles, from daily drivers seeking enhanced performance to track-focused builds pushing the boundaries of what&apos;s possible.
              </p>
              <p>
                Today, we stand as a trusted partner for BMW, Audi, Mercedes-Benz, and Volkswagen enthusiasts across East Africa, combining cutting-edge technology with hands-on expertise to deliver results that exceed expectations.
              </p>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <div className="glass-strong p-8 rounded-2xl border border-metallic-silver/10 relative overflow-hidden group">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-m-blue/10 via-transparent to-m-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl z-10" />
              
              {/* Workshop Image */}
              <div className="aspect-[4/3] rounded-xl relative overflow-hidden">
                <Image
                  src="/images/wokshop_img.png"
                  alt="CodeYourBeemer Workshop"
                  fill
                  className="object-cover rounded-xl"
                  quality={90}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

