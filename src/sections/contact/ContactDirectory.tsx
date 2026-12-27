import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { BRANCHES, PHONE_CONTACTS, SITE, whatsappLink } from "@/lib/site";
import { HoursTable, LocalTime } from "./OfficeClock";
import "./ContactDirectory.css";

const mapsLink = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function ContactDirectory() {
  return (
    <section className="cdir" aria-labelledby="cdir-title">
      <div className="container-x">
        <Reveal>
          <h2 id="cdir-title" className="cdir__title">
            Call Us in <span className="cdir__accent">Sri&nbsp;Lanka or Korea.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="cdir__phones">
            {PHONE_CONTACTS.filter((c) => c.person !== "Mr. Dilan").map((c) => (
              <li key={c.phone}>
                <a href={c.href} className="cdir__phone">
                  <span className="cdir__where">
                    <span className="cdir__country">{c.country}</span>
                    <span className="cdir__time"><LocalTime timeZone={c.timeZone} /> there now</span>
                  </span>
                  <span className="cdir__number">{c.phone}</span>
                  <span className="cdir__person"><Phone size={17} aria-hidden="true" /> Call {c.person}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="cdir__details">
          <div>
            <h3 className="cdir__h">Opening hours</h3>
            <HoursTable />
            <p className="cdir__small">All times are Sri Lanka time.</p>
          </div>

          <div>
            <h3 className="cdir__h">Our branches</h3>
            <ul className="cdir__branches">
              {BRANCHES.map((b) => (
                <li key={b.name}>
                  <h4>{b.name}</h4>
                  <p>{b.address || "Message us and we will send you the address and directions."}</p>
                  <a
                    href={b.address ? mapsLink(b.address) : whatsappLink(`Hello, please send me directions to your ${b.name} branch.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cdir__link"
                  >
                    <MapPin size={17} aria-hidden="true" />
                    {b.address ? "Open in Google Maps" : "Ask for directions"}
                    <span className="sr-only"> ({b.name} branch)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="cdir__h">Write to us</h3>
            <ul className="cdir__write">
              {PHONE_CONTACTS.map((c) => (
                <li key={c.whatsapp}>
                  <a
                    href={whatsappLink(`Hello ${c.person}, I would like to know more about ASK Academy.`, c.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cdir__line"
                  >
                    <span className="cdir__icon cdir__icon--wa"><WhatsAppIcon size={20} /></span>
                    <span><strong>WhatsApp ({c.person})</strong>{c.phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="cdir__line">
                  <span className="cdir__icon"><Mail size={20} aria-hidden="true" /></span>
                  <span><strong>Email</strong>{SITE.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
