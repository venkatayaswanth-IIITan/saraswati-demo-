"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { CAMPUSES, PHONE_PRIMARY, PHONE_SECONDARY, WHATSAPP_NUMBER } from "@/lib/constants";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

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
            Get In Touch
          </span>
          <h1 className="section-title text-white mb-5">
            We&apos;re Here to <span className="text-gradient-gold">Help You</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Have questions about admissions, programs, or fees? Our counseling team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Quick contact bar */}
      <section className="py-8 bg-[#f8fafc] dark:bg-[#0d1626] border-b border-[#e2e8f0] dark:border-[#334155]">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
            <a href={`tel:${PHONE_PRIMARY}`} className="flex items-center gap-3 bg-white dark:bg-[#1e293b] rounded-xl px-5 py-3 border border-[#e2e8f0] dark:border-[#334155] hover:border-[#0B4F8C] transition-colors group">
              <Phone size={18} className="text-[#0B4F8C]" />
              <div>
                <p className="text-[10px] text-[#94a3b8]">Call Us</p>
                <p className="font-bold text-[#0A0F1E] dark:text-white text-sm">{PHONE_PRIMARY}</p>
              </div>
            </a>
            <a href={`tel:${PHONE_SECONDARY}`} className="flex items-center gap-3 bg-white dark:bg-[#1e293b] rounded-xl px-5 py-3 border border-[#e2e8f0] dark:border-[#334155] hover:border-[#0B4F8C] transition-colors">
              <Phone size={18} className="text-[#0B4F8C]" />
              <div>
                <p className="text-[10px] text-[#94a3b8]">Alternate</p>
                <p className="font-bold text-[#0A0F1E] dark:text-white text-sm">{PHONE_SECONDARY}</p>
              </div>
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-[#25D366] text-white rounded-xl px-5 py-3 hover:bg-[#1ebe5d] transition-colors">
              <MessageCircle size={18} />
              <div>
                <p className="text-[10px] text-white/70">Chat Now</p>
                <p className="font-bold text-sm">WhatsApp</p>
              </div>
            </a>
            <a href="mailto:info@srisaraswathiacademy.in" className="flex items-center gap-3 bg-white dark:bg-[#1e293b] rounded-xl px-5 py-3 border border-[#e2e8f0] dark:border-[#334155] hover:border-[#0B4F8C] transition-colors">
              <Mail size={18} className="text-[#0B4F8C]" />
              <div>
                <p className="text-[10px] text-[#94a3b8]">Email</p>
                <p className="font-bold text-[#0A0F1E] dark:text-white text-sm">info@srisaraswathiacademy.in</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Form + Campus Info */}
      <section className="section-padding bg-white dark:bg-[#0A0F1E]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Form */}
            <div className="lg:col-span-3 bg-[#f8fafc] dark:bg-[#1e293b] rounded-3xl p-8 md:p-10 border border-[#e2e8f0] dark:border-[#334155]">
              <h2 className="text-2xl font-extrabold text-[#0A0F1E] dark:text-white mb-2 font-[var(--font-outfit)]">
                Send Us a Message
              </h2>
              <p className="text-[#64748b] dark:text-[#94a3b8] text-sm mb-8">
                We usually respond within a few hours during working hours.
              </p>

              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 size={64} className="text-[#10B981] mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-[#0A0F1E] dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-[#64748b] dark:text-[#94a3b8] text-sm">We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { id: "name", label: "Your Name", type: "text", placeholder: "Full Name", req: true },
                      { id: "phone", label: "Phone Number", type: "tel", placeholder: "Mobile number", req: true },
                    ].map((f) => (
                      <div key={f.id}>
                        <label htmlFor={f.id} className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                          {f.label} {f.req && <span className="text-red-500">*</span>}
                        </label>
                        <input id={f.id} type={f.type} required={f.req} placeholder={f.placeholder}
                          value={form[f.id as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="con-email" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">Email</label>
                    <input id="con-email" type="email" placeholder="your@email.com" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm" />
                  </div>
                  <div>
                    <label htmlFor="con-subject" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">Subject</label>
                    <input id="con-subject" type="text" placeholder="e.g., Admission enquiry for Class 11 MPC" value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm" />
                  </div>
                  <div>
                    <label htmlFor="con-message" className="block text-sm font-semibold text-[#374151] dark:text-[#d1d5db] mb-2">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea id="con-message" required rows={4} placeholder="Your message..." value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0A0F1E] text-[#0A0F1E] dark:text-white placeholder-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0B4F8C] transition-all text-sm resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center py-3.5">
                    <Send size={18} /> Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Campus Info */}
            <div className="lg:col-span-2 space-y-6">
              {CAMPUSES.map((campus) => (
                <div key={campus.name} className="bg-[#f8fafc] dark:bg-[#1e293b] rounded-3xl p-7 border border-[#e2e8f0] dark:border-[#334155]">
                  <h3 className="font-extrabold text-[#0B4F8C] dark:text-[#60a5fa] text-lg mb-4 font-[var(--font-outfit)]">
                    {campus.name}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-[#0B4F8C] mt-0.5 shrink-0" />
                      <p className="text-[#374151] dark:text-[#d1d5db] text-sm">{campus.address}, Ongole, Andhra Pradesh</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={18} className="text-[#0B4F8C] shrink-0" />
                      <a href={`tel:${campus.phone}`} className="text-[#374151] dark:text-[#d1d5db] text-sm hover:text-[#0B4F8C] transition-colors">
                        {campus.phone}
                      </a>
                    </div>
                  </div>
                  {/* Map placeholder */}
                  <div className="mt-5 rounded-2xl overflow-hidden h-36 bg-gradient-to-br from-[#0B4F8C]/20 to-[#1A6CB5]/20 flex items-center justify-center border border-[#e2e8f0] dark:border-[#334155]">
                    <div className="text-center">
                      <MapPin size={32} className="text-[#0B4F8C] mx-auto mb-2" />
                      <p className="text-[#64748b] text-xs">Ongole, Andhra Pradesh</p>
                      <a
                        href={`https://maps.google.com/maps/search/Sri+Saraswathi+Prestige+Academy+${campus.address}+Ongole`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-[#0B4F8C] text-xs font-semibold hover:underline"
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              {/* Office Hours */}
              <div className="bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] rounded-3xl p-7 text-white">
                <h3 className="font-bold text-lg mb-4 font-[var(--font-outfit)]">Office Hours</h3>
                <div className="space-y-2">
                  {[
                    { day: "Monday – Saturday", time: "8:00 AM – 6:00 PM" },
                    { day: "Sunday", time: "10:00 AM – 2:00 PM" },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-white/70">{h.day}</span>
                      <span className="text-[#FFD700] font-semibold">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
