"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Cog,
  Cpu,
  FlaskConical,
  Globe,
  Palette,
  Scale,
  Waves,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { IMG } from "@/lib/site";
import "./DegreeProgrammes.css";

const BACHELORS = [
  {
    title: "Engineering",
    tone: "rose",
    image: "/images/courses/engineering-v2.webp",
    imageAlt: "Engineering degree programmes in South Korea",
    items: [
      "Electronic Engineering",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Civil Engineering",
      "Chemical Engineering",
      "Architectural Engineering",
      "Materials Science",
      "Spatial Design Convergence Technology",
    ],
  },
  {
    title: "AI & Advanced Technology",
    tone: "blue",
    image: "/images/courses/ai-tech.jpg",
    imageAlt: "AI and Advanced Technology degree programmes in South Korea",
    items: [
      "Computer Information Engineering",
      "Software Science & Engineering",
      "AI Convergence",
      "Embedded Software",
      "AX Convergence Communication",
      "Smart Ocean Mobility",
      "Smart City",
      "Naval Architecture & Ocean Engineering",
    ],
  },
  {
    title: "Humanities & Content Convergence",
    tone: "purple",
    image: "/images/courses/humanities-v2.webp",
    imageAlt: "Humanities and Content Convergence degree programmes in South Korea",
    items: [
      "Korean Language & Literature",
      "English Language & Literature",
      "Japanese Language & Literature",
      "Chinese Language & Literature",
      "History",
      "Philosophy",
      "Media & Culture",
      "Liberal Studies",
    ],
  },
  {
    title: "Social Sciences",
    tone: "amber",
    image: "/images/courses/social-sciences.webp",
    imageAlt: "Social Sciences degree programmes in South Korea",
    items: [
      "Law & Police Science",
      "Public Administration",
      "Business Administration",
      "International Logistics",
      "International Trade",
      "Accounting",
      "Finance & Real Estate Economics",
      "Venture Startup",
    ],
  },
  {
    title: "Ocean Science",
    tone: "teal",
    image: "/images/courses/ocean-science-v2.webp",
    imageAlt: "Ocean Science degree programmes in South Korea",
    items: [
      "Aquaculture",
      "Marine Biology",
      "Aquatic Life Medicine",
      "Food & Nutrition",
      "Biological Science",
      "Maritime Police",
      "Environmental Engineering",
      "Coastal Construction Engineering",
    ],
  },
  {
    title: "Natural Sciences & Arts",
    tone: "mint",
    image: "/images/courses/natural-sciences-arts-v2.webp",
    imageAlt: "Natural Sciences and Arts degree programmes in South Korea",
    items: [
      "Mathematics",
      "Advanced Science & Technology",
      "Sports Science",
      "Clothing & Textiles",
      "Industrial Design",
      "Fine Arts",
      "Music",
    ],
  },
] as const;

const MASTERS = [
  {
    title: "Master of Engineering (Eng.M.)",
    tone: "rose",
    image: "/images/courses/engineering-v2.webp",
    imageAlt: "Master of Engineering programmes in South Korea",
    items: [
      "Computer & Software Engineering",
      "AI & Data Science",
      "Electronic & Electrical Engineering",
      "Mechanical Engineering",
      "Civil & Environmental Engineering",
      "Architecture",
      "Chemical Engineering",
      "Materials Science",
      "Naval Architecture & Ocean Engineering",
    ],
  },
  {
    title: "Master of Science (M.Sc.)",
    tone: "mint",
    image: "/images/courses/master-science.webp",
    imageAlt: "Master of Science programmes in South Korea",
    items: [
      "Marine Life Science",
      "Aquaculture",
      "Marine Environmental Engineering",
      "Fisheries Science",
      "Physics & Chemistry",
      "Biology",
      "Mathematics & Statistics",
      "Clothing & Textiles",
    ],
  },
  {
    title: "MBA / M.Com",
    tone: "blue",
    image: "/images/courses/master-mba.webp",
    imageAlt: "MBA and M.Com programmes in South Korea",
    items: [
      "Business Administration",
      "International Trade & Commerce",
      "Economics",
      "Accounting",
    ],
  },
  {
    title: "Master of Arts (M.A.)",
    tone: "purple",
    image: "/images/courses/master-arts.webp",
    imageAlt: "Master of Arts programmes in South Korea",
    items: [
      "Korean Language & Literature",
      "English Language & Literature",
      "Media & Communication Studies",
      "Law & Public Administration",
      "Fine Arts & Design",
    ],
  },
] as const;

const ASSOCIATE = [
  {
    title: "Practical & Vocational Tracks (D-2)",
    tone: "rose",
    image: "/images/courses/associate-vocational.webp",
    imageAlt: "Practical and vocational associate degree programmes in South Korea",
    items: [
      "Practical Korean (F-2-R Visa Prep)",
      "Nursing Care Worker (E-7-2 Visa Linkage)",
      "Beauty & Design (K-Beauty & License)",
      "Hotel Culinary, Confectionery & Baking",
      "Broadcasting Entertainment Media",
    ],
  },
  {
    title: "Engineering (Korean Track)",
    tone: "blue",
    image: "/images/courses/engineering-v2.webp",
    imageAlt: "Engineering associate degree programmes in South Korea",
    items: [
      "AI Convergence Mechanical Engineering (Ppuri Program)",
      "Smart Automotive & Mechanical Engineering",
      "Secondary Battery Systems Major",
      "Shipbuilding Major",
      "Electrical Energy Major",
    ],
  },
  {
    title: "Humanities & Social Sciences",
    tone: "purple",
    image: "/images/courses/social-sciences.webp",
    imageAlt: "Humanities and Social Sciences associate degree programmes in South Korea",
    items: [
      "Dept. of Global Care (TOPIK 1)",
      "Global Tourism Major (TOPIK 2)",
      "Korean Culture Major (TOPIK 2)",
      "K-Beauty Major — New (TOPIK 2)",
    ],
  },
  {
    title: "Natural Science & Arts",
    tone: "mint",
    image: "/images/courses/natural-sciences-arts-v2.webp",
    imageAlt: "Natural Science and Arts associate degree programmes in South Korea",
    items: [
      "Dept. of Culinary Art (TOPIK 2)",
      "Dept. of Agri-food Resources Development (TOPIK 3)",
      "Dept. of Fashion & Textile Industry (TOPIK 2)",
    ],
  },
  {
    title: "English Track (IELTS)",
    tone: "amber",
    image: "/images/courses/associate-english-track.webp",
    imageAlt: "English Track IELTS associate degree programmes in South Korea",
    items: [
      "Shipbuilding Major (Engineering)",
      "Global Tourism Major (Humanities & Social Sciences)",
    ],
  },
] as const;

const CARD_ICONS = [Cog, Cpu, Globe, Scale, Waves, Palette, Cog, FlaskConical, Briefcase, BookOpen] as const;

type DegreeTab = "associate" | "bachelors" | "masters";

export default function DegreeProgrammes() {
  const [tab, setTab] = useState<DegreeTab>("associate");
  const trackRef = useRef<HTMLDivElement>(null);
  const list = tab === "associate" ? ASSOCIATE : tab === "bachelors" ? BACHELORS : MASTERS;

  function switchTab(next: DegreeTab) {
    setTab(next);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }

  function scrollByCard(dir: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section className="dprog" aria-labelledby="dprog-title">
      <div className="dprog__watermark" aria-hidden="true">
        <span>DEGREE</span>
        <span>PROGRAMMES</span>
      </div>

      <div className="container-x dprog__inner">
        <header className="dprog__head">
          <Reveal>
            <h2 id="dprog-title" className="dprog__title">
              <span>Explore Our</span>
              <span className="dprog__accent">Degree Programmes.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="dprog__sub">
              A wide range of industry-relevant Associate, Bachelor&rsquo;s, and Master&rsquo;s degree programmes in
              South Korea, designed to build your global future.
            </p>
          </Reveal>

          <div className="dprog__tabs" role="tablist" aria-label="Degree level">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "associate"}
              className={`dprog__tab ${tab === "associate" ? "is-active" : ""}`}
              onClick={() => switchTab("associate")}
            >
              Associate Degrees (D-2)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "bachelors"}
              className={`dprog__tab ${tab === "bachelors" ? "is-active" : ""}`}
              onClick={() => switchTab("bachelors")}
            >
              Bachelor&rsquo;s Degrees
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "masters"}
              className={`dprog__tab ${tab === "masters" ? "is-active" : ""}`}
              onClick={() => switchTab("masters")}
            >
              Master&rsquo;s Degrees
            </button>
          </div>
        </header>

        <div className="dprog__carousel">
          <button
            type="button"
            className="dprog__arrow dprog__arrow--prev"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous programmes"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <div ref={trackRef} className="dprog__track" role="tabpanel">
          {list.map((prog, i) => {
            const WatermarkIcon = CARD_ICONS[(tab === "masters" ? i + 6 : i) % CARD_ICONS.length];
            return (
              <article key={prog.title} className="dprog__card">
                <div className="dprog__media">
                  <Image
                    src={prog.image}
                    alt={prog.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 88vw, (max-width: 1100px) 46vw, 380px"
                    className="dprog__img"
                  />
                </div>
                <div className="dprog__body">
                  <h3 className="dprog__card-title">{prog.title}</h3>
                  <ul className="dprog__list">
                    {prog.items.map((item) => (
                      <li key={item}>
                        <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <WatermarkIcon className="dprog__card-wm" size={96} strokeWidth={1.2} aria-hidden="true" />
                </div>
              </article>
            );
          })}
          </div>

          <button
            type="button"
            className="dprog__arrow dprog__arrow--next"
            onClick={() => scrollByCard(1)}
            aria-label="Next programmes"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <Reveal delay={0.15} className="dprog__cta-wrap">
          <Link href="/contact" className="dprog__cta">
            <span>Enquire About Degree Programmes</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
