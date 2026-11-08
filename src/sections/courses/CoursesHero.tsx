import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import StaggerLines from "@/components/ui/StaggerLines";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { IMG } from "@/lib/site";
import "./CoursesHero.css";

export default function CoursesHero() {
  return (
    <section className="chero" aria-labelledby="courses-title">
      <Image src={IMG.classroom} alt="Illustrative Korean language classroom" fill priority sizes="100vw" className="chero__img" />
      <div className="chero__overlay" aria-hidden="true" />
      <div className="container-x chero__inner">
        <Breadcrumbs current="Courses" light />
        <p className="eyebrow chero__eyebrow">Our Courses</p>
        <h1 id="courses-title" className="chero__title">
          <StaggerLines lines={["Learn the Language.", "Explore New", "Possibilities."]} />
        </h1>
        <Reveal delay={0.5}><p className="chero__text">Discover Korean language learning opportunities designed to help you build confidence and move toward your goals.</p></Reveal>
        <Reveal delay={0.65}><div className="chero__actions"><Button href="#categories" size="lg">See the Courses</Button><Button href="/contact" variant="ghost-light" size="lg" arrow={false}>Enquire Now</Button></div></Reveal>
      </div>
    </section>
  );
}

