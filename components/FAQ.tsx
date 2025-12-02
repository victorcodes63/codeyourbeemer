"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What types of vehicles do you service?",
    answer: "We specialize in German automotive performance, including BMW, Mercedes-Benz, Audi, and Volkswagen vehicles. Our expertise covers ECU/TCU tuning, diagnostics, performance parts installation, and custom builds for these brands.",
  },
  {
    question: "How long does a typical ECU tuning session take?",
    answer: "Most ECU tuning sessions are completed within 2-4 hours, depending on the complexity and whether it's a Stage 1, 2, or custom tune. We'll provide an accurate timeline during your consultation.",
  },
  {
    question: "Will tuning void my vehicle's warranty?",
    answer: "ECU tuning can potentially affect your manufacturer's warranty. However, we use professional-grade tools and techniques that allow for warranty-friendly tuning options. We recommend discussing warranty concerns with your dealer and can provide documentation of our work.",
  },
  {
    question: "Do you offer mobile services or do I need to bring my vehicle in?",
    answer: "We primarily operate from our facility at ICD Rd, Nairobi, where we have access to our full range of diagnostic equipment and dyno testing. For certain services, we can arrange mobile consultations - please contact us to discuss your specific needs.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, mobile money (M-Pesa), bank transfers, and major credit/debit cards. Payment terms can be discussed during your consultation, and we may offer payment plans for larger projects.",
  },
  {
    question: "Do you provide before and after dyno results?",
    answer: "Yes, we provide comprehensive dyno testing and documentation showing your vehicle's performance before and after tuning. This includes horsepower, torque, and other relevant metrics to demonstrate the improvements achieved.",
  },
  {
    question: "Can you reverse tuning if I'm not satisfied?",
    answer: "Absolutely. We keep backup files of your original ECU map before any modifications. If you're not satisfied with the results, we can restore your vehicle to its original factory settings at no additional charge.",
  },
  {
    question: "What should I bring for my consultation?",
    answer: "Please bring your vehicle's registration documents, service history if available, and any specific performance goals or concerns you have. It's also helpful to know your vehicle's current mileage and any modifications already installed.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-strong rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl overflow-hidden"
    >
        {/* Header */}
        <div className="p-8 border-b border-metallic-silver/10">
          <h3 className="text-3xl font-bold text-pearl-white mb-2">Frequently Asked Questions</h3>
          <p className="text-metallic-silver text-sm">
            Common questions about our services and process
          </p>
        </div>

        {/* FAQ Items */}
        <div className="divide-y divide-metallic-silver/10">
          {faqs.map((faq, index) => (
            <div key={index} className="group">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-graphite-grey/30 transition-all duration-300"
              >
                <span className="text-pearl-white font-semibold text-base pr-8 group-hover:text-m-blue transition-colors">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-metallic-silver group-hover:text-m-blue transition-colors" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6">
                      <p className="text-metallic-silver leading-relaxed text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="p-8 border-t border-metallic-silver/10 bg-gradient-to-br from-m-blue/5 to-transparent">
          <p className="text-sm text-metallic-silver mb-4">
            Still have questions?
          </p>
          <a
            href="tel:+254113366384"
            className="inline-flex items-center gap-2 text-m-blue hover:text-m-light-blue font-medium transition-colors text-sm"
          >
            Call us at 0113 366384
          </a>
        </div>
      </motion.div>
  );
}

