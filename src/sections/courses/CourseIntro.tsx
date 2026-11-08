import { Signal, Monitor, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import "./CourseIntro.css";

const PTS = [
  { icon: Signal, title: "Three levels", text: "Beginner, Intermediate and Advanced categories." },
  { icon: Monitor, title: "Online", text: "Learn from home with our online classes." },
  { icon: Users, title: "In person", text: "Join classroom sessions at our Dambulla academy." },
];

export default function CourseIntro() {
  return (
    <section className="section cintro" aria-labelledby="cintro-title">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Choose Your Level" title={<span id="cintro-title">Find the Right Starting Point.</span>} text="Whether you're hearing Hangul for the first time or ready to speak with more confidence, we'll help you find a place to begin. Course categories are proposed and will be confirmed by the academy." />
        <ul className="cintro__pts">
          {PTS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.1} className="cintro__pt">
              <p.icon size={26} strokeWidth={1.5} aria-hidden="true" />
              <div><strong>{p.title}</strong><span>{p.text}</span></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

