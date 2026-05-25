"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { images } from "@/lib/images";
import Image from "next/image";
import { HeartHandshake, MapPin, Calendar, CheckCircle, Users, ArrowRight } from "lucide-react";
import { ParticleBackground } from "@/components/ParticleBackground";
import Link from "next/link";

const volunteers = [
  {
    name: "Faiz Khan",
    role: "Volunteer Supervisor, Uttar Pradesh",
    image: images.volunteers[0],
  },
  {
    name: "Manavi Jaiswal",
    role: "Junior Volunteer Associate",
    image: images.volunteers[1],
  },
  {
    name: "Akash .",
    role: "Volunteer Associate",
    image: images.volunteers[2],
  },
];

const opportunities = [
  {
    title: "Project SEVA - Food Distribution",
    location: "Nationwide",
    date: "Every Weekend",
    icon: HeartHandshake,
    selectValue: "Food Distribution (SEVA)",
  },
  {
    title: "Project PRAKRITI - Plantation Drive",
    location: "Multiple Cities",
    date: "Monthly",
    icon: Calendar,
    selectValue: "Environment (PRAKRITI)",
  },
  {
    title: "Project BACHPANSHALA - Teaching",
    location: "Local Centers",
    date: "Flexible",
    icon: Users,
    selectValue: "Education (BACHPANSHALA)",
  },
];

export default function VolunteerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("Food Distribution (SEVA)");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleApplyClick = (e: React.MouseEvent, selectValue: string) => {
    e.preventDefault();
    setSelectedInterest(selectValue);
    const element = document.getElementById("register");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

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
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm font-semibold mb-6 tracking-widest uppercase">
            Join The Movement
          </div>
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-white">Become a Volunteer</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join our nationwide network of changemakers. Step in, stand out, and create a lasting impact on society.
          </p>
          <div className="mt-8 flex justify-center">
            <button 
              onClick={(e) => handleApplyClick(e, selectedInterest)}
              className="py-4 px-8 bg-accent text-primary font-bold rounded-full hover:scale-105 transition-transform"
            >
              Join Us Now
            </button>
          </div>
        </motion.div>

        {/* Our Volunteers Profiles */}
        <section className="mb-32 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">Meet Our Heroes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {volunteers.map((vol, idx) => (
              <motion.div
                key={vol.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="glass-card h-full flex flex-col items-center text-center group overflow-hidden p-0 border-white/5 hover:border-accent/50 transition-colors">
                  <div className="w-full h-72 relative overflow-hidden">
                    <Image
                      src={vol.image}
                      alt={vol.name}
                      fill
                      className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  </div>
                  <div className="p-6 relative -mt-16 z-10 w-full">
                    <h3 className="text-2xl font-bold font-poppins text-white mb-2 group-hover:text-accent transition-colors">{vol.name}</h3>
                    <p className="text-gray-400 font-medium">{vol.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Opportunities List */}
        <section className="mb-32 max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">Current Opportunities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {opportunities.map((opp, idx) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="glass-card group h-full flex flex-col cursor-pointer p-8 hover:-translate-y-2 transition-transform">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-6 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                    <opp.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-poppins text-white mb-4">{opp.title}</h3>
                  <div className="text-sm text-gray-400 space-y-3 mb-8 flex-1">
                    <p className="flex items-center gap-2"><MapPin size={16} className="text-accent" /> {opp.location}</p>
                    <p className="flex items-center gap-2"><Calendar size={16} className="text-pink-400" /> {opp.date}</p>
                  </div>
                  <button 
                    onClick={(e) => handleApplyClick(e, opp.selectValue)} 
                    className="text-accent font-bold text-sm tracking-widest uppercase flex items-center group-hover:translate-x-2 transition-transform"
                  >
                    Apply Now <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Registration Form Section */}
        <section id="register" className="max-w-3xl mx-auto scroll-m-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-pink-500 to-emerald-500" />
            
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">Volunteer Registration</h2>
              <p className="text-gray-400">Fill out the form below to start your journey with us.</p>
            </div>
            
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-12 text-center h-full"
                >
                  <CheckCircle className="w-24 h-24 text-emerald-400 mb-6" />
                  <h3 className="text-3xl font-bold text-white mb-4">Application Received!</h3>
                  <p className="text-gray-400 text-lg">Thank you for stepping up. Our volunteer coordinators will be in touch with you shortly.</p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="Doe" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Area of Interest</label>
                    <select 
                      value={selectedInterest}
                      onChange={(e) => setSelectedInterest(e.target.value)}
                      className="w-full bg-[#0d1b2a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                    >
                      <option value="Food Distribution (SEVA)">Food Distribution (SEVA)</option>
                      <option value="Education (BACHPANSHALA)">Education (BACHPANSHALA)</option>
                      <option value="Animal Welfare (JEEV)">Animal Welfare (JEEV)</option>
                      <option value="Environment (PRAKRITI)">Environment (PRAKRITI)</option>
                      <option value="Women Empowerment (UDAAN)">Women Empowerment (UDAAN)</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full py-4 bg-accent text-primary font-bold rounded-xl text-lg hover:scale-[1.02] transition-transform mt-4">
                    Submit Application
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
