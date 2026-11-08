import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import StaggerLines from "@/components/ui/StaggerLines";
import { LineWeave, Petals, KoreanWord } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="ahero" aria-labelledby="about-title">
      <KoreanWord className="ahero__kr">배움</KoreanWord>
      <LineWeave className="ahero__weave" />
      <div className="container-x">
        <Breadcrumbs current="About Us" />
        <div className="ahero__top">
          <div>
            <p className="eyebrow">About Our Academy</p>
            <h1 id="about-title" className="ahero__title">
              <StaggerLines lines={["Opening Doors", "Through Korean", "Education."]} />
            </h1>
          </div>
          <Reveal delay={0.4} className="ahero__lead">
            <p>A learning environment that empowers students to learn Korean and explore their educational ambitions, with friendly teaching and honest guidance from our home in Dambulla.</p>
          </Reveal>
        </div>
        <Reveal delay={0.2} y={40} className="ahero__media">
          <Photo src={IMG.classroom} alt="Illustrative Korean classroom at AS Korean Higher Educational Academy" sizes="(max-width: 1200px) 95vw, 1200px" priority rounded={false} className="ahero__photo" />
          <Petals className="ahero__petals" />
        </Reveal>
      </div>
    </section>
  );
}

