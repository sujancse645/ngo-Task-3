"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import { notFound, useParams } from "next/navigation";

export default function ProjectDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projects.find(p => p.id === slug);

  if (!project) {
    notFound();
  }

  const statKeys = Object.keys(project.stats);

  return (
    <div className="min-h-screen bg-primary pb-20 relative overflow-hidden">
      
      {/* Parallax Hero */}
      <div className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <Image src={project.image} alt={project.name} fill className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-primary" />
        </motion.div>
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl mb-8 border border-white/20">
              <project.icon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-8xl font-poppins font-bold mb-6 text-white">{project.name}</h1>
            <p className="text-2xl text-gray-300 font-light">{project.description}</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-5xl -mt-20">
        
        {/* Floating Stats Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 flex flex-col md:flex-row justify-around items-center mb-16 shadow-2xl border-t-4 border-accent"
        >
          {statKeys.map((key, idx) => (
            <div key={idx} className="text-center p-4">
              <h4 className="text-4xl font-bold font-poppins text-white mb-2">{project.stats[key]}</h4>
              <p className="text-accent text-sm font-bold tracking-widest uppercase">{key}</p>
            </div>
          ))}
        </motion.div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <h2 className="text-3xl font-bold font-poppins text-white">About the Initiative</h2>
            <div className="glass-card p-8 md:p-12 text-gray-300 text-lg leading-relaxed shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full" />
              {project.fullDescription}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-8 text-center">
              <h3 className="text-xl font-bold font-poppins text-white mb-4">Want to make a difference?</h3>
              <p className="text-gray-400 mb-8 text-sm">Join our team of volunteers working on this exact project.</p>
              <Link href="/volunteer" className="w-full flex items-center justify-center gap-2 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-colors mb-4">
                Volunteer Now
              </Link>
              <Link href="/donate" className="w-full flex items-center justify-center gap-2 py-4 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-colors shadow-[0_0_20px_rgba(236,72,153,0.3)]">
                Donate <Heart size={18} />
              </Link>
            </div>
            
            <Link href="/projects" className="flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors py-4">
              <ArrowLeft size={18} /> Back to all projects
            </Link>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
