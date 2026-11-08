"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import Button from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/site";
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

  // close drawer on navigation
  useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container-x header__inner">
        <Logo priority />
        <nav className="header__nav" aria-label="Main">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`header__link ${isActive(l.href) ? "is-active" : ""}`} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          <Button href="/contact" size="sm" className="header__cta">Enquire Now</Button>
          <button className="header__burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-nav">
            <Menu size={24} />
          </button>
        </div>
      </div>
      <MobileNav open={open} onClose={() => setOpen(false)} isActive={isActive} />
    </header>
  );
}

