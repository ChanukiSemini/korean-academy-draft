"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin, ChevronDown } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import StaggerLines from "@/components/ui/StaggerLines";
import { Petals, Rings, KoreanWord } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./HomeHero.css";

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yArch = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const yStudent = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const yPetals = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="hhero" aria-labelledby="hero-title">
      <Rings className="hhero__rings" />
      <div className="container-x hhero__grid">
        <div className="hhero__copy">
          <motion.p className="eyebrow hhero__eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            Welcome to AS Korean Higher Educational Academy
          </motion.p>
          <h1 id="hero-title" className="hhero__title">
            <StaggerLines
              lines={["Your Dream of", "Korea", "Starts Here."]}
              renderLine={(l) => (l === "Korea" ? <span className="hhero__accent">Korea<svg viewBox="0 0 300 18" aria-hidden="true" preserveAspectRatio="none"><motion.path d="M4 12 C70 2 160 2 296 10" fill="none" stroke="#d92d3a" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.9 }} /></svg></span> : l)}
            />
          </h1>
          <motion.p className="hhero__text" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55 }}>
            Learn Korean, explore educational opportunities, and take your first step toward a brighter future in South Korea with AS Korean Higher Educational Academy.
          </motion.p>
          <motion.div className="hhero__cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}>
            <Button href="/courses" size="lg">Explore Our Courses</Button>
            <Button href="/contact" variant="secondary" size="lg" arrow={false}>Talk to Our Team</Button>
          </motion.div>
        </div>

        <div className="hhero__art" aria-hidden="false">
          <KoreanWord className="hhero__kr">한국</KoreanWord>
          <motion.div className="hhero__arch" style={{ y: yArch }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }}>
            <Photo src={IMG.campus} alt="Illustrative Korean university campus with traditional architecture and cherry blossoms" sizes="(max-width: 960px) 90vw, 560px" priority position="50% 60%" rounded={false} />
          </motion.div>
          <motion.div className="hhero__student" style={{ y: yStudent }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.6 }}>
            <Photo src={IMG.student} alt="Illustrative placeholder portrait of a student with a backpack" sizes="220px" priority position="50% 20%" />
          </motion.div>
          <motion.span className="hhero__label" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }}>
            <MapPin size={16} aria-hidden="true" /> Study in South Korea
          </motion.span>
          <motion.div className="hhero__petals" style={{ y: yPetals }}><Petals /></motion.div>
        </div>
      </div>

      <a href="#who-we-are" className="hhero__scroll" aria-label="Scroll to next section">
        <span>Scroll</span>
        <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}

