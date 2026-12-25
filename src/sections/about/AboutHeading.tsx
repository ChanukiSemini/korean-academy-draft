"use client";

import { motion, type Variants } from "motion/react";
import "@/components/ui/SectionHeading.css";
import "./AboutHeading.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };
const fade: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

type Props = {
  id: string;
  eyebrow?: string;
  /** One entry per line; each line rises into view in turn. */
  lines: React.ReactNode[];
  text?: string;
  className?: string;
};

export default function AboutHeading({ id, eyebrow, lines, text, className = "" }: Props) {
  return (
    <motion.div
      className={`ah ${className}`.trim()}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {eyebrow && <motion.p variants={fade} className="eyebrow ah__eyebrow">{eyebrow}</motion.p>}
      <h2 id={id} className="ah__title">
        {lines.map((line, i) => (
          <span key={i} className="ah__line">
            <motion.span variants={rise} className="ah__line-in">{line}</motion.span>
          </span>
        ))}
      </h2>
      {text && <motion.p variants={fade} className="ah__text">{text}</motion.p>}
    </motion.div>
  );
}
