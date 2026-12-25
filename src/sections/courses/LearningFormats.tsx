import { Laptop, School, Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site";
import "./LearningFormats.css";

const ONLINE = ["Learn from the comfort of your home", "Flexible for students in different towns", "Save travel time and costs"];
const INPERSON = ["Face-to-face support from teachers", "Learn alongside other students", "A focused classroom environment in Dambulla"];

export default function LearningFormats() {
  return (
    <section className="section formats" aria-labelledby="formats-title">
      <div className="formats__watermark" aria-hidden="true">
        <span>LEARNING</span>
        <span>FORMATS</span>
      </div>
      <div className="container-x formats__inner">
        <SectionHeading align="center" eyebrow="Learning Formats" title={<span id="formats-title">Choose How You Learn.</span>} text="Availability of each format is confirmed by our team. Ask us what's currently running." />
        <div className="formats__grid">
          <Reveal className="formats__panel formats__panel--online">
            <Laptop size={36} strokeWidth={1.4} aria-hidden="true" />
            <h3>Learn Online</h3>
            <p>Join Korean classes from wherever you are, a good fit if you live outside Dambulla or prefer studying at home.</p>
            <ul>{ONLINE.map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}</ul>
            <Button href={whatsappLink("Hello, I'd like to ask about online Korean classes.")} variant="light">Ask About Online</Button>
          </Reveal>
          <Reveal className="formats__panel formats__panel--person" delay={0.12}>
            <School size={36} strokeWidth={1.4} aria-hidden="true" />
            <h3>Learn In Person</h3>
            <p>Learn at our academy with direct interaction and a supportive classroom environment.</p>
            <ul>{INPERSON.map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}</ul>
            <Button href={whatsappLink("Hello, I'd like to ask about in-person Korean classes.")} variant="navy">Ask About In-Person</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

