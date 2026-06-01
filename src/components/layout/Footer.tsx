import Link from "next/link";
import { GraduationCap, Phone, Mail, MapPin, Share2, Video, Rss, Send } from "lucide-react";
import { NAV_LINKS, PHONE_PRIMARY, PHONE_SECONDARY, CAMPUSES, PROGRAMS, INSTAGRAM_URL } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0F1E] text-white">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-sm text-white leading-tight">Sri Saraswathi&apos;s</p>
                <p className="text-[10px] text-[#94a3b8] leading-tight">Prestige IIT &amp; NEET Academy</p>
              </div>
            </Link>
            <p className="text-[#94a3b8] text-sm leading-relaxed mb-5">
              36 years of academic excellence shaping future doctors and engineers in Ongole, Andhra Pradesh.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Share2, href: INSTAGRAM_URL, label: "Instagram" },
                { icon: Video, href: "#", label: "YouTube" },
                { icon: Rss, href: "#", label: "Facebook" },
                { icon: Send, href: "#", label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#94a3b8] hover:bg-[#0B4F8C] hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#94a3b8] hover:text-[#FFD700] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#0B4F8C] group-hover:bg-[#FFD700] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Programs</h3>
            <ul className="space-y-2.5">
              {PROGRAMS.map((p) => (
                <li key={p.id}>
                  <Link
                    href="/academics"
                    className="text-[#94a3b8] hover:text-[#FFD700] text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#0B4F8C] group-hover:bg-[#FFD700] transition-colors" />
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/academics"
                  className="text-[#94a3b8] hover:text-[#FFD700] text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-[#0B4F8C] group-hover:bg-[#FFD700] transition-colors" />
                  Foundation Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              {CAMPUSES.map((campus) => (
                <li key={campus.name}>
                  <p className="text-[#FFD700] text-xs font-semibold mb-1">{campus.name}</p>
                  <div className="flex items-start gap-2 text-[#94a3b8] text-sm">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-[#0B4F8C]" />
                    <span>{campus.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8] text-sm mt-1">
                    <Phone size={14} className="shrink-0 text-[#0B4F8C]" />
                    <a href={`tel:${campus.phone}`} className="hover:text-[#FFD700] transition-colors">
                      {campus.phone}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-2 text-[#94a3b8] text-sm">
                <Mail size={14} className="shrink-0 text-[#0B4F8C]" />
                <a href="mailto:info@srisaraswathiacademy.in" className="hover:text-[#FFD700] transition-colors">
                  info@srisaraswathiacademy.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#64748b] text-sm text-center md:text-left">
            © {currentYear} Sri Saraswathi&apos;s Prestige IIT &amp; NEET Academy. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((item) => (
              <a key={item} href="#" className="text-[#64748b] hover:text-[#FFD700] text-xs transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
