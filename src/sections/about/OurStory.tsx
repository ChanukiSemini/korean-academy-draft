"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Captions, Maximize, Play } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { INTRO_VIDEO } from "@/lib/site";
import "./OurStory.css";

const EASE = [0.22, 1, 0.36, 1] as const;

function youtubeId(url: string) {
  return url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1];
}

function Player({ src }: { src: string }) {
  const id = youtubeId(src);
  if (id) {
    return (
      <iframe
        className="story__player"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title="AS Korean Academy introduction video"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <video className="story__player" src={src} controls autoPlay playsInline>
      Your browser does not support the video tag.
    </video>
  );
}

export default function OurStory() {
  const { src, poster, duration } = INTRO_VIDEO;
  const frame = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    frame.current?.scrollIntoView({ block: "center" });
  };

  return (
    <section className="story" aria-labelledby="story-title">
      <div className="container-x story__grid">
        <motion.div
          ref={frame}
          className="story__frame"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: EASE }}
        >
          {started && src ? (
            <Player src={src} />
          ) : (
            <button
              type="button"
              className="story__cover"
              onClick={play}
              aria-label={`Play our introduction video (${duration})`}
            >
              <Image src={poster} alt="" fill sizes="(max-width: 899px) 100vw, 56vw" className="story__poster" />
              <span className="story__shade" />
              <span className="story__play"><Play size={30} fill="currentColor" strokeWidth={0} /></span>
              <span className="story__bar">
                <Play size={16} fill="currentColor" strokeWidth={0} />
                <span className="story__time">0:00 / {duration}</span>
                <span className="story__track" />
                <Captions size={19} />
                <Maximize size={17} />
              </span>
            </button>
          )}
          <p className="story__notice" role="status">
            {started && !src && <span>Our introduction video is coming soon.</span>}
          </p>
        </motion.div>

        <div className="story__copy">
          <div className="story__kicker" aria-hidden="true">
            <span className="story__watermark">WHO WE ARE</span>
          </div>
          <h2 id="story-title" className="sr-only">Who We Are</h2>
          <Reveal delay={0.15}>
            <p className="story__text">
              ASK Academy was established to bridge the gap between Sri Lankan students and quality higher
              education opportunities in South Korea. We work closely with reputed Korean universities and industry
              partners to provide <span className="story__nowrap">end-to-end</span> guidance, from application to arrival and student life in Korea.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <button type="button" className="story__watch" onClick={play}>
              <span>Watch Our Full Introduction&nbsp; ({duration})</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
