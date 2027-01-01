import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, Noto_Sans_KR, Noto_Sans_Sinhala, Kaushan_Script } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { FloatingSakura } from "@/components/ui/Decor";
import { SITE } from "@/lib/site";

const heading = Plus_Jakarta_Sans({ variable: "--font-heading", subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });
const body = Inter({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const korean = Noto_Sans_KR({ variable: "--font-korean", weight: ["500", "700"], preload: false, display: "swap" });
const sinhala = Noto_Sans_Sinhala({ variable: "--font-sinhala", subsets: ["sinhala"], preload: false, display: "swap" });
const script = Kaushan_Script({ variable: "--font-script", subsets: ["latin"], weight: ["400"], display: "swap" });

export const viewport: Viewport = { themeColor: "#092b57", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "AS Korean Higher Educational Academy (Pvt) Ltd — Your Gateway to South Korea", template: `%s | ${SITE.shortName}` },
  description:
    "Korean language classes and study-in-Korea guidance in Dambulla, Sri Lanka. Serving students in Kekirawa, Kurunegala and Galewela. Online and in-person.",
  keywords: ["Korean language classes Dambulla", "Korean classes Sri Lanka", "study in Korea Sri Lanka", "Korean academy Kurunegala", "Korean classes Kekirawa", "Korean classes Galewela"],
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Dambulla", addressCountry: "LK" },
  areaServed: ["Dambulla", ...SITE.serviceAreas].map((n) => ({ "@type": "City", name: n })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${korean.variable} ${sinhala.variable} ${script.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <a href="#main" className="skip-link">Skip to content</a>
          <FloatingSakura />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
