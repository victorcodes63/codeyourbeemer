"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // Ensure video plays when component mounts
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Video autoplay prevented:", error);
      });
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-carbon-black"
    >
      {/* Hero Video Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="relative w-full h-full">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectFit: "cover" }}
          >
            <source src="/video/bmwm3vid.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Sophisticated Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-carbon-black/40 via-carbon-black/30 to-carbon-black/40 z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-black/50 via-transparent to-carbon-black/35 z-[1]" />
          {/* Subtle radial gradient for depth */}
          <div 
            className="absolute inset-0 z-[1]"
            style={{
              background: "radial-gradient(circle at 50% 50%, transparent 0%, rgba(10, 10, 12, 0.15) 50%, rgba(10, 10, 12, 0.3) 100%)"
            }}
          />
        </div>
      </motion.div>

      {/* Subtle Circuit Board Pattern Overlay - Light Blue Only */}
      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 z-[2] opacity-5 pointer-events-none"
      >
        {/* Subtle circuit board grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 174, 239, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 174, 239, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: "100px 100px",
            backgroundPosition: "0 0",
          }}
        />
        
        {/* Very subtle circuit traces - horizontal */}
        <motion.div
          animate={{
            backgroundPosition: ["0px 0px", "100px 100px"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(90deg, transparent 0%, rgba(0, 174, 239, 0.2) 1%, rgba(0, 174, 239, 0.2) 2%, transparent 3%)
            `,
            backgroundSize: "300px 1px",
            backgroundPosition: "0% 40%",
            backgroundRepeat: "repeat-x",
          }}
        />
        
        {/* Very subtle circuit traces - vertical */}
        <motion.div
          animate={{
            backgroundPosition: ["0px 0px", "100px 100px"],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 0%, rgba(0, 174, 239, 0.2) 1%, rgba(0, 174, 239, 0.2) 2%, transparent 3%)
            `,
            backgroundSize: "1px 300px",
            backgroundPosition: "60% 0%",
            backgroundRepeat: "repeat-y",
          }}
        />
      </motion.div>

      {/* Animated M Stripe Effect */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: "200%", opacity: [0, 1, 0] }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute inset-0 m-stripe-gradient z-[2] pointer-events-none"
        style={{
          width: "200%",
          height: "4px",
          top: "50%",
          transform: "translateY(-50%)",
          filter: "blur(2px)",
        }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-[10] text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        {/* Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass-strong border border-metallic-silver/30 backdrop-blur-xl">
            <div className="w-2 h-2 rounded-full bg-m-blue animate-pulse" />
            <span className="text-sm font-medium text-metallic-silver tracking-wide uppercase">
              Premium Automotive Performance
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold tracking-[-0.02em] mb-6 leading-[1.05] drop-shadow-2xl text-pearl-white"
          >
            <span className="block mb-2">Premier Vehicle</span>
            <span className="block">Enhancement</span>
            <span className="block mt-2">and Tuning</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-xl sm:text-2xl text-metallic-silver max-w-3xl mx-auto mt-8 leading-relaxed font-light"
          >
            Precision engineering meets cutting-edge technology. 
            <span className="text-pearl-white font-medium"> Transform your German performance vehicle</span> with expert ECU/TCU tuning and premium modifications.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-16"
        >
          <Link
            href="/contact"
            className="group relative px-10 py-5 bg-gradient-to-r from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-m-blue text-white font-semibold rounded-xl transition-all duration-500 overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,174,239,0.5)] transform hover:scale-105 min-h-[44px] touch-manipulation flex items-center justify-center"
            aria-label="Book a consultation"
          >
            <span className="relative z-10 flex items-center space-x-3 text-lg">
              <span>Book Consultation</span>
              <ArrowRight
                size={22}
                className="group-hover:translate-x-2 transition-transform duration-300"
                aria-hidden="true"
              />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-m-light-blue via-m-blue to-m-light-blue opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.5 }}
            />
          </Link>

          <Link
            href="/services"
            className="group px-10 py-5 border-2 border-metallic-silver/40 hover:border-m-blue/60 text-pearl-white font-semibold rounded-xl transition-all duration-500 hover:glow-blue backdrop-blur-xl bg-carbon-black/40 hover:bg-carbon-black/60 shadow-2xl transform hover:scale-105 min-h-[44px] touch-manipulation flex items-center justify-center"
            aria-label="Explore our services"
          >
            <span className="flex items-center space-x-3 text-lg">
              <Play size={22} className="group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
              <span>Explore Services</span>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
