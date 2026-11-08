import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Photo from "@/components/ui/Photo";
import StaggerLines from "@/components/ui/StaggerLines";
import Reveal from "@/components/ui/Reveal";
import { IMG } from "@/lib/site";
import "./StoriesHero.css";

export default function StoriesHero() {
  return (
    <section className="shero" aria-labelledby="stories-title">
      <div className="container-x shero__top">
        <Breadcrumbs current="Success Stories" light />
        <p className="eyebrow shero__eyebrow">Success Stories</p>
        <h1 id="stories-title" className="shero__title">
          <StaggerLines lines={["Every Journey", "Begins with a Dream."]} />
        </h1>
        <Reveal delay={0.4}><p className="shero__text">Discover the experiences and achievements of students connected with our academy.</p></Reveal>
      </div>
      <div className="shero__strip" aria-label="Student photograph placeholders">
        <Reveal className="shero__f shero__f--1" y={50}><Photo src={IMG.student} alt="Placeholder for a student portrait" sizes="30vw" priority /></Reveal>
        <Reveal className="shero__f shero__f--2" y={70} delay={0.1}><Photo src={IMG.blossom} alt="Placeholder for a student group photograph" sizes="40vw" priority /></Reveal>
        <Reveal className="shero__f shero__f--3" y={50} delay={0.2}><Photo src={IMG.skyline} alt="Placeholder for a Korea journey photograph" sizes="30vw" /></Reveal>
      </div>
    </section>
  );
}

