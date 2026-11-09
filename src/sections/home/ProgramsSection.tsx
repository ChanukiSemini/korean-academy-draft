import CourseCard from "@/components/cards/CourseCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { SakuraBranch } from "@/components/ui/Decor";
import { COURSES } from "@/lib/content";
import "./ProgramsSection.css";

export default function ProgramsSection() {
  return (
    <section className="section programs" aria-labelledby="programs-title">
      <SakuraBranch variant="top-right" />
      <div className="container-x" style={{ position: "relative", zIndex: 2 }}>
        <div className="programs__head">
          <SectionHeading
            eyebrow="Korean Learning Programs"
            title={
              <span id="programs-title">
                Find Your Path to <span className="hero-accent">Korean</span> Language Learning.
              </span>
            }
          />
          <Reveal><Button href="/courses" variant="secondary">View All Courses</Button></Reveal>
        </div>
        <div className="programs__grid">
          {COURSES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.1}><CourseCard course={c} index={i} /></Reveal>
          ))}
        </div>
        <p className="programs__note">Course categories shown are proposed and will be confirmed by the academy.</p>
      </div>
    </section>
  );
}
