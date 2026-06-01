import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsCounter from "@/components/home/StatsCounter";
import HighlightsSection from "@/components/home/HighlightsSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import FacilitiesPreview from "@/components/home/FacilitiesPreview";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import InstagramFeed from "@/components/home/InstagramFeed";
import AdmissionForm from "@/components/home/AdmissionForm";
import FAQSection from "@/components/shared/FAQSection";

export const metadata: Metadata = {
  title: "Sri Saraswathi's Prestige IIT & NEET Academy, Ongole | 36 Years of Excellence",
  description:
    "Top IIT-JEE & NEET coaching in Ongole with 36 years of excellence. 99+ percentile results, expert faculty, hostel facility. Join Sri Saraswathi's Prestige Academy today.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsCounter />
      <HighlightsSection />
      <ProgramsSection />
      <FacilitiesPreview />
      <TestimonialsCarousel />
      <InstagramFeed />
      <AdmissionForm />
      <FAQSection />
    </>
  );
}
