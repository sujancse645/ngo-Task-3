"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { images } from "@/lib/images";
import Image from "next/image";
import { Calendar, MapPin, Clock } from "lucide-react";

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">Upcoming Events</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Join us in our upcoming drives and campaigns. Be the change you want to see.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Mega Tree Plantation Drive", date: "June 5, 2026", time: "08:00 AM", location: "Sanjay Van, Delhi", img: images.events[0], tag: "PRAKRITI" },
            { title: "Youth Skill Workshop", date: "June 15, 2026", time: "10:00 AM", location: "Community Center, Noida", img: images.events[1], tag: "UDAAN" },
            { title: "Animal Rescue & Adoption", date: "July 2, 2026", time: "11:00 AM", location: "Pet Park, Gurugram", img: images.events[2], tag: "JEEV" },
            { title: "Food Distribution Camp", date: "July 18, 2026", time: "12:00 PM", location: "Old Delhi Station", img: images.gallery[5], tag: "SEVA" },
          ].map((ev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden flex flex-col group cursor-pointer hover:border-accent transition-colors"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={ev.img} alt={ev.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-accent text-primary px-3 py-1 rounded-full text-xs font-bold tracking-widest">{ev.tag}</div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold font-poppins mb-4">{ev.title}</h3>
                <div className="space-y-2 text-gray-400 mt-auto">
                  <div className="flex items-center gap-3"><Calendar size={18} className="text-accent" /> {ev.date}</div>
                  <div className="flex items-center gap-3"><Clock size={18} className="text-pink-400" /> {ev.time}</div>
                  <div className="flex items-center gap-3"><MapPin size={18} className="text-emerald-400" /> {ev.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
