"use client";

import { motion } from "motion/react";
import { Search, BookOpen, Map, Backpack } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { JOURNEY_STEPS } from "@/lib/content";
import "./JourneySection.css";

const ICONS = [Search, BookOpen, Map, Backpack];

export default function JourneySection() {
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Your Journey to Korea" title={<span id="journey-title">From Your First Korean Lesson to Your Next Big Opportunity.</span>} />
        <ol className="journey__list">
          <span className="journey__track journey__track--h" aria-hidden="true">
            <motion.span className="journey__fill journey__fill--h" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-120px" }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
          </span>
          <span className="journey__track journey__track--v" aria-hidden="true">
            <motion.span className="journey__fill journey__fill--v" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: "-120px" }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
          </span>
          {JOURNEY_STEPS.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={s.n} delay={i * 0.15} className="journey__step">
                <span className="journey__dot"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <span className="journey__n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
        <p className="journey__note">Every student&rsquo;s path is different. We offer guidance and information, but cannot guarantee admission, visas, scholarships or jobs.</p>
      </div>
    </section>
  );
}

