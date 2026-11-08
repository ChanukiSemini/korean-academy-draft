import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { IMG } from "@/lib/site";
import "./OurStory.css";

export default function OurStory() {
  return (
    <section className="section story" aria-labelledby="story-title">
      <div className="container-x story__grid">
        <Reveal className="story__media" x={-30} y={0}>
          <Photo src={IMG.campus} alt="Illustrative Korean campus architecture" sizes="(max-width: 900px) 90vw, 480px" className="story__photo" />
          <p className="story__tag">Dambulla, Sri Lanka</p>
        </Reveal>
        <div className="story__copy">
          <SectionHeading eyebrow="Our Story" title={<span id="story-title">A Local Academy with a Global Outlook.</span>} />
          <Reveal delay={0.15}><p>AS Korean Higher Educational Academy is a Korean language and educational guidance academy based in Dambulla, Sri Lanka, welcoming students from Kekirawa, Kurunegala, Galewela and beyond.</p></Reveal>
          <Reveal delay={0.2}><p>Our focus is Korean language education: helping students build real, practical skills while they explore the educational opportunities that Korea may offer.</p></Reveal>
          <Reveal delay={0.25}><p>We are committed to honest guidance. We explain the options, share what we know, and support each student&rsquo;s decisions without making promises about outcomes.</p></Reveal>
          <Reveal delay={0.3}><p className="story__draft">Founding story: the academy&rsquo;s founding date, founder&rsquo;s message and milestones will be added here once confirmed.</p></Reveal>
        </div>
      </div>
    </section>
  );
}

