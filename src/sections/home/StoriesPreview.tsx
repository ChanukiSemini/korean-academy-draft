import Image from "next/image";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { GALLERY } from "@/lib/content";
import "./StoriesPreview.css";

export default function StoriesPreview() {
  const [main, a, b] = [GALLERY[0], GALLERY[1], GALLERY[2]];
  return (
    <section className="section sp" aria-labelledby="sp-title">
      <div className="sp__bg" aria-hidden="true">
        <Image
          src="/images/blossom.jpg"
          alt=""
          fill
          sizes="100vw"
          className="sp__bg-img"
        />
        <div className="sp__bg-blend" />
      </div>

      <div className="container-x sp__wrap">
        <div className="sp__head">
          <div className="sp__kicker" aria-hidden="true">
            <span className="sp__watermark">
              <span>SUCCESS</span>
              <span>STORIES</span>
            </span>
          </div>
          <Reveal y={18}>
            <h2 id="sp-title" className="sp__title">
              Real Students. <span className="sp__accent">Real Journeys.</span>
            </h2>
          </Reveal>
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
        <div className="sp__cta">
          <Reveal delay={0.1}><Button href="/success-stories">Explore Success Stories</Button></Reveal>
        </div>
      </div>
    </section>
  );
}

