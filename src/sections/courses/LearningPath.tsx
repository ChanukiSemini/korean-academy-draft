import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { LEARNING_LEVELS } from "@/lib/content";
import "./LearningPath.css";

/** Ascending "staircase" progression from beginner to advanced. */
export default function LearningPath() {
  return (
    <section className="section section--tint lpath" aria-labelledby="lpath-title">
      <div className="lpath__watermark" aria-hidden="true">
        <span>LEARNING</span>
        <span>JOURNEY</span>
      </div>
      <div className="container-x lpath__inner">
        <SectionHeading eyebrow="Learning Journey" title={<span id="lpath-title">Step by Step, From First Words to Fluent Conversation.</span>} />
        <ol className="lpath__steps">
          {LEARNING_LEVELS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.1} className="lpath__step" >
              <span className="lpath__n" style={{ ["--i" as string]: i }}>{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

