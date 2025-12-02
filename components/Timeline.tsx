"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const milestones = [
  {
    year: "2010",
    title: "The Beginning",
    description:
      "Founded with a passion for German automotive excellence and a vision to deliver world-class performance tuning.",
    color: "from-m-blue to-m-light-blue",
  },
  {
    year: "2015",
    title: "Expansion",
    description:
      "Expanded services to include diagnostics, coding, and premium parts importation. Established partnerships with leading manufacturers.",
    color: "from-m-light-blue to-cool-cyan",
  },
  {
    year: "2018",
    title: "Recognition",
    description:
      "Recognized as a premier tuning facility, working with high-performance vehicles and custom build projects.",
    color: "from-m-red to-turbo-red",
  },
  {
    year: "2023",
    title: "Innovation",
    description:
      "Launched advanced ECU/TCU tuning services and comprehensive online catalogue. Serving enthusiasts across the region.",
    color: "from-m-blue to-electric-blue",
  },
  {
    year: "2025",
    title: "Future",
    description:
      "Continuing to push boundaries in automotive performance, with cutting-edge technology and unwavering commitment to excellence.",
    color: "from-m-light-blue to-m-blue",
  },
];

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current?.querySelectorAll(".timeline-item") || [];
      
      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            x: index % 2 === 0 ? -100 : 100,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Animate timeline line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: "top" },
        {
          scaleY: 1,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 bg-carbon-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-heading font-bold tracking-tighter mb-4">
            Our Journey
          </h2>
          <p className="text-xl text-metallic-silver max-w-2xl mx-auto">
            A timeline of excellence and innovation
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-m-blue via-m-light-blue to-m-red">
            <div
              ref={lineRef}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-m-blue via-m-light-blue to-m-red origin-top"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`timeline-item relative flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`w-5/12 ${
                    index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="glass-strong p-6 rounded-lg border-2 border-metallic-silver/30 hover:border-m-blue transition-all duration-300"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${milestone.color} opacity-0 hover:opacity-10 transition-opacity duration-300 rounded-lg`}
                    />
                    <div className="relative z-10">
                      <div className="text-3xl font-bold text-m-blue mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-pearl-white mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-metallic-silver text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <div className="w-2/12 flex justify-center">
                  <motion.div
                    whileHover={{ scale: 1.5 }}
                    className={`w-6 h-6 rounded-full bg-gradient-to-br ${milestone.color} border-4 border-carbon-black z-10`}
                  />
                </div>

                {/* Spacer */}
                <div className="w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

