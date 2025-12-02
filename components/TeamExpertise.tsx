"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

// Custom SVG Icons
const ExpertIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="24" r="10" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M16 48 Q16 36 32 36 Q48 36 48 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M28 20 L32 16 L36 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="32" cy="24" r="2" fill="currentColor"/>
  </svg>
);

const CertificationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="16" width="40" height="32" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M20 24 L28 32 L44 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="32" cy="8" r="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M32 2 L32 6 M32 10 L32 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const expertise = [
  {
    icon: ExpertIcon,
    title: "Certified Technicians",
    description: "Our team holds certifications from leading automotive manufacturers and tuning software providers, ensuring professional-grade service.",
    stats: "15+ Years Combined Experience",
    color: "from-m-blue to-m-light-blue",
  },
  {
    icon: CertificationIcon,
    title: "OEM-Level Tools",
    description: "We utilize industry-standard diagnostic equipment and software, including BMW ISTA, VCDS, and Mercedes STAR Diagnostic systems.",
    stats: "100% Genuine Equipment",
    color: "from-m-light-blue to-cool-cyan",
  },
];

export default function TeamExpertise() {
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="mb-6">
            <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
              Our Expertise
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              World-Class Team
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
            Our team combines technical expertise with genuine passion for automotive performance, delivering results that speak for themselves.
          </p>
        </motion.div>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-16">
          {expertise.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="group relative"
              >
                <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl">
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all duration-300`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-4 text-pearl-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-m-blue group-hover:to-m-light-blue group-hover:bg-clip-text transition-all duration-300">
                      {item.title}
                    </h3>
                    <p className="text-metallic-silver leading-relaxed mb-6 font-light">
                      {item.description}
                    </p>
                    <div className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${item.color} text-white text-sm font-semibold`}>
                      {item.stats}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 text-center"
        >
          <p className="text-lg text-metallic-silver leading-relaxed font-light max-w-3xl mx-auto">
            Every member of our team shares a common passion: pushing the boundaries of automotive performance. From ECU calibration specialists to diagnostic experts, we bring decades of combined experience to every project.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

