import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { SakuraBranch, Petals, StudyKoreaBadge, KoreanWord } from "@/components/ui/Decor";
import { IMG, whatsappLink } from "@/lib/site";
import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="kh" aria-labelledby="contact-title">
      <div className="kh__bg" aria-hidden="true">
        <Image src={IMG.heroBanner} alt="" fill priority sizes="100vw" className="kh__bg-img" />
        <div className="kh__bg-overlay" />
      </div>
      <SakuraBranch variant="top-right" />
      <SakuraBranch variant="bottom-left" />
      <KoreanWord className="kh__kr">안녕</KoreanWord>
      <Petals className="kh__petals" />

      <div className="container-x kh__grid">
        <div className="kh__inner">
          <Breadcrumbs current="Contact" />
          <p className="eyebrow">GET IN TOUCH WITH US</p>
          <h1 id="contact-title" className="kh__title">
            Let&rsquo;s Talk About Your <span className="hero-accent">Korea</span> Dream.
          </h1>
          <Reveal delay={0.2}>
            <p className="kh__text">
              Have questions about Korean language classes or educational opportunities in{" "}
              <strong>South Korea with AS Korean Higher Educational Academy?</strong> Our friendly team in Dambulla is ready to help you get started.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="kh__actions">
              <Button href="#enquiry-form" size="lg">Send an Enquiry</Button>
              <Button href={whatsappLink()} variant="secondary" size="lg" arrow={false}>Chat on WhatsApp</Button>
            </div>
          </Reveal>
        </div>

        <div className="kh__side">
          <StudyKoreaBadge topText="Study in" bottomText="South Korea" />
        </div>
      </div>
    </section>
  );
}
