import { Phone, Mail, MapPin } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import "./ContactInfo.css";

export default function ContactInfo() {
  return (
    <section className="section ci" aria-label="Contact information">
      <div className="container-x">
        <ul className="ci__grid">
          <Reveal as="li" className="ci__item">
            <Phone size={26} strokeWidth={1.5} aria-hidden="true" />
            <span className="ci__label">Phone</span>
            <a href={SITE.phoneHref} className="ci__value">{SITE.phone}</a>
          </Reveal>
          <Reveal as="li" className="ci__item" delay={0.1}>
            <Mail size={26} strokeWidth={1.5} aria-hidden="true" />
            <span className="ci__label">Email</span>
            <a href={`mailto:${SITE.email}`} className="ci__value ci__email">{SITE.email}</a>
          </Reveal>
          <Reveal as="li" className="ci__item" delay={0.2}>
            <MapPin size={26} strokeWidth={1.5} aria-hidden="true" />
            <span className="ci__label">Main location</span>
            <span className="ci__value">{SITE.mainLocation}</span>
            <span className="ci__sub">Other listed service areas: {SITE.serviceAreas.join(", ")}</span>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

