"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { Petals } from "@/components/ui/Decor";
import "./WhatWeDo.css";

function GradCapIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18 8L4.5 14.5L18 21L31.5 14.5L18 8Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 17.5V24.5C10 26.8 13.6 28.5 18 28.5C22.4 28.5 26 26.8 26 24.5V17.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 16V24"
        stroke="#d31122"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="28.5" cy="25.8" r="1.6" fill="#d31122" />
    </svg>
  );
}

function PassportIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect
        x="8"
        y="5"
        width="20"
        height="26"
        rx="3"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <circle cx="18" cy="15.5" r="5.5" stroke="#d31122" strokeWidth="1.9" />
      <ellipse cx="18" cy="15.5" rx="2.4" ry="5.5" stroke="#d31122" strokeWidth="1.7" />
      <path d="M12.7 15.5H23.3" stroke="#d31122" strokeWidth="1.7" />
      <path d="M13.5 25.5H22.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function OpenBookIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18 10.5C15.8 8.7 12.2 8.2 7.5 9.2V26.2C12.2 25.2 15.8 25.7 18 27.5C20.2 25.7 23.8 25.2 28.5 26.2V9.2C23.8 8.2 20.2 8.7 18 10.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 10.5V27.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M7.5 28.2C12.2 27.3 15.8 27.8 18 29.4C20.2 27.8 23.8 27.3 28.5 28.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M18 6.5L6.5 13H29.5L18 6.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="10.4" r="1" fill="currentColor" />
      <path d="M10.5 13.5V25" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M15.5 13.5V25" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M20.5 13.5V25" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M25.5 13.5V25" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <rect
        x="6.5"
        y="25"
        width="23"
        height="3.8"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.1"
      />
    </svg>
  );
}

function InterviewIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="13" cy="18.5" r="3.6" stroke="currentColor" strokeWidth="2.1" />
      <path
        d="M6.5 29.5C6.5 25.8 9.4 23.2 13 23.2C16.6 23.2 19.5 25.8 19.5 29.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M17.5 13C17.5 9.7 20.2 7 23.5 7H25.5C28.8 7 31.5 9.7 31.5 13C31.5 16.3 28.8 19 25.5 19H22.2L18.5 21.5V17.4C17.9 16.1 17.5 14.6 17.5 13Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21.5" cy="13" r="1.2" fill="#d31122" />
      <circle cx="24.5" cy="13" r="1.2" fill="#d31122" />
      <circle cx="27.5" cy="13" r="1.2" fill="#d31122" />
    </svg>
  );
}

function CoinsIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <ellipse cx="22" cy="11.5" rx="6.5" ry="2.8" stroke="#d31122" strokeWidth="2.1" />
      <path
        d="M15.5 11.5V16.2C15.5 17.7 18.4 19 22 19C25.6 19 28.5 17.7 28.5 16.2V11.5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
      <path
        d="M28.5 16.2V21.5C28.5 23 25.6 24.3 22 24.3C21.2 24.3 20.4 24.2 19.7 24"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <ellipse cx="14" cy="21.5" rx="6.5" ry="2.8" stroke="currentColor" strokeWidth="2.1" />
      <path
        d="M7.5 21.5V26.2C7.5 27.7 10.4 29 14 29C17.6 29 20.5 27.7 20.5 26.2V21.5"
        stroke="currentColor"
        strokeWidth="2.1"
      />
    </svg>
  );
}

const SERVICES = [
  {
    icon: GradCapIcon,
    title: "University and Campus Consultation",
  },
  {
    icon: PassportIcon,
    title: "Student Visa Documentation Guidance",
  },
  {
    icon: OpenBookIcon,
    title: "Korean Language Classes",
  },
  {
    icon: BankIcon,
    title: "Bank Statement Guidance",
  },
  {
    icon: InterviewIcon,
    title: "Interview Preparation",
    sub: "(to Korean Campus)",
  },
  {
    icon: CoinsIcon,
    title: "Student Loan Guidance",
  },
];

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="section wwd" aria-labelledby="wwd-title">
      <h2 id="wwd-title" className="sr-only">
        What We Do
      </h2>

      <div className="wwd__bg" aria-hidden="true">
        <Image
          src="/images/what-we-do-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="wwd__bg-img"
        />
        <div className="wwd__bg-blend" />
      </div>

      <Petals className="wwd__petals" />

      <div className="container-x wwd__wrap">
        <div className="wwd__side">
          <div className="wwd__kicker" aria-hidden="true">
            <span className="wwd__watermark">
              <span>WHAT</span>
              <span>WE</span>
              <span>DO</span>
            </span>
          </div>
          <Reveal y={16}>
            <p className="wwd__subtitle">
              Complete guidance and support to help you
              <br />
              study in South Korea with confidence.
            </p>
          </Reveal>
        </div>

        <div className="wwd__grid">
          {SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="wwd__card"
                initial={{ opacity: 0, y: 48, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.14,
                }}
              >
                <div className="wwd__icon" aria-hidden="true">
                  <Icon />
                </div>
                <h3 className="wwd__card-title">{item.title}</h3>
                {item.sub && <span className="wwd__card-sub">{item.sub}</span>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
