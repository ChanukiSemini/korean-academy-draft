import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { SakuraBranch, Petals, StudyKoreaBadge, KoreanWord } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="ahero" aria-labelledby="about-title">
      <div className="ahero__bg" aria-hidden="true">
        <Image src={IMG.heroBanner} alt="" fill priority sizes="100vw" className="ahero__bg-img" />
        <div className="ahero__bg-overlay" />
      </div>
      <SakuraBranch variant="top-right" className="ahero__sakura-tr" />
      <SakuraBranch variant="bottom-left" className="ahero__sakura-bl" />
      <KoreanWord className="ahero__kr">배움</KoreanWord>

      <div className="container-x ahero__inner">
        <Breadcrumbs current="About Us" />
        <div className="ahero__top">
          <div className="ahero__copy">
            <p className="eyebrow">WELCOME TO OUR ACADEMY</p>
            <h1 id="about-title" className="ahero__title">
              Opening Doors Through <span className="hero-accent">Korean</span> Education.
            </h1>
            <Reveal delay={0.15} className="ahero__lead">
              <p>
                A welcoming learning environment that empowers students to learn Korean and explore their educational ambitions in{" "}
                <strong>South Korea with AS Korean Higher Educational Academy</strong> from our home in Dambulla.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="ahero__actions">
                <Button href="/courses" size="lg">Explore Our Courses</Button>
                <Button href="/contact" variant="secondary" size="lg" arrow={false}>Talk to Our Team</Button>
              </div>
            </Reveal>
          </div>
          <div className="ahero__side">
            <StudyKoreaBadge topText="Learn &" bottomText="Study in Korea" />
          </div>
        </div>
        <Reveal delay={0.2} y={32} className="ahero__media">
          <Photo
            src={IMG.classroom}
            alt="Illustrative Korean classroom at AS Korean Higher Educational Academy"
            sizes="(max-width: 1200px) 95vw, 1200px"
            priority
            rounded={false}
            className="ahero__photo"
          />
          <Petals className="ahero__petals" />
        </Reveal>
      </div>
    </section>
  );
}
