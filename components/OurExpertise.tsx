"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";

// Premium Custom SVG Icons - Automotive Performance Theme
export const ECUTuningIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* ECU Chip Design */}
    <rect x="10" y="10" width="44" height="44" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <rect x="18" y="18" width="28" height="28" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* Circuit connections */}
    <circle cx="26" cy="26" r="2.5" fill="currentColor"/>
    <circle cx="38" cy="26" r="2.5" fill="currentColor"/>
    <circle cx="26" cy="38" r="2.5" fill="currentColor"/>
    <circle cx="38" cy="38" r="2.5" fill="currentColor"/>
    {/* Data lines */}
    <path d="M32 22 L32 30 M32 34 L32 42 M22 32 L30 32 M34 32 L42 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Diagonal connections */}
    <path d="M22 22 L30 30 M34 22 L42 30 M22 42 L30 34 M34 42 L42 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Corner pins */}
    <rect x="8" y="8" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="52" y="8" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="8" y="52" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="52" y="52" width="4" height="4" rx="1" fill="currentColor"/>
  </svg>
);

export const DiagnosticsIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Diagnostic Scanner */}
    <rect x="14" y="6" width="36" height="52" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <rect x="18" y="12" width="28" height="40" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* Screen lines */}
    <path d="M22 20 L42 20 M22 28 L42 28 M22 36 L42 36 M22 44 L38 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Status indicators */}
    <circle cx="46" cy="20" r="3" fill="currentColor"/>
    <circle cx="46" cy="28" r="3" fill="currentColor"/>
    <circle cx="46" cy="36" r="3" fill="currentColor"/>
    {/* Connection port */}
    <rect x="20" y="50" width="24" height="4" rx="1" fill="currentColor"/>
    {/* Antenna/connector */}
    <path d="M18 10 L18 6 M46 10 L46 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M32 6 L32 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

export const PerformancePartsIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Performance Gear/Cog */}
    <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2" fill="none"/>
    {/* Gear teeth */}
    <rect x="30" y="8" width="4" height="6" rx="1" fill="currentColor"/>
    <rect x="30" y="50" width="4" height="6" rx="1" fill="currentColor"/>
    <rect x="8" y="30" width="6" height="4" rx="1" fill="currentColor"/>
    <rect x="50" y="30" width="6" height="4" rx="1" fill="currentColor"/>
    {/* Inner spokes */}
    <path d="M32 18 L32 26 M32 38 L32 46 M18 32 L26 32 M38 32 L46 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Diagonal spokes */}
    <path d="M24 24 L28 28 M36 28 L40 24 M24 40 L28 36 M36 36 L40 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Center hub */}
    <circle cx="32" cy="32" r="4" fill="currentColor"/>
  </svg>
);

export const CarPlayIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Car Display Screen */}
    <rect x="10" y="12" width="44" height="32" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    {/* Screen content/app grid */}
    <rect x="16" y="18" width="32" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* App icons */}
    <circle cx="24" cy="26" r="2.5" fill="currentColor"/>
    <circle cx="32" cy="26" r="2.5" fill="currentColor"/>
    <circle cx="40" cy="26" r="2.5" fill="currentColor"/>
    <circle cx="24" cy="32" r="2.5" fill="currentColor"/>
    <circle cx="32" cy="32" r="2.5" fill="currentColor"/>
    <circle cx="40" cy="32" r="2.5" fill="currentColor"/>
    {/* Phone device */}
    <rect x="18" y="38" width="28" height="6" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="26" cy="41" r="1.5" fill="currentColor"/>
    <rect x="30" y="39.5" width="12" height="3" rx="0.5" fill="currentColor" fillOpacity="0.3"/>
    {/* Connection/wireless signal */}
    <path d="M32 12 L32 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M26 10 L28 8 L30 10 M38 10 L36 8 L34 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Apple logo silhouette */}
    <path d="M32 20 Q30 18 28 20 Q28 22 30 22 Q32 22 32 20 Z" fill="currentColor" fillOpacity="0.8"/>
    <path d="M30 22 Q28 24 30 26 Q32 26 34 24 Q32 22 30 22 Z" fill="currentColor" fillOpacity="0.6"/>
  </svg>
);

export const MechanicalServicesIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Wrench/Tool */}
    <path d="M20 24 L16 28 L12 24 L16 20 Z" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
    <path d="M16 20 L28 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Socket/Wrench head */}
    <rect x="28" y="28" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <circle cx="34" cy="34" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
    {/* Gear/Cog */}
    <circle cx="44" cy="20" r="8" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    <rect x="42" y="12" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="42" y="24" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="36" y="18" width="4" height="4" rx="1" fill="currentColor"/>
    <rect x="48" y="18" width="4" height="4" rx="1" fill="currentColor"/>
    {/* Mechanical components */}
    <rect x="20" y="40" width="16" height="4" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <rect x="20" y="48" width="12" height="4" rx="1" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="40" cy="44" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M40 41 L40 47 M37 44 L43 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const CustomSolutionsIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Custom Configuration Panel */}
    <rect x="14" y="14" width="36" height="36" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none"/>
    {/* Configuration lines */}
    <path d="M22 22 L50 22 M22 30 L50 30 M22 38 L50 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M22 46 L46 46" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Toggle switches */}
    <circle cx="54" cy="22" r="3" fill="currentColor"/>
    <circle cx="54" cy="30" r="3" fill="currentColor"/>
    <circle cx="54" cy="38" r="3" fill="currentColor"/>
    {/* Connection points */}
    <path d="M18 18 L18 10 M46 18 L46 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M32 10 L32 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Customization arrows */}
    <path d="M18 50 L22 54 L18 58 M46 50 L42 54 L46 58" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Performance indicator */}
    <path d="M28 30 L32 26 L36 30 L34 34 L30 34 Z" fill="currentColor" fillOpacity="0.6"/>
  </svg>
);

const expertise = [
  {
    icon: ECUTuningIcon,
    title: "ECU/TCU Tuning",
    description: "Advanced engine and transmission control unit remapping with custom calibration for optimal performance and efficiency.",
    stats: "500+ Vehicles Tuned",
    color: "from-m-blue to-m-light-blue",
    borderColor: "border-m-blue",
    image: "/images/services/bmw_tuning.png",
  },
  {
    icon: DiagnosticsIcon,
    title: "Diagnostics & Coding",
    description: "Professional diagnostic services and feature activation using OEM-level tools and software.",
    stats: "1000+ Diagnoses",
    color: "from-m-light-blue to-cool-cyan",
    borderColor: "border-m-light-blue",
    image: "/images/services/diagnostics_coding.png",
  },
  {
    icon: PerformancePartsIcon,
    title: "Performance Parts",
    description: "Direct access to genuine OEM and premium aftermarket components from German manufacturers.",
    stats: "Premium Quality",
    color: "from-m-red to-turbo-red",
    borderColor: "border-m-red",
    image: "/images/services/performance_parts.png",
  },
  {
    icon: CarPlayIcon,
    title: "Apple CarPlay/Android Auto Integration",
    description: "Seamless Apple CarPlay and Android Auto installation and integration for enhanced connectivity and infotainment in your vehicle.",
    stats: "Premium Integration",
    color: "from-m-blue to-electric-blue",
    borderColor: "border-m-blue",
    image: "/images/services/apple_carplay.png",
  },
  {
    icon: MechanicalServicesIcon,
    title: "Mechanical Services",
    description: "Professional mechanical repairs, maintenance, and upgrades performed by certified specialists using premium parts and tools.",
    stats: "Expert Service",
    color: "from-m-light-blue to-m-blue",
    borderColor: "border-m-light-blue",
    image: "/images/services/mechanical_services.png",
  },
  {
    icon: CustomSolutionsIcon,
    title: "Custom Solutions",
    description: "Bespoke modifications and builds tailored to your specific performance goals and requirements.",
    stats: "Unique Builds",
    color: "from-m-red to-m-light-blue",
    borderColor: "border-m-red",
    image: "/images/services/custom_solutions.png",
  },
];

export default function OurExpertise() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/50 to-carbon-black relative overflow-hidden"
    >
      {/* Sophisticated Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 102, 177, 0.15) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 102, 177, 0.15) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>
      
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-m-blue/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-semibold text-m-blue tracking-[0.2em] uppercase">
              [01] What We Do
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-black tracking-[-0.02em] mb-6 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
            Our Expertise
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-3xl mx-auto leading-relaxed font-light">
            Precision engineering backed by years of experience and cutting-edge technology
          </p>
        </motion.div>

        {/* Premium Alternating Wide Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {expertise.map((item, index) => {
            const Icon = item.icon;
            // Top row: wide card on left (index 0), regular cards (index 1, 2)
            // Bottom row: regular cards (index 3, 4), wide card on right (index 5)
            const isWideLeft = index === 0; // First card - wide on left
            const isWideRight = index === 5; // Last card - wide on right
            
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ y: -12, scale: 1.02 }}
                className={`group relative ${isWideLeft || isWideRight ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className={`glass-strong ${isWideLeft || isWideRight ? 'p-12' : 'p-10'} rounded-2xl border border-metallic-silver/20 hover:border-metallic-silver/50 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl flex flex-col`}>
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Balanced overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-carbon-black/70 via-carbon-black/55 to-carbon-black/70 z-[1]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/75 via-transparent to-carbon-black/50 z-[1]" />
                  </div>
                  
                  {/* Gradient Background on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.15] transition-opacity duration-500 rounded-2xl z-[2]`}
                  />
                  
                  {/* Shimmer effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 z-[2]"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                  
                  {/* Top Section - Icon and Stats */}
                  <div className="relative z-10 flex items-start justify-between mb-auto">
                    <motion.div 
                      className={`${isWideLeft || isWideRight ? 'w-24 h-24' : 'w-20 h-20'} rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-2xl group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)]`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className={`${isWideLeft || isWideRight ? 'w-12 h-12' : 'w-10 h-10'} text-white flex-shrink-0`} />
                    </motion.div>
                    
                    {/* Stats Badge - Top Right */}
                    <motion.div 
                      className={`px-4 py-2 rounded-lg bg-gradient-to-r ${item.color} text-white text-xs font-semibold shadow-lg backdrop-blur-sm`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.stats}
                    </motion.div>
                  </div>

                  {/* Bottom Content Section - Text Overlay */}
                  <div className="relative z-10 mt-auto pt-6">
                    {/* Subtle backdrop for text area */}
                    <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/80 via-carbon-black/60 to-transparent rounded-b-2xl -mx-4 -mb-4 px-4 pb-4" />
                    
                    <div className="relative z-10">
                      <h3 className={`${isWideLeft || isWideRight ? 'text-3xl' : 'text-2xl'} font-bold text-pearl-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-m-blue group-hover:to-m-light-blue group-hover:bg-clip-text transition-all duration-300 leading-tight`}>
                        {item.title}
                      </h3>
                      <p className={`text-metallic-silver leading-relaxed ${isWideLeft || isWideRight ? 'text-lg' : 'text-base'} line-clamp-3`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Accent Line */}
                  <motion.div 
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} rounded-b-2xl z-10`}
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

