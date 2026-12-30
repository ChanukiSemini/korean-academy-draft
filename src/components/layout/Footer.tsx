import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, PHONE_CONTACTS, SITE, whatsappLink } from "@/lib/site";
import "./Footer.css";

const SERVICES = [
  { label: "University Consultation", href: "/contact" },
  { label: "Korean Language Classes", href: "/courses" },
  { label: "TOPIK Preparation", href: "/courses" },
  { label: "Student Visa Guidance", href: "/contact" },
  { label: "Interview Preparation", href: "/contact" },
  { label: "Financial Documentation Guidance", href: "/contact" },
] as const;

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

export default function Footer() {
  const socials = SITE.social.filter((s) => s.href);
  return (
    <footer className="footer">
      <Image src="/images/Footer/footer-bg.png" alt="" fill sizes="100vw" className="footer__bg" />

      <div className="container-x footer__hero">
        <h2 className="footer__tagline">Your Gateway to Higher Education in South Korea.</h2>
      </div>

      <div className="container-x footer__grid">
        <div className="footer__brand">
          <Logo variant="dark" />
          <p>Empowering Sri Lankan students to pursue higher education in South Korea through quality Korean language education, TOPIK preparation, university consultation, and professional student guidance.</p>
          <div className="footer__social">
            {socials.length ? (
              socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={s.label === "Facebook" ? "footer__social-icon" : undefined}
                >
                  {s.label === "Facebook" ? <FacebookIcon /> : s.label}
                </a>
              ))
            ) : (
              <span className="footer__soon">Social links coming soon</span>
            )}
          </div>
        </div>

        <nav aria-label="Quick links" className="footer__col">
          <h3 className="footer__h">Quick Links</h3>
          <ul>{NAV_LINKS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>

        <nav aria-label="Our services" className="footer__col">
          <h3 className="footer__h">Our Services</h3>
          <ul>
            {SERVICES.map((s) => <li key={s.label}><Link href={s.href}>{s.label}</Link></li>)}
          </ul>
        </nav>

        <div className="footer__col footer__col--contact">
          <h3 className="footer__h">Contact</h3>
          <ul className="footer__contact">
            {PHONE_CONTACTS.map((c) => (
              <li key={c.whatsapp}>
                <Phone size={16} aria-hidden="true" />
                <a href={whatsappLink(`Hello ${c.person}, I would like to know more about ASK Academy.`, c.whatsapp)} target="_blank" rel="noopener noreferrer">
                  {c.phone} <small>({c.person})</small>
                </a>
              </li>
            ))}
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><MapPin size={16} aria-hidden="true" /><span>Kurunegala, Sri Lanka<br /><small>Also serving Dambulla, Kekirawa, Galewela</small></span></li>
            <li>
              <Clock size={16} aria-hidden="true" />
              <span>
                Tue – Sat: 8 AM – 2 PM<br />
                Sun: 8 AM – 12 PM<br />
                Monday: Closed
              </span>
            </li>
            <li><a className="footer__wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
