"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Eye } from "lucide-react";
import { TargetArrowIcon } from "./AboutIcons";
import "./MissionVision.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const CARDS = [
  {
    icon: TargetArrowIcon,
    tone: "mission",
    title: "Our Mission",
    text: "To provide reliable guidance, professional support, and global education opportunities for Sri Lankan students in South Korea.",
  },
  {
    icon: Eye,
    tone: "vision",
    title: "Our Vision",
    text: "To be the most trusted and preferred pathway for Korean higher education among Sri Lankan students.",
  },
] as const;

export default function MissionVision() {
  return (
    <section className="mv" aria-label="Mission and vision">
      <motion.div
        className="mv__scene"
        aria-hidden="true"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        <Image src="/images/about/namsan-hill.webp" alt="" width={620} height={680} sizes="(max-width: 899px) 200px, 24vw" />
      </motion.div>

      <div className="container-x mv__grid">
        {CARDS.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: i * 0.14, ease: EASE }}
          >
            <article className={`mv__card mv__card--${card.tone}`}>
              <h2 className="mv__title">
                <card.icon size={36} strokeWidth={1.6} aria-hidden="true" />
                {card.title}
              </h2>
              <p>{card.text}</p>
            </article>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
