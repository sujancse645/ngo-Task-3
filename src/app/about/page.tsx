"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import Image from "next/image";
import { images } from "@/lib/images";
import { Award, Heart, Shield, Users } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-primary text-white overflow-hidden pb-32">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <ParticleBackground />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-poppins font-bold mb-6"
          >
            About INAMIGOS
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            We are a collective of dreamers, doers, and changemakers committed to building a sustainable and equitable world for all.
          </motion.p>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-3xl overflow-hidden glass-card"
            >
              <Image src={images.hero[1]} alt="Our Journey" fill className="object-cover object-top" />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-poppins font-bold mb-6 text-accent">Our Journey</h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Founded with a simple vision to bridge the gap between resources and those in need, INAMIGOS Foundation started as a small group of volunteers. Today, we stand as a beacon of hope across multiple cities in India, driving projects that touch thousands of lives daily.
              </p>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                From feeding the hungry and educating children to protecting our environment and empowering women, our universe of projects is interconnected by a single thread: Humanity.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Shield, title: "Trust & Transparency" },
                  { icon: Heart, title: "Empathy First" },
                  { icon: Users, title: "Community Driven" },
                  { icon: Award, title: "Recognized Impact" },
                ].map((val, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-accent">
                      <val.icon size={24} />
                    </div>
                    <span className="font-semibold">{val.title}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 bg-surface/30 border-y border-white/5 relative z-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-poppins font-bold text-center mb-16">Milestones</h2>
          <div className="space-y-8">
            {[
              { year: "2018", title: "The Beginning", desc: "Started Project SEVA with just 5 volunteers in Delhi." },
              { year: "2020", title: "Nationwide Expansion", desc: "Expanded operations to 5 major cities, launching Project BACHPANSHALA and JEEV." },
              { year: "2022", title: "Awards & Recognition", desc: "Received the National NGO Excellence Award for our work during the crisis." },
              { year: "2023", title: "The Impact Universe", desc: "Unified all projects under the INAMIGOS IMPACT UNIVERSE ecosystem." },
            ].map((milestone, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col md:flex-row gap-6 items-start md:items-center glass-card p-8"
              >
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-accent to-highlight md:w-32 flex-shrink-0">
                  {milestone.year}
                </div>
                <div className="h-full w-px bg-white/10 hidden md:block self-stretch" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-gray-400">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
