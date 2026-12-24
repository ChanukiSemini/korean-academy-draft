import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { SITE, whatsappLink } from "@/lib/site";
import "./ContactMain.css";

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C6.75 2.5 2.5 6.45 2.5 11.32C2.5 13.48 3.34 15.46 4.74 17.01L3.4 21.15L7.79 19.78C9.08 20.34 10.5 20.65 12 20.65C17.25 20.65 21.5 16.7 21.5 11.83C21.5 6.95 17.25 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.3C9.35 7.8 9.05 7.78 8.8 7.78C8.6 7.78 8.35 7.78 8.1 7.78C7.85 7.78 7.45 7.88 7.15 8.2C6.85 8.52 6.1 9.22 6.1 10.65C6.1 12.08 7.15 13.45 7.3 13.65C7.45 13.85 9.32 16.82 12.25 17.95C14.7 18.9 15.2 18.7 15.72 18.62C16.25 18.55 17.42 17.92 17.65 17.25C17.9 16.58 17.9 16 17.82 15.88C17.75 15.75 17.55 15.68 17.25 15.52C16.95 15.38 15.5 14.65 15.22 14.55C14.95 14.45 14.75 14.4 14.55 14.7C14.35 15 13.8 15.65 13.62 15.85C13.45 16.05 13.28 16.08 12.98 15.92C12.68 15.78 11.72 15.45 10.58 14.45C9.7 13.65 9.1 12.68 8.92 12.38C8.75 12.08 8.9 11.92 9.05 11.78C9.18 11.65 9.35 11.42 9.5 11.25C9.65 11.08 9.7 10.95 9.8 10.75C9.9 10.55 9.85 10.38 9.78 10.22C9.7 10.08 9.6 8.3 9.6 8.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ContactMain() {
  return (
    <section className="cpage" aria-labelledby="contact-title">
      <div className="cpage__grid-bg" aria-hidden="true" />
      <div className="container-x cpage__wrap">
        <header className="cpage__head">
          <h1 id="contact-title" className="cpage__title">Contact our team</h1>
          <p className="cpage__sub">
            Get in touch with our team for course information, university consultation, visa guidance, or any other enquiries.
          </p>
        </header>

        <div className="cpage__grid">
          <div className="cpage__form">
            <ContactForm />
          </div>

          <aside className="cpage__side" aria-label="Direct contact details">
            <div className="cpage__block">
              <h2 className="cpage__block-title">Chat with us</h2>
              <p className="cpage__block-desc">Speak to our friendly team directly.</p>
              <ul className="cpage__list">
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="cpage__item">
                    <span className="cpage__badge cpage__badge--wa"><WhatsAppIcon /></span>
                    <span className="cpage__item-text">Start a WhatsApp chat</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="cpage__item">
                    <span className="cpage__badge"><Mail size={17} aria-hidden="true" /></span>
                    <span className="cpage__item-text">{SITE.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="cpage__block">
              <h2 className="cpage__block-title">Call us</h2>
              <p className="cpage__block-desc">
                Tue – Sat: 8.00 AM – 2.00 PM<br />
                Sun: 8.00 AM – 12.00 PM · Monday: Closed
              </p>
              <ul className="cpage__list">
                <li>
                  <a href="tel:+821048647352" className="cpage__item">
                    <span className="cpage__badge"><Phone size={17} aria-hidden="true" /></span>
                    <span className="cpage__item-text">+82 10 4864 7352 <small>(Mr. Asela)</small></span>
                  </a>
                </li>
                <li>
                  <a href="tel:+94766791569" className="cpage__item">
                    <span className="cpage__badge"><Phone size={17} aria-hidden="true" /></span>
                    <span className="cpage__item-text">+94 76 679 1569 <small>(Ms. Sanjeewani)</small></span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="cpage__block">
              <h2 className="cpage__block-title">Visit us</h2>
              <p className="cpage__block-desc">Chat to us in person at our branches.</p>
              <ul className="cpage__list">
                <li>
                  <div className="cpage__item cpage__item--static">
                    <span className="cpage__badge cpage__badge--pin"><MapPin size={17} aria-hidden="true" /></span>
                    <span className="cpage__item-text">No. 450/4, LAKWEL Yaththapalawa, Puththalam Road, Kurunegala.</span>
                  </div>
                </li>
                <li>
                  <div className="cpage__item cpage__item--static">
                    <span className="cpage__badge cpage__badge--pin"><MapPin size={17} aria-hidden="true" /></span>
                    <span className="cpage__item-text">Dambulla, Sri Lanka.</span>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
