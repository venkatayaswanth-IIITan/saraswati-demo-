"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, TrendingUp, Users, GraduationCap } from "lucide-react";
import { STATS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Award,
  TrendingUp,
  Users,
  GraduationCap,
};

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 bg-[#0B4F8C] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-dots opacity-20" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#FFD700]/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, i) => {
            const Icon = iconMap[stat.icon];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-center glass rounded-2xl p-6 border border-white/10"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#FFD700]/15 flex items-center justify-center">
                  {Icon && <Icon size={24} className="text-[#FFD700]" />}
                </div>
                <p className="text-3xl md:text-4xl font-extrabold text-white font-[var(--font-outfit)]">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-white/70 text-sm mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
