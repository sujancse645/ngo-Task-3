"use client";

import { motion } from "framer-motion";
import { ParticleBackground } from "@/components/ParticleBackground";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How can I volunteer for INAMIGOS?", a: "You can sign up through our Volunteer page. We offer various tracks such as SEVA (Food Distribution), BACHPANSHALA (Education), and more. Once registered, our team will contact you." },
  { q: "Is my donation tax-deductible?", a: "Yes, all donations made to the INAMIGOS Foundation are eligible for a 50% tax exemption under Section 80G of the Indian Income Tax Act." },
  { q: "Can I choose which project my money goes to?", a: "Absolutely! During the donation process, you can specify if you want your funds directed towards a specific project like JEEV (Animal Welfare) or PRAKRITI (Environment)." },
  { q: "Do you offer internships?", a: "Yes, our Project VIKAS focuses on skill development and offers structured internships in Operations, Marketing, and Social Work." },
  { q: "Where does INAMIGOS operate?", a: "We are currently headquartered in New Delhi but run active drives across multiple major cities in India." }
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 text-accent">FAQ</h1>
          <p className="text-xl text-gray-300">Frequently Asked Questions about our operations and how you can help.</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-bold font-poppins text-lg">{faq.q}</span>
                <ChevronDown className={`transition-transform duration-300 ${openIdx === idx ? "rotate-180 text-accent" : "text-gray-400"}`} />
              </button>
              <motion.div 
                initial={false}
                animate={{ height: openIdx === idx ? "auto" : 0, opacity: openIdx === idx ? 1 : 0 }}
                className="overflow-hidden bg-white/5"
              >
                <p className="p-6 pt-0 text-gray-400">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
