"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { CircleCheck, FileText, GraduationCap, Plane } from "lucide-react";
import AboutHeading from "./AboutHeading";
import { PassportIcon, StudentsIcon } from "./AboutIcons";
import "./SupportServices.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  { icon: GraduationCap, lines: ["University", "& Programme", "Consultation"] },
  { icon: FileText, lines: ["Application", "& Documentation", "Guidance"] },
  { icon: CircleCheck, lines: ["Admission", "Process Support"] },
  { icon: PassportIcon, lines: ["Visa", "& Pre-Departure", "Assistance"] },
  { icon: Plane, lines: ["Arrival &", "Settlement Support", "in Korea"] },
  { icon: StudentsIcon, lines: ["Ongoing", "Student Care &", "Guidance"] },
] as const;

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
/* `--draw` drives stroke-dashoffset, so each icon is drawn as its card arrives. */
const card: Variants = {
  hidden: { opacity: 0, y: 40, "--draw": 100 },
  show: {
    opacity: 1,
    y: 0,
    "--draw": 0,
    transition: { duration: 0.8, ease: EASE, "--draw": { duration: 1.8, delay: 0.25, ease: "easeInOut" } },
  },
};

export default function SupportServices() {
  return (
    <section className="asup" aria-labelledby="asup-title">
      <svg className="asup__wave" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="asup-wave" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d3e4fd" />
            <stop offset="100%" stopColor="#d3e4fd" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,26 C260,-14 520,44 790,60 C1010,72 1180,20 1440,34 L1440,260 L0,260 Z" fill="url(#asup-wave)" />
      </svg>

      <motion.div
        className="asup__branch"
        aria-hidden="true"
        initial={{ opacity: 0, x: 70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        <Image src="/images/about/cherry-branch.webp" alt="" width={480} height={315} sizes="(max-width: 899px) 180px, 26vw" />
      </motion.div>

      <div className="container-x asup__inner">
        <AboutHeading
          id="asup-title"
          eyebrow="What We Do"
          lines={["End-to-End Support for", <>Your <span className="ah__accent">Korean Education Journey.</span></>]}
          text="We provide complete guidance at every step, making your study abroad journey to South Korea simple and successful."
        />

        <motion.ul
          className="asup__grid"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {SERVICES.map((s) => (
            <motion.li key={s.lines[0]} variants={card}>
              <div className="asup__card">
                <s.icon className="asup__icon" size={40} strokeWidth={1.4} aria-hidden="true" />
                <h3>{s.lines.map((line) => <span key={line}>{line} </span>)}</h3>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
