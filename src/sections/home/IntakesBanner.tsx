import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { SakuraBranch, Petals } from "@/components/ui/Decor";
import "./IntakesBanner.css";

const INTAKES = [
  { month: "June", year: "2027" },
  { month: "September", year: "2027" },
  { month: "December", year: "2027" },
];

function CalendarIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="6.5"
        width="24"
        height="21.5"
        rx="4"
        stroke="#1d4ed8"
        strokeWidth="2.1"
      />
      <path d="M4 13H28" stroke="#1d4ed8" strokeWidth="2.1" />
      <path d="M10.5 3.5V8.5" stroke="#1d4ed8" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M21.5 3.5V8.5" stroke="#1d4ed8" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="10.5" cy="18" r="1.35" fill="#1d4ed8" />
      <circle cx="16" cy="18" r="1.35" fill="#1d4ed8" />
      <circle cx="21.5" cy="18" r="1.7" fill="#d31122" />
      <circle cx="10.5" cy="22.8" r="1.35" fill="#1d4ed8" />
      <circle cx="16" cy="22.8" r="1.35" fill="#1d4ed8" />
      <circle cx="21.5" cy="22.8" r="1.35" fill="#1d4ed8" />
    </svg>
  );
}

export default function IntakesBanner() {
  return (
    <section className="section ibanner" aria-labelledby="ibanner-title">
      <div className="ibanner__container">
        <Reveal y={24}>
          <div className="ibanner__box">
            <div className="ibanner__bg" aria-hidden="true">
              <Image
                src="/images/what-we-do-bg.jpg"
                alt=""
                fill
                sizes="(max-width: 1240px) 95vw, 1240px"
                className="ibanner__bg-img"
              />
              <div className="ibanner__bg-overlay" />
            </div>

            <SakuraBranch variant="top-left" className="ibanner__sakura" />
            <Petals className="ibanner__petals" />

            <div className="ibanner__inner">
              <div className="ibanner__copy">
                <span className="ibanner__lead-icon" aria-hidden="true">
                  <CalendarIcon />
                </span>
                <h2 id="ibanner-title" className="ibanner__title">
                  Upcoming <span className="ibanner__year">2027</span> Intakes
                </h2>
              </div>

              <div className="ibanner__divider" aria-hidden="true" />

              <div className="ibanner__pills">
                {INTAKES.map((intake) => (
                  <Link
                    key={intake.month}
                    href="/contact"
                    className="ibanner__pill"
                    aria-label={`Enquire about ${intake.month} ${intake.year} intake`}
                  >
                    <span className="ibanner__icon">
                      <CalendarIcon />
                    </span>
                    <span className="ibanner__date">
                      <strong>{intake.month}</strong>
                      <span>{intake.year}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
