"use client";

import { useState } from "react";
import { ArrowUpRight, User } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import "./DirectorMessage.css";

export default function DirectorMessage() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="dmsg" aria-labelledby="dmsg-title">
      <div className="container-x dmsg__inner">
        <header className="dmsg__head">
          <Reveal>
            <h2 id="dmsg-title" className="dmsg__title">DIRECTOR&rsquo;S MESSAGE</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="dmsg__kicker">A MESSAGE FROM OUR DIRECTOR</p>
          </Reveal>
        </header>

        <div className="dmsg__grid">
          <Reveal className="dmsg__media" x={-24} y={0}>
            <div className="dmsg__backdrop" aria-hidden="true" />
            <div className="dmsg__placeholder" role="img" aria-label="Director photo placeholder">
              <User size={44} strokeWidth={1.4} aria-hidden="true" />
              <span>Director Photo</span>
              <small>Image will be added here</small>
            </div>
          </Reveal>

          <Reveal className="dmsg__copy" delay={0.12}>
            <span className="dmsg__quote-mark" aria-hidden="true">&ldquo;</span>
            <h3 className="dmsg__quote">
              &ldquo;Your Dream, <span className="dmsg__accent">Our Guidance.&rdquo;</span>
            </h3>

            <p className="dmsg__lead">
              Education is a valuable investment that can transform a person&rsquo;s future.
            </p>

            <p className="dmsg__body">
              At AS Korean Academy, we are committed to being a reliable partner for Sri Lankan students who aspire to
              study, explore, and build successful careers in South Korea. Our team provides the right guidance, quality
              Korean language education, and continuous support at every step of your journey.
            </p>

            {expanded && (
              <p className="dmsg__body">
                Whether you are taking your very first Korean language lesson or preparing your university and student
                visa documents, we believe in honest advice, personal attention, and walking beside every student and
                family with care and integrity.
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
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
