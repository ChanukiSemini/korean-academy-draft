"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import "./StoriesComingSoon.css";

type BentoItem =
  | {
      type: "video";
      id: string;
      ratio: "portrait" | "landscape" | "square" | "tall";
      title: string;
      url: string;
      src: string;
      pos?: string;
    }
  | {
      type: "photo";
      id: string;
      ratio: "portrait" | "landscape" | "square" | "tall";
      alt: string;
      src: string;
      pos?: string;
    };

const BENTO_ITEMS: BentoItem[] = [
  {
    type: "video",
    id: "nethmi",
    ratio: "portrait",
    title: "Nethmi Saranga's Story",
    url: "https://www.facebook.com/share/v/1E5Ht67t9o/?mibextid=wwXIfr",
    src: "/images/stories/nethmi-saranga-clean.jpg",
    pos: "35% 30%",
  },
  {
    type: "photo",
    id: "kunjang",
    ratio: "square",
    alt: "ASK Academy team and student at Kunjang University College Office of International Affairs",
    src: "/images/stories/kunjang-visit.jpg",
  },
  {
    type: "video",
    id: "reel-1",
    ratio: "landscape",
    title: "Thanushi's Story",
    url: "https://www.facebook.com/share/r/14xwsJ6LKMU/?mibextid=wwXIfr",
    src: "/images/stories/thanushi.jpg",
    pos: "50% 25%",
  },
  {
    type: "photo",
    id: "topik",
    ratio: "tall",
    alt: "ASK Academy team and student at TOPIK IBT examination center in South Korea",
    src: "/images/stories/topik-visit.jpg",
  },
  {
    type: "video",
    id: "reel-2",
    ratio: "square",
    title: "Lakshani's Story",
    url: "https://www.facebook.com/share/r/1CRPAFH8XB/?mibextid=wwXIfr",
    src: "/images/stories/lakshani.jpg",
    pos: "62% 25%",
  },
  {
    type: "photo",
    id: "jeonbuk-mou",
    ratio: "portrait",
    alt: "ASK Academy agreement with Jeonbuk Science College",
    src: "/images/stories/jeonbuk-mou-1.jpg",
  },
  {
    type: "video",
    id: "story-vid",
    ratio: "tall",
    title: "Nethmi's Story",
    url: "https://www.facebook.com/share/v/194yDotDDY/?mibextid=wwXIfr",
    src: "/images/stories/nethmi.jpg",
    pos: "60% 25%",
  },
  {
    type: "photo",
    id: "appointment",
    ratio: "landscape",
    alt: "ASK Academy appointment ceremony at Jeonbuk Science College",
    src: "/images/home/3.jpg",
    pos: "50% 80%",
  },
];

export default function StoriesComingSoon() {
  return (
    <section className="scs" aria-label="Student stories and gallery">
      <div className="scs__watermark" aria-hidden="true">
        <span>SUCCESS</span>
        <span>STORIES</span>
      </div>

      <div className="container-x scs__inner">
        <div className="scs__bento">
          {BENTO_ITEMS.map((item, i) =>
            item.type === "video" ? (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`scs__tile scs__tile--video scs__tile--${item.ratio}`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  priority={i < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="scs__img"
                  style={item.pos ? { objectPosition: item.pos } : undefined}
                />
                <div className="scs__shade" aria-hidden="true" />
                <span className="scs__play" aria-hidden="true">
                  <Play size={22} fill="currentColor" />
                </span>
                <div className="scs__vinfo">
                  <h2>{item.title}</h2>
                  <span className="scs__watch">
                    <span>Watch on Facebook</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ) : (
              <figure key={item.id} className={`scs__tile scs__tile--photo scs__tile--${item.ratio}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={i < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="scs__img"
                  style={item.pos ? { objectPosition: item.pos } : undefined}
                />
              </figure>
            )
          )}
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
