import type { Metadata } from "next";
import { SITE } from "./site";

export function buildMetadata(opts: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE.url}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: `${opts.title} | ${SITE.shortName}`,
      description: opts.description,
      url,
      siteName: SITE.name,
      locale: "en_LK",
      type: "website",
      images: [{ url: "/images/logo.png", alt: SITE.name }],
    },
    twitter: { card: "summary", title: opts.title, description: opts.description },
  };
}

