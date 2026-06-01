import type { Metadata } from "next";
import { motion } from "framer-motion";
import { BookOpen, Award, Target, Eye } from "lucide-react";
import { CHAIRMAN_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sri Saraswathi's Prestige IIT & NEET Academy — 36 years of academic excellence, our chairman's vision, mission, and the legacy we've built in Ongole.",
};

const timeline = [
  { year: "1988", event: "Academy founded by Sri A.V. Ramana Reddy in Ongole" },
  { year: "1995", event: "First batch of JEE qualifiers — setting the standard" },
  { year: "2002", event: "Expanded to BiPC / NEET coaching" },
  { year: "2010", event: "State-of-the-art hostel campus inaugurated" },
  { year: "2018", event: "30-Year Excellence Celebration — 10,000+ alumni milestone" },
  { year: "2024", event: "99+ percentile achieved by 23 students in JEE Mains" },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F1E] via-[#0B4F8C] to-[#063660] py-20 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block bg-white/10 text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-5">
            Our Story
          </span>
          <h1 className="section-title text-white mb-5">
            36 Years of <span className="text-gradient-gold">Academic Legacy</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            From a single classroom dream to Ongole&apos;s most trusted coaching institution — a journey of excellence, discipline, and thousands of success stories.
          </p>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="inline-block bg-[#FFD700]/20 text-[#B8860B] dark:text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-5">
                Chairman&apos;s Message
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0A0F1E] dark:text-white mb-6 font-[var(--font-outfit)]">
                A Word from <span className="text-gradient">Our Founder</span>
              </h2>
              <div className="space-y-4 text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
                <p>
                  When I founded Sri Saraswathi&apos;s Prestige Academy in 1988, my vision was simple — to provide every child in Ongole access to world-class coaching that could unlock their true potential and help them compete on a national stage.
                </p>
                <p>
                  Over 36 years, we have refined our methodology, built a faculty of exceptional educators, and created an environment where discipline, curiosity, and hard work converge to produce extraordinary results.
                </p>
                <p>
                  Our students have gone on to become doctors, engineers, scientists, and leaders — and each of their successes is a testament to the values we nurture: academic rigour, personal integrity, and an unwavering belief in one&apos;s own potential.
                </p>
                <p>
                  I invite every aspiring student to join our family and take the first step towards an extraordinary future.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#e2e8f0] dark:border-[#334155]">
                <p className="font-bold text-[#0B4F8C] dark:text-white text-lg font-[var(--font-outfit)]">
                  {CHAIRMAN_NAME}
                </p>
                <p className="text-[#64748b] dark:text-[#94a3b8] text-sm">
                  Founder & Chairman, Sri Saraswathi&apos;s Prestige IIT &amp; NEET Academy
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] rounded-3xl p-12 text-center text-white relative overflow-hidden">
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#FFD700]/20 rounded-full" />
                <div className="relative z-10">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center text-5xl font-extrabold">
                    AV
                  </div>
                  <h3 className="text-2xl font-extrabold mb-2 font-[var(--font-outfit)]">{CHAIRMAN_NAME}</h3>
                  <p className="text-white/70 text-sm mb-6">Founder & Chairman</p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    {[
                      { value: "36+", label: "Years of Vision" },
                      { value: "15K+", label: "Alumni Worldwide" },
                      { value: "99+", label: "JEE Percentile" },
                      { value: "2", label: "Premium Campuses" },
                    ].map((s) => (
                      <div key={s.label} className="glass rounded-xl p-3">
                        <p className="text-2xl font-extrabold text-[#FFD700]">{s.value}</p>
                        <p className="text-white/70 text-xs mt-0.5">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0d1626]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                color: "from-blue-600 to-blue-800",
                content:
                  "To provide world-class coaching for IIT-JEE, NEET, and EAPCET aspirants through expert faculty, personalised mentoring, and a disciplined academic environment that maximises every student's potential.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                color: "from-emerald-600 to-emerald-800",
                content:
                  "To become the most trusted and results-oriented educational institution in Andhra Pradesh — a place where every student, regardless of background, has the opportunity to achieve their dreams.",
              },
            ].map(({ icon: Icon, title, color, content }) => (
              <div
                key={title}
                className="bg-white dark:bg-[#1e293b] rounded-3xl p-8 border border-[#e2e8f0] dark:border-[#334155] card-hover"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0A0F1E] dark:text-white mb-4 font-[var(--font-outfit)]">
                  {title}
                </h3>
                <p className="text-[#64748b] dark:text-[#94a3b8] leading-relaxed">{content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="inline-block bg-[#0B4F8C]/10 dark:bg-[#0B4F8C]/20 text-[#0B4F8C] dark:text-[#60a5fa] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-4">
              Our Journey
            </span>
            <h2 className="section-title text-[#0A0F1E] dark:text-white">
              Academy <span className="text-gradient">Timeline</span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0B4F8C] to-[#10B981]" />
              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={i} className={`flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`} />
                    <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-lg">
                      {item.year}
                    </div>
                    <div className="flex-1 bg-[#f8fafc] dark:bg-[#1e293b] rounded-2xl p-5 border border-[#e2e8f0] dark:border-[#334155]">
                      <p className="font-semibold text-[#0B4F8C] dark:text-[#60a5fa] text-sm mb-1">{item.year}</p>
                      <p className="text-[#374151] dark:text-[#d1d5db] text-sm">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-[#0B4F8C] relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <h2 className="section-title text-white mb-4">
              Our Core <span className="text-gradient-gold">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: BookOpen, title: "Academic Excellence", desc: "Uncompromising standards in teaching and learning" },
              { icon: Award, title: "Integrity", desc: "Honest, ethical, and transparent in all dealings" },
              { icon: Target, title: "Discipline", desc: "Structured routines that build champions" },
              { icon: Eye, title: "Innovation", desc: "Modern methods meeting time-tested pedagogy" },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass rounded-2xl p-6 text-center border border-white/10">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#FFD700]/20 flex items-center justify-center">
                  <Icon size={22} className="text-[#FFD700]" />
                </div>
                <h3 className="font-bold text-white mb-2 font-[var(--font-outfit)] text-sm">{title}</h3>
                <p className="text-white/65 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
