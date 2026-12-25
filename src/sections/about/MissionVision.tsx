"use client";

import Image from "next/image";
import { motion } from "motion/react";
import "./MissionVision.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const VISION_TEXT =
  "To become a leading Korean language education and higher education guidance institution in Sri Lanka, empowering Sri Lankan students to pursue higher education and career opportunities in South Korea.";

const MISSION_TEXT =
  "Our mission is to provide high-quality Korean language education and reliable higher education guidance, helping students achieve success in their academic and professional futures.";

export default function MissionVision() {
  return (
    <section className="mv" aria-label="Vision and mission">
      <div className="mv__bg" aria-hidden="true">
        <Image
          src="/images/about/vision-mission-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="mv__bg-img"
        />
      </div>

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
