"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { images } from "@/lib/images";
import Link from "next/link";
import { ArrowRight, Heart, Globe, Users } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TiltCard } from "@/components/TiltCard";
import Image from "next/image";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="relative w-full overflow-hidden bg-primary text-white">
      <CursorSpotlight />
      
      {/* SECTION 1: Fullscreen Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <ParticleBackground />
        
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary z-10" />
          <motion.div style={{ y }} className="w-full h-[120%] absolute -top-[10%]">
            <Image 
              src={images.hero[0]} 
              alt="Hero Background" 
              fill 
              className="object-cover opacity-30 mix-blend-overlay"
              priority
            />
          </motion.div>
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-md text-accent font-medium text-sm"
          >
            Uniting Minds. Designing Change.
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-6xl md:text-8xl font-poppins font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50"
          >
            INAMIGOS IMPACT
            <br />
            <span className="text-accent">UNIVERSE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12"
          >
            A premium NGO digital ecosystem dedicated to education, animal welfare, women empowerment, and environmental sustainability.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <Link href="/donate" className="group relative px-8 py-4 bg-accent text-primary rounded-full font-semibold text-lg overflow-hidden transition-all hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                Donate Now <Heart className="w-5 h-5 fill-primary" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            
            <Link href="/volunteer" className="group relative px-8 py-4 bg-surface backdrop-blur-md border border-white/10 text-white rounded-full font-semibold text-lg overflow-hidden transition-all hover:bg-white/10">
              <span className="relative z-10 flex items-center gap-2">
                Join Movement <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="text-sm tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* SECTION 2: Who We Are */}
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">Our Mission & Vision</h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                We believe in creating a sustainable future by empowering communities, protecting nature, and ensuring that every individual has access to fundamental rights and education.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-white/5">
                  <Globe className="w-8 h-8 text-secondary" />
                  <span className="font-semibold">Global Reach</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-white/5">
                  <Users className="w-8 h-8 text-highlight" />
                  <span className="font-semibold">Community First</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] w-full rounded-3xl overflow-hidden glass-card"
            >
              <Image src={images.hero[1]} alt="Mission" fill className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* SECTION 3: Impact Counters */}
      <section className="py-20 bg-primary relative border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { label: "Meals Served", value: 50000, suffix: "+" },
              { label: "Trees Planted", value: 12000, suffix: "+" },
              { label: "Interns", value: 3500, suffix: "+" },
              { label: "Women Empowered", value: 1500, suffix: "+" },
              { label: "Children Educated", value: 8000, suffix: "+" },
              { label: "Animals Rescued", value: 2000, suffix: "+" },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="text-4xl md:text-5xl font-bold font-poppins text-accent mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm uppercase tracking-wider text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Project Universe */}
      <section className="py-32 relative bg-surface/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold font-poppins mb-6">Our Projects</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">Explore our diverse initiatives designed to create a holistic impact across different spheres of life.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "SEVA", desc: "Food & Clothing", img: images.hero[3], color: "from-orange-500/20" },
              { title: "BACHPANSHALA", desc: "Education & Literacy", img: images.hero[0], color: "from-blue-500/20" },
              { title: "JEEV", desc: "Animal Welfare", img: images.hero[2], color: "from-green-500/20" },
              { title: "UDAAN", desc: "Women Empowerment", img: images.hero[1], color: "from-pink-500/20" },
              { title: "PRAKRITI", desc: "Environment", img: images.hero[4], color: "from-emerald-500/20" },
              { title: "VIKAS", desc: "Internships & Skills", img: images.volunteers[0], color: "from-purple-500/20" },
            ].map((proj, idx) => (
              <TiltCard key={idx} className="h-[400px]">
                <div className="absolute inset-0 z-0">
                  <Image src={proj.img} alt={proj.title} fill className="object-cover opacity-50 mix-blend-overlay group-hover:opacity-80 transition-opacity duration-500" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${proj.color} to-primary/90 via-primary/50`} />
                </div>
                <div className="absolute inset-0 z-10 flex flex-col justify-end p-8" style={{ transform: "translateZ(30px)" }}>
                  <h3 className="text-3xl font-bold font-poppins mb-2">{proj.title}</h3>
                  <p className="text-gray-300 mb-6">{proj.desc}</p>
                  <Link href={`/projects/${proj.title.toLowerCase()}`} className="w-fit flex items-center gap-2 text-accent font-medium hover:text-white transition-colors">
                    Explore <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
