"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const facilities = [
  {
    title: "State-of-the-Art Workshop",
    description: "Our fully equipped facility features the latest diagnostic equipment and tuning tools, ensuring precision in every project.",
    features: ["Climate-controlled bays", "Dyno-ready setup", "Advanced diagnostic stations"],
    color: "from-m-blue to-m-light-blue",
  },
  {
    title: "Premium Parts Inventory",
    description: "Direct access to genuine OEM parts and premium aftermarket components from trusted suppliers worldwide.",
    features: ["Genuine OEM parts", "Performance upgrades", "Fast shipping network"],
    color: "from-m-light-blue to-cool-cyan",
  },
  {
    title: "Customer Lounge",
    description: "A comfortable space where clients can relax while their vehicles are being serviced, with refreshments and Wi-Fi.",
    features: ["Comfortable seating", "Refreshments", "Real-time updates"],
    color: "from-m-red to-turbo-red",
  },
];

export default function FacilityShowcase() {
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="mb-6">
            <span className="text-sm font-semibold text-metallic-silver/60 tracking-[0.2em] uppercase">
              Our Facility
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Where Excellence Happens
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
            Located in the heart of Nairobi, our facility combines cutting-edge technology with a commitment to exceptional service.
          </p>
        </motion.div>

        {/* Facility Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="group relative"
            >
              <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl">
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${facility.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`} />
                
                <div className="relative z-10">
                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-4 text-pearl-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-m-blue group-hover:to-m-light-blue group-hover:bg-clip-text transition-all duration-300">
                    {facility.title}
                  </h3>
                  <p className="text-metallic-silver leading-relaxed mb-6 font-light">
                    {facility.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="space-y-2">
                    {facility.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-metallic-silver">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${facility.color} mr-3 flex-shrink-0`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Location Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="glass-strong p-8 rounded-2xl border border-metallic-silver/10 inline-block">
            <p className="text-metallic-silver mb-2">
              <span className="font-semibold text-pearl-white">Location:</span> ICD Rd, Nairobi, Kenya
            </p>
            <p className="text-sm text-metallic-silver/60">
              Plus Code: MV7G+M5 Nairobi
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

