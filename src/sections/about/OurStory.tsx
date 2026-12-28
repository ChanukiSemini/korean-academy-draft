"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import "./OurStory.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function OurStory() {
  return (
    <section className="story" aria-labelledby="story-title">
      <div className="container-x story__grid">
        <motion.div
          className="story__frame"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <Image
            src="/images/about/academy-office.jpg"
            alt="AS Korean Higher Educational Academy consultation office"
            fill
            sizes="(max-width: 899px) 100vw, 56vw"
            className="story__poster"
          />
        </motion.div>

        <div className="story__copy">
          <div className="story__kicker" aria-hidden="true">
            <span className="story__watermark">WHO WE ARE</span>
          </div>
          <h2 id="story-title" className="sr-only">Who We Are</h2>
          <Reveal delay={0.15}>
            <p className="story__text">
              <strong className="story__highlight">
                AS Korean Higher Education <span className="punct">(</span>Pvt<span className="punct">)</span> Ltd
              </strong>{" "}
              was established to bridge the gap between Sri Lankan students and quality higher education opportunities in
              South Korea. We work closely with reputable Korean universities and industry partners to provide complete guidance, from
              application to arrival and student life in Korea.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
