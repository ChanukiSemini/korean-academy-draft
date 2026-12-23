import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SakuraBranch, Petals } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./IntroSection.css";

export default function IntroSection() {
  return (
    <section id="who-we-are" className="section intro" aria-labelledby="intro-title">
      <SakuraBranch variant="top-right" className="intro__sakura" />
      <div className="container-x intro__grid">
        <div className="intro__copy">
          <SectionHeading
            eyebrow="Who We Are"
            title={
              <span id="intro-title">
                Helping Ambitious Students
                <br />
                Take Their <span className="intro__accent">Next Step.</span>
              </span>
            }
          />
          <Reveal delay={0.2}>
            <p className="intro__p">
              A Korean language education and higher education guidance institute for Sri Lankan students, providing the right knowledge, preparation, and support to study and build a future in South Korea.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button href="/about" variant="secondary" className="intro__btn">Learn More About Us</Button>
          </Reveal>
        </div>
        <Reveal className="intro__media" x={30} y={0}>
          <div className="intro__frame" aria-hidden="true" />
          <Photo src={IMG.classroom} alt="Illustrative Korean language classroom at the academy" sizes="(max-width: 960px) 90vw, 560px" className="intro__photo" />
          <Petals className="intro__petals" />
          <div className="intro__badge">
            <strong>Online</strong> &amp; <strong>In-Person</strong>
            <span>Korean classes</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
