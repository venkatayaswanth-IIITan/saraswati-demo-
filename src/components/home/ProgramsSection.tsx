"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Calculator, Stethoscope, Layers, ChevronRight, CheckCircle2 } from "lucide-react";
import { PROGRAMS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Calculator, Stethoscope, Layers,
};

const cardColors = [
  { border: "border-blue-500", badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300", glow: "group-hover:shadow-blue-500/20" },
  { border: "border-emerald-500", badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300", glow: "group-hover:shadow-emerald-500/20" },
  { border: "border-purple-500", badge: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300", glow: "group-hover:shadow-purple-500/20" },
];

export default function ProgramsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#FFD700]/20 text-[#B8860B] dark:text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Our Programs
          </span>
          <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
            Courses Designed for <span className="text-gradient">Success</span>
          </h2>
          <p className="text-[#64748b] dark:text-[#94a3b8] max-w-2xl mx-auto">
            Choose the program that fits your goals — every course is crafted to maximize your rank and secure your dream college.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROGRAMS.map((prog, i) => {
            const Icon = iconMap[prog.icon] || Layers;
            const colors = cardColors[i];
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`group relative bg-white dark:bg-[#1e293b] rounded-3xl border-2 ${colors.border} overflow-hidden card-hover shadow-lg ${colors.glow} transition-shadow duration-300`}
              >
                {/* Header gradient */}
                <div className={`bg-gradient-to-r ${prog.color} p-7 relative overflow-hidden`}>
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
                  <div className="absolute -bottom-8 -left-4 w-20 h-20 bg-white/5 rounded-full" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white font-[var(--font-outfit)]">{prog.name}</h3>
                    <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mt-2">
                      {prog.stream}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-7">
                  <p className="text-[#64748b] dark:text-[#94a3b8] text-sm mb-5 leading-relaxed">{prog.description}</p>

                  {/* Subjects */}
                  <div className="mb-5">
                    <p className="text-xs font-bold text-[#0A0F1E] dark:text-white uppercase tracking-wider mb-3">Subjects</p>
                    <div className="flex flex-wrap gap-2">
                      {prog.subjects.map((sub) => (
                        <span key={sub} className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.badge}`}>
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Exams */}
                  <div className="mb-6">
                    <p className="text-xs font-bold text-[#0A0F1E] dark:text-white uppercase tracking-wider mb-3">Exams Covered</p>
                    <ul className="space-y-2">
                      {prog.exams.map((exam) => (
                        <li key={exam} className="flex items-center gap-2 text-sm text-[#374151] dark:text-[#d1d5db]">
                          <CheckCircle2 size={15} className="text-[#10B981] shrink-0" />
                          {exam}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/academics"
                    className="flex items-center gap-1 text-sm font-bold text-[#0B4F8C] dark:text-[#60a5fa] hover:gap-2 transition-all group-hover:underline"
                  >
                    Learn More <ChevronRight size={16} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
