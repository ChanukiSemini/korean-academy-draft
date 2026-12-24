"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Award, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./ProgramsSection.css";

const PROGRAMS = [
  {
    title: "Korean Language Program",
    description:
      "Build Korean proficiency through a systematic language curriculum (from beginner to advanced).",
    image: IMG.classroom,
    alt: "Korean language classroom session",
    icon: BookOpen,
    href: "/courses",
  },
  {
    title: "TOPIK Preparation Program",
    description:
      "Focused training to help you achieve your target TOPIK level (3 & 4).",
    image: IMG.student,
    alt: "Student preparing for TOPIK examination",
    icon: Award,
    href: "/courses",
  },
  {
    title: "Degree Programs (D-2)",
    description:
      "Guidance for a variety of degree programs in Korean universities (e.g., Engineering, Natural Science, Humanities & Social Sciences, Arts, etc.).",
    image: IMG.campus,
    alt: "Korean university campus",
    icon: GraduationCap,
    href: "/courses",
  },
  {
    title: "Professional & Vocational Programs",
    description:
      "Practical, industry-focused programs such as Beauty & Design, Hotel Culinary, Confectionery & Baking, Care Worker (Nursing Care), and Broadcasting & Media.",
    image: IMG.person,
    alt: "Students in practical vocational training",
    icon: Briefcase,
    href: "/courses",
  },
];

export default function ProgramsSection() {
  return (
    <section id="our-courses" className="section programs" aria-labelledby="programs-title">
      <div className="programs__kicker" aria-hidden="true">
        <span className="programs__watermark">
          <span>OUR</span>
          <span>COURSES</span>
        </span>
      </div>

      <SakuraBranch variant="bottom-left" className="programs__sakura" />
      <Petals className="programs__petals" />
      <svg
        className="programs__waves"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 130 C240 60, 480 185, 760 120 C1020 60, 1240 155, 1440 95 L1440 220 L0 220 Z"
          fill="rgba(220, 238, 255, 0.45)"
        />
        <path
          d="M0 165 C300 110, 620 205, 960 145 C1180 105, 1320 165, 1440 135 L1440 220 L0 220 Z"
          fill="rgba(255, 242, 246, 0.5)"
        />
      </svg>

      <div className="container-x programs__wrap">
        <div className="programs__head">
          <Reveal y={18}>
            <h2 id="programs-title" className="programs__title">
              A Wide Range of Korean Higher Education{" "}
              <span className="programs__accent">Programs.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} y={16}>
            <p className="programs__subtitle">
              Choose from language, degree and professional training programs in leading Korean universities through our guidance.
            </p>
          </Reveal>
        </div>

        <div className="programs__grid">
          {PROGRAMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                className="programs__card"
                initial={{ opacity: 0, y: 44, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.12,
                }}
              >
                <div className="programs__media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 24vw"
                    className="programs__img"
                  />
                  <div className="programs__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.9} />
                  </div>
                </div>

                <div className="programs__body">
                  <h3 className="programs__card-title">{item.title}</h3>
                  <p className="programs__card-desc">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <Reveal delay={0.15} y={16} className="programs__cta">
          <Link href="/courses" className="programs__all-btn">
            <span>View All Programmes</span>
            <ArrowRight size={17} className="programs__link-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
