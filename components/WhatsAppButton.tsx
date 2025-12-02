"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "254113366384"; // Kenyan format without + or spaces
  const message = "Hello! I'm interested in your services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* WhatsApp Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="mb-4 glass-strong rounded-2xl border border-metallic-silver/20 hover:border-metallic-silver/30 shadow-2xl overflow-hidden max-w-xs"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-m-blue to-m-light-blue flex items-center justify-center shadow-lg group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] transition-all duration-300">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-pearl-white font-bold text-sm">Chat with us</h4>
                    <p className="text-metallic-silver text-xs">We&apos;re online!</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-metallic-silver hover:text-pearl-white transition-colors rounded-lg hover:bg-graphite-grey/50"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-3 bg-gradient-to-r from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-cool-cyan text-white font-medium rounded-lg transition-all duration-300 text-center text-sm shadow-lg hover:shadow-[0_0_30px_rgba(0,174,239,0.4)]"
              >
                Open WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-cool-cyan shadow-2xl hover:shadow-[0_0_40px_rgba(0,174,239,0.5)] flex items-center justify-center text-white transition-all duration-300 group relative overflow-hidden"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open WhatsApp"
      >
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        {isOpen ? (
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
            className="relative z-10"
          >
            <X className="w-7 h-7" />
          </motion.div>
        ) : (
          <MessageCircle className="w-7 h-7 relative z-10" />
        )}
      </motion.button>
    </div>
  );
}

