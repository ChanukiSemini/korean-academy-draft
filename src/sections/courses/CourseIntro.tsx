import Link from "next/link";
import { ArrowRight, BookCopy, GraduationCap, Laptop } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import "./CourseIntro.css";

const LEVELS = [
  {
    id: "beginner",
    badge: "Beginner",
    title: "Beginner Korean",
    level: "(Level 1–2)",
    text: "Build a strong foundation in Korean with essential vocabulary, grammar, and everyday expressions.",
    icon: BookCopy,
    tone: "rose",
  },
  {
    id: "intermediate",
    badge: "Intermediate",
    title: "Intermediate Korean",
    level: "(Level 3–4)",
    text: "Improve your communication skills and gain confidence in academic and real-life situations.",
    icon: Laptop,
    tone: "blue",
  },
  {
    id: "advanced",
    badge: "Advanced",
    title: "Advanced Korean",
    level: "(Level 5–6)",
    text: "Achieve fluency and develop the language skills needed for university studies and professional environments.",
    icon: GraduationCap,
    tone: "mint",
  },
] as const;

export default function CourseIntro() {
  return (
    <section className="cintro" aria-labelledby="cintro-title">
      <SakuraBranch variant="top-left" className="cintro__sakura-tl" />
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
              <Reveal key={item.id} delay={i * 0.08} className={`cintro__card cintro__card--${item.tone}`}>
                <div className="cintro__card-top">
                  <span className="cintro__badge">{item.badge}</span>
                  <Icon className="cintro__icon" size={34} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="cintro__card-title">
                  <span>{item.title}</span>
                  <span className="cintro__level">{item.level}</span>
                </h3>
                <p className="cintro__card-text">{item.text}</p>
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
