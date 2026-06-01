import type { Metadata } from "next";
import { CheckCircle2, Calculator, Stethoscope, Layers } from "lucide-react";
import { PROGRAMS, INTEGRATED_FEATURES } from "@/lib/constants";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Explore MPC, BiPC and Foundation programs at Sri Saraswathi's Prestige Academy. Integrated coaching for IIT-JEE, NEET, EAPCET with daily tests and personalised mentoring.",
};

const iconMap: Record<string, React.ElementType> = {
  Calculator, Stethoscope, Layers,
};

const syllabusTimeline = [
  { month: "June–July", title: "Foundation Building", desc: "NCERT mastery + concept videos + diagnostic tests" },
  { month: "Aug–Oct", title: "Core Concept Phase", desc: "Chapter-wise deep dives + formula sheets + weekly tests" },
  { month: "Nov–Dec", title: "Advanced Problems", desc: "JEE/NEET level problems + previous year papers" },
  { month: "Jan–Feb", title: "Revision & Mock Tests", desc: "Full syllabus revision + daily mocks + rank analysis" },
  { month: "March", title: "Exam Preparation", desc: "Final strategy sessions + time management + board prep" },
];

export default function AcademicsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F1E] via-[#0B4F8C] to-[#063660] py-20 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block bg-white/10 text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-5">
            Academic Programs
          </span>
          <h1 className="section-title text-white mb-5">
            Courses Built for <span className="text-gradient-gold">Top Ranks</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Integrated intermediate + competitive exam coaching designed to maximise every student&apos;s potential.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              Our <span className="text-gradient">Programs</span>
            </h2>
          </div>
          <div className="space-y-10">
            {PROGRAMS.map((prog, i) => {
              const Icon = iconMap[prog.icon] || Layers;
              return (
                <div
                  key={prog.id}
                  className={`bg-[#f8fafc] dark:bg-[#1e293b] rounded-3xl overflow-hidden border border-[#e2e8f0] dark:border-[#334155] flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                >
                  {/* Left color block */}
                  <div className={`bg-gradient-to-br ${prog.color} p-10 lg:w-72 flex-shrink-0 flex flex-col justify-center items-center text-white text-center`}>
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-2xl font-extrabold font-[var(--font-outfit)]">{prog.name}</h3>
                    <p className="text-white/70 text-sm mt-2">{prog.stream}</p>
                    <Link
                      href="/admissions"
                      className="mt-6 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
                    >
                      Apply Now →
                    </Link>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10 flex-1">
                    <p className="text-[#64748b] dark:text-[#94a3b8] mb-8 leading-relaxed">{prog.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0B4F8C] dark:text-[#60a5fa] mb-3">Subjects</p>
                        <ul className="space-y-2">
                          {prog.subjects.map((s) => (
                            <li key={s} className="flex items-center gap-2 text-sm text-[#374151] dark:text-[#d1d5db]">
                              <CheckCircle2 size={15} className="text-[#10B981]" />{s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0B4F8C] dark:text-[#60a5fa] mb-3">Exams</p>
                        <ul className="space-y-2">
                          {prog.exams.map((e) => (
                            <li key={e} className="flex items-center gap-2 text-sm text-[#374151] dark:text-[#d1d5db]">
                              <CheckCircle2 size={15} className="text-[#10B981]" />{e}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#0B4F8C] dark:text-[#60a5fa] mb-3">Features</p>
                        <ul className="space-y-2">
                          {prog.features.map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-[#374151] dark:text-[#d1d5db]">
                              <CheckCircle2 size={15} className="text-[#FFD700]" />{f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrated Features */}
      <section className="section-padding bg-[#0B4F8C] relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-4">
              Integrated <span className="text-gradient-gold">Learning System</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Every program comes with a comprehensive support ecosystem to ensure continuous improvement.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {INTEGRATED_FEATURES.map((feat) => (
              <div key={feat} className="glass rounded-2xl p-5 flex items-center gap-3 border border-white/10">
                <CheckCircle2 size={20} className="text-[#FFD700] shrink-0" />
                <span className="text-white font-medium text-sm">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Syllabus Timeline */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              Academic <span className="text-gradient">Year Roadmap</span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0B4F8C] via-[#FFD700] to-[#10B981]" />
              <div className="space-y-6">
                {syllabusTimeline.map((item, i) => (
                  <div key={i} className="flex items-start gap-6 pl-0">
                    <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center text-white font-bold text-[10px] text-center leading-tight shrink-0 shadow-lg p-2">
                      {item.month.split("–")[0]}
                    </div>
                    <div className="flex-1 bg-[#f8fafc] dark:bg-[#1e293b] rounded-2xl p-5 border border-[#e2e8f0] dark:border-[#334155]">
                      <p className="font-semibold text-[#0B4F8C] dark:text-[#60a5fa] text-sm mb-1">{item.month}</p>
                      <p className="font-bold text-[#0A0F1E] dark:text-white mb-1">{item.title}</p>
                      <p className="text-[#64748b] dark:text-[#94a3b8] text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
