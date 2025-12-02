"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin, Send, Clock, Instagram } from "lucide-react";
import FAQ from "./FAQ";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: "",
    message: "",
  });

  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="space-y-12 max-w-7xl mx-auto">
      {/* Contact Info and Map Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Info Cards */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="glass-strong p-8 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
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

          <div className="glass-strong p-8 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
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

          <div className="glass-strong p-8 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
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

          <div className="glass-strong p-8 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group">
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

          {/* WhatsApp CTA */}
          <motion.a
            href="https://wa.me/254113366384"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="block glass-strong p-6 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl group"
          >
            <div className="flex items-center justify-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg group-hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all duration-300">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-pearl-white font-medium text-lg">Chat on WhatsApp</span>
            </div>
          </motion.a>
        </motion.div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="glass-strong rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl hover:shadow-2xl overflow-hidden h-full min-h-[500px]">
            <div className="relative w-full h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7340145087715!2d36.8754707!3d-1.3358165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1327c3b1f7b9%3A0xcc34a3ae56e5c9cc!2sCode%20Your%20Beemer%20(KENYA)!5e0!3m2!1sen!2ske!4v1764659103319!5m2!1sen!2ske"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>
        </div>
      </motion.div>
      </div>

      {/* Contact Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="glass-strong p-10 rounded-2xl border border-metallic-silver/10 hover:border-metallic-silver/30 transition-all duration-500 shadow-xl">
          <h3 className="text-3xl font-bold mb-2 text-pearl-white">Book a Consultation</h3>
          <p className="text-metallic-silver mb-8">Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <motion.label
                  initial={false}
                  animate={{
                    y: focused === "name" || formData.name ? -20 : 0,
                    fontSize: focused === "name" || formData.name ? "0.75rem" : "1rem",
                    color:
                      focused === "name"
                        ? "rgb(0, 102, 177)"
                        : "rgb(200, 204, 212)",
                  }}
                  className="absolute left-4 top-4 pointer-events-none transition-all duration-300"
                >
                  Full Name *
                </motion.label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-4 pt-6 pb-2 bg-stealth-grey/50 border-2 border-metallic-silver/30 focus:border-m-blue rounded-lg text-pearl-white focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="relative">
                <motion.label
                  initial={false}
                  animate={{
                    y: focused === "email" || formData.email ? -20 : 0,
                    fontSize: focused === "email" || formData.email ? "0.75rem" : "1rem",
                    color:
                      focused === "email"
                        ? "rgb(0, 102, 177)"
                        : "rgb(200, 204, 212)",
                  }}
                  className="absolute left-4 top-4 pointer-events-none transition-all duration-300"
                >
                  Email Address *
                </motion.label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-4 pt-6 pb-2 bg-stealth-grey/50 border-2 border-metallic-silver/30 focus:border-m-blue rounded-lg text-pearl-white focus:outline-none transition-all duration-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <motion.label
                  initial={false}
                  animate={{
                    y: focused === "phone" || formData.phone ? -20 : 0,
                    fontSize: focused === "phone" || formData.phone ? "0.75rem" : "1rem",
                    color:
                      focused === "phone"
                        ? "rgb(0, 102, 177)"
                        : "rgb(200, 204, 212)",
                  }}
                  className="absolute left-4 top-4 pointer-events-none transition-all duration-300"
                >
                  Phone Number *
                </motion.label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocused("phone")}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-4 pt-6 pb-2 bg-stealth-grey/50 border-2 border-metallic-silver/30 focus:border-m-blue rounded-lg text-pearl-white focus:outline-none transition-all duration-300"
                />
              </div>

              <div className="relative">
                <motion.label
                  initial={false}
                  animate={{
                    y: focused === "vehicle" || formData.vehicle ? -20 : 0,
                    fontSize: focused === "vehicle" || formData.vehicle ? "0.75rem" : "1rem",
                    color:
                      focused === "vehicle"
                        ? "rgb(0, 102, 177)"
                        : "rgb(200, 204, 212)",
                  }}
                  className="absolute left-4 top-4 pointer-events-none transition-all duration-300 z-10"
                >
                  Vehicle Make & Model
                </motion.label>
                <input
                  type="text"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  onFocus={() => setFocused("vehicle")}
                  onBlur={() => {
                    if (!formData.vehicle) {
                      setFocused(null);
                    }
                  }}
                  className="w-full px-4 pt-6 pb-2 bg-stealth-grey/50 border-2 border-metallic-silver/30 focus:border-m-blue rounded-lg text-pearl-white focus:outline-none transition-all duration-300 placeholder:text-transparent"
                  placeholder="e.g., BMW M3, Audi RS4"
                />
                {!focused && !formData.vehicle && (
                  <div className="absolute left-4 top-4 text-metallic-silver/40 text-sm pointer-events-none">
                    e.g., BMW M3, Audi RS4
                  </div>
                )}
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm text-metallic-silver mb-2">
                Service Interest *
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-stealth-grey/50 border-2 border-metallic-silver/30 focus:border-m-blue rounded-lg text-pearl-white focus:outline-none transition-all duration-300"
              >
                <option value="">Select a service</option>
                <option value="tuning">ECU/TCU Tuning</option>
                <option value="diagnostics">Diagnostics & Coding</option>
                <option value="parts">Performance Parts</option>
                <option value="maintenance">Maintenance</option>
                <option value="custom">Custom Build</option>
              </select>
            </div>

            <div className="relative">
              <motion.label
                initial={false}
                animate={{
                  y: focused === "message" || formData.message ? -20 : 0,
                  fontSize: focused === "message" || formData.message ? "0.75rem" : "1rem",
                  color:
                    focused === "message"
                      ? "rgb(0, 102, 177)"
                      : "rgb(200, 204, 212)",
                }}
                className="absolute left-4 top-4 pointer-events-none transition-all duration-300"
              >
                Message *
              </motion.label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                required
                rows={6}
                className="w-full px-4 pt-6 pb-2 bg-stealth-grey/50 border-2 border-metallic-silver/30 focus:border-m-blue rounded-lg text-pearl-white focus:outline-none transition-all duration-300 resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-gradient-to-r from-m-blue to-m-light-blue hover:from-m-light-blue hover:to-cool-cyan text-white font-medium rounded-lg transition-all duration-300 hover:glow-blue flex items-center justify-center space-x-2"
            >
              <span>Send Message</span>
              <Send size={20} />
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* FAQ Section - Below Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <FAQ />
      </motion.div>
    </div>
  );
}

