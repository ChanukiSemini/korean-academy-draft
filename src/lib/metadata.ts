import type { Metadata } from "next";
import { SITE } from "./site";

export function buildMetadata(opts: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE.url}${opts.path}`;
  const fullTitle = opts.title.includes(SITE.shortName) || opts.title.includes("AS Korean")
    ? opts.title
    : `${opts.title} | ${SITE.shortName}`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url,
      siteName: "AS Korean Higher Educational Academy (Pvt) Ltd",
      locale: "en_LK",
      type: "website",
      images: [
        {
          url: "/images/hero-banner.jpg",
          width: 1200,
          height: 630,
          alt: "AS Korean Higher Educational Academy (Pvt) Ltd — Study in South Korea",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: ["/images/hero-banner.jpg"],
    },
  };
}

