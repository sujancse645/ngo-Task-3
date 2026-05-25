"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-poppins font-bold mb-6 text-accent">Privacy Policy</h1>
          <p className="text-xl text-gray-300">Last updated: June 2026</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 md:p-12 space-y-8 text-gray-300 leading-relaxed"
        >
          <section>
            <h2 className="text-2xl font-bold font-poppins text-white mb-4">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you fill out forms, sign up to volunteer, donate, or communicate with us. This includes your name, email address, phone number, and payment information.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold font-poppins text-white mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to operate, maintain, and provide the features of the INAMIGOS Foundation platform. We also use it to communicate with you about events, projects, and donation receipts.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold font-poppins text-white mb-4">3. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized or unlawful processing, accidental loss, destruction, or damage.</p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
