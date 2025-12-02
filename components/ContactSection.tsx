"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Phone, Mail, MapPin, Instagram, Clock } from "lucide-react";

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={containerRef}
      className="py-40 bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black relative"
    >
      {/* Subtle background effect */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0, 174, 239, 0.2) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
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
              [07] Contact
            </span>
          </motion.div>
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[92px] font-bold tracking-[-0.02em] mb-8 leading-[1.05]">
            <span className="bg-gradient-to-r from-pearl-white via-metallic-silver to-pearl-white bg-clip-text text-transparent">
              Visit Us
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-metallic-silver max-w-4xl mx-auto leading-relaxed font-light">
            Located in Nairobi, Kenya. Come see us or get in touch to discuss your vehicle&apos;s performance needs.
          </p>
        </motion.div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-m-blue to-m-light-blue flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all duration-300">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-pearl-white mb-2">Location</h3>
                  <p className="text-metallic-silver leading-relaxed">
                    ICD Rd, Nairobi, Kenya
                  </p>
                  <p className="text-sm text-metallic-silver/60 mt-1">
                    Plus Code: MV7G+M5 Nairobi
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-m-light-blue to-cool-cyan flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all duration-300">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-pearl-white mb-2">Phone</h3>
                  <a
                    href="tel:+254113366384"
                    className="text-metallic-silver hover:text-m-blue transition-colors duration-300 text-lg"
                  >
                    0113 366384
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-m-red to-turbo-red flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-[0_0_30px_rgba(237,28,36,0.4)] transition-all duration-300">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-pearl-white mb-2">Instagram</h3>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-metallic-silver hover:text-m-red transition-colors duration-300"
                  >
                    @codeyourbeemer
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-m-blue to-electric-blue flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all duration-300">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-pearl-white mb-2">Opening Hours</h3>
                  <div className="space-y-1">
                    <p className="text-metallic-silver leading-relaxed">
                      Monday - Friday: 9:00 AM - 4:30 PM
                    </p>
                    <p className="text-metallic-silver leading-relaxed">
                      Saturday: 9:30 AM - 1:30 PM
                    </p>
                    <p className="text-metallic-silver leading-relaxed">
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <div className="glass-strong rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl overflow-hidden h-full">
              <div className="relative w-full h-full min-h-[600px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7340145087715!2d36.8754707!3d-1.3358165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1327c3b1f7b9%3A0xcc34a3ae56e5c9cc!2sCode%20Your%20Beemer%20(KENYA)!5e0!3m2!1sen!2ske!4v1764659103319!5m2!1sen!2ske"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '600px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

