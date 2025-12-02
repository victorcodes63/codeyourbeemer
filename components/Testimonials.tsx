"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Kamau Mwangi",
    role: "BMW M3 Owner",
    content: "CodeYourBeemer transformed my M3 completely. The Stage 2 tuning unlocked power I didn't know existed. Professional service, incredible results, and the team really knows their stuff.",
    rating: 5,
    color: "from-m-blue to-m-light-blue",
  },
  {
    name: "Wanjiru Kariuki",
    role: "Audi RS4 Owner",
    content: "Outstanding work on my RS4! The ECU tuning and performance parts installation was flawless. My car now performs better than when it was new. Highly recommend their expertise.",
    rating: 5,
    color: "from-m-red to-turbo-red",
  },
  {
    name: "Ochieng Otieno",
    role: "Mercedes AMG Owner",
    content: "The team at CodeYourBeemer is exceptional. They took time to understand my goals and delivered a custom build that exceeded expectations. True professionals in German automotive performance.",
    rating: 5,
    color: "from-metallic-silver to-pearl-white",
  },
  {
    name: "Njeri Wanjala",
    role: "VW Golf R Owner",
    content: "Best tuning experience I've had. The diagnostics were thorough, the tuning was precise, and the results speak for themselves. My Golf R is now a beast on the track!",
    rating: 5,
    color: "from-m-light-blue to-cool-cyan",
  },
  {
    name: "Mutua Kimani",
    role: "BMW M5 Owner",
    content: "Incredible attention to detail and professionalism. The custom tuning transformed my M5 into a true performance machine. Highly satisfied with the results!",
    rating: 5,
    color: "from-m-blue to-electric-blue",
  },
  {
    name: "Achieng Adhiambo",
    role: "Audi S6 Owner",
    content: "Top-notch service from start to finish. The team's expertise in German vehicles is unmatched. My S6 has never performed better!",
    rating: 5,
    color: "from-m-red to-turbo-red",
  },
];

// Duplicate testimonials multiple times for seamless infinite scroll
const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [scrollDistance, setScrollDistance] = useState(0);

  useEffect(() => {
    const calculateScrollDistance = () => {
      if (row1Ref.current) {
        const firstCard = row1Ref.current.querySelector('.testimonial-card') as HTMLElement;
        if (firstCard) {
          const cardWidth = firstCard.offsetWidth;
          const gap = 32; // gap-8 = 32px
          const singleSetWidth = testimonials.length * (cardWidth + gap);
          setScrollDistance(singleSetWidth);
          
          // Set CSS custom property for animations
          document.documentElement.style.setProperty('--scroll-distance', `${singleSetWidth}px`);
        }
      }
    };

    calculateScrollDistance();
    window.addEventListener('resize', calculateScrollDistance);
    return () => window.removeEventListener('resize', calculateScrollDistance);
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/50 to-carbon-black relative overflow-hidden"
    >
      {/* Subtle background effect */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 20%, rgba(0, 174, 239, 0.3) 0%, transparent 50%)`,
          }}
        />
      </div>
      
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
            <span className="text-sm font-semibold text-m-light-blue tracking-[0.2em] uppercase">
              [06] Testimonials
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Client Reviews
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
            Real feedback from clients who trusted our expertise to elevate their vehicles
          </p>
        </motion.div>

        {/* Two Rows of Horizontal Scrolling Testimonials */}
        <div className="space-y-8">
          {/* Row 1 - Scrolling Right */}
          <div className="overflow-hidden">
            <div
              ref={row1Ref}
              className="flex gap-8 will-change-transform"
              style={{
                animation: scrollDistance > 0 ? `scrollRight ${Math.max(25, scrollDistance / 25)}s linear infinite` : 'none',
              }}
            >
              {duplicatedTestimonials.map((testimonial, index) => (
                <div
                  key={`right-${index}`}
                  className="testimonial-card flex-shrink-0 w-[380px] group relative"
                >
                  <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl">
                    {/* Gradient Background on Hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`}
                    />
                    
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />

                    {/* Rating Stars */}
                    <div className="relative z-10 flex items-center gap-1.5 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-m-blue text-m-blue drop-shadow-lg" />
                      ))}
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <p className="text-metallic-silver leading-relaxed mb-8 text-base italic line-clamp-4">
                        &quot;{testimonial.content}&quot;
                      </p>
                      <div className="pt-6 border-t border-metallic-silver/10">
                        <h4 className="text-pearl-white font-bold text-lg mb-1">
                          {testimonial.name}
                        </h4>
                        <p className="text-metallic-silver text-sm font-medium">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Accent Line */}
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.color} rounded-b-2xl`}
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Scrolling Left */}
          <div className="overflow-hidden">
            <div
              ref={row2Ref}
              className="flex gap-8 will-change-transform"
              style={{
                animation: scrollDistance > 0 ? `scrollLeft ${Math.max(25, scrollDistance / 25)}s linear infinite` : 'none',
              }}
            >
              {duplicatedTestimonials.map((testimonial, index) => (
                <div
                  key={`left-${index}`}
                  className="testimonial-card flex-shrink-0 w-[380px] group relative"
                >
                  <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl">
                    {/* Gradient Background on Hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`}
                    />
                    
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />

                    {/* Rating Stars */}
                    <div className="relative z-10 flex items-center gap-1.5 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-m-blue text-m-blue drop-shadow-lg" />
                      ))}
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <p className="text-metallic-silver leading-relaxed mb-8 text-base italic line-clamp-4">
                        &quot;{testimonial.content}&quot;
                      </p>
                      <div className="pt-6 border-t border-metallic-silver/10">
                        <h4 className="text-pearl-white font-bold text-lg mb-1">
                          {testimonial.name}
                        </h4>
                        <p className="text-metallic-silver text-sm font-medium">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Accent Line */}
                    <motion.div
                      className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.color} rounded-b-2xl`}
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

