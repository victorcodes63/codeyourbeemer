"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "254113366384"; // Kenyan format without + or spaces
  const message = "Hello! I'm interested in your services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating WhatsApp Button - One Click */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-cool-cyan shadow-2xl hover:shadow-[0_0_40px_rgba(0,174,239,0.5)] flex items-center justify-center text-white transition-all duration-300 group relative overflow-hidden"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
      >
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        <MessageCircle className="w-7 h-7 relative z-10" />
      </motion.a>
    </div>
  );
}

