"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import "./StoriesComingSoon.css";

export default function StoriesComingSoon() {
  return (
    <section className="scs" aria-labelledby="scs-title">
      <div className="scs__watermark" aria-hidden="true">
        <span>SUCCESS</span>
        <span>STORIES</span>
      </div>

      <div className="container-x scs__inner">
        <motion.div
          className="scs__badge"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Clock size={16} aria-hidden="true" />
          <span>Coming Soon</span>
        </motion.div>

        <motion.h1
          id="scs-title"
          className="scs__title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          Student Success Stories Are <span className="scs__accent">On Their Way.</span>
        </motion.h1>

        <motion.p
          className="scs__text"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          We are gathering genuine student journeys, photographs, and verified experiences from our academy. Check back
          soon to read their stories.
        </motion.p>

        <motion.div
          className="scs__actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
        >
          <Link href="/courses" className="scs__btn scs__btn--primary">
            <span>Explore Our Courses</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink("Hello, I'd like to know more about AS Korean Higher Educational Academy.")}
            target="_blank"
            rel="noopener noreferrer"
            className="scs__btn scs__btn--secondary"
          >
            <span>Talk to Our Team</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
