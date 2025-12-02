"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

const services = [
  {
    id: "01",
    title: "ECU/TCU Tuning",
    description: "Unlock maximum performance with precision engine and transmission tuning. Custom calibration for optimal power and efficiency.",
    image: "/images/services/bmw_tuning.png",
    categories: ["Stage 1 Tuning", "Stage 2 Tuning", "Stage 3 Tuning", "Custom Mapping", "Dyno Tuning", "Eco Mode"],
    color: "from-m-blue to-m-light-blue",
  },
  {
    id: "02",
    title: "Diagnostics & Coding",
    description: "Advanced diagnostic services and feature activation using OEM-level tools and software. Professional coding for enhanced functionality.",
    image: "/images/services/diagnostics_coding.png",
    categories: ["Full Diagnostics", "Feature Activation", "Error Clearing", "Coding", "Programming", "System Updates"],
    color: "from-m-light-blue to-cool-cyan",
  },
  {
    id: "03",
    title: "Performance Parts",
    description: "Direct access to genuine OEM and premium aftermarket components from German manufacturers. Quality guaranteed.",
    image: "/images/services/performance_parts.png",
    categories: ["OEM Parts", "Aftermarket", "Exhaust Systems", "Intakes", "Suspension", "Brakes"],
    color: "from-m-red to-turbo-red",
  },
  {
    id: "04",
    title: "Apple CarPlay/Android Auto",
    description: "Seamless Apple CarPlay and Android Auto installation and integration for enhanced connectivity and infotainment.",
    image: "/images/services/apple_carplay.png",
    categories: ["Installation", "Integration", "Wireless", "Wired", "Updates", "Support"],
    color: "from-m-blue to-electric-blue",
  },
  {
    id: "05",
    title: "Mechanical Services",
    description: "Professional mechanical repairs, maintenance, and upgrades performed by certified specialists using premium parts.",
    image: "/images/services/mechanical_services.png",
    categories: ["Repairs", "Maintenance", "Upgrades", "Inspections", "Oil Changes", "Fluid Service"],
    color: "from-m-light-blue to-m-blue",
  },
  {
    id: "06",
    title: "Custom Solutions",
    description: "Bespoke modifications and builds tailored to your specific performance goals and requirements.",
    image: "/images/services/custom_solutions.png",
    categories: ["Custom Builds", "Full Packages", "Aesthetic Mods", "Performance Packages", "Complete Transformations"],
    color: "from-m-red to-m-light-blue",
  },
];

export default function ServicesPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);

  // Track which service is in view using Intersection Observer
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    
    services.forEach((_, index) => {
      const element = document.getElementById(`service-${index}`);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveService(index);
            }
          });
        },
        {
          threshold: 0.5,
          rootMargin: "-20% 0px -20% 0px",
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-20 sm:py-32 md:py-40 bg-gradient-to-b from-carbon-black via-carbon-black to-graphite-grey/30 relative"
    >
      {/* Subtle background effect */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(0, 102, 177, 0.3) 0%, transparent 50%),
                            radial-gradient(circle at 80% 50%, rgba(0, 174, 239, 0.3) 0%, transparent 50%)`,
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-semibold text-m-light-blue tracking-[0.2em] uppercase">
              What We Offer
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-black tracking-[-0.02em] mb-6 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-3xl mx-auto leading-relaxed font-light">
            Precision engineering for peak performance
          </p>
        </motion.div>

        {/* Split Layout - Mugen Studio Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sidebar - Service Navigation (Sticky) */}
          <div className="lg:col-span-4 relative">
            <div className="lg:sticky lg:top-24 lg:z-20 lg:py-8">
              {/* Section Label */}
              <div className="mb-8">
                <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
                  [03] Services
                </span>
              </div>
              
              {/* Service Menu */}
              <div className="space-y-2">
                {services.map((service, index) => (
                  <motion.button
                    key={service.id}
                    onClick={() => {
                      const element = document.getElementById(`service-${index}`);
                      element?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 ${
                      activeService === index
                        ? "bg-m-blue/20 text-pearl-white border-l-4 border-m-blue"
                        : "text-metallic-silver hover:text-pearl-white hover:bg-graphite-grey/50"
                    }`}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-base font-semibold">{service.title}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content Area - Scrollable Service Details */}
          <div className="lg:col-span-8 space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={`service-${index}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="min-h-[80vh] flex flex-col"
              >
                {/* Service Image */}
                <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden mb-8 group">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/80 via-carbon-black/40 to-transparent" />
                  
                  {/* Service Number */}
                  <div className="absolute top-8 left-8 z-10">
                    <span className="text-2xl font-bold text-metallic-silver/60">
                      {service.id}
                    </span>
                  </div>
                </div>

                {/* Service Content */}
                <div className="flex-1">
                  <h3 className="text-4xl lg:text-5xl font-bold text-pearl-white mb-6">
                    {service.title}
                  </h3>
                  <p className="text-xl text-metallic-silver leading-relaxed mb-8 max-w-2xl">
                    {service.description}
                  </p>

                  {/* Categories */}
                  <div>
                    <p className="text-sm font-semibold text-metallic-silver/60 mb-4 uppercase tracking-wide">
                      Categories
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {service.categories.map((category, catIndex) => (
                        <motion.span
                          key={catIndex}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: catIndex * 0.05 }}
                          className="px-4 py-2 rounded-lg border border-metallic-silver/20 bg-graphite-grey/30 text-metallic-silver text-sm hover:border-metallic-silver/40 hover:text-pearl-white transition-all duration-300"
                        >
                          {category}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

