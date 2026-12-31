"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Maximize2, Play, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { SakuraBranch, Petals } from "@/components/ui/Decor";
import { IMG, INTRO_VIDEO } from "@/lib/site";
import "./IntroSection.css";

function getVideoEmbed(url: string) {
  const driveId = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1];
  if (driveId) return { type: "iframe" as const, src: `https://drive.google.com/file/d/${driveId}/preview` };
  const ytId = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1];
  if (ytId) return { type: "iframe" as const, src: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0` };
  return { type: "video" as const, src: url };
}

gsap.registerPlugin(ScrollTrigger);

const HEADING_LINE_1 = "Bridging Dreams and";
const HEADING_LINE_2 = "Opportunities.";
const DESCRIPTION =
  "Korean language education and professional higher education guidance for Sri Lankan students, helping them prepare, plan, and build a successful future in South Korea.";

function SplitText({ text, charClass }: { text: string; charClass: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="intro__word" aria-hidden="true">
          {Array.from(word).map((ch, cIdx) => (
            <span key={cIdx} className={`intro__char ${charClass}`}>
              {ch}
            </span>
          ))}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </>
  );
}

export default function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    if (!section || !copy) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileViewport = window.matchMedia("(max-width: 768px)").matches;
    const navyChars = copy.querySelectorAll<HTMLElement>(".intro__char--navy");
    const redChars = copy.querySelectorAll<HTMLElement>(".intro__char--red");
    const bodyChars = copy.querySelectorAll<HTMLElement>(".intro__char--body");

    if (prefersReduced || isMobileViewport) {
      gsap.set(navyChars, { color: "#071936" });
      gsap.set(redChars, { color: "#d31122" });
      gsap.set(bodyChars, { color: "#4b5c73" });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: copy,
          start: "top 92%",
          end: "top 32%",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      tl.to(navyChars, { color: "#071936", stagger: 0.03, ease: "none" }, 0)
        .to(redChars, { color: "#d31122", stagger: 0.03, ease: "none" }, ">-0.12")
        .to(bodyChars, { color: "#4b5c73", stagger: 0.012, ease: "none" }, ">-0.08");

      if (videoRef.current) {
        const isMobile = window.matchMedia("(max-width: 640px)").matches;
        gsap.fromTo(
          videoRef.current,
          { scale: isMobile ? 0.94 : 0.88, y: isMobile ? 16 : 24 },
          {
            scale: isMobile ? 1 : 1.04,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: videoRef.current,
              start: "top 95%",
              end: "center 55%",
              scrub: 0.6,
              onEnter: () => {
                videoElRef.current?.play().catch(() => {});
              },
              onLeave: () => {
                videoElRef.current?.pause();
              },
              onEnterBack: () => {
                videoElRef.current?.play().catch(() => {});
              },
              onLeaveBack: () => {
                videoElRef.current?.pause();
              },
            },
          }
        );
      }
    }, section);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="who-we-are" className="section intro" aria-labelledby="intro-title">
      <SakuraBranch variant="top-left" className="intro__sakura intro__sakura--tl" />
      <SakuraBranch variant="bottom-right" className="intro__sakura intro__sakura--br" />
      <Petals className="intro__petals intro__petals--left" />
      <Petals className="intro__petals intro__petals--right" />

      <div className="container-x intro__wrap">
        <div ref={copyRef} className="intro__copy">
          <h2 id="intro-title" className="intro__title">
            <span className="sr-only">
              {HEADING_LINE_1} {HEADING_LINE_2}
            </span>
            <span className="intro__line">
              <SplitText text={HEADING_LINE_1} charClass="intro__char--navy" />
            </span>
            <span className="intro__line">
              <SplitText text={HEADING_LINE_2} charClass="intro__char--red" />
            </span>
          </h2>

          <p className="intro__p">
            <span className="sr-only">{DESCRIPTION}</span>
            <SplitText text={DESCRIPTION} charClass="intro__char--body" />
          </p>

          <Reveal delay={0.15} y={16}>
            <Button
              href="/about"
              variant="secondary"
              arrow={false}
              className="intro__btn"
            >
              <span>Discover Our Story</span>
              <ArrowRight size={17} className="intro__btn-icon" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        {INTRO_VIDEO.src && (() => {
          const embed = getVideoEmbed(INTRO_VIDEO.src);
          return (
            <div ref={videoRef} className={`intro__video${expanded ? " is-expanded" : ""}`}>
              {embed.type === "iframe" ? (
                <>
                  <iframe
                    className="intro__player"
                    src={embed.src}
                    title="ASK Academy introduction video"
                    loading="eager"
                    referrerPolicy="no-referrer-when-downgrade"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                  <button
                    type="button"
                    className="intro__video-expand"
                    onClick={() => setExpanded((v) => !v)}
                    aria-label={expanded ? "Exit fullscreen video" : "Maximize video"}
                  >
                    {expanded ? <X size={20} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
                  </button>
                  <div className="intro__video-badge" aria-hidden="true">
                    <Image src={IMG.logo} alt="" width={38} height={38} />
                  </div>
                </>
              ) : !playing ? (
                <button
                  type="button"
                  className="intro__video-cover"
                  onClick={() => setPlaying(true)}
                  aria-label="Play ASK Academy introduction video"
                >
                  <Image
                    src={INTRO_VIDEO.poster}
                    alt="ASK Academy introduction video thumbnail"
                    fill
                    sizes="(max-width: 640px) 94vw, 920px"
                    className="intro__video-poster"
                  />
                  <span className="intro__video-shade" aria-hidden="true" />
                  <span className="intro__video-play" aria-hidden="true">
                    <Play size={28} fill="currentColor" strokeWidth={0} />
                  </span>
                </button>
              ) : (
                <video ref={videoElRef} className="intro__player" src={embed.src} controls autoPlay playsInline>
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          );
        })()}
      </div>

      <div className="intro__kicker" aria-label="Who We Are">
        <span className="intro__watermark">
          <span>WHO</span>
          <span>WE</span>
          <span>ARE</span>
        </span>
      </div>
    </section>
  );
}
