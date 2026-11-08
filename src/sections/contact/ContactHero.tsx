import Breadcrumbs from "@/components/ui/Breadcrumbs";
import StaggerLines from "@/components/ui/StaggerLines";
import Reveal from "@/components/ui/Reveal";
import { Petals, Rings, KoreanWord } from "@/components/ui/Decor";
import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="kh" aria-labelledby="contact-title">
      <Rings className="kh__rings" />
      <KoreanWord className="kh__kr">안녕</KoreanWord>
      <Petals className="kh__petals" />
      <div className="container-x kh__inner">
        <Breadcrumbs current="Contact" />
        <p className="eyebrow">Get in Touch</p>
        <h1 id="contact-title" className="kh__title"><StaggerLines lines={["Let's Talk About", "Your Future."]} /></h1>
        <Reveal delay={0.4}><p className="kh__text">Have questions about Korean language classes or educational opportunities? Our team is here to help you get started.</p></Reveal>
      </div>
    </section>
  );
}

