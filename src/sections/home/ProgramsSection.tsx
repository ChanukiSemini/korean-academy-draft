"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Award, BookOpen, Briefcase, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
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
  const trackRef = useRef<HTMLDivElement>(null);

  function slide(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".programs__card");
    const step = (card?.offsetWidth ?? el.clientWidth * 0.82) + 16;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section id="our-courses" className="section programs" aria-labelledby="programs-title">
      <div className="programs__kicker" aria-hidden="true">
        <span className="programs__watermark">
          <span>OUR</span>
          <span>COURSES</span>
        </span>
      </div>

      <SakuraBranch variant="top-left" className="programs__sakura-tl" />
      <Petals className="programs__petals" />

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

        <div className="programs__carousel">
          <button
            type="button"
            className="programs__arrow programs__arrow--prev"
            onClick={() => slide(-1)}
            aria-label="Previous program"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div ref={trackRef} className="programs__grid">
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

          <button
            type="button"
            className="programs__arrow programs__arrow--next"
            onClick={() => slide(1)}
            aria-label="Next program"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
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
