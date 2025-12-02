"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

// Custom Premium SVG Icons
const PowerIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Lightning bolt - Performance */}
    <path d="M32 8 L24 32 L32 32 L28 56 L40 24 L32 24 L36 8 Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M32 8 L24 32 L32 32 L28 56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.2"/>
    {/* Energy waves */}
    <path d="M20 20 Q16 24 20 28 M44 20 Q48 24 44 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6"/>
  </svg>
);

const GrowthIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Trending line chart */}
    <path d="M8 48 L20 36 L32 40 L44 24 L56 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* Data points */}
    <circle cx="20" cy="36" r="3" fill="currentColor"/>
    <circle cx="32" cy="40" r="3" fill="currentColor"/>
    <circle cx="44" cy="24" r="3" fill="currentColor"/>
    <circle cx="56" cy="16" r="3" fill="currentColor"/>
    {/* Upward arrow */}
    <path d="M52 20 L56 16 L60 20 M56 16 L56 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Grid lines */}
    <line x1="8" y1="48" x2="56" y2="48" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
    <line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/>
  </svg>
);

const SatisfactionIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* User silhouette - two overlapping */}
    <circle cx="24" cy="20" r="8" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M12 44 Q12 32 24 32 Q36 32 36 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    {/* Second user */}
    <circle cx="40" cy="20" r="8" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M28 44 Q28 32 40 32 Q52 32 52 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    {/* Star rating */}
    <path d="M32 48 L34 52 L38 53 L35 56 L36 60 L32 58 L28 60 L29 56 L26 53 L30 52 Z" fill="currentColor" opacity="0.8"/>
  </svg>
);

const ArrowUpIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4 L12 20 M6 10 L12 4 L18 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StarIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2 L14.5 8.5 L21 9.5 L16 14 L17.5 20.5 L12 17 L6.5 20.5 L8 14 L3 9.5 L9.5 8.5 Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="mb-8">
            <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
              [04] Why choose us
            </span>
          </div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold text-pearl-white mb-8 leading-[1.05] tracking-[-0.02em] max-w-5xl">
            We deliver more than tuning. We deliver performance.
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl leading-relaxed font-light">
            Precision engineering accelerates everything. It unlocks hidden power, increases reliability, and builds confidence before you hit the road. We&apos;re not just making modifications—we&apos;re creating competitive advantages that compound over time.
          </p>
        </motion.div>

        {/* Stats Section - Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-40">
          {/* Left Column - Our Journey with Horizontal Progress Bars */}
              <motion.div
            initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
            className="relative group"
          >
            <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 h-full relative overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl">
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-m-blue/5 via-transparent to-m-light-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Heading */}
              <h3 className="text-2xl font-bold text-pearl-white mb-8">Our Journey</h3>
              
              {/* Horizontal Progress Bars */}
              <div className="space-y-6 mb-10">
                {[
                  { year: 2016, value: 30, label: "Founded" },
                  { year: 2018, value: 55, label: "Expanded Services" },
                  { year: 2022, value: 80, label: "New Facility" },
                  { year: 2024, value: 100, label: "Industry Leader" },
                ].map((data, index) => (
                  <div key={data.year} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-metallic-silver">{data.year}</span>
                      <span className="text-xs text-metallic-silver/60">{data.label}</span>
                    </div>
                    <div className="relative h-2.5 bg-graphite-grey/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${data.value}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.4 + index * 0.15, ease: [0.4, 0, 0.2, 1] }}
                        className="h-full bg-gradient-to-r from-m-blue to-m-light-blue rounded-full relative overflow-hidden"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          initial={{ x: "-100%" }}
                          animate={isInView ? { x: "100%" } : {}}
                          transition={{ duration: 1, delay: 0.6 + index * 0.15 }}
                        />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Stat */}
              <div className="pt-4 border-t border-metallic-silver/10">
                <div className="text-5xl font-black text-pearl-white mb-2 tracking-tight">500+</div>
                <div className="text-sm text-metallic-silver font-medium">Vehicles tuned and counting.</div>
              </div>
            </div>
          </motion.div>

          {/* Middle Column - Two Stacked Stats */}
          <div className="space-y-8 flex flex-col">
            {/* Power Increase Box */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="group relative flex-1"
            >
              <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 relative overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl h-full flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-m-light-blue/5 via-transparent to-cool-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <PowerIcon className="w-16 h-16 text-m-light-blue" />
                </div>
                
                <div className="relative z-10">
                  <div className="text-5xl font-black text-pearl-white mb-3 tracking-tight">30%</div>
                  <div className="text-sm text-metallic-silver font-medium">Average power increase.</div>
                </div>
              </div>
            </motion.div>

            {/* Years Experience Box */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="group relative flex-1"
            >
              <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 relative overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl h-full flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-m-blue/5 via-transparent to-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <GrowthIcon className="w-16 h-16 text-m-blue" />
                  </div>

                  <div className="relative z-10">
                  <div className="text-5xl font-black text-pearl-white mb-3 tracking-tight">15+</div>
                  <div className="text-sm text-metallic-silver font-medium">Years of experience in German automotive performance.</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Client Satisfaction */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="relative group"
          >
            <div className="glass-strong rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 overflow-hidden transition-all duration-500 shadow-xl hover:shadow-2xl h-full flex flex-col">
              {/* Premium Image Area */}
              <div className="relative h-64 bg-gradient-to-br from-m-blue/30 via-m-light-blue/20 to-cool-cyan/30 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,174,239,0.1),transparent_70%)]" />
                
                {/* Brand Badge */}
                <div className="absolute top-6 left-6 z-10">
                  <span className="text-sm font-bold text-pearl-white tracking-wide">CodeYourBeemer</span>
                </div>
                
                {/* Rating Badge */}
                <div className="absolute top-6 right-6 z-10 flex items-center gap-2 px-4 py-2 rounded-full bg-carbon-black/60 backdrop-blur-sm border border-metallic-silver/20">
                  <span className="text-lg font-bold text-pearl-white">4.9</span>
                  <span className="text-metallic-silver">/5</span>
                  <div className="flex gap-0.5 ml-1">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 text-m-blue" />
                    ))}
                  </div>
                  </div>

                {/* Custom Satisfaction Icon */}
                <div className="relative z-0">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-m-blue/20 to-m-light-blue/20 blur-2xl" />
                  <SatisfactionIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 text-metallic-silver/40" />
                </div>
              </div>
              
              {/* Stat Content */}
              <div className="p-10 flex-1 flex flex-col justify-end">
                <div className="text-5xl font-black text-pearl-white mb-2 tracking-tight">98%</div>
                <div className="text-sm text-metallic-silver font-medium">Customer satisfaction rate.</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section - Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
          {/* Left Column - Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="md:pr-8"
          >
            <h3 className="text-5xl sm:text-6xl md:text-7xl font-bold text-pearl-white leading-[1.1] tracking-[-0.02em]">
              Fast to tune.
              <br />
              Built to last.
            </h3>
          </motion.div>

          {/* Middle Column - Precision without Compromise */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="md:pr-8"
          >
            <div className="mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-m-light-blue to-cool-cyan flex items-center justify-center shadow-lg">
                <PowerIcon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h4 className="text-3xl font-bold text-pearl-white mb-6 leading-tight">Precision without compromise</h4>
            <p className="text-lg text-metallic-silver leading-relaxed font-light">
              We complete tuning in hours, not days. Our streamlined process eliminates typical workshop delays while maintaining the precision and attention to detail your vehicle deserves.
            </p>
          </motion.div>

          {/* Right Column - Flexible Service Options */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-m-blue to-electric-blue flex items-center justify-center shadow-lg">
                <GrowthIcon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h4 className="text-3xl font-bold text-pearl-white mb-6 leading-tight">Flexible service options</h4>
            <p className="text-lg text-metallic-silver leading-relaxed font-light">
              Choose from one-time tuning sessions or ongoing maintenance packages. Scale up or down as your performance needs evolve.
            </p>
              </motion.div>
        </div>
      </div>
    </section>
  );
}

