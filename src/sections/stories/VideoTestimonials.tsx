import { Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { VIDEOS } from "@/lib/content";
import "./VideoTestimonials.css";

export default function VideoTestimonials() {
  const items = VIDEOS.length ? VIDEOS.map((v) => ({ ...v, placeholder: false })) : [1, 2, 3].map((n) => ({ title: `Video testimonial ${n}`, url: "", placeholder: true }));
  return (
    <section className="section vt" aria-labelledby="vt-title">
      <div className="container-x">
        <SectionHeading eyebrow="Video Testimonials" title={<span id="vt-title">Hear It from Our Students.</span>} text={VIDEOS.length ? undefined : "Verified student videos will appear here. The cards below are placeholders, not real testimonials."} />
        <ul className="vt__grid">
          {items.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.1}>
              {v.placeholder ? (
                <div className="vt__card is-placeholder">
                  <span className="vt__play"><Play size={22} aria-hidden="true" /></span>
                  <p>{v.title}</p><small>Placeholder · video coming soon</small>
                </div>
              ) : (
                <a className="vt__card" href={v.url} target="_blank" rel="noopener noreferrer">
                  <span className="vt__play"><Play size={22} aria-hidden="true" /></span>
                  <p>{v.title}</p><small>Watch video</small>
                </a>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

