"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const cars = [
  {
    name: "BMW M3",
    image: "/images/featured/bmw_m3.jpg",
    description: "Stage 2 Tuning",
  },
  {
    name: "Audi S6",
    image: "/images/featured/audi_s6.jpg",
    description: "Performance Upgrade",
  },
  {
    name: "C63 AMG",
    image: "/images/featured/amg.jpg",
    description: "Custom Build",
  },
  {
    name: "VW Golf R",
    image: "/images/featured/golf_r.jpg",
    description: "ECU Tuning",
  },
  {
    name: "BMW M5",
    image: "/images/featured/bmw_m5.jpg",
    description: "Full Performance Package",
  },
];

export default function HorizontalScroller() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !scrollRef.current) return;

    let ctx: gsap.Context | null = null;

    const setupScroll = () => {
      // Check if mobile (screen width < 768px)
      const isMobile = window.innerWidth < 768;
      
      // Clean up previous GSAP instance
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      
      // On mobile, disable GSAP ScrollTrigger and use native horizontal scroll
      if (isMobile) {
        scrollRef.current!.style.overflowX = "auto";
        scrollRef.current!.style.overflowY = "hidden";
        (scrollRef.current!.style as any).webkitOverflowScrolling = "touch";
        scrollRef.current!.style.scrollSnapType = "x mandatory";
        scrollRef.current!.style.scrollBehavior = "smooth";
        
        // Add scroll snap to cards
        const cards = scrollRef.current!.querySelectorAll("div > div");
        cards.forEach((card) => {
          (card as HTMLElement).style.scrollSnapAlign = "start";
        });
        
        return;
      }

      // Desktop: Use GSAP ScrollTrigger
      ctx = gsap.context(() => {
        const scrollWidth = scrollRef.current?.scrollWidth || 0;
        const containerWidth = sectionRef.current?.offsetWidth || 0;
        const distance = scrollWidth - containerWidth;

        if (distance > 0) {
          gsap.to(scrollRef.current, {
            x: -distance,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: `+=${distance}`,
              pin: true,
              scrub: 1,
            },
          });
        }
      }, sectionRef);
    };

    // Initial setup
    setupScroll();

    // Handle window resize
    const handleResize = () => {
      setupScroll();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 sm:py-32 md:py-40 bg-gradient-to-b from-carbon-black via-carbon-black to-graphite-grey/30 relative overflow-hidden"
    >
      {/* Subtle background effect */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(237, 28, 36, 0.2) 0%, transparent 50%)`,
          }}
        />
      </div>
      
      {/* Title Section - Stays Fixed */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16 md:mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-semibold text-m-red tracking-[0.2em] uppercase">
              [02] Portfolio
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-black tracking-[-0.02em] mb-6 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Featured Builds
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-3xl mx-auto leading-relaxed font-light">
            Scroll horizontally to explore our premium transformations
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scrolling Cards */}
      <div className="overflow-x-auto md:overflow-visible -mx-4 sm:-mx-6 lg:-mx-8">
        <div
          ref={scrollRef}
          className="flex space-x-6 sm:space-x-8 px-4 sm:px-6 lg:px-8 md:overflow-visible"
          style={{ width: "max-content" }}
        >
          {cars.map((car, index) => (
            <motion.div
              key={car.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="flex-shrink-0 w-[85vw] sm:w-[80vw] md:w-[55vw] lg:w-[35vw]"
            >
              <motion.div 
                className="glass-strong rounded-2xl border border-metallic-silver/20 hover:border-metallic-silver/50 overflow-hidden group shadow-2xl hover:shadow-[0_0_50px_rgba(0,174,239,0.3)] transition-all duration-500"
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative h-[350px] sm:h-[400px] md:h-[450px] overflow-hidden bg-stealth-grey">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 55vw, 35vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/90 via-carbon-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-10">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-pearl-white mb-2 sm:mb-3 drop-shadow-2xl">
                      {car.name}
                    </h3>
                    <p className="text-metallic-silver text-base sm:text-lg font-medium">{car.description}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

