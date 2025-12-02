"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

// Premium Custom SVG Icons for Process Steps
const ConsultationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Conversation bubbles */}
    <path d="M16 20 Q12 20 12 24 L12 32 Q12 36 16 36 L20 40 L16 36 Q20 36 20 32 L20 24 Q20 20 16 20 Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M28 28 Q24 28 24 32 L24 40 Q24 44 28 44 L32 48 L28 44 Q32 44 32 40 L32 32 Q32 28 28 28 Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* User profile */}
    <circle cx="44" cy="24" r="6" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <path d="M38 36 Q38 32 44 32 Q50 32 50 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    {/* Connection lines */}
    <path d="M20 28 L24 28 M32 36 L38 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
  </svg>
);

const DiagnosticsIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Diagnostic scanner/tablet */}
    <rect x="14" y="10" width="36" height="44" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <rect x="18" y="16" width="28" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* Analysis graph */}
    <path d="M22 42 L26 38 L30 40 L34 32 L38 36 L42 28 L46 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* Data points */}
    <circle cx="26" cy="38" r="2" fill="currentColor"/>
    <circle cx="34" cy="32" r="2" fill="currentColor"/>
    <circle cx="42" cy="28" r="2" fill="currentColor"/>
    {/* Planning/strategy elements */}
    <path d="M20 20 L28 20 M20 24 L26 24 M20 28 L24 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
    {/* Connection port */}
    <rect x="26" y="50" width="12" height="2" rx="1" fill="currentColor"/>
  </svg>
);

const ImplementationIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Precision tool/gear */}
    <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
    {/* Gear teeth */}
    <rect x="30" y="16" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="30" y="44" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="16" y="30" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="44" y="30" width="4" height="4" rx="1" fill="currentColor"/>
    {/* Precision marks */}
    <path d="M32 18 L32 22 M32 42 L32 46 M18 32 L22 32 M42 32 L46 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Checkmark - execution complete */}
    <path d="M24 32 L28 36 L40 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

const DeliveryIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Delivery/checkmark badge */}
    <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    {/* Checkmark */}
    <path d="M22 32 L28 38 L42 24" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* Dyno/testing elements */}
    <path d="M16 48 L20 52 M48 48 L44 52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
    {/* Performance indicator */}
    <path d="M20 20 L24 16 L28 20 L26 24 L22 24 Z" fill="currentColor" fillOpacity="0.3"/>
    <path d="M36 20 L40 16 L44 20 L42 24 L38 24 Z" fill="currentColor" fillOpacity="0.3"/>
  </svg>
);

const steps = [
  {
    number: "01",
    icon: ConsultationIcon,
    title: "Consultation",
    description: "We start with a detailed consultation to understand your vehicle, driving style, and performance goals. This ensures we create the perfect solution tailored to your needs.",
    color: "from-m-blue to-m-light-blue",
  },
  {
    number: "02",
    icon: DiagnosticsIcon,
    title: "Diagnostics & Planning",
    description: "Comprehensive vehicle diagnostics using state-of-the-art equipment. We analyze your vehicle's current state and develop a custom tuning strategy for optimal results.",
    color: "from-m-light-blue to-cool-cyan",
  },
  {
    number: "03",
    icon: ImplementationIcon,
    title: "Implementation",
    description: "Precision execution of ECU/TCU tuning, parts installation, or custom modifications. Every step is performed with meticulous attention to detail and quality.",
    color: "from-m-red to-turbo-red",
  },
  {
    number: "04",
    icon: DeliveryIcon,
    title: "Testing & Delivery",
    description: "Dyno testing to verify performance gains, final adjustments, and comprehensive quality checks. Your vehicle is delivered with documented results and ongoing support.",
    color: "from-m-blue to-electric-blue",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black relative"
    >
      {/* Sophisticated Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 174, 239, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 174, 239, 0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>
      
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,174,239,0.03),transparent_70%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-32"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-8"
          >
            <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
              [05] How We Work
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Our Process
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
            A streamlined approach to delivering exceptional performance results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
                className="relative group"
              >
                {/* Premium Connecting Line (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 left-full z-0" style={{ width: "calc(100% - 5rem)", transform: "translateX(-2.5rem)" }}>
                    <div className="relative h-0.5">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.15, ease: [0.4, 0, 0.2, 1] }}
                        className="h-full bg-gradient-to-r from-m-blue/40 via-m-light-blue/30 to-transparent origin-left"
                      />
                      {/* Animated dot */}
                      <motion.div
                        initial={{ x: 0, opacity: 0 }}
                        animate={isInView ? { x: "100%", opacity: [0, 1, 0] } : {}}
                        transition={{ duration: 1.5, delay: 0.8 + index * 0.15, repeat: Infinity, repeatDelay: 2 }}
                        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-m-light-blue"
                      />
                    </div>
                  </div>
                )}

                <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl group-hover:shadow-[0_0_50px_rgba(0,174,239,0.15)]">
                  {/* Gradient Background on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`}
                  />
                  
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 z-[2]"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />

                  {/* Step Number */}
                  <div className="relative z-[3] mb-8">
                    <span className="text-7xl font-black text-metallic-silver/8 group-hover:text-transparent group-hover:bg-gradient-to-br group-hover:from-m-blue/20 group-hover:to-m-light-blue/20 group-hover:bg-clip-text transition-all duration-500">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="relative z-[3] mb-8">
                    <motion.div 
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] relative overflow-hidden`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Icon glow effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                      <Icon className="w-10 h-10 text-white relative z-10" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative z-[3]">
                    <h3 className="text-2xl font-bold text-pearl-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-m-blue group-hover:to-m-light-blue group-hover:bg-clip-text transition-all duration-300">
                      {step.title}
                    </h3>
                    <p className="text-base text-metallic-silver leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom Accent Line */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} rounded-b-2xl z-[4]`}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

