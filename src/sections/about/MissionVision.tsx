import { Target, Eye } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { KoreanWord } from "@/components/ui/Decor";
import "./MissionVision.css";

export default function MissionVision() {
  return (
    <section className="section section--tint mv" aria-label="Mission and vision">
      <div className="container-x mv__grid">
        <Reveal className="mv__block mv__block--mission">
          <KoreanWord className="mv__kr">길</KoreanWord>
          <Target size={34} strokeWidth={1.4} aria-hidden="true" />
          <p className="eyebrow">Our Mission</p>
          <h2>To make Korean language learning approachable and support students as they explore their educational ambitions.</h2>
        </Reveal>
        <Reveal className="mv__block mv__block--vision" delay={0.15}>
          <KoreanWord className="mv__kr">꿈</KoreanWord>
          <Eye size={34} strokeWidth={1.4} aria-hidden="true" />
          <p className="eyebrow">Our Vision</p>
          <h2>To inspire confident learners and help more students discover opportunities through Korean education.</h2>
        </Reveal>
      </div>
      <p className="container-x mv__note">Proposed statements. The academy may refine these.</p>
    </section>
  );
}

