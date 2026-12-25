import { CalendarDays } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site";
import "./Intakes.css";

/**
 * EDITABLE: replace INTAKES with confirmed dates. Leave empty to show the placeholder.
 * Never list past dates as upcoming.
 */
const INTAKES: { course: string; date: string; format: string }[] = [];

export default function Intakes() {
  return (
    <section className="section intakes" aria-labelledby="intakes-title">
      <div className="intakes__watermark" aria-hidden="true">
        <span>UPCOMING</span>
        <span>INTAKES</span>
      </div>
      <div className="container-x intakes__box">
        <Reveal className="intakes__icon"><CalendarDays size={40} strokeWidth={1.3} aria-hidden="true" /></Reveal>
        <div className="intakes__copy">
          <Reveal><p className="eyebrow">Upcoming Intakes</p></Reveal>
          <Reveal delay={0.08}><h2 id="intakes-title">Next Intake Dates Coming Soon.</h2></Reveal>
          {INTAKES.length === 0 ? (
            <Reveal delay={0.14}><p className="intakes__text">New intake dates will be announced here. Ask our team to find out when the next group for your level begins.</p></Reveal>
          ) : (
            <ul className="intakes__list">{INTAKES.map((i) => <li key={i.course + i.date}><strong>{i.course}</strong><span>{i.date} · {i.format}</span></li>)}</ul>
          )}
          <Reveal delay={0.2}><Button href={whatsappLink("Hello, I'd like to ask about the next Korean class intake.")} size="lg">Ask About the Next Intake</Button></Reveal>
        </div>
      </div>
    </section>
  );
}

