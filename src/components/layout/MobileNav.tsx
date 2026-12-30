"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Phone, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { IMG, NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import "./MobileNav.css";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100072184163691";

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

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
                  onClick={(e) => {
                    document.body.style.overflow = "";
                    onClose();
                    const hashIdx = l.href.indexOf("#");
                    if (hashIdx !== -1 && window.location.pathname === "/") {
                      e.preventDefault();
                      const id = l.href.slice(hashIdx + 1);
                      requestAnimationFrame(() => {
                        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                      });
                    }
                  }}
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
              <WhatsAppIcon size={18} />
            </a>
            <a href={`mailto:${SITE.email}`} aria-label="Email us" className="mnav__icon">
              <Mail size={18} />
            </a>
            <a href={SITE.phoneHref} aria-label="Call us" className="mnav__icon">
              <Phone size={18} />
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit our Facebook page" className="mnav__icon">
              <FacebookIcon />
            </a>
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
