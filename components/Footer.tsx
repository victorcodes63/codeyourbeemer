"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Instagram, ArrowRight } from "lucide-react";

const footerLinks = {
  services: [
    { href: "/services#tuning", label: "ECU/TCU Tuning" },
    { href: "/services#diagnostics", label: "Diagnostics & Coding" },
    { href: "/services#parts", label: "Performance Parts" },
    { href: "/services#custom", label: "Custom Builds" },
    { href: "/services#mechanical", label: "Mechanical Services" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-carbon-black via-graphite-grey/50 to-carbon-black border-t border-metallic-silver/10">
      {/* Subtle background pattern */}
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <Link href="/" className="inline-block mb-6 group">
              <Image
                src="/logos/cyb_logo.png"
                alt="CodeYourBeemer Logo"
                  width={160}
                height={50}
                  className="object-contain h-auto w-auto group-hover:opacity-80 transition-opacity duration-300"
                priority
              />
            </Link>
              <p className="text-metallic-silver text-sm leading-relaxed mb-8 max-w-xs">
              Performance. Precision. Power.
              <br />
              Premium automotive performance for German engineering excellence.
            </p>
              
              {/* Contact Quick Info */}
              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-m-blue mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-metallic-silver">
                    ICD Rd, Nairobi, Kenya
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-m-light-blue flex-shrink-0" />
                  <a
                    href="tel:+254113366384"
                    className="text-xs text-metallic-silver hover:text-m-blue transition-colors"
                  >
                    0113 366384
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-cool-cyan mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-metallic-silver">
                    Mon-Fri: 9AM-4:30PM<br />
                    Sat: 9:30AM-1:30PM
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex items-center gap-4">
                <a
                  href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-graphite-grey/50 border border-metallic-silver/20 hover:border-m-red/50 flex items-center justify-center text-metallic-silver hover:text-m-red transition-all duration-300 hover:bg-graphite-grey/70 group"
                  aria-label="Instagram"
            >
                  <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          </div>
            </motion.div>

            {/* Services Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-lg font-bold text-pearl-white mb-6 relative inline-block">
                Services
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-m-blue to-m-light-blue"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                />
              </h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-sm text-metallic-silver hover:text-pearl-white transition-colors duration-300"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                      <span>{link.label}</span>
                  </Link>
                  </motion.li>
              ))}
            </ul>
            </motion.div>

            {/* Company Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-bold text-pearl-white mb-6 relative inline-block">
                Company
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-m-light-blue to-cool-cyan"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                />
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-sm text-metallic-silver hover:text-pearl-white transition-colors duration-300"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                      <span>{link.label}</span>
                  </Link>
                  </motion.li>
              ))}
            </ul>
            </motion.div>

            {/* Brands Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-lg font-bold text-pearl-white mb-6 relative inline-block">
                Brands We Service
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-m-red to-turbo-red"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                />
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {["BMW", "Audi", "Mercedes", "VW"].map((brand, index) => (
                  <motion.div
                    key={brand}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                    className="glass-strong p-4 rounded-xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-300 hover:bg-graphite-grey/30 text-center group"
                  >
                    <span className="text-sm font-semibold text-metallic-silver group-hover:text-pearl-white transition-colors">
                      {brand}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 pb-8 border-t border-metallic-silver/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-sm text-metallic-silver/60"
            >
              © {new Date().getFullYear()} CodeYourBeemer (KENYA). All rights reserved.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-6 text-sm"
            >
              <Link
                href="/privacy"
                className="text-metallic-silver/60 hover:text-m-blue transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-metallic-silver/60 hover:text-m-blue transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 pt-6 border-t border-metallic-silver/10 text-center"
          >
            <p className="text-xs text-metallic-silver/50">
              Website by{" "}
              <a
                href="https://raventechgroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-metallic-silver/70 hover:text-m-blue transition-colors duration-300 font-medium"
              >
                Raven Tech Group
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}

