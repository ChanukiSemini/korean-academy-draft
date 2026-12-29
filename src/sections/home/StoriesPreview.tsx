import Image from "next/image";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import "./StoriesPreview.css";

export default function StoriesPreview() {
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
            <Link href="/success-stories" className="sp__card-link">
              <Photo
                src="/images/stories/kunjang-visit.jpg"
                alt="ASK Academy team and student at Kunjang University College Office of International Affairs"
                sizes="(max-width: 900px) 100vw, 60vw"
              />
            </Link>
          </Reveal>

          <Reveal className="sp__small photo-hover sp__a" delay={0.1}>
            <Link href="/success-stories" className="sp__card-link">
              <Photo
                src="/images/stories/jeonbuk-mou-1.jpg"
                alt="ASK Academy agreement with Jeonbuk Science College"
                sizes="(max-width: 900px) 50vw, 30vw"
              />
            </Link>
          </Reveal>

          <Reveal className="sp__small photo-hover sp__b" delay={0.2}>
            <Link href="/success-stories" className="sp__card-link">
              <Photo
                src="/images/home/3.jpg"
                alt="ASK Academy student journey highlight in South Korea"
                sizes="(max-width: 900px) 50vw, 30vw"
                position="50% 82%"
              />
            </Link>
          </Reveal>
        </div>

        <div className="sp__cta">
          <Reveal delay={0.1}><Button href="/success-stories">Explore Success Stories</Button></Reveal>
        </div>
      </div>
    </section>
  );
}
