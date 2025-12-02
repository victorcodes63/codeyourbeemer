"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ECUTuningIcon,
  DiagnosticsIcon,
  PerformancePartsIcon,
  CarPlayIcon,
  MechanicalServicesIcon,
  CustomSolutionsIcon,
} from "./OurExpertise";

const services = [
  {
    id: "tuning",
    icon: ECUTuningIcon,
    title: "ECU/TCU Performance Tuning",
    description:
      "Unlock maximum horsepower and torque with precision engine and transmission control unit tuning. Custom maps tailored to your driving style and performance goals.",
    features: [
      "Stage 1, 2, and 3 tuning",
      "Custom dyno mapping",
      "Eco and performance modes",
      "Launch control optimization",
    ],
    color: "from-m-blue to-m-light-blue",
    borderColor: "border-m-blue",
  },
  {
    id: "diagnostics",
    icon: DiagnosticsIcon,
    title: "Diagnostics & Coding",
    description:
      "Advanced diagnostic services and custom coding to enable hidden features, improve functionality, and optimize your vehicle's performance.",
    features: [
      "Full system diagnostics",
      "Feature activation",
      "Coding and programming",
      "Error code clearing",
    ],
    color: "from-m-light-blue to-cool-cyan",
    borderColor: "border-m-light-blue",
  },
  {
    id: "parts",
    icon: PerformancePartsIcon,
    title: "Performance Parts",
    description:
      "Access to genuine OEM parts and premium aftermarket performance components directly from German manufacturers and trusted suppliers.",
    features: [
      "Genuine OEM parts",
      "Performance upgrades",
      "Fast shipping",
      "Quality guarantee",
    ],
    color: "from-m-red to-turbo-red",
    borderColor: "border-m-red",
  },
  {
    id: "carplay",
    icon: CarPlayIcon,
    title: "Apple CarPlay/Android Auto Integration",
    description:
      "Seamless Apple CarPlay and Android Auto installation and integration for enhanced connectivity and infotainment in your vehicle.",
    features: [
      "Wireless & wired options",
      "Professional installation",
      "System updates",
      "Ongoing support",
    ],
    color: "from-m-blue to-electric-blue",
    borderColor: "border-m-blue",
  },
  {
    id: "mechanical",
    icon: MechanicalServicesIcon,
    title: "Mechanical Services",
    description:
      "Professional mechanical repairs, maintenance, and upgrades performed by certified specialists using premium parts and tools.",
    features: [
      "Scheduled maintenance",
      "Oil and filter changes",
      "Brake service",
      "Fluid replacements",
    ],
    color: "from-m-light-blue to-m-blue",
    borderColor: "border-m-light-blue",
  },
  {
    id: "custom",
    icon: CustomSolutionsIcon,
    title: "Custom Solutions",
    description:
      "Bespoke modification projects tailored to your vision. From subtle enhancements to complete performance transformations.",
    features: [
      "Full custom builds",
      "Performance packages",
      "Aesthetic modifications",
      "Complete transformations",
    ],
    color: "from-m-red to-turbo-red",
    borderColor: "border-m-red",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const Icon = service.icon;

  return (
    <motion.div
      id={service.id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      className="group relative"
    >
      <div
        className={`glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 h-full relative overflow-hidden shadow-xl hover:shadow-2xl group-hover:shadow-[0_0_50px_rgba(0,174,239,0.15)]`}
      >
        {/* Gradient Overlay on Hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 rounded-2xl`}
        />

        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 z-[2]"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />

        <div className="relative z-[3]">
          {/* Icon */}
          <div className="mb-8">
            <motion.div
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-2xl group-hover:shadow-[0_0_30px_rgba(0,174,239,0.4)] relative overflow-hidden`}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
              <Icon className="w-10 h-10 text-white relative z-10" />
            </motion.div>
          </div>

          {/* Content */}
          <h3 className="text-2xl font-bold mb-4 text-pearl-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-m-blue group-hover:to-m-light-blue group-hover:bg-clip-text transition-all duration-300">
            {service.title}
          </h3>
          <p className="text-metallic-silver leading-relaxed mb-8 text-base">
            {service.description}
          </p>

          {/* Features List */}
          <ul className="space-y-3 mb-8">
            {service.features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.05 }}
                className="flex items-center text-sm text-metallic-silver"
              >
                <div
                  className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-3 flex-shrink-0`}
                />
                <span>{feature}</span>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <Link href="/contact">
            <motion.div
              className="flex items-center gap-2 text-sm font-medium text-metallic-silver group-hover:text-m-blue transition-colors duration-300 cursor-pointer"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <span>Learn More</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </Link>
        </div>

        {/* Bottom Accent Line */}
        <motion.div
          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} rounded-b-2xl z-[4]`}
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
}

export default function ServicesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} index={index} />
      ))}
    </div>
  );
}

