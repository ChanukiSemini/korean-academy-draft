import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { Petals, SakuraBranch } from "@/components/ui/Decor";
import "./PartnershipSection.css";

export default function PartnershipSection() {
  return (
    <section className="section partner" aria-labelledby="partner-title">
      <div className="partner__spotlight" aria-hidden="true" />
      <SakuraBranch variant="top-left" className="partner__sakura-tl" />
      <SakuraBranch variant="bottom-right" className="partner__sakura-br" />
      <Petals className="partner__petals" />

      <div className="container-x partner__wrap">
        <Reveal y={28} className="partner__plaque-wrap">
          <div className="partner__plaque-glow" aria-hidden="true" />
          <Image
            src="/images/appointment-plaque.png"
            alt="Official Appointment Plaque from Jeonbuk Science University appointing AS Korean Higher Educational Academy as the Sri Lanka-Korea Office"
            width={520}
            height={580}
            sizes="(max-width: 640px) 86vw, 430px"
            className="partner__plaque"
          />
        </Reveal>

        <div className="partner__copy">
          <div className="partner__kicker" aria-hidden="true">
            <span className="partner__watermark">
              <span>OUR INTERNATIONAL</span>
              <span>PARTNERSHIP</span>
            </span>
          </div>

          <Reveal delay={0.14} y={18}>
            <h2 id="partner-title" className="partner__title">
              Officially Appointed
              <br />
              <span className="partner__accent">Sri Lanka–Korea Office.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.24} y={16}>
            <p className="partner__text">
              AS Korean Higher Educational Academy has been appointed as the Sri Lanka–Korea Office of Jeonbuk Science University, effective from 15 September 2026, to support the recruitment of talented Sri Lankan students.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
