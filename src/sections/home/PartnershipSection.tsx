import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import "./PartnershipSection.css";

export default function PartnershipSection() {
  return (
    <section className="section partner" aria-labelledby="partner-title">
      <svg
        className="partner__wave partner__wave--top"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,34 C1180,74 920,12 660,36 C400,60 180,58 0,24 Z"
          fill="#ffffff"
        />
      </svg>

      <div className="partner__spotlight" aria-hidden="true" />
      <SakuraBranch variant="top-left" className="partner__sakura-tl" />
      <SakuraBranch variant="bottom-right" className="partner__sakura-br" />
      <Petals className="partner__petals" />

      <div className="partner__kicker" aria-hidden="true">
        <span className="partner__watermark">
          <span>OUR</span>
          <span>PARTNERSHIP</span>
        </span>
      </div>

      <div className="container-x partner__wrap">
        <Reveal y={28} className="partner__plaque-wrap">
          <div className="partner__plaque-glow" aria-hidden="true" />
          <Image
            src="/images/appointment-plaque.png"
            alt="Official Appointment Plaque from Jeonbuk Science University appointing AS Korean Higher Educational Academy as the Sri Lanka-Korea Office"
            width={560}
            height={625}
            sizes="(max-width: 640px) 90vw, 480px"
            className="partner__plaque"
          />
        </Reveal>

        <div className="partner__copy">
          <Reveal delay={0.14} y={18}>
            <h2 id="partner-title" className="partner__title">
              Officially Appointed
              <br />
              <span className="partner__accent">Sri Lanka–Korea Office.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.22} y={16}>
            <p className="partner__text">
              AS Korean Higher Educational Academy has been appointed as the Sri Lanka–Korea Office of Jeonbuk Science University, effective from 15 September 2026, to support the recruitment of talented Sri Lankan students.
            </p>
          </Reveal>
        </div>
      </div>

      <svg
        className="partner__wave partner__wave--bottom"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,38 C260,-2 520,60 780,36 C1040,12 1260,14 1440,48 L1440,72 L0,72 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
