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
  alternates: {
    canonical: "/",
  },
  title: { default: "AS Korean Higher Educational Academy (Pvt) Ltd — Your Gateway to South Korea", template: `%s | ${SITE.shortName}` },
  description:
    "AS Korean Higher Educational Academy (Pvt) Ltd offers Korean language classes, TOPIK preparation, Korean university scholarships, and D-2/D-4 student visa guidance in Kurunegala and Dambulla, Sri Lanka.",
  keywords: [
    "Korean academy Kurunegala",
    "Kurunegala Korean classes",
    "Dambulla Korean classes",
    "Dambulla Korean academy",
    "Korean academy Sri Lanka",
    "Korean classes in Sri Lanka",
    "AS Korean Higher Educational Academy",
    "ASK Academy",
    "TOPIK classes Sri Lanka",
    "Study in South Korea from Sri Lanka",
    "Korean student visa guidance Sri Lanka",
    "D-2 D-4 visa Korea Sri Lanka",
    "Korean university scholarships Sri Lanka",
    "Korean classes Kekirawa",
    "Korean classes Galewela",
  ],
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "WAuynwJb1RyVtnDrX7Fx1oYp9_tDgNUZwpYybIUM9O0",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "AS Korean Higher Educational Academy (Pvt) Ltd",
  alternateName: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/favicon.png`,
  image: `${SITE.url}/images/hero-banner.jpg`,
  telephone: SITE.phone,
  email: SITE.email,
  sameAs: SITE.social.filter((s) => s.href).map((s) => s.href),
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "No. 450/4, LAKWEL Yaththapalawa, Puththalam Road",
      addressLocality: "Kurunegala",
      addressCountry: "LK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Dhammika Shopping Complex, Bus Stand",
      addressLocality: "Dambulla",
      addressCountry: "LK",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "12:00",
    },
  ],
  areaServed: ["Kurunegala", "Dambulla", "Kekirawa", "Galewela", "Sri Lanka"].map((n) => ({
    "@type": "Place",
    name: n,
  })),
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
