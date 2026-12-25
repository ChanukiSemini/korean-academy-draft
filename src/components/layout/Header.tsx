"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import Button from "@/components/ui/Button";
import "./Header.css";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close drawer and scroll to top on navigation
  useEffect(() => {
    setOpen(false);
    document.body.style.overflow = "";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className={`header is-overlay ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-x header__inner">
          <Logo priority />
          <div className="header__actions">
            <Button href="/contact" variant="secondary" size="sm" arrow={false} className="header__cta">Contact Us</Button>
            <button className="header__burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-nav">
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true">
                <line x1="1" y1="2" x2="27" y2="2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <line x1="1" y1="10" x2="27" y2="10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <line x1="1" y1="18" x2="27" y2="18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={open} onClose={() => setOpen(false)} isActive={isActive} />
    </>
  );
}

