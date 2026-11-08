import { MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";
import "./LocationSection.css";

/**
 * Map placeholder. To add a verified map, paste the Google Maps embed <iframe> src
 * (from the academy's official listing) below instead of the placeholder block.
 */
export default function LocationSection() {
  return (
    <section className="section section--tint loc" aria-labelledby="loc-title">
      <div className="container-x loc__grid">
        <div className="loc__copy">
          <SectionHeading eyebrow="Location" title={<span id="loc-title">Find Us in Dambulla.</span>} text={`Our main location is ${SITE.mainLocation}. We also welcome students from ${SITE.serviceAreas.join(", ")}.`} />
          <Reveal delay={0.2}><p className="loc__note">A full street address will be added once confirmed. For directions, message us on WhatsApp.</p></Reveal>
        </div>
        <Reveal className="loc__map" delay={0.1}>
          <div role="img" aria-label="Map placeholder for the Dambulla location" className="loc__ph">
            <svg viewBox="0 0 400 300" aria-hidden="true" className="loc__lines" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M-10 80 Q120 40 200 110 T410 90" /><path d="M-10 190 Q100 150 220 210 T410 180" /><path d="M90 -10 Q70 120 140 200 T120 310" /><path d="M280 -10 Q300 100 250 180 T300 310" /></g></svg>
            <span className="loc__pin"><MapPin size={34} aria-hidden="true" /></span>
            <p>Dambulla, Sri Lanka</p>
            <small>Map to be added</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

