"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronRight, Sparkles, BookOpen, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Pattern overlay */}
      <div className="absolute inset-0 pattern-dots opacity-30" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="particle absolute rounded-full opacity-20"
          style={{
            width: `${[80, 120, 60, 100, 70, 90][i]}px`,
            height: `${[80, 120, 60, 100, 70, 90][i]}px`,
            background: i % 2 === 0 ? "rgba(11,79,140,0.4)" : "rgba(255,215,0,0.25)",
            top: `${[10, 60, 25, 75, 40, 85][i]}%`,
            left: `${[5, 80, 15, 70, 55, 90][i]}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${6 + i}s`,
          }}
        />
      ))}

      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0B4F8C]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FFD700]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 text-center pt-28 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5 mb-8"
        >
          <Sparkles size={16} className="text-[#FFD700]" />
          <span className="text-white/90 text-sm font-medium">
            Ongole&apos;s Most Trusted Coaching Institute
          </span>
          <span className="bg-[#FFD700] text-[#0A0F1E] text-[10px] font-bold px-2 py-0.5 rounded-full">
            Since 1988
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6 font-[var(--font-outfit)]"
        >
          Your Gateway to{" "}
          <span className="text-gradient-gold">IITs, NITs</span>
          <br />
          &amp; Top Medical Colleges
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          36 Years of Academic Excellence in Ongole — Shaping future doctors &amp; engineers
          with expert faculty, personalised mentoring, and proven results.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Link href="/admissions" className="btn-secondary text-base px-8 py-3.5 shadow-2xl">
            Apply Now
            <ChevronRight size={18} />
          </Link>
          <a
            href="/prospectus.pdf"
            download
            className="btn-outline text-base px-8 py-3.5"
          >
            <BookOpen size={18} />
            Download Prospectus
          </a>
        </motion.div>

        {/* Quick stats ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { icon: TrendingUp, value: "99+", label: "JEE Percentile", color: "#FFD700" },
            { icon: BookOpen, value: "36+", label: "Years Excellence", color: "#10B981" },
            { icon: Sparkles, value: "15K+", label: "Students Placed", color: "#FFD700" },
            { icon: TrendingUp, value: "200+", label: "Expert Faculty", color: "#10B981" },
          ].map(({ icon: Icon, value, label, color }) => (
            <div
              key={label}
              className="glass rounded-2xl p-4 text-center"
            >
              <Icon size={20} className="mx-auto mb-2" style={{ color }} />
              <p className="text-2xl font-extrabold text-white font-[var(--font-outfit)]">{value}</p>
              <p className="text-white/60 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L48 69.3C96 58.7 192 37.3 288 32C384 26.7 480 37.3 576 48C672 58.7 768 69.3 864 69.3C960 69.3 1056 58.7 1152 48C1248 37.3 1344 26.7 1392 21.3L1440 16V80H0Z"
            className="fill-white dark:fill-[#0A0F1E]"
          />
        </svg>
      </div>
    </section>
  );
}
