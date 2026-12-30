import { Award, FileCheck2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import "./ScholarshipsBanner.css";

export default function ScholarshipsBanner() {
  return (
    <section id="scholarships" className="schol" aria-labelledby="schol-title">
      <div className="container-x">
        <Reveal className="schol__card">
          <div className="schol__grid">
            <div className="schol__copy">
              <h2 id="schol-title" className="schol__title">
                <span>Scholarships for</span>
                <span className="schol__accent">Qualified Students</span>
              </h2>
              <p className="schol__text">
                Unlock financial support for your higher education in South Korea.
              </p>
            </div>

            <div className="schol__tiles">
              <div className="schol__tile">
                <Award size={36} strokeWidth={1.7} className="schol__tile-icon" aria-hidden="true" />
                <p className="schol__tile-main">
                  <span className="schol__tile-red">TOPIK</span>
                </p>
                <p className="schol__tile-sub">Level 2 or Above</p>
              </div>

              <div className="schol__tile">
                <FileCheck2 size={36} strokeWidth={1.7} className="schol__tile-icon" aria-hidden="true" />
                <p className="schol__tile-main">
                  <span className="schol__tile-red">IELTS</span>
                </p>
                <p className="schol__tile-sub">(Valid Score)</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
