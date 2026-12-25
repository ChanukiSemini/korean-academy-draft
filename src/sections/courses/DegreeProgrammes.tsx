import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Cog, Globe, Leaf, Palette } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import "./DegreeProgrammes.css";

const PROGRAMMES = [
  {
    title: "Engineering",
    tone: "rose",
    icon: Cog,
    image: "/images/degree-engineering.jpg",
    imageAlt: "Engineering degree programmes in South Korea",
    items: [
      "AI Convergence Mechanical Eng.",
      "Smart Automotive & Mechanical Eng.",
      "Secondary Battery Systems",
      "Shipbuilding",
      "Electrical Energy",
    ],
  },
  {
    title: "Natural Science",
    tone: "mint",
    icon: Leaf,
    image: "/images/degree-natural-science.jpg",
    imageAlt: "Natural Science degree programmes in South Korea",
    items: [
      "Culinary Arts",
      "Agri-Food Resources Development",
      "Separate Selection (Global Care)",
    ],
  },
  {
    title: "Humanities & Social Sciences",
    tone: "blue",
    icon: Globe,
    image: "/images/degree-humanities.jpg",
    imageAlt: "Humanities and Social Sciences degree programmes in South Korea",
    items: [
      "Global Tourism",
      "Korean Culture",
      "Global Care (Separate Selection)",
      "K-Beauty (Beauty Major)",
    ],
  },
  {
    title: "Arts & Physical",
    tone: "purple",
    icon: Palette,
    image: "/images/degree-arts.jpg",
    imageAlt: "Arts and Physical degree programmes in South Korea",
    items: [
      "Fashion & Textile Industry",
      "K-Beauty (Beauty Major)",
    ],
  },
] as const;

export default function DegreeProgrammes() {
  return (
    <section className="dprog" aria-labelledby="dprog-title">
      <SakuraBranch variant="bottom-right" className="dprog__sakura-br" />
      <Petals className="dprog__petals" />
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
              A wide range of industry-relevant degree programmes in South Korea, designed to build your global future.
            </p>
          </Reveal>
        </header>

        <div className="dprog__grid">
          {PROGRAMMES.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <Reveal key={prog.title} delay={i * 0.08} className="dprog__card">
                <div className="dprog__media">
                  <Image
                    src={prog.image}
                    alt={prog.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                    className="dprog__img"
                  />
                </div>
                <div className="dprog__body">
                  <Icon className={`dprog__bg-icon dprog__bg-icon--${prog.tone}`} size={112} strokeWidth={1.3} aria-hidden="true" />
                  <div className={`dprog__pill dprog__pill--${prog.tone}`}>
                    <h3>{prog.title}</h3>
                  </div>
                  <ul className="dprog__list">
                    {prog.items.map((item) => (
                      <li key={item}>
                        <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.22} className="dprog__cta-wrap">
          <Link href="/contact" className="dprog__cta">
            <span>View Full Programme List</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
