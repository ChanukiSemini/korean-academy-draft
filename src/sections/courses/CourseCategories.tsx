import { Check, CalendarClock } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { COURSES } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import "./CourseCategories.css";

export default function CourseCategories() {
  return (
    <section id="categories" className="ccat" aria-label="Course categories">
      <div className="ccat__watermark" aria-hidden="true">
        <span>COURSE</span>
        <span>DETAILS</span>
      </div>
      {COURSES.map((c, i) => (
        <article key={c.slug} id={c.slug} className={`ccat__item ${i % 2 ? "is-flip" : ""} ${i === 1 ? "is-tint" : ""}`}>
          <div className="container-x ccat__grid">
            <Reveal className="ccat__media photo-hover" x={i % 2 ? 30 : -30} y={0}>
              <Photo src={c.image} alt={c.imageAlt} sizes="(max-width: 900px) 95vw, 580px" className="ccat__photo" />
              <span className="ccat__num" aria-hidden="true">{c.number}</span>
            </Reveal>
            <div className="ccat__copy">
              <Reveal><p className="eyebrow">Course {c.number}</p></Reveal>
              <Reveal delay={0.08}><h2>{c.title}</h2></Reveal>
              <Reveal delay={0.14}><p className="ccat__desc">{c.description}</p></Reveal>
              <Reveal delay={0.2}>
                <dl className="ccat__facts">
                  <div><dt>Suitable for</dt><dd>{c.audience}</dd></div>
                  <div>
                    <dt>Learning focus</dt>
                    <dd><ul>{c.focus.map((f) => <li key={f}><Check size={16} aria-hidden="true" />{f}</li>)}</ul></dd>
                  </div>
                  <div><dt>Class format</dt><dd className="ccat__format"><CalendarClock size={16} aria-hidden="true" />{c.format}</dd></div>
                </dl>
              </Reveal>
              <Reveal delay={0.26}><Button href={whatsappLink(`Hello, I'd like to enquire about ${c.title}.`)} size="lg">Enquire About {c.title.split(" ")[0]}</Button></Reveal>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

