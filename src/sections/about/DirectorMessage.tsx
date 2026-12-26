"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, User } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import "./DirectorMessage.css";

export default function DirectorMessage() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="dmsg" aria-labelledby="dmsg-title">
      <Image
        src="/images/about/director-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="dmsg__bg"
      />
      <div className="dmsg__shade" aria-hidden="true" />

      {/* Top wave blend matching about-flow */}
      <svg className="dmsg__wave dmsg__wave--top" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H1440 V26 C1120 74 820 4 460 44 C260 66 110 42 0 22 Z" fill="#edf5ff" />
      </svg>

      <div className="dmsg__watermark" aria-hidden="true">
        <span>DIRECTOR&rsquo;S</span>
        <span>MESSAGE</span>
      </div>

      <div className="container-x dmsg__inner">
        <div className="dmsg__grid">
          <Reveal className="dmsg__media" x={-24} y={0}>
            <div className="dmsg__placeholder" role="img" aria-label="Director photo placeholder">
              <User size={46} strokeWidth={1.4} aria-hidden="true" />
              <span>Director Photo</span>
              <small>Image will be added here</small>
            </div>
          </Reveal>

          <Reveal className="dmsg__copy" delay={0.12}>
            <p className="dmsg__kicker">
              <span>A MESSAGE FROM OUR DIRECTOR</span>
              <span className="dmsg__kicker-line" aria-hidden="true" />
            </p>

            <div className="dmsg__quote-wrap">
              <span className="dmsg__quote-mark" aria-hidden="true">&ldquo;</span>
              <h2 id="dmsg-title" className="dmsg__quote">
                <span>Your Dream,</span>
                <span className="dmsg__accent">Our Guidance.&rdquo;</span>
              </h2>
            </div>

            <p className="dmsg__body">
              Education is a valuable investment that can transform a person&rsquo;s future. At AS Korean Academy, we
              are committed to being a reliable partner for Sri Lankan students who aspire to study, explore, and build
              successful careers in South Korea.
            </p>

            {expanded && (
              <p className="dmsg__body">
                Whether you are taking your very first Korean language lesson or preparing your university and student
                visa documents, our team provides honest advice, quality Korean language education, and continuous
                support at every step of your journey.
              </p>
            )}

            <span className="dmsg__rule" aria-hidden="true" />

            <div className="dmsg__author">
              <strong>Asela Chaminda Adhikari</strong>
              <span>Director</span>
            </div>

            <button
              type="button"
              className="dmsg__btn"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              <span>{expanded ? "Show Less" : "Read Full Message"}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>

      {/* Bottom white wave blend */}
      <svg className="dmsg__wave dmsg__wave--bottom" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 H1440 V42 C1140 6 820 68 480 34 C250 12 100 32 0 46 Z" fill="#ffffff" />
      </svg>
    </section>
  );
}
