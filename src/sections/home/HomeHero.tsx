"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { GraduationCap, MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { StudyKoreaBadge, Petals } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./HomeHero.css";

export default function HomeHero() {
  return (
    <section className="hhero" aria-labelledby="hero-title">
      {/* Scenic Korean Spring & Sakura Hero Artwork */}
      <div className="hhero__bg" aria-hidden="true">
        <Image
          src={IMG.heroBanner}
          alt="Student in South Korea with Namsan Tower, Gyeongbokgung traditional roof, and blooming sakura cherry blossoms"
          fill
          priority
          sizes="100vw"
          className="hhero__bg-img"
        />
        <div className="hhero__bg-glow" />
      </div>

      {/* Floating decorative sakura petals */}
      <Petals className="hhero__floating-petals" />

      <div className="container-x hhero__inner">
        <div className="hhero__copy">
          <motion.h1
            id="hero-title"
            className="hhero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="hhero__line">Your Dream of</span>
            <span className="hhero__line">
              <span className="hhero__accent">Korea</span>{" "}
              Starts Here.
            </span>
          </motion.h1>

          <motion.p
            className="hhero__text"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Learn Korean, explore educational opportunities, and take your first step toward a brighter future in{" "}
            <strong className="hhero__text-strong">South Korea with AS Korean Higher Educational Academy.</strong>
          </motion.p>

          <motion.div
            className="hhero__cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
              <Button href="/courses" size="lg" icon={<GraduationCap size={19} strokeWidth={2} />}>
                Explore Our Courses
              </Button>
                <Button href="/contact" variant="secondary" size="lg" arrow={false} icon={<MessageCircle size={19} strokeWidth={2} />}>
                  Talk to Our Team
                </Button>
              </motion.div>
            </div>

            {/* Right visual zone with the angled white brush-stroke badge */}
            <div className="hhero__visual">
              <motion.div
                className="hhero__badge-wrap"
                initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.75, delay: 0.45 }}
              >
                <StudyKoreaBadge topText="Study in" bottomText="South Korea" />
              </motion.div>
            </div>
        </div>
    </section>
  );
}
