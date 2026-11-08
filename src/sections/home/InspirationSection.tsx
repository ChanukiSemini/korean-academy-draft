"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { IMG } from "@/lib/site";
import "./InspirationSection.css";

export default function InspirationSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="insp" aria-labelledby="insp-title">
      <motion.div className="insp__bg" style={{ y }}>
        <Image src={IMG.skyline} alt="Illustrative South Korean city skyline at dusk" fill sizes="100vw" className="insp__img" />
      </motion.div>
      <div className="insp__overlay" aria-hidden="true" />
      <div className="container-x insp__inner">
        <Reveal><h2 id="insp-title" className="insp__title">Imagine Where Your Journey Could Take You.</h2></Reveal>
        <Reveal delay={0.1}><p className="insp__text">Explore the possibilities of language, education, and new experiences in South Korea.</p></Reveal>
        <Reveal delay={0.2}><Button href="/contact" variant="light" size="lg">Start Your Journey</Button></Reveal>
      </div>
    </section>
  );
}

