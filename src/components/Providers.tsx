"use client";

import { MotionConfig } from "motion/react";

/** Honors the visitor's reduced-motion preference for every motion component. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

