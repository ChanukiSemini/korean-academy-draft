import { MessageSquareQuote } from "lucide-react";
import StoryCard from "@/components/cards/StoryCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import "./StudentExperiences.css";

export default function StudentExperiences() {
  return (
    <section className="section section--tint sx" aria-labelledby="sx-title">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Student Experiences" title={<span id="sx-title">In Their Own Words.</span>} />
        {TESTIMONIALS.length ? (
          <div className="sx__grid">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.quote} delay={i * 0.1}>
                <StoryCard variant="quote" title={`"${t.quote}"`} text={t.detail ?? ""} name={t.name} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="sx__empty">
            <MessageSquareQuote size={40} strokeWidth={1.3} aria-hidden="true" />
            <h3>Genuine quotes are on their way.</h3>
            <p>We only publish real words from real students, shared with their permission. We never write reviews on their behalf. If you've studied with us, we'd love to hear from you.</p>
            <Button href={whatsappLink("Hello, I'd like to share my experience with the academy.")} variant="secondary">Share Your Experience</Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}

