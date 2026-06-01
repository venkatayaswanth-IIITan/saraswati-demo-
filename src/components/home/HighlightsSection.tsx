"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Microscope, BookOpen, UserCheck, Clock, Target } from "lucide-react";
import { HIGHLIGHTS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Star, Microscope, BookOpen, UserCheck, Clock, Target,
};

export default function HighlightsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-[#f8fafc] dark:bg-[#0d1626] pattern-grid">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#0B4F8C]/10 dark:bg-[#0B4F8C]/20 text-[#0B4F8C] dark:text-[#60a5fa] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
            What Makes Us <span className="text-gradient">Stand Out</span>
          </h2>
          <p className="text-[#64748b] dark:text-[#94a3b8] max-w-2xl mx-auto">
            Our unique approach combines rigorous academics with personalised attention to unlock every student&apos;s full potential.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, i) => {
            const Icon = iconMap[item.icon] || Star;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white dark:bg-[#1e293b] rounded-2xl p-7 card-hover border border-[#e2e8f0] dark:border-[#334155] relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B4F8C]/5 to-[#FFD700]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-[#0A0F1E] dark:text-white text-lg mb-3 font-[var(--font-outfit)]">
                    {item.title}
                  </h3>
                  <p className="text-[#64748b] dark:text-[#94a3b8] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#FFD700]/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
