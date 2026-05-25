"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { images } from "@/lib/images";
import Image from "next/image";
import { Users, GraduationCap, TreePine, HeartHandshake, Map } from "lucide-react";

export default function ImpactPage() {
  const stats = [
    { icon: Users, label: "Lives Impacted", value: 50000, suffix: "+", color: "text-accent", border: "border-accent/30" },
    { icon: GraduationCap, label: "Interns Trained", value: 30000, suffix: "+", color: "text-pink-400", border: "border-pink-400/30" },
    { icon: TreePine, label: "Trees Planted", value: 20000, suffix: "+", color: "text-emerald-400", border: "border-emerald-400/30" },
    { icon: HeartHandshake, label: "Active Volunteers", value: 200, suffix: "+", color: "text-highlight", border: "border-highlight/30" },
  ];

  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-semibold mb-6 tracking-widest uppercase">
            Quantifying Change
          </div>
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-white">Our Impact Universe</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Every number represents a life touched, a community uplifted, and a step towards a sustainable future. 
          </p>
        </motion.div>

        {/* Core Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-8 border-t-4 ${stat.border} hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group`}
            >
              <div className={`absolute -right-4 -top-4 w-32 h-32 opacity-10 rounded-full blur-2xl ${stat.border.replace("border-", "bg-").replace("/30", "")}`} />
              
              <div className="mb-6">
                <stat.icon className={`w-12 h-12 ${stat.color}`} />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold font-poppins text-white mb-2 tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-bold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Map Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-full max-w-6xl mx-auto h-[600px] rounded-3xl overflow-hidden glass-card border border-white/10 mb-24 group"
        >
          {/* Glowing Map Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-primary to-primary opacity-80" />
          
          <Image 
            src={images.hero[4]} 
            alt="Impact Map" 
            fill 
            className="object-cover opacity-30 mix-blend-luminosity group-hover:opacity-40 transition-opacity duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-24 rounded-full border border-accent/50 flex items-center justify-center mb-6"
            >
              <Map className="text-accent w-10 h-10" />
            </motion.div>
            <h3 className="text-3xl font-bold font-poppins text-white tracking-widest uppercase shadow-black drop-shadow-2xl text-center px-4">
              Pan-India Presence
            </h3>
            <p className="text-accent mt-4 font-bold tracking-widest">ACTIVELY EXPANDING</p>
          </div>
        </motion.div>

        {/* Before / After Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-12 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500/50" />
            <h3 className="text-3xl font-bold font-poppins mb-8 text-white">Before INAMIGOS (2018)</h3>
            <ul className="space-y-6 text-gray-400">
              <li className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-lg">Malnourished Children</span> 
                <span className="font-bold text-red-400 bg-red-400/10 px-3 py-1 rounded-full">High</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-lg">Green Cover</span> 
                <span className="font-bold text-red-400 bg-red-400/10 px-3 py-1 rounded-full">Declining</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-lg">Youth Unemployment</span> 
                <span className="font-bold text-red-400 bg-red-400/10 px-3 py-1 rounded-full">Rising</span>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-12 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
            <h3 className="text-3xl font-bold font-poppins mb-8 text-emerald-400">After INAMIGOS (Present)</h3>
            <ul className="space-y-6 text-gray-400">
              <li className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-lg">Meals Served</span> 
                <span className="font-bold text-white text-xl"><AnimatedCounter value={50000} suffix="+" /></span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="text-lg">Trees Planted</span> 
                <span className="font-bold text-white text-xl"><AnimatedCounter value={20000} suffix="+" /></span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-lg">Interns Trained</span> 
                <span className="font-bold text-white text-xl"><AnimatedCounter value={30000} suffix="+" /></span>
              </li>
            </ul>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
