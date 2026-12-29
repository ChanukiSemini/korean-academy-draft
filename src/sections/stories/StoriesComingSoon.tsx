"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import "./StoriesComingSoon.css";

const FB_VIDEOS = [
  {
    title: "Student Journey Video",
    subtitle: "Watch our student experience video on Facebook",
    url: "https://www.facebook.com/share/v/1E5Ht67t9o/?mibextid=wwXIfr",
    thumb: "/images/stories/kunjang-visit.jpg",
  },
  {
    title: "Life in South Korea Reel",
    subtitle: "Watch our student reel on Facebook",
    url: "https://www.facebook.com/share/r/14xwsJ6LKMU/?mibextid=wwXIfr",
    thumb: "/images/stories/jeonbuk-mou-1.jpg",
  },
  {
    title: "Campus & Student Moments Reel",
    subtitle: "Watch student highlights on Facebook",
    url: "https://www.facebook.com/share/r/1CRPAFH8XB/?mibextid=wwXIfr",
    thumb: "/images/home/3.jpg",
  },
  {
    title: "ASK Academy Story Video",
    subtitle: "Watch the full story video on Facebook",
    url: "https://www.facebook.com/share/v/194yDotDDY/?mibextid=wwXIfr",
    thumb: "/images/about/academy-office.jpg",
  },
] as const;

export default function StoriesComingSoon() {
  return (
    <section className="scs" aria-labelledby="scs-title">
      <div className="scs__watermark" aria-hidden="true">
        <span>SUCCESS</span>
        <span>STORIES</span>
      </div>

      <div className="container-x scs__inner">
        <motion.h1
          id="scs-title"
          className="scs__title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          Real Students. <span className="scs__accent">Real Journeys.</span>
        </motion.h1>

        <motion.p
          className="scs__text"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          Explore highlights from our students and university visits in South Korea. More student stories are being
          added soon.
        </motion.p>

        <div className="scs__media-grid">
          <figure className="scs__feature">
            <div className="scs__feature-img-wrap">
              <Image
                src="/images/stories/kunjang-visit.jpg"
                alt="ASK Academy team and student at Kunjang University College Office of International Affairs"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 56vw"
                className="scs__img"
              />
            </div>
          </figure>

          <div className="scs__videos">
            {FB_VIDEOS.map((v) => (
              <a
                key={v.url}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="scs__vcard"
              >
                <div className="scs__vthumb">
                  <Image src={v.thumb} alt={v.title} fill sizes="(max-width: 900px) 100vw, 38vw" className="scs__img" />
                  <span className="scs__vplay" aria-hidden="true">
                    <Play size={22} fill="currentColor" />
                  </span>
                </div>
                <div className="scs__vbody">
                  <h2>{v.title}</h2>
                  <p>{v.subtitle}</p>
                  <span className="scs__vlink">
                    <span>Watch on Facebook</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="scs__actions">
          <Link href="/courses" className="scs__btn scs__btn--primary">
            <span>Explore Our Courses</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink("Hello, I'd like to know more about ASK Academy.")}
            target="_blank"
            rel="noopener noreferrer"
            className="scs__btn scs__btn--secondary"
          >
            <span>Talk to Our Team</span>
          </a>
        </div>
      </div>
    </section>
  );
}
