import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { TEAM } from "@/lib/content";
import { IMG } from "@/lib/site";
import "./TeamSection.css";

export default function TeamSection() {
  return (
    <section className="section section--tint team" aria-labelledby="team-title">
      <div className="container-x">
        <SectionHeading eyebrow="Meet Our Team" title={<span id="team-title">The People Behind Your Learning.</span>} text="Instructor and team profiles will be added once the academy confirms names, roles and biographies." />
        <ul className="team__grid">
          {TEAM.map((m, i) => (
            <Reveal as="li" key={i} delay={i * 0.1} className="team__card">
              <div className="team__photo"><Photo src={IMG.person} alt={`Photo placeholder for ${m.role}`} sizes="(max-width: 700px) 90vw, 360px" /></div>
              <h3>{m.name}</h3>
              <p className="team__role">{m.role}</p>
              <p className="team__bio">{m.bio}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
