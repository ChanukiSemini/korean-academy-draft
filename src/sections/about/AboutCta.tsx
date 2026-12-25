"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import AboutHeading from "./AboutHeading";
import { IMG } from "@/lib/site";
import "./AboutCta.css";

export default function AboutCta() {
  return (
    <section className="acta" aria-labelledby="acta-title">
      <motion.div
        className="container-x acta__box"
        initial={{ opacity: 0, y: 44, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="acta__city" aria-hidden="true">
          <Image src={IMG.skyline} alt="" fill sizes="(max-width: 899px) 130vw, 80vw" className="acta__img" />
        </div>
        <AboutHeading
          id="acta-title"
          className="acta__copy"
          lines={["Start Your Korean Education Journey", <>with <span className="acta__accent">AS Korean Academy.</span></>]}
        />
        <Reveal delay={0.3} className="acta__action">
          <Button href="/contact" variant="light" size="lg" className="acta__btn">Talk to Our Team</Button>
        </Reveal>
      </motion.div>
    </section>
  );
}
