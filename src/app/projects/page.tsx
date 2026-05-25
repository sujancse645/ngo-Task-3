"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProjectsHub() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm font-semibold mb-4 tracking-wider uppercase">
            Our Initiatives
          </div>
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-white">Driving Real Change</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Through targeted, sustainable projects, we address critical social issues and bring tangible improvements to society. Explore our core pillars of impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <Link href={`/projects/${project.id}`}>
                <div className="glass-card h-full flex flex-col group cursor-pointer overflow-hidden hover:-translate-y-2 transition-all duration-300">
                  <div className="w-full h-56 bg-white/5 relative overflow-hidden">
                    <Image 
                      src={project.image} 
                      alt={project.name} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-primary/40 group-hover:bg-transparent transition-colors duration-500" />
                    
                    <div className="absolute top-4 left-4 w-12 h-12 bg-black/50 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/20">
                      <project.icon className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col relative">
                    <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px] -z-10 transition-colors 
                      ${project.color === 'primary' ? 'bg-emerald-500/20' : 
                        project.color === 'secondary' ? 'bg-pink-500/20' : 'bg-accent/20'}`} />
                    
                    <h3 className="text-2xl font-bold font-poppins mb-3 text-white group-hover:text-accent transition-colors">{project.name}</h3>
                    <p className="text-gray-400 mb-6 flex-1 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center text-accent font-bold text-sm tracking-widest uppercase group-hover:underline">
                      Explore Impact <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
