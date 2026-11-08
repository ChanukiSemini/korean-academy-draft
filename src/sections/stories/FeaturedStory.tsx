import { PlayCircle } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { IMG, whatsappLink } from "@/lib/site";
import "./FeaturedStory.css";

/** EDITABLE: replace this block with a verified student story, photo, name and achievements. */
export default function FeaturedStory() {
  return (
    <section className="section fstory" aria-labelledby="fstory-title">
      <div className="container-x fstory__grid">
        <Reveal className="fstory__media" x={-30} y={0}>
          <Photo src={IMG.student} alt="Placeholder for the featured student photograph" sizes="(max-width: 900px) 90vw, 520px" position="50% 20%" />
          <span className="fstory__tag">Photo placeholder</span>
        </Reveal>
        <div className="fstory__copy">
          <Reveal><p className="eyebrow">Featured Student Journey</p></Reveal>
          <Reveal delay={0.08}><h2 id="fstory-title">Your Featured Story Goes Here.</h2></Reveal>
          <Reveal delay={0.14}>
            <p className="fstory__p">This space is reserved for a real student story: their name (with permission), how they started learning Korean, what they experienced and any achievements the academy has confirmed.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="fstory__slots">
              <li><strong>Student name</strong><span>Add only if verified</span></li>
              <li><strong>Story title</strong><span>A short, honest headline</span></li>
              <li><strong>Achievement details</strong><span>Only when confirmed by the academy</span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.26}>
            <div className="fstory__video"><PlayCircle size={28} aria-hidden="true" /><span>Optional video testimonial: add a verified link here</span></div>
          </Reveal>
          <Reveal delay={0.3}><Button href={whatsappLink("Hello, I'd like to share my story with the academy.")} variant="secondary">Share Your Story</Button></Reveal>
        </div>
      </div>
    </section>
  );
}

