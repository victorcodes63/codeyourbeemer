"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const brands = [
  { 
    name: "BMW", 
    color: "from-m-blue to-m-light-blue",
    logo: "/logos/BMW Logo.png"
  },
  { 
    name: "Audi", 
    color: "from-m-red to-turbo-red",
    logo: "/logos/audi_logo.svg"
  },
  { 
    name: "Mercedes", 
    color: "from-metallic-silver to-pearl-white",
    logo: "/logos/merc_logo.png"
  },
  { 
    name: "VW", 
    color: "from-m-light-blue to-cool-cyan",
    logo: "/logos/vw_logo.webp"
  },
];

export default function BrandsShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const brandsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!brandsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        brandsRef.current?.children || [],
        {
          x: (index) => (index % 2 === 0 ? -100 : 100),
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-32 bg-gradient-to-b from-carbon-black to-graphite-grey"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-heading font-bold tracking-tighter mb-4">
            German Engineering
            <br />
            <span className="bg-gradient-to-r from-m-blue via-m-light-blue to-m-red bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-xl text-metallic-silver max-w-2xl mx-auto">
            Specialized performance tuning for the world&apos;s finest automotive brands
          </p>
        </motion.div>

        <div
          ref={brandsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group"
            >
              <div className="glass-strong p-8 rounded-lg border-2 border-metallic-silver/30 hover:border-m-blue transition-all duration-300 h-full flex flex-col items-center justify-center min-h-[200px]">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg`}
                />
                <div className="relative z-10 w-full h-24 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center justify-center"
                  >
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} Logo`}
                      width={200}
                      height={80}
                      className="object-contain h-full w-auto max-w-[180px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      quality={90}
                      priority={index < 2}
                    />
                  </motion.div>
                </div>
                <div className="mt-4 w-16 h-1 bg-gradient-to-r from-m-blue via-m-light-blue to-m-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

