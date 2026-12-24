import { BookOpen, Laptop, Compass, HeartHandshake } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SakuraBranch, Petals } from "@/components/ui/Decor";
import "./WhyChoose.css";

const ITEMS = [
  { icon: BookOpen, title: "Korean Language Learning", text: "Build a strong foundation in Korean, from Hangul to confident conversation." },
  { icon: Laptop, title: "Online & In-Person Classes", text: "Flexible ways to learn, so you can choose what fits your life." },
  { icon: Compass, title: "Educational Guidance", text: "Clear, honest information about studying in South Korea and the steps involved." },
  { icon: HeartHandshake, title: "Student-Focused Support", text: "A friendly team that listens to your goals and supports you along the way." },
];

export default function WhyChoose() {
  return (
    <section className="section section--tint why" aria-labelledby="why-title">
      <SakuraBranch variant="bottom-left" />
      <Petals className="why__petals" />
      <div className="container-x why__grid">
        <div className="why__head">
          <SectionHeading
            eyebrow="Why Choose ASK Academy?"
            title={
              <span id="why-title">
                More Than Language Learning. A Journey Toward <span className="hero-accent">Opportunity.</span>
              </span>
            }
          />
        </div>
        <ul className="why__list">
          {ITEMS.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 0.08} className={`why__item why__item--${i + 1}`}>
              <span className="why__no" aria-hidden="true">0{i + 1}</span>
              <it.icon className="why__icon" size={30} strokeWidth={1.5} aria-hidden="true" />
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
