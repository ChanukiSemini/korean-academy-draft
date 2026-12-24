"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/content";
import "./FAQAccordion.css";

/** Accessible accordion: buttons with aria-expanded/controls, arrow-key navigation, animated height. */
export default function FAQAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  function onKey(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const btns = Array.from(e.currentTarget.closest(".faq")!.querySelectorAll<HTMLButtonElement>(".faq__btn"));
    const go = (n: number) => { e.preventDefault(); btns[(n + btns.length) % btns.length].focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    if (e.key === "ArrowUp") go(i - 1);
    if (e.key === "Home") go(0);
    if (e.key === "End") go(btns.length - 1);
  }

  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
            <h3 className="faq__q">
              <button
                id={`${base}-b${i}`}
                className="faq__btn"
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span>{item.q}</span>
                <ChevronDown className="faq__icon" size={22} aria-hidden="true" />
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} className="faq__panel">
              <div className="faq__panel-inner"><p>{item.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

