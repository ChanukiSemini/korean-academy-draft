import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { GALLERY } from "@/lib/content";
import "./StoriesPreview.css";

export default function StoriesPreview() {
  const [main, a, b] = [GALLERY[0], GALLERY[1], GALLERY[2]];
  return (
    <section className="section section--tint sp" aria-labelledby="sp-title">
      <div className="container-x">
        <div className="sp__head">
          <SectionHeading eyebrow="Student Success Stories" title={<span id="sp-title">Real Students. Real Journeys.</span>} />
          <Reveal><Button href="/success-stories">Explore Success Stories</Button></Reveal>
        </div>
        <div className="sp__grid">
          <Reveal className="sp__main photo-hover">
            <Photo src={main.src} alt={main.alt} sizes="(max-width: 900px) 100vw, 60vw" />
            <p className="sp__cap">{main.caption}</p>
          </Reveal>
          <Reveal className="sp__small photo-hover sp__a" delay={0.1}>
            <Photo src={a.src} alt={a.alt} sizes="(max-width: 900px) 50vw, 30vw" />
            <p className="sp__cap">{a.caption}</p>
          </Reveal>
          <Reveal className="sp__small photo-hover sp__b" delay={0.2}>
            <Photo src={b.src} alt={b.alt} sizes="(max-width: 900px) 50vw, 30vw" />
            <p className="sp__cap">{b.caption}</p>
          </Reveal>
        </div>
        <p className="sp__note">Demonstration images. Genuine student photographs and verified quotes from the academy will replace these.</p>
      </div>
    </section>
  );
}

