"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { images } from "@/lib/images";
import Image from "next/image";
import { FileText, Download } from "lucide-react";

export default function ReportPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-highlight">Annual Reports</h1>
          <p className="text-xl text-gray-300">Transparency is our core value. Download our financial and impact reports.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { year: "2025 - 2026", title: "The Impact Universe", size: "4.2 MB", img: images.hero[2] },
            { year: "2024 - 2025", title: "Scaling Empathy", size: "3.8 MB", img: images.hero[0] },
            { year: "2023 - 2024", title: "Nationwide Resilience", size: "5.1 MB", img: images.gallery[2] },
            { year: "2022 - 2023", title: "Foundation & Growth", size: "2.4 MB", img: images.hero[3] },
          ].map((rep, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card flex overflow-hidden group hover:border-highlight transition-colors cursor-pointer"
            >
              <div className="w-1/3 relative">
                <Image src={rep.img} alt={rep.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <span className="text-highlight text-sm font-bold tracking-widest mb-2">{rep.year}</span>
                <h3 className="text-xl font-bold font-poppins mb-4 text-white group-hover:text-highlight transition-colors">{rep.title}</h3>
                <div className="flex items-center justify-between text-gray-400">
                  <span className="flex items-center gap-2 text-sm"><FileText size={16} /> PDF, {rep.size}</span>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-highlight group-hover:text-primary transition-all">
                    <Download size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
