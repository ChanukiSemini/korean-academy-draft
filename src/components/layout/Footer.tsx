import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import { COURSES } from "@/lib/content";
import "./Footer.css";

export default function Footer() {
  const socials = SITE.social.filter((s) => s.href);
  return (
    <footer className="footer">
      <span className="footer__word korean" aria-hidden="true">KOREA</span>
      <div className="container-x footer__grid">
        <div className="footer__brand">
          <Logo variant="dark" />
          <p>Korean language education and guidance for ambitious students in Dambulla and nearby areas of Sri Lanka, online and in person.</p>
          <div className="footer__social">
            {socials.length ? (
              socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)
            ) : (
              <span className="footer__soon">Social links coming soon</span>
            )}
          </div>
        </div>

        <nav aria-label="Quick links" className="footer__col">
          <h2 className="footer__h">Quick Links</h2>
          <ul>{NAV_LINKS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>

        <nav aria-label="Courses" className="footer__col">
          <h2 className="footer__h">Courses</h2>
          <ul>
            {COURSES.map((c) => <li key={c.slug}><Link href="/courses">{c.title}</Link></li>)}
            <li><Link href="/courses">View All Courses</Link></li>
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__h">Contact</h2>
          <ul className="footer__contact">
            <li><Phone size={16} aria-hidden="true" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><MapPin size={16} aria-hidden="true" /><span>{SITE.mainLocation}<br /><small>Also serving {SITE.serviceAreas.join(", ")}</small></span></li>
            <li><a className="footer__wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x footer__bottom">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Dambulla · Kekirawa · Kurunegala · Galewela</p>
      </div>
    </footer>
  );
}

