import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { SakuraBranch, Petals, StudyKoreaBadge } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./StoriesHero.css";

export default function StoriesHero() {
  return (
    <section className="shero" aria-labelledby="stories-title">
      <div className="shero__bg" aria-hidden="true">
        <Image src={IMG.heroBanner} alt="" fill priority sizes="100vw" className="shero__bg-img" />
        <div className="shero__bg-overlay" />
      </div>
      <SakuraBranch variant="top-right" />
      <SakuraBranch variant="top-left" />
      <Petals className="shero__petals" />

      <div className="container-x shero__top">
        <Breadcrumbs current="Success Stories" />
        <p className="eyebrow shero__eyebrow">STUDENT SUCCESS STORIES</p>
        <h1 id="stories-title" className="shero__title">
          Every Journey Begins with a <span className="hero-accent">Dream.</span>
        </h1>
        <Reveal delay={0.2}>
          <p className="shero__text">
            Discover the experiences and achievements of students learning Korean and preparing for{" "}
            <strong>South Korea with AS Korean Higher Educational Academy.</strong>
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="shero__actions">
            <Button href="/courses" size="lg">Explore Our Courses</Button>
            <Button href="/contact" variant="secondary" size="lg" arrow={false}>Talk to Our Team</Button>
          </div>
        </Reveal>
        <div className="shero__badge">
          <StudyKoreaBadge topText="Study in" bottomText="South Korea" />
        </div>
      </div>

      <div className="shero__strip" aria-label="Student photograph placeholders">
        <Reveal className="shero__f shero__f--1" y={40}>
          <Photo src={IMG.student} alt="Student portrait" sizes="30vw" priority />
        </Reveal>
        <Reveal className="shero__f shero__f--2" y={55} delay={0.1}>
          <Photo src={IMG.blossom} alt="Korean sakura cherry blossom campus" sizes="40vw" priority />
        </Reveal>
        <Reveal className="shero__f shero__f--3" y={40} delay={0.2}>
          <Photo src={IMG.skyline} alt="South Korea journey" sizes="30vw" />
        </Reveal>
      </div>
    </section>
  );
}
