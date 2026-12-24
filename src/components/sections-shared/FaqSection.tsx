import type { ReactNode } from "react";
import FAQAccordion from "@/components/ui/FAQAccordion";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { Faq } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import "./FaqSection.css";

type Props = { items: Faq[]; title: ReactNode; eyebrow?: string; text?: string; tint?: boolean };

/** Shared two-column FAQ section used on Home, Courses and Contact. */
export default function FaqSection({ items, title, eyebrow = "FAQ", text = "Can't find what you're looking for? Our team is happy to help.", tint }: Props) {
  return (
    <section className={`section faqs ${tint ? "section--tint" : ""}`} aria-labelledby="faq-title">
      <div className="faqs__kicker" aria-hidden="true">
        <span className="faqs__watermark">{eyebrow}</span>
      </div>
      <div className="container-x faqs__grid">
        <div className="faqs__head">
          <Reveal y={18}>
            <h2 id="faq-title" className="faqs__title">{title}</h2>
          </Reveal>
          {text && (
            <Reveal delay={0.1} y={14}>
              <p className="faqs__text">{text}</p>
            </Reveal>
          )}
          <Reveal delay={0.2}><Button href={whatsappLink("Hello, I have a question about Korean classes.")} variant="secondary">Ask on WhatsApp</Button></Reveal>
        </div>
        <Reveal><FAQAccordion items={items} /></Reveal>
      </div>
    </section>
  );
}
