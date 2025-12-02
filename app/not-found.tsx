"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black px-4">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-black text-m-blue mb-4">404</h1>
          <h2 className="text-4xl font-bold text-pearl-white mb-6">
            Page Not Found
          </h2>
          <p className="text-xl text-metallic-silver mb-8 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-gradient-to-r from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-cool-cyan text-white font-semibold rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:glow-blue"
          >
            Return Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

