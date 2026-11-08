"use client";

import { motion } from "motion/react";

/** Staggered line-by-line headline reveal (each string = one line). */
export default function StaggerLines({ lines, className, renderLine }: {
  lines: string[];
  className?: string;
  renderLine?: (line: string, i: number) => React.ReactNode;
}) {
  return (
    <span className={className} style={{ display: "block" }}>
      {lines.map((line, i) => (
        <span key={i} style={{ display: "block", overflow: "hidden", paddingBottom: "0.08em" }}>
          <motion.span
            style={{ display: "block" }}
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderLine ? renderLine(line, i) : line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

