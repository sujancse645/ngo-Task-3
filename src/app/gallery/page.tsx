"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { images } from "@/lib/images";
import Image from "next/image";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">Photo Universe</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Glimpses of hope, action, and impact from our diverse projects.</p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {images.gallery.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.1 }}
              className="relative overflow-hidden rounded-2xl group break-inside-avoid glass-card"
            >
              {/* Force an aspect ratio vaguely for images, since we don't have natural dimensions we'll just let next/image fill */}
              <div className="relative w-full aspect-[4/5]">
                <Image 
                  src={src} 
                  alt={`Gallery Image ${idx + 1}`} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-accent font-medium">Impact Moment</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
