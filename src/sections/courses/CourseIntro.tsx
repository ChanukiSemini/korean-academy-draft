import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import "./CourseIntro.css";

function OpenBookSvg({ className }: { className?: string }) {
  return (
    <svg className={className} width="38" height="38" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18 10.5C15.6 8.4 11.8 7.8 7.5 8.8V24.8C11.8 23.8 15.6 24.4 18 26.5C20.4 24.4 24.2 23.8 28.5 24.8V8.8C24.2 7.8 20.4 8.4 18 10.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 10.5V26.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M7.5 11.5H4.8V27.6C9.8 26.9 14.8 27.6 18 29.5C21.2 27.6 26.2 26.9 31.2 27.6V11.5H28.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GrowthChartSvg({ className }: { className?: string }) {
  return (
    <svg className={className} width="38" height="38" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M5 29.5H31" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <rect x="7" y="21.5" width="5" height="8" rx="1" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
      <rect x="15.5" y="17" width="5" height="12.5" rx="1" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
      <rect x="24" y="13" width="5" height="16.5" rx="1" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
      <path
        d="M7.5 16L14.5 11.5L18.5 13.5L28 6.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 6.5H28V11"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GradCapSvg({ className }: { className?: string }) {
  return (
    <svg className={className} width="38" height="38" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18 7.5L4.5 14L18 20.5L31.5 14L18 7.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 17V24C10 26.5 13.6 28.5 18 28.5C22.4 28.5 26 26.5 26 24V17"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M30 15V23.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="30" cy="25" r="1.4" fill="currentColor" />
    </svg>
  );
}

const LEVELS = [
  {
    id: "beginner",
    title: "Beginner Korean",
    level: "(Level 1–2)",
    text: "Build a strong foundation in Korean with essential vocabulary, grammar, and everyday expressions.",
    icon: OpenBookSvg,
    image: "/images/course-beginner.jpg",
    imageAlt: "Beginner Korean language study materials and classroom",
  },
  {
    id: "intermediate",
    title: "Intermediate Korean",
    level: "(Level 3–4)",
    text: "Improve your communication skills and gain confidence in academic and real-life situations.",
    icon: GrowthChartSvg,
    image: "/images/course-intermediate.jpg",
    imageAlt: "Intermediate Korean language learning in South Korea",
  },
  {
    id: "advanced",
    title: "Advanced Korean",
    level: "(Level 5–6)",
    text: "Achieve fluency and develop the language skills needed for university studies and professional environments.",
    icon: GradCapSvg,
    image: "/images/course-advanced.jpg",
    imageAlt: "Advanced Korean university campus in South Korea",
  },
] as const;

export default function CourseIntro() {
  return (
    <section className="cintro" aria-labelledby="cintro-title">
      <SakuraBranch variant="top-left" className="cintro__sakura-tl" />
      <SakuraBranch variant="bottom-right" className="cintro__sakura-br" />
      <Petals className="cintro__petals" />
      <div className="cintro__watermark" aria-hidden="true">
        <span>OUR</span>
        <span>PROGRAMS</span>
      </div>

      <div className="container-x cintro__inner">
        <header className="cintro__head">
          <Reveal>
            <h2 id="cintro-title" className="cintro__title">
              <span>Learn Korean at</span>
              <span className="cintro__accent">Your Own Pace.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="cintro__sub">
              From beginner to advanced, choose the program that matches your level and achieve your goals in Korea.
            </p>
          </Reveal>
        </header>

        <div className="cintro__grid">
          {LEVELS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={i * 0.08} className="cintro__card">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 859px) 100vw, 33vw"
                  className="cintro__card-img"
                />
                <div className="cintro__card-overlay" aria-hidden="true" />
                <div className="cintro__card-content">
                  <Icon className="cintro__icon" />
                  <h3 className="cintro__card-title">
                    <span>{item.title}</span>
                    <span className="cintro__level">{item.level}</span>
                  </h3>
                  <p className="cintro__card-text">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.22} className="cintro__cta-wrap">
          <Link href="#course-details" className="cintro__cta">
            <span>View Curriculum Details</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
