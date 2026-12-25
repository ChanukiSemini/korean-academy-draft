import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import IntakesBanner from "@/sections/home/IntakesBanner";
import { whatsappLink } from "@/lib/site";
import "./IntakeRegistration.css";

const DOCUMENTS = [
  "Passport copy (valid)",
  "A/L certificate",
  "Academic transcripts (if available)",
  "Bank statement (as per requirement)",
  "Passport-size photograph",
  "Other documents as requested",
] as const;

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C6.75 2.5 2.5 6.45 2.5 11.32C2.5 13.48 3.34 15.46 4.74 17.01L3.4 21.15L7.79 19.78C9.08 20.34 10.5 20.65 12 20.65C17.25 20.65 21.5 16.7 21.5 11.83C21.5 6.95 17.25 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="2"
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

export default function IntakeRegistration() {
  return (
    <section className="ireg" aria-labelledby="ireg-title">
      <div className="ireg__watermark" aria-hidden="true">
        <span>STUDENT</span>
        <span>REGISTRATION</span>
      </div>

      <div className="ireg__banner-wrap">
        <IntakesBanner />
      </div>

      <div className="container-x ireg__inner">

        <header className="ireg__head">
          <Reveal>
            <h2 id="ireg-title" className="ireg__title">
              Apply &amp; Register for <span className="ireg__accent">Your Programme.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="ireg__sub">
              Follow the simple steps below to complete your registration for the upcoming intake.
            </p>
          </Reveal>
        </header>

        <div className="ireg__grid">
          <Reveal className="ireg__card ireg__card--blue">
            <h3 className="ireg__card-title">How to Apply</h3>
            <p className="ireg__card-text">
              Prepare the required documents and make the initial registration payment to begin your application.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="ireg__card ireg__card--white">
            <h3 className="ireg__card-title">Required Documents</h3>
            <ul className="ireg__docs">
              {DOCUMENTS.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16} className="ireg__card ireg__card--rose">
            <h3 className="ireg__card-title">Initial Registration Payment</h3>
            <p className="ireg__amount">LKR 50,000</p>
            <p className="ireg__card-note">(Non-refundable, to begin the admission process)</p>
          </Reveal>
        </div>

        <Reveal delay={0.22} className="ireg__cta-wrap">
          <a
            href={whatsappLink("Hello, I'd like to register for the upcoming 2027 intake and get full details.")}
            target="_blank"
            rel="noopener noreferrer"
            className="ireg__cta"
          >
            <WhatsAppIcon />
            <span>Contact Us for Registration &amp; Full Details</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
