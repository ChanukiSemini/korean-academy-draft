"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, MessageCircle, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import "./MobileNav.css";

type Props = { open: boolean; onClose: () => void; isActive: (href: string) => boolean };

/** Right-hand slide-in drawer with scroll lock, Escape-to-close and focus handling. */
export default function MobileNav({ open, onClose, isActive }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  return (
    <div className={`mnav ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="mnav__scrim" onClick={onClose} />
      <aside id="mobile-nav" className="mnav__panel" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="mnav__top">
          <span className="mnav__title">Menu</span>
          <button ref={closeRef} className="mnav__close" onClick={onClose} aria-label="Close menu"><X size={22} /></button>
        </div>
        <nav aria-label="Mobile">
          <ul className="mnav__list">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}>
                <Link href={l.href} onClick={onClose} className={isActive(l.href) ? "is-active" : ""} aria-current={isActive(l.href) ? "page" : undefined}>
                  <span className="mnav__n">0{i + 1}</span>{l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mnav__foot">
          <Button href="/contact" onClick={onClose} className="mnav__btn">Enquire Now</Button>
          <Button href={whatsappLink()} variant="secondary" arrow={false} icon={<MessageCircle size={18} />} className="mnav__btn">Chat on WhatsApp</Button>
          <a href={SITE.phoneHref} className="mnav__phone"><Phone size={16} /> {SITE.phone}</a>
        </div>
      </aside>
    </div>
  );
}

