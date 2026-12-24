"use client";

import Image from "next/image";
import { motion } from "motion/react";
import "./CoursesHero.css";

export default function CoursesHero() {
  return (
    <section className="chero" aria-labelledby="courses-title">
      <Image
        src="/images/courses/hero-bg.png"
        alt="Korean university campus, cherry blossoms, graduation cap and books"
        fill
        priority
        sizes="100vw"
        className="chero__img"
      />
      <div className="chero__veil" aria-hidden="true" />
      <div className="container-x chero__inner">
        <div className="chero__copy">
          <motion.p
            className="eyebrow chero__eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Courses
          </motion.p>
          <motion.h1
            id="courses-title"
            className="chero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <span>Explore Our</span>
            <span className="chero__accent">Academic Programs</span>
          </motion.h1>
          <motion.p
            className="chero__text"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
          >
            A wide range of industry-relevant courses designed for your global future in Korea.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
