"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
            <div className="dmsg__frame">
              <Image
                src="/images/about/director.jpg"
                alt="Asela Chaminda Adhikari — Director, AS Korean Higher Educational Academy"
                fill
                sizes="(max-width: 879px) 85vw, 370px"
                className="dmsg__photo"
              />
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
              <strong>A warm welcome to AS Korean Higher Educational Academy!</strong>
            </p>

            <p className="dmsg__body">
              Education is the most valuable investment that can transform an individual&rsquo;s future. Guided by this
              belief, AS Korean Higher Educational Academy was established with the purpose of helping students turn
              their academic and professional dreams into reality.
            </p>

            {expanded && (
              <>
                <p className="dmsg__body">
                  Our primary objective is to open doors to new opportunities for students by providing Korean language
                  education, TOPIK examination preparation, and the necessary consultation and guidance to pursue higher
                  education in South Korea.
                </p>
                <p className="dmsg__body">
                  We are continuously committed to identifying the hidden potential within every student, developing
                  their abilities, and equipping them with the knowledge, skills, and proper guidance needed to pursue
                  their future goals with confidence.
                </p>
                <p className="dmsg__body">
                  Our purpose extends beyond simply teaching a language. We aspire to connect students with
                  international educational opportunities, bring new meaning to their lives, and help them build a
                  brighter and more rewarding future.
                </p>
                <p className="dmsg__body">
                  I extend my heartfelt gratitude to everyone who places their trust in us and chooses to join our
                  academy. We are always ready to be a source of strength, support, and guidance throughout your journey
                  towards success.
                </p>
                <p className="dmsg__body">
                  <strong>Your Dream, Our Guidance!</strong>
                  <br />
                  Thank you.
                </p>
              </>
            )}

            <span className="dmsg__rule" aria-hidden="true" />

            <div className="dmsg__author">
              <strong>Asela Chaminda Adhikari</strong>
              <span>Director · AS Korean Higher Educational Academy</span>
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
