import Image from "next/image";
import { ArrowRight, Check, Wallet } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SakuraBranch } from "@/components/ui/Decor";
import IntakesBanner from "@/sections/home/IntakesBanner";
import { whatsappLink } from "@/lib/site";
import "./IntakeRegistration.css";

const STEPS = [
  { num: "01", label: "Contact our academy" },
  { num: "02", label: "Prepare your documents" },
  { num: "03", label: "Complete your registration payment" },
] as const;

const DOCUMENTS = [
  "Passport copy (valid)",
  "Bank statement (as per requirement)",
  "A/L certificate",
  "Passport-size photograph",
  "Academic transcripts (if available)",
  "Other documents as requested",
] as const;

function WhatsAppIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
      <SakuraBranch variant="bottom-right" className="ireg__sakura-br" />
      <div className="ireg__banner-wrap">
        <IntakesBanner />
      </div>

      <div className="container-x ireg__inner">
        <SakuraBranch variant="top-left" className="ireg__sakura-tl" />
        <div className="ireg__watermark" aria-hidden="true">
          <span>APPLY</span>
          <span>NOW</span>
        </div>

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

        <div className="ireg__bento">
          <div className="ireg__left">
            <Reveal className="ireg__row-card">
              <div className="ireg__row-copy">
                <h3 className="ireg__card-title">How to Apply</h3>
                <p className="ireg__card-text">
                  Prepare the required documents and make the initial registration payment.
                </p>
              </div>

              <div className="ireg__steps" aria-label="Application steps">
                {STEPS.map((step) => (
                  <div key={step.num} className="ireg__step-item">
                    <span className="ireg__step-num">{step.num}</span>
                    <span className="ireg__step-label">{step.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="ireg__row-card">
              <div className="ireg__row-copy">
                <h3 className="ireg__card-title">Required Documents</h3>
                <p className="ireg__card-text">
                  Make sure to have the following documents ready.
                </p>
              </div>

              <ul className="ireg__docs">
                {DOCUMENTS.map((doc) => (
                  <li key={doc}>
                    <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="ireg__pay-card">
            <div className="ireg__pay-bg" aria-hidden="true">
              <Image
                src="/images/campus.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="ireg__pay-img"
              />
              <div className="ireg__pay-overlay" />
            </div>

            <div className="ireg__pay-content">
              <div className="ireg__pay-head">
                <Wallet className="ireg__pay-icon" size={30} strokeWidth={1.65} aria-hidden="true" />
                <h3 className="ireg__pay-title">
                  Initial Registration
                  <br />
                  Payment
                </h3>
              </div>

              <p className="ireg__amount">LKR 50,000</p>
              <p className="ireg__card-note">(Non-refundable, to begin the admission process)</p>

              <a
                href={whatsappLink("Hello, I'd like to register for the upcoming 2027 intake and get full details.")}
                target="_blank"
                rel="noopener noreferrer"
                className="ireg__cta"
              >
                <WhatsAppIcon />
                <span>Contact Us for Registration &amp; Full Details</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
