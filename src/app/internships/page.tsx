"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Briefcase, Award, GraduationCap, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function InternshipsPage() {
  const benefits = [
    "ISO Certified Certificate",
    "Letter of Recommendation",
    "Real-world NGO Experience",
    "Mentorship from Industry Leaders",
    "Flexible Working Hours",
    "PPO Opportunity for Top Performers",
  ];

  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20 text-sm font-semibold mb-4 tracking-wider uppercase">
            Career & Impact
          </div>
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-white">Internship & Volunteer Portal</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join our network of 30,000+ interns who have contributed to social change while building their professional skills and portfolios.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Professional Internships Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card h-full p-8 md:p-10 relative overflow-hidden group hover:border-accent/50 transition-colors">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -z-10 group-hover:bg-accent/20 transition-colors" />
              
              <div className="w-16 h-16 bg-accent/20 text-accent rounded-2xl flex items-center justify-center mb-8">
                <Briefcase className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-poppins mb-4 text-white">Professional Internships</h2>
              <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                Our internship programs are designed to provide students with hands-on experience in domains like Digital Marketing, HR, Content Writing, Web Development, and Graphic Design.
              </p>
              
              <h3 className="font-bold text-xl mb-4 text-white">Why Join Us?</h3>
              <ul className="space-y-4 mb-10">
                {benefits.map((benefit, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex items-center space-x-3 text-gray-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
              
              <Link href="/contact" className="w-full flex items-center justify-center gap-2 py-4 bg-accent text-primary font-bold rounded-xl text-lg hover:scale-[1.02] transition-transform">
                Apply for Internship <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>

          {/* Volunteer & Ambassador Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="glass-card h-full p-8 md:p-10 relative overflow-hidden group hover:border-pink-500/50 transition-colors flex flex-col">
              <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-[80px] -z-10 group-hover:bg-pink-500/20 transition-colors" />
              
              <div className="w-16 h-16 bg-pink-500/20 text-pink-400 rounded-2xl flex items-center justify-center mb-8">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold font-poppins mb-4 text-white">Volunteer Program</h2>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Become a change-maker by participating in our on-ground drives. Whether it's planting trees, teaching children, or helping animals, your time makes a massive difference.
              </p>

              {/* Campus Ambassador Sub-section */}
              <div className="bg-white/5 rounded-2xl p-6 md:p-8 mb-10 border border-white/10 flex-1">
                <h3 className="font-bold text-xl mb-3 flex items-center text-white">
                  <GraduationCap className="w-6 h-6 mr-3 text-pink-400"/> 
                  Campus Ambassador
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Represent INAMIGOS Foundation in your college/university. Lead campaigns, organize events, and build a powerful community of youth leaders.
                </p>
                <Link href="/contact" className="text-pink-400 font-bold hover:underline flex items-center gap-2">
                  Learn More about CA Program <ArrowRight size={16} />
                </Link>
              </div>

              <Link href="/volunteer" className="w-full flex items-center justify-center gap-2 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-xl text-lg hover:bg-white/20 transition-colors mt-auto">
                Register as Volunteer
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
