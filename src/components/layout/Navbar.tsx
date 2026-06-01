"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, GraduationCap, Phone } from "lucide-react";
import { NAV_LINKS, PHONE_PRIMARY } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("darkMode");
    if (stored === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("darkMode", String(next));
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 dark:bg-[#0A0F1E]/95 backdrop-blur-md shadow-lg border-b border-[#e2e8f0] dark:border-[#1e293b]"
          : "bg-transparent"
      )}
    >
      {/* Top bar */}
      <div className="bg-[#0B4F8C] dark:bg-[#063660] text-white text-xs py-1.5 hidden md:block">
        <div className="container-custom flex justify-between items-center">
          <span className="opacity-80">36 Years of Academic Excellence in Ongole, Andhra Pradesh</span>
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="flex items-center gap-1.5 hover:text-[#FFD700] transition-colors"
          >
            <Phone size={12} />
            <span>{PHONE_PRIMARY}</span>
          </a>
        </div>
      </div>

      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B4F8C] to-[#1A6CB5] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-sm text-[#0B4F8C] dark:text-white leading-tight font-[var(--font-outfit)]">
                Sri Saraswathi&apos;s
              </p>
              <p className="text-[10px] text-[#64748b] dark:text-[#94a3b8] leading-tight">
                Prestige IIT &amp; NEET Academy
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === link.href
                    ? "bg-[#0B4F8C] text-white"
                    : "text-[#0A0F1E] dark:text-[#f1f5f9] hover:bg-[#0B4F8C]/10 hover:text-[#0B4F8C] dark:hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDark}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#64748b] dark:text-[#94a3b8] hover:bg-[#0B4F8C]/10 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              href="/admissions"
              className="hidden md:flex btn-primary text-sm py-2 px-5"
            >
              Apply Now
            </Link>

            <button
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[#0A0F1E] dark:text-white hover:bg-[#0B4F8C]/10 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-t border-[#e2e8f0] dark:border-[#1e293b] bg-white dark:bg-[#0A0F1E]"
          >
            <nav className="container-custom py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-lg text-sm font-medium transition-all",
                      pathname === link.href
                        ? "bg-[#0B4F8C] text-white"
                        : "text-[#0A0F1E] dark:text-[#f1f5f9] hover:bg-[#0B4F8C]/10"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-2 flex gap-2">
                <Link
                  href="/admissions"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary text-sm flex-1 justify-center"
                >
                  Apply Now
                </Link>
                <a
                  href={`tel:${PHONE_PRIMARY}`}
                  className="btn-secondary text-sm flex-1 justify-center"
                >
                  Call Us
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
