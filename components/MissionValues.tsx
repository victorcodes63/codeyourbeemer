"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

// Custom SVG Icons
const MissionIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M32 12 L32 32 L42 42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="32" cy="32" r="3" fill="currentColor"/>
    <path d="M20 20 L12 12 M44 20 L52 12 M20 44 L12 52 M44 44 L52 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const PrecisionIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="16" width="32" height="32" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M24 24 L40 40 M40 24 L24 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M32 8 L32 16 M32 48 L32 56 M8 32 L16 32 M48 32 L56 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const InnovationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 8 L20 24 L32 32 L44 24 Z" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
    <path d="M20 24 L20 40 L32 48 L44 40 L44 24" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M32 32 L32 48" stroke="currentColor" strokeWidth="2.5"/>
    <circle cx="32" cy="56" r="4" fill="currentColor"/>
  </svg>
);

const ExcellenceIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 8 L36 24 L52 24 L40 34 L44 50 L32 42 L20 50 L24 34 L12 24 L28 24 Z" fill="currentColor" opacity="0.8"/>
    <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="2.5" fill="none"/>
  </svg>
);

const values = [
  {
    icon: PrecisionIcon,
    title: "Precision",
    description: "Every calibration, every diagnostic, every modification is executed with meticulous attention to detail and engineering accuracy.",
    color: "from-m-blue to-m-light-blue",
  },
  {
    icon: InnovationIcon,
    title: "Innovation",
    description: "We stay at the forefront of automotive technology, continuously adopting new tools and techniques to deliver cutting-edge solutions.",
    color: "from-m-light-blue to-cool-cyan",
  },
  {
    icon: ExcellenceIcon,
    title: "Excellence",
    description: "We don't settle for good enough. Every project is an opportunity to exceed expectations and set new standards in performance.",
    color: "from-m-red to-turbo-red",
  },
];

export default function MissionValues() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/50 to-carbon-black relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(0, 174, 239, 0.15) 0%, transparent 50%),
                            radial-gradient(circle at 70% 50%, rgba(237, 28, 36, 0.15) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="mb-6">
            <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
              Mission & Values
            </span>
          </div>
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-m-blue to-m-light-blue flex items-center justify-center">
              <MissionIcon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Our Mission
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
            To empower automotive enthusiasts with world-class performance solutions, combining German engineering precision with innovative technology to unlock the true potential of every vehicle we touch.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="group relative"
              >
                <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl">
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center shadow-lg group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-4 text-pearl-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-m-blue group-hover:to-m-light-blue group-hover:bg-clip-text transition-all duration-300">
                      {value.title}
                    </h3>
                    <p className="text-metallic-silver leading-relaxed font-light">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

