"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import Button from "@/components/ui/Button";
import { StudyKoreaBadge, Petals } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./HomeHero.css";

function TalkBubblePhoneIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C6.75 2.5 2.5 6.45 2.5 11.32C2.5 13.48 3.34 15.46 4.74 17.01L3.4 21.15L7.79 19.78C9.08 20.34 10.5 20.65 12 20.65C17.25 20.65 21.5 16.7 21.5 11.83C21.5 6.95 17.25 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.3C9.35 7.8 9.05 7.78 8.8 7.78C8.6 7.78 8.35 7.78 8.1 7.78C7.85 7.78 7.45 7.88 7.15 8.2C6.85 8.52 6.1 9.22 6.1 10.65C6.1 12.08 7.15 13.45 7.3 13.65C7.45 13.85 9.32 16.82 12.25 17.95C14.7 18.9 15.2 18.7 15.72 18.62C16.25 18.55 17.42 17.92 17.65 17.25C17.9 16.58 17.9 16 17.82 15.88C17.75 15.75 17.55 15.68 17.25 15.52C16.95 15.38 15.5 14.65 15.22 14.55C14.95 14.45 14.75 14.4 14.55 14.7C14.35 15 13.8 15.65 13.62 15.85C13.45 16.05 13.28 16.08 12.98 15.92C12.68 15.78 11.72 15.45 10.58 14.45C9.7 13.65 9.1 12.68 8.92 12.38C8.75 12.08 8.9 11.92 9.05 11.78C9.18 11.65 9.35 11.42 9.5 11.25C9.65 11.08 9.7 10.95 9.8 10.75C9.9 10.55 9.85 10.38 9.78 10.22C9.7 10.08 9.6 8.3 9.6 8.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
          <motion.p
            className="eyebrow hhero__eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            WELCOME TO AS KOREAN HIGHER EDUCATIONAL ACADEMY
          </motion.p>

          <motion.h1
            id="hero-title"
            className="hhero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="hhero__line">Your Dream of</span>
            <span className="hhero__line">
              <span className="hhero__accent">
                Korea
                <svg viewBox="0 0 300 20" aria-hidden="true" preserveAspectRatio="none">
                  <motion.path
                    d="M3 15 C75 4 190 4 297 12"
                    fill="none"
                    stroke="#d31122"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.85, delay: 0.55 }}
                  />
                </svg>
              </span>{" "}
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
            <Button href="/courses" size="lg" icon={<GraduationCap size={22} strokeWidth={2} />}>
              Explore Our Courses
            </Button>
            <Button href="/contact" variant="secondary" size="lg" arrow={false} icon={<TalkBubblePhoneIcon />}>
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
