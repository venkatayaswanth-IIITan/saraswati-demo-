import type { Metadata } from "next";
import { Trophy, TrendingUp, Star, Medal } from "lucide-react";
import { TESTIMONIALS, RESULTS_HIGHLIGHTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Results",
  description:
    "Explore the outstanding JEE & NEET results of Sri Saraswathi's Prestige Academy. 99+ percentile achievers, top rankers, and thousands of success stories.",
};

const jeeToppers = [
  { name: "Kiran Reddy", score: "JEE Advanced AIR 312", year: "2024", stream: "IIT Bombay - CSE" },
  { name: "Sai Charan", score: "JEE Mains 99.4 Percentile", year: "2024", stream: "NIT Warangal - ECE" },
  { name: "Ravi Kumar", score: "JEE Mains 99.1 Percentile", year: "2023", stream: "NIT Trichy - Mech" },
  { name: "Suresh Babu", score: "JEE Advanced AIR 524", year: "2023", stream: "IIT Hyderabad" },
  { name: "Mahesh Varma", score: "JEE Mains 98.7 Percentile", year: "2022", stream: "BITS Pilani" },
  { name: "Arun Teja", score: "JEE Advanced AIR 718", year: "2022", stream: "IIT Roorkee" },
];

const neetToppers = [
  { name: "Priya Lakshmi", score: "NEET 695/720", year: "2024", stream: "KIMS, Hyderabad - MBBS" },
  { name: "Ananya Sharma", score: "NEET AIR 890", year: "2024", stream: "Osmania Medical College" },
  { name: "Divya Sri", score: "NEET 680/720", year: "2023", stream: "Gandhi Medical College" },
  { name: "Harini Devi", score: "NEET AIR 1240", year: "2023", stream: "NTR University Hospital" },
  { name: "Sowmya Reddy", score: "NEET 672/720", year: "2022", stream: "Andhra Medical College" },
  { name: "Lavanya K", score: "NEET AIR 1875", year: "2022", stream: "Kakatiya Medical College" },
];

export default function ResultsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F1E] via-[#0B4F8C] to-[#063660] py-20 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block bg-white/10 text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-5">
            Our Track Record
          </span>
          <h1 className="section-title text-white mb-5">
            Results That <span className="text-gradient-gold">Speak Volumes</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Thousands of success stories across IIT-JEE and NEET — every rank a milestone in our 36-year journey.
          </p>
        </div>
      </section>

      {/* Key Result Stats */}
      <section className="py-14 bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {RESULTS_HIGHLIGHTS.map((r, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] rounded-2xl p-6 text-center text-white shadow-xl"
              >
                <p className="text-4xl font-extrabold font-[var(--font-outfit)] mb-1">{r.value}+</p>
                <p className="text-white/75 text-sm">{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JEE Toppers */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0d1626]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingUp size={22} className="text-[#0B4F8C]" />
              <h2 className="section-title text-[#0A0F1E] dark:text-white">
                JEE <span className="text-gradient">Toppers</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jeeToppers.map((t, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#1e293b] rounded-2xl p-6 border border-[#e2e8f0] dark:border-[#334155] card-hover flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center text-white font-bold shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-[#0A0F1E] dark:text-white font-[var(--font-outfit)]">{t.name}</p>
                  <p className="text-[#0B4F8C] dark:text-[#60a5fa] font-semibold text-sm mt-0.5">{t.score}</p>
                  <p className="text-[#64748b] dark:text-[#94a3b8] text-xs mt-1">{t.stream}</p>
                  <span className="inline-block bg-[#0B4F8C]/10 dark:bg-[#0B4F8C]/20 text-[#0B4F8C] dark:text-[#60a5fa] text-[10px] font-bold px-2 py-0.5 rounded-full mt-2">
                    {t.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEET Toppers */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Medal size={22} className="text-[#10B981]" />
              <h2 className="section-title text-[#0A0F1E] dark:text-white">
                NEET <span className="text-gradient">Toppers</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {neetToppers.map((t, i) => (
              <div
                key={i}
                className="bg-[#f8fafc] dark:bg-[#1e293b] rounded-2xl p-6 border border-[#e2e8f0] dark:border-[#334155] card-hover flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white font-bold shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-[#0A0F1E] dark:text-white font-[var(--font-outfit)]">{t.name}</p>
                  <p className="text-[#10B981] font-semibold text-sm mt-0.5">{t.score}</p>
                  <p className="text-[#64748b] dark:text-[#94a3b8] text-xs mt-1">{t.stream}</p>
                  <span className="inline-block bg-[#10B981]/10 text-[#10B981] text-[10px] font-bold px-2 py-0.5 rounded-full mt-2">
                    {t.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievement Banner */}
      <section className="py-14 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700]">
        <div className="container-custom text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <Trophy size={36} className="text-[#0A0F1E]" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A0F1E] font-[var(--font-outfit)]">
              36 Years — 15,000+ Success Stories
            </h2>
          </div>
          <p className="text-[#0A0F1E]/70 max-w-xl mx-auto mb-8">
            Every year we help hundreds of students crack their dream exams. Be part of our legacy.
          </p>
          <a href="/admissions" className="btn-primary text-base px-8 py-3.5">
            <Star size={18} /> Join Our Academy
          </a>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0d1626]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              What Our <span className="text-gradient">Students Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#1e293b] rounded-2xl p-7 border border-[#e2e8f0] dark:border-[#334155] card-hover"
              >
                <p className="text-[#374151] dark:text-[#d1d5db] text-sm leading-relaxed italic mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-[#0A0F1E] dark:text-white text-sm">{t.name}</p>
                    <p className="text-[#10B981] text-xs font-semibold">{t.achievement}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
