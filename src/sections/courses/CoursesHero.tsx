import Image from "next/image";
import { GraduationCap } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { SakuraBranch, Petals, StudyKoreaBadge } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./CoursesHero.css";

export default function CoursesHero() {
  return (
    <section className="chero" aria-labelledby="courses-title">
      <div className="chero__bg" aria-hidden="true">
        <Image src={IMG.heroBanner} alt="Korean language learning and study in South Korea" fill priority sizes="100vw" className="chero__img" />
        <div className="chero__overlay" />
      </div>
      <SakuraBranch variant="top-right" />
      <SakuraBranch variant="bottom-left" />
      <Petals className="chero__petals" />

      <div className="container-x chero__grid">
        <div className="chero__inner">
          <Breadcrumbs current="Courses" />
          <p className="eyebrow chero__eyebrow">OUR KOREAN LANGUAGE COURSES</p>
          <h1 id="courses-title" className="chero__title">
            Learn the <span className="hero-accent">Language.</span> Explore New Possibilities.
          </h1>
          <Reveal delay={0.2}>
            <p className="chero__text">
              Discover Korean language learning opportunities designed to help you build confidence and move toward your goals in{" "}
              <strong>South Korea with AS Korean Higher Educational Academy.</strong>
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="chero__actions">
              <Button href="#categories" size="lg" icon={<GraduationCap size={22} />}>See the Courses</Button>
              <Button href="/contact" variant="secondary" size="lg" arrow={false}>Enquire Now</Button>
            </div>
          </Reveal>
        </div>

        <div className="chero__side">
          <StudyKoreaBadge topText="Study in" bottomText="South Korea" />
        </div>
      </div>
    </section>
  );
}
