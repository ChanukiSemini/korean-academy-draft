"use client";

import Image from "next/image";
import { motion } from "motion/react";
import AboutHeading from "./AboutHeading";
import "./Partners.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Partners() {
  return (
    <section className="apart" aria-labelledby="apart-title">
      <AboutHeading
        id="apart-title"
        className="apart__copy"
        lines={["A Connection Built", <>on <span className="ah__accent">Education.</span></>]}
        text="Jeonbuk Science College — Supporting student recruitment from Sri Lanka through our international education connection. Appointment dated 15 September 2026."
      />
      <motion.div
        className="apart__media"
        initial={{ opacity: 0, x: 120 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <div className="apart__frame">
          <Image
            src="/images/about/jeonbuk-science-college.avif"
            alt="Jeonbuk Science College campus in South Korea"
            width={1200}
            height={750}
            sizes="(max-width: 899px) 100vw, 55vw"
            className="apart__img"
          />
        </div>
      </motion.div>
    </section>
  );
}
