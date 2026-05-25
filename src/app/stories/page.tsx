"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { images } from "@/lib/images";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-emerald-400">Impact Stories</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Real stories from the ground. See how INAMIGOS is changing lives every day.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Raju's New School", desc: "Thanks to BACHPANSHALA, 10-year-old Raju from Dharavi now attends regular classes and dreams of becoming an engineer.", img: images.hero[1] },
            { name: "A Green Canopy", desc: "Project PRAKRITI successfully transformed a barren 5-acre wasteland into a thriving micro-forest in just 2 years.", img: images.events[0] },
            { name: "Food for All", desc: "During the recent floods, our SEVA volunteers served over 10,000 hot meals to displaced families in Assam.", img: images.gallery[5] },
            { name: "Rescuing Sheru", desc: "A stray dog with severe injuries was rehabilitated through Project JEEV and has now found a loving forever home.", img: images.events[2] },
            { name: "Empowering Women", desc: "Through Project UDAAN, 50 women in rural Rajasthan started their own handicraft businesses this year.", img: images.events[1] },
            { name: "Youth Leadership", desc: "Our internship program VIKAS trained 500 college students in disaster management and community organizing.", img: images.volunteers[1] },
          ].map((story, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <Image src={story.img} alt={story.name} fill className="object-cover object-top group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-80" />
                <Quote className="absolute bottom-4 right-4 text-emerald-400 opacity-50 w-8 h-8" />
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-bold font-poppins text-white mb-3 group-hover:text-emerald-400 transition-colors">{story.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{story.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
