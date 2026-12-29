"use client";

import Image from "next/image";
import { motion } from "motion/react";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="ahero" aria-labelledby="about-title">
      <Image
        src="/images/about/hero-bg.jpg"
        alt="Traditional Korean palace roof, Namsan Seoul Tower, and blooming cherry blossoms"
        fill
        priority
        sizes="100vw"
        className="ahero__img"
      />
      <div className="ahero__veil" aria-hidden="true" />

      <div className="container-x ahero__inner">
        <div className="ahero__copy">
          <motion.h1
            id="about-title"
            className="ahero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <span>Opening Doors to</span>
            <span>Higher Education in</span>
            <span>
              <span className="ahero__accent">South Korea.</span>
            </span>
          </motion.h1>

          <motion.p
            className="ahero__text"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
          >
            <strong>
              AS Korean Higher Education <span className="punct">(</span>Pvt<span className="punct">)</span> Ltd
            </strong>{" "}
            is a registered Sri Lankan education partner dedicated to helping Sri Lankan students achieve their dreams of
            studying, exploring, and building a successful future in South Korea.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
