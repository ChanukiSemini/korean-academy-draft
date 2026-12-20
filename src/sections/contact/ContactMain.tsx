import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { SITE } from "@/lib/site";
import "./ContactMain.css";

export default function ContactMain() {
  return (
    <section className="cpage" aria-labelledby="contact-title">
      <div className="container-x cpage__wrap">
        <header className="cpage__head">
          <h1 id="contact-title" className="cpage__title">
            Contact <span>Us</span>
          </h1>
          <div className="cpage__bars" aria-hidden="true">
            <span className="cpage__bar-navy" />
            <span className="cpage__bar-red" />
          </div>
          <p className="cpage__sub">
            Get in touch with our team for course information, university consultation, visa guidance, or any other enquiries.
          </p>
        </header>

        <div className="cpage__grid">
          <div className="cpage__right">
            <div className="cpage__info-card">
              <h2 className="cpage__card-h">Contact Information</h2>
              <span className="cpage__card-bar" aria-hidden="true" />

              <div className="cpage__info-list">
                <div className="cpage__info-row">
                  <span className="cpage__info-icon" aria-hidden="true"><Phone size={22} /></span>
                  <div>
                    <h3>Call Us</h3>
                    <p><a href="tel:+821048647352">+82 10 4864 7352</a> <span className="cpage__person">(Mr. Asela)</span></p>
                    <p><a href="tel:+94766791569">+94 76 679 1569</a> <span className="cpage__person">(Ms. Sanjeewani)</span></p>
                  </div>
                </div>

                <div className="cpage__info-row">
                  <span className="cpage__info-icon" aria-hidden="true"><Mail size={22} /></span>
                  <div>
                    <h3>Email Us</h3>
                    <p><a href={`mailto:${SITE.email}`} className="cpage__email">{SITE.email}</a></p>
                  </div>
                </div>

                <div className="cpage__info-row">
                  <span className="cpage__info-icon" aria-hidden="true"><Clock size={22} /></span>
                  <div>
                    <h3>Opening Hours</h3>
                    <dl className="cpage__hours">
                      <div><dt>Tue – Sat</dt><dd>: 8.00 AM – 2.00 PM</dd></div>
                      <div><dt>Sun</dt><dd>: 8.00 AM – 12.00 PM</dd></div>
                      <div><dt>Monday</dt><dd>: Closed</dd></div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="cpage__info-card">
              <h2 className="cpage__card-h">Our Branches</h2>
              <span className="cpage__card-bar" aria-hidden="true" />

              <div className="cpage__branches">
                <div className="cpage__branch">
                  <div className="cpage__branch-h">
                    <MapPin size={18} aria-hidden="true" />
                    <h3>Kurunegala Branch</h3>
                  </div>
                  <p>No. 450/4, LAKWEL Yaththapalawa, Puttakalam Road, Kurunegala.</p>
                </div>

                <div className="cpage__branch">
                  <div className="cpage__branch-h">
                    <MapPin size={18} aria-hidden="true" />
                    <h3>Dambulla Branch</h3>
                  </div>
                  <p>Dambulla, Sri Lanka.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cpage__form-card">
            <h2 className="cpage__card-h">Send Us a Message</h2>
            <span className="cpage__card-bar" aria-hidden="true" />
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
