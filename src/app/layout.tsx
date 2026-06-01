import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollToTop from "@/components/layout/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sri Saraswathi's Prestige IIT & NEET Academy, Ongole",
    template: "%s | Sri Saraswathi's Prestige Academy",
  },
  description:
    "36 Years of Academic Excellence in Ongole. Top coaching for IIT-JEE, NEET & EAPCET. 99+ Percentile results, expert faculty, and 15,000+ successful students.",
  keywords: [
    "IIT JEE coaching Ongole",
    "NEET coaching Ongole",
    "Sri Saraswathi Academy",
    "best coaching institute Ongole",
    "EAPCET coaching",
    "MPC coaching Ongole",
    "BiPC coaching",
    "intermediate coaching Andhra Pradesh",
    "JEE coaching Andhra Pradesh",
  ],
  authors: [{ name: "Sri Saraswathi's Prestige IIT & NEET Academy" }],
  creator: "Sri Saraswathi's Prestige IIT & NEET Academy",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://srisaraswathiacademy.in",
    siteName: "Sri Saraswathi's Prestige IIT & NEET Academy",
    title: "Sri Saraswathi's Prestige IIT & NEET Academy, Ongole",
    description:
      "36 Years of Academic Excellence. Top IIT-JEE & NEET coaching in Ongole with 99+ Percentile results.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sri Saraswathi's Prestige IIT & NEET Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Saraswathi's Prestige IIT & NEET Academy",
    description: "36 Years of Academic Excellence in Ongole.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Sri Saraswathi's Prestige IIT & NEET Academy",
  description:
    "Premier coaching institute for IIT-JEE, NEET, and EAPCET with 36 years of excellence in Ongole, Andhra Pradesh.",
  url: "https://srisaraswathiacademy.in",
  telephone: ["9176162696", "8143668888"],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Anjaiah Road",
      addressLocality: "Ongole",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Mangamuru Road",
      addressLocality: "Ongole",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
  ],
  foundingDate: "1988",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
      </body>
    </html>
  );
}
