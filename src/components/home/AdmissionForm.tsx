"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

export default function AdmissionForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    studentName: "", parentName: "", phone: "", currentClass: "", program: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-[#0A0F1E]">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="inline-block bg-[#0B4F8C]/10 dark:bg-[#0B4F8C]/20 text-[#0B4F8C] dark:text-[#60a5fa] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full mb-4">
              Quick Admission Enquiry
            </span>
            <h2 className="section-title text-[#0A0F1E] dark:text-white mb-4">
              Begin Your <span className="text-gradient">Journey Today</span>
            </h2>
            <p className="text-[#64748b] dark:text-[#94a3b8]">
              Fill in the form and our counseling team will reach you within 24 hours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-[#f8fafc] dark:bg-[#1e293b] rounded-3xl p-8 md:p-10 border border-[#e2e8f0] dark:border-[#334155] shadow-xl"
          >
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle2 size={60} className="text-[#10B981] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#0A0F1E] dark:text-white mb-2 font-[var(--font-outfit)]">
                  Enquiry Submitted!
                </h3>
                <p className="text-[#64748b] dark:text-[#94a3b8]">
                  Thank you! Our team will contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { id: "studentName", label: "Student Name", placeholder: "Full Name", type: "text" },
                    { id: "parentName", label: "Parent / Guardian Name", placeholder: "Full Name", type: "text" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                        {field.label} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        value={form[field.id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="currentClass" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                      Current Class <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="currentClass"
                      required
                      value={form.currentClass}
                      onChange={(e) => setForm({ ...form, currentClass: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm"
                    >
                      <option value="">Select Class</option>
                      {["Class 8", "Class 9", "Class 10", "Class 11 (MPC)", "Class 11 (BiPC)", "Class 12 (MPC)", "Class 12 (BiPC)", "Repeater"].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="program" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                      Program Interested <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="program"
                      required
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm"
                    >
                      <option value="">Select Program</option>
                      {["MPC (IIT-JEE)", "BiPC (NEET)", "Foundation (Class 8-10)", "EAPCET Coaching", "Other"].map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full justify-center py-3.5 text-base">
                  <Send size={18} />
                  Submit Enquiry
                </button>

                <p className="text-center text-xs text-[#94a3b8]">
                  Your details are safe with us. We&apos;ll never share your information.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
