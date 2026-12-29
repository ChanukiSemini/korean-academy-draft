"use client";

import Image from "next/image";
import { motion } from "motion/react";
import "./StoriesHero.css";

export default function StoriesHero() {
  return (
    <section className="shero" aria-labelledby="stories-title">
      <div className="shero__media" aria-hidden="true">
        <Image
          src="/images/stories/hero-bg-v2.jpg"
          alt="Smiling Sri Lankan students in front of a traditional Korean university campus with cherry blossoms"
          fill
          priority
          sizes="100vw"
          className="shero__img"
        />
      </div>
      <div className="shero__veil" aria-hidden="true" />

      <div className="container-x shero__inner">
        <div className="shero__copy">
          <motion.h1
            id="stories-title"
            className="shero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <span>Real Students. Real Journeys.</span>
            <span>
              Building Futures in <span className="shero__accent">South Korea.</span>
            </span>
          </motion.h1>

          <motion.p
            className="shero__text"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
          >
            Explore authentic student stories, university visits, and milestones from Sri Lankan learners guided by{" "}
            <strong>ASK Academy Pvt(Ltd)</strong>.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
