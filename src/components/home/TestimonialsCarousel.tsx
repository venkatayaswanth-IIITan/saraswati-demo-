"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-[#10B981]/10 text-[#10B981] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Student Stories
          </span>
          <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
            Success Stories That <span className="text-gradient">Inspire</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-[#f8fafc] dark:bg-[#1e293b] rounded-3xl p-10 md:p-14 border border-[#e2e8f0] dark:border-[#334155]">
            {/* Big quote */}
            <div className="absolute top-8 left-10 opacity-10">
              <Quote size={80} className="text-[#0B4F8C]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                <p className="text-lg md:text-xl text-[#374151] dark:text-[#d1d5db] leading-relaxed italic mb-8">
                  &ldquo;{TESTIMONIALS[current].quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center text-white font-bold text-xl">
                    {TESTIMONIALS[current].name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#0A0F1E] dark:text-white font-[var(--font-outfit)]">
                      {TESTIMONIALS[current].name}
                    </p>
                    <p className="text-[#10B981] text-sm font-semibold">
                      {TESTIMONIALS[current].achievement}
                    </p>
                    <p className="text-[#94a3b8] text-xs">Batch of {TESTIMONIALS[current].year}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-between mt-10">
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current ? "w-8 bg-[#0B4F8C]" : "w-2 bg-[#e2e8f0] dark:bg-[#334155]"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-[#e2e8f0] dark:border-[#334155] flex items-center justify-center text-[#64748b] hover:bg-[#0B4F8C] hover:text-white hover:border-[#0B4F8C] transition-all"
                  aria-label="Previous"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-[#e2e8f0] dark:border-[#334155] flex items-center justify-center text-[#64748b] hover:bg-[#0B4F8C] hover:text-white hover:border-[#0B4F8C] transition-all"
                  aria-label="Next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
