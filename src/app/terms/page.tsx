"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-poppins font-bold mb-6 text-pink-400">Terms of Service</h1>
          <p className="text-xl text-gray-300">Last updated: June 2026</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 md:p-12 space-y-8 text-gray-300 leading-relaxed"
        >
          <section>
            <h2 className="text-2xl font-bold font-poppins text-white mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold font-poppins text-white mb-4">2. Volunteer Guidelines</h2>
            <p>Volunteers are expected to act in accordance with the INAMIGOS Foundation core values. Any misconduct during project drives (such as SEVA or JEEV) may result in immediate termination of the volunteer agreement.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold font-poppins text-white mb-4">3. Donations</h2>
            <p>All donations made are final. Tax exemption receipts will be provided for donations as applicable under Indian laws. We ensure transparency in the allocation of funds.</p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
