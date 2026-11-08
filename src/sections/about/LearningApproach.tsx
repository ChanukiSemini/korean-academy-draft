import { Unlock, MessagesSquare, HeartHandshake, Compass } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import "./LearningApproach.css";

const ITEMS = [
  { icon: Unlock, title: "Accessible Learning", text: "A clear, friendly learning experience for everyone, whatever your starting point." },
  { icon: MessagesSquare, title: "Practical Language Skills", text: "A focus on real-life communication and usage, not just memorising rules." },
  { icon: HeartHandshake, title: "Supportive Teaching", text: "Learn with the support of a dedicated teaching team that wants you to succeed." },
  { icon: Compass, title: "Student-Centered Guidance", text: "Guidance based on each student's goals, questions and circumstances." },
];

export default function LearningApproach() {
  return (
    <section className="section approach" aria-labelledby="approach-title">
      <div className="container-x">
        <SectionHeading eyebrow="Our Learning Approach" title={<span id="approach-title">How We Help You Learn.</span>} />
        <ul className="approach__list">
          {ITEMS.map((it, i) => (
            <Reveal as="li" key={it.title} delay={i * 0.07} className="approach__row">
              <span className="approach__n" aria-hidden="true">0{i + 1}</span>
              <it.icon size={28} strokeWidth={1.5} className="approach__icon" aria-hidden="true" />
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

