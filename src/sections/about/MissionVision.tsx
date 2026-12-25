"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import "./MissionVision.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const VISION_TEXT =
  "To become a leading Korean language education and higher education guidance institution in Sri Lanka, empowering Sri Lankan students to pursue higher education and career opportunities in South Korea.";

const MISSION_TEXT =
  "Our mission is to provide high-quality Korean language education and reliable higher education guidance, helping students achieve success in their academic and professional futures.";

export default function MissionVision() {
  return (
    <section className="mv" aria-label="Vision and mission">
      <SakuraBranch variant="top-left" className="mv__sakura-tl" />
      <SakuraBranch variant="bottom-right" className="mv__sakura-br" />
      <Petals className="mv__petals" />

      <motion.div
        className="mv__scene"
        aria-hidden="true"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 0.45, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        <Image src="/images/about/namsan-hill.webp" alt="" width={620} height={680} sizes="(max-width: 899px) 200px, 24vw" />
      </motion.div>

      <div className="container-x mv__stack">
        <motion.article
          className="mv__row mv__row--vision"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <div className="mv__kicker mv__kicker--left" aria-hidden="true">
            <span className="mv__watermark">
              <span>OUR</span>
              <span>VISION</span>
            </span>
          </div>

          <div className="mv__content">
            <h2 className="sr-only">Our Vision</h2>
            <p className="mv__text">{VISION_TEXT}</p>
          </div>
        </motion.article>

        <motion.article
          className="mv__row mv__row--mission"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
        >
          <div className="mv__kicker mv__kicker--right" aria-hidden="true">
            <span className="mv__watermark">
              <span>OUR</span>
              <span>MISSION</span>
            </span>
          </div>

          <div className="mv__content">
            <h2 className="sr-only">Our Mission</h2>
            <p className="mv__text">{MISSION_TEXT}</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
