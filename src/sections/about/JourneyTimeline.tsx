"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { SakuraBranch } from "@/components/ui/Decor";
import "./JourneyTimeline.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const MILESTONES = [
  {
    num: "01",
    date: "05 February 2025",
    title: "The Beginning – Dambulla",
    text: "Established as a sole proprietorship, providing Korean language education and TOPIK I and TOPIK II examination preparation.",
  },
  {
    num: "02",
    date: "Following Our Establishment",
    title: "International Academic Partnership",
    text: "Entered into a Memorandum of Understanding (MoU) with a Korean higher education institution.",
  },
  {
    num: "03",
    date: "Expanding Student Services",
    title: "Introduction of Student Visa Guidance",
    text: "Began providing student visa guidance and support for students pursuing higher education in South Korea.",
  },
  {
    num: "04",
    date: "01 November 2026",
    title: "Expansion – Kurunegala Branch",
    text: "Officially opened the second branch in Kurunegala, marking the second phase of the academy's expansion.",
  },
  {
    num: "05",
    date: "24 November 2026",
    title: "Official Company Incorporation",
    text: "Registered as AS Korean Higher Education (Pvt) Ltd under the Companies Act of Sri Lanka, marking a new chapter in the institution's growth.",
  },
] as const;

const FLOW_PATH =
  "M 240 160 C 260 230, 820 270, 760 390 C 700 500, 200 470, 240 600 C 280 730, 800 690, 750 820 C 700 940, 220 910, 260 1040";

export default function JourneyTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 72%", "end 78%"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="jtime" aria-labelledby="jtime-title">
      <div className="jtime__bg" aria-hidden="true">
        <Image
          src="/images/about/timeline-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="jtime__bg-img"
        />
      </div>
      <div className="jtime__sticky-decor" aria-hidden="true">
        <div className="jtime__sticky-frame">
          <SakuraBranch variant="top-left" className="jtime__sakura-tl" />
          <SakuraBranch variant="bottom-right" className="jtime__sakura-mr" />
        </div>
      </div>

      <div className="container-x jtime__inner">
        <h2 id="jtime-title" className="sr-only">Our Journey</h2>
        <div className="jtime__watermark" aria-hidden="true">
          <span>OUR</span>
          <span>JOURNEY</span>
        </div>

        <div ref={trackRef} className="jtime__track">
          <svg
            className="jtime__svg"
            viewBox="0 0 1000 1200"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={FLOW_PATH}
              stroke="rgba(37, 99, 235, 0.2)"
              strokeWidth="2.2"
              strokeDasharray="6 9"
              strokeLinecap="round"
            />
            <motion.path
              d={FLOW_PATH}
              stroke="url(#jtime-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="jtime__svg-active"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="jtime-grad" x1="0" y1="0" x2="0" y2="1200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="45%" stopColor="#60a5fa" />
                <stop offset="75%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#d31122" />
              </linearGradient>
            </defs>
          </svg>

          <div className="jtime__mobile-line" aria-hidden="true">
            <motion.div className="jtime__mobile-fill" style={{ scaleY: pathLength }} />
          </div>

          <ol className="jtime__list">
            {MILESTONES.map((item, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              return (
                <li key={item.num} className={`jtime__item jtime__item--${side}`}>
                  <motion.article
                    className="jtime__card"
                    initial={{ opacity: 0, y: 32, x: side === "left" ? -18 : 18 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.75, ease: EASE }}
                  >
                    <span className="jtime__badge" aria-hidden="true">
                      {item.num}
                    </span>
                    <span className="jtime__date">{item.date}</span>
                    <h3 className="jtime__card-title">{item.title}</h3>
                    <p className="jtime__card-text">{item.text}</p>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
