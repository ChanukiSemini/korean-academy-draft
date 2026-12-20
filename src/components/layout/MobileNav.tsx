"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { IMG, NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import "./MobileNav.css";

type Props = { open: boolean; onClose: () => void; isActive: (href: string) => boolean };

/** Full-screen split editorial menu overlay with scroll lock, Escape-to-close, and focus handling. */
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
    <div id="mobile-nav" className={`mnav ${open ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open}>
      <div className="mnav__media" aria-hidden="true">
        <Image src={IMG.campus} alt="" fill sizes="45vw" className="mnav__img" />
        <div className="mnav__fade" />
      </div>

      <div className="mnav__content">
        <div className="mnav__top">
          <button ref={closeRef} className="mnav__close" onClick={onClose} aria-label="Close menu">
            <X size={34} strokeWidth={1.25} />
          </button>
        </div>

        <nav className="mnav__nav" aria-label="Site navigation">
          <ul className="mnav__list">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: open ? `${250 + i * 70}ms` : "0ms" }}>
                <Link
                  href={l.href}
                  onClick={onClose}
                  className={isActive(l.href) ? "is-active" : ""}
                  aria-current={isActive(l.href) ? "page" : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mnav__foot">
          <div className="mnav__icons">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="mnav__icon">
              <MessageCircle size={18} />
            </a>
            <a href={SITE.phoneHref} aria-label="Call us" className="mnav__icon">
              <Phone size={18} />
            </a>
            <a href={`mailto:${SITE.email}`} aria-label="Email us" className="mnav__icon">
              <Mail size={18} />
            </a>
            <Link href="/contact" onClick={onClose} aria-label="Location and contact" className="mnav__icon">
              <MapPin size={18} />
            </Link>
          </div>

          <div className="mnav__contact">
            <a href={`mailto:${SITE.email}`} className="mnav__contact-link">
              <Mail size={15} aria-hidden="true" />
              <span>{SITE.email}</span>
            </a>
            <a href={SITE.phoneHref} className="mnav__contact-link">
              <Phone size={15} aria-hidden="true" />
              <span>{SITE.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
