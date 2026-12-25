"use client";

import Image from "next/image";
import { motion } from "motion/react";
import AboutHeading from "./AboutHeading";
import { IMG } from "@/lib/site";
import "./Partners.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Partners() {
  return (
    <section className="apart" aria-labelledby="apart-title">
      <AboutHeading
        id="apart-title"
        className="apart__copy"
        eyebrow="Our Partners"
        lines={["Working with", <>Reputed <span className="ah__accent">Korean Universities.</span></>]}
        text="We collaborate with leading universities in South Korea to offer a wide range of degree programmes and real opportunities for our students."
      />
      <motion.div
        className="apart__media"
        initial={{ opacity: 0, x: 120 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <div className="apart__slant">
          <div className="apart__unslant">
            <Image
              src={IMG.campus}
              alt="Korean university campus building with students and cherry blossoms"
              fill
              sizes="(max-width: 899px) 100vw, 58vw"
              className="apart__img"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
