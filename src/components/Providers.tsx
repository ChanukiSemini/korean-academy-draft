"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";

/** Honors the visitor's reduced-motion preference and ensures cross-page #hash links scroll reliably. */
export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    document.body.style.overflow = "";
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

