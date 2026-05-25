"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { MapPin, Phone, Mail, MessageCircle, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Have questions? Want to collaborate? We'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass-card p-8 flex items-start gap-4">
              <div className="p-4 bg-white/5 rounded-2xl text-accent"><MapPin size={32} /></div>
              <div>
                <h3 className="text-2xl font-bold font-poppins mb-2">Headquarters</h3>
                <p className="text-gray-400">123 Impact Avenue, New Delhi, India 110001</p>
              </div>
            </div>
            <div className="glass-card p-8 flex items-start gap-4">
              <div className="p-4 bg-white/5 rounded-2xl text-pink-400"><Phone size={32} /></div>
              <div>
                <h3 className="text-2xl font-bold font-poppins mb-2">Phone</h3>
                <p className="text-gray-400">+91 98765 43210</p>
              </div>
            </div>
            <div className="glass-card p-8 flex items-start gap-4">
              <div className="p-4 bg-white/5 rounded-2xl text-emerald-400"><Mail size={32} /></div>
              <div>
                <h3 className="text-2xl font-bold font-poppins mb-2">Email</h3>
                <p className="text-gray-400">support@inamigosfoundation.org.in</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 md:p-12 relative"
          >
            <h2 className="text-3xl font-bold font-poppins mb-8 text-accent">Send a Message</h2>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-12 text-center h-full"
                >
                  <CheckCircle className="w-20 h-20 text-emerald-400 mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400">We will get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                    <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="How can we help?" />
                  </div>
                  <button type="submit" className="w-full py-4 bg-accent text-primary font-bold rounded-xl hover:scale-[1.02] transition-transform">
                    Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
      
      {/* Floating WhatsApp */}
      <Link href="https://wa.me/919876543210" target="_blank" className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)] hover:scale-110 transition-transform z-50">
        <MessageCircle size={32} />
      </Link>
    </div>
  );
}
