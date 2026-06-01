"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Wind, FlaskConical, Home, UtensilsCrossed, Bus, Trophy } from "lucide-react";
import { FACILITIES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Wind, Flask: FlaskConical, Home, UtensilsCrossed, Bus, Trophy,
};

export default function FacilitiesPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-[#0B4F8C] relative overflow-hidden">
      <div className="absolute inset-0 pattern-dots opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-white/10 text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            World-Class Infrastructure
          </span>
          <h2 className="section-title text-white mb-4">
            Facilities That Inspire <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Our state-of-the-art campus is designed to provide the perfect environment for focused learning and holistic development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((item, i) => {
            const Icon = iconMap[item.icon] || Wind;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group glass rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 border border-white/10 hover:border-[#FFD700]/30"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FFD700]/20 flex items-center justify-center shrink-0 group-hover:bg-[#FFD700]/30 transition-colors duration-300">
                    <Icon size={22} className="text-[#FFD700]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1.5 font-[var(--font-outfit)]">{item.title}</h3>
                    <p className="text-white/65 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
