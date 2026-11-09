"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { SakuraBranch, StudyKoreaBadge } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./InspirationSection.css";

export default function InspirationSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="insp" aria-labelledby="insp-title">
      <motion.div className="insp__bg" style={{ y }}>
        <Image src={IMG.heroBanner} alt="Scenic South Korea with Namsan Tower and cherry blossoms" fill sizes="100vw" className="insp__img" />
      </motion.div>
      <div className="insp__overlay" aria-hidden="true" />
      <SakuraBranch variant="top-right" />
      <div className="container-x insp__inner">
        <Reveal>
          <p className="eyebrow">YOUR KOREAN FUTURE</p>
        </Reveal>
        <Reveal>
          <h2 id="insp-title" className="insp__title">
            Imagine Where Your <span className="hero-accent">Journey</span> Could Take You.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="insp__text">
            Explore the possibilities of language, education, and new experiences in{" "}
            <strong>South Korea with AS Korean Higher Educational Academy.</strong>
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="insp__actions">
            <Button href="/contact" size="lg">Start Your Journey</Button>
            <StudyKoreaBadge topText="Study in" bottomText="South Korea" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
