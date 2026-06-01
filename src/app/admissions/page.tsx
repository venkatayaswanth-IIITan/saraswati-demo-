"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { Send, Download, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { ADMISSION_STEPS, PHONE_PRIMARY, WHATSAPP_NUMBER } from "@/lib/constants";
import Link from "next/link";

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    studentName: "", parentName: "", mobile: "", email: "",
    currentClass: "", program: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0A0F1E] via-[#0B4F8C] to-[#063660] py-20 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20" />
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block bg-white/10 text-[#FFD700] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-5">
            Admissions Open 2024–25
          </span>
          <h1 className="section-title text-white mb-5">
            Begin Your Path to <span className="text-gradient-gold">IIT &amp; NEET</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Join Sri Saraswathi&apos;s Prestige Academy and take the first step towards your dream career in engineering or medicine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href={`tel:${PHONE_PRIMARY}`} className="btn-secondary">
              <Phone size={18} /> Call Now: {PHONE_PRIMARY}
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27m%20interested%20in%20admissions`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              Admission <span className="text-gradient">Process</span>
            </h2>
            <p className="text-[#64748b] dark:text-[#94a3b8] max-w-2xl mx-auto">
              Our streamlined 5-step process ensures every student gets the right guidance from day one.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[2.5rem] right-[2.5rem] h-0.5 bg-gradient-to-r from-[#0B4F8C] via-[#FFD700] to-[#10B981] z-0" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
              {ADMISSION_STEPS.map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex flex-col items-center justify-center text-white mb-4 shadow-xl border-4 border-white dark:border-[#0A0F1E]">
                    <span className="text-[#FFD700] font-extrabold text-lg">{step.step}</span>
                  </div>
                  <h3 className="font-bold text-[#0A0F1E] dark:text-white mb-2 font-[var(--font-outfit)]">
                    {step.title}
                  </h3>
                  <p className="text-[#64748b] dark:text-[#94a3b8] text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form + Prospectus side by side */}
      <section className="section-padding bg-[#f8fafc] dark:bg-[#0d1626]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2 bg-white dark:bg-[#1e293b] rounded-3xl p-8 md:p-10 border border-[#e2e8f0] dark:border-[#334155] shadow-xl">
              <h2 className="text-2xl font-extrabold text-[#0A0F1E] dark:text-white mb-2 font-[var(--font-outfit)]">
                Admission Enquiry Form
              </h2>
              <p className="text-[#64748b] dark:text-[#94a3b8] text-sm mb-8">
                Fill in your details and we&apos;ll get in touch within 24 hours.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 size={64} className="text-[#10B981] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#0A0F1E] dark:text-white mb-2 font-[var(--font-outfit)]">
                    Application Received!
                  </h3>
                  <p className="text-[#64748b] dark:text-[#94a3b8]">
                    Thank you! Our counseling team will reach you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { id: "studentName", label: "Student Name", placeholder: "Full Name" },
                      { id: "parentName", label: "Parent / Guardian", placeholder: "Full Name" },
                    ].map((f) => (
                      <div key={f.id}>
                        <label htmlFor={f.id} className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                          {f.label} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id={f.id}
                          type="text"
                          required
                          placeholder={f.placeholder}
                          value={form[f.id as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="mobile" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input id="mobile" type="tel" required placeholder="10-digit number" value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                        Email Address
                      </label>
                      <input id="email" type="email" placeholder="your@email.com" value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="adm-class" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                        Current Class <span className="text-red-500">*</span>
                      </label>
                      <select id="adm-class" required value={form.currentClass}
                        onChange={(e) => setForm({ ...form, currentClass: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm">
                        <option value="">Select Class</option>
                        {["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "Repeater"].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="adm-program" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                        Program <span className="text-red-500">*</span>
                      </label>
                      <select id="adm-program" required value={form.program}
                        onChange={(e) => setForm({ ...form, program: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm">
                        <option value="">Select Program</option>
                        {["MPC (IIT-JEE)", "BiPC (NEET)", "Foundation (Class 8-10)", "EAPCET Only"].map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="adm-message" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                      Message / Query
                    </label>
                    <textarea id="adm-message" rows={3} placeholder="Any specific questions or requirements..." value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center py-3.5 text-base">
                    <Send size={18} /> Submit Application
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Prospectus */}
              <div className="bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] rounded-3xl p-7 text-white">
                <h3 className="text-xl font-bold mb-3 font-[var(--font-outfit)]">Download Prospectus</h3>
                <p className="text-white/75 text-sm mb-5">
                  Get our detailed prospectus with fee structure, syllabus, and facilities information.
                </p>
                <a
                  href="/prospectus.pdf"
                  download
                  className="flex items-center gap-2 bg-[#FFD700] text-[#0A0F1E] font-bold px-5 py-3 rounded-xl hover:bg-white transition-colors text-sm"
                >
                  <Download size={18} /> Download Free
                </a>
              </div>

              {/* Contact */}
              <div className="bg-white dark:bg-[#1e293b] rounded-3xl p-7 border border-[#e2e8f0] dark:border-[#334155]">
                <h3 className="text-xl font-bold text-[#0A0F1E] dark:text-white mb-4 font-[var(--font-outfit)]">
                  Need Help?
                </h3>
                <div className="space-y-3">
                  <a href={`tel:${PHONE_PRIMARY}`} className="flex items-center gap-3 text-sm text-[#374151] dark:text-[#d1d5db] hover:text-[#0B4F8C] transition-colors">
                    <Phone size={16} className="text-[#0B4F8C]" /> {PHONE_PRIMARY}
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-[#374151] dark:text-[#d1d5db] hover:text-[#25D366] transition-colors"
                  >
                    <MessageCircle size={16} className="text-[#25D366]" /> WhatsApp Chat
                  </a>
                </div>
              </div>

              {/* Eligibility */}
              <div className="bg-[#FFD700]/10 dark:bg-[#FFD700]/5 rounded-3xl p-7 border border-[#FFD700]/30">
                <h3 className="text-lg font-bold text-[#0A0F1E] dark:text-white mb-4 font-[var(--font-outfit)]">
                  Eligibility
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Students from Class 8 to Class 12",
                    "JEE/NEET Droppers (Repeaters)",
                    "Minimum 60% in previous class",
                    "Entrance assessment required",
                    "Merit-based scholarships available",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#374151] dark:text-[#d1d5db]">
                      <CheckCircle2 size={15} className="text-[#10B981] mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
