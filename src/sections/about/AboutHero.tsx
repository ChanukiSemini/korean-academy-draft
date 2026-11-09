import Image from "next/image";
import { GraduationCap, BookOpen, Compass, MapPin, Sparkles } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { SakuraBranch, Petals, StudyKoreaBadge, KoreanFlag, Rings } from "@/components/ui/Decor";
import { IMG } from "@/lib/site";
import "./AboutHero.css";

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: "Structured Korean Learning",
    text: "From Hangul fundamentals to practical, confident everyday communication.",
  },
  {
    icon: MapPin,
    title: "Dambulla & Islandwide Online",
    text: "In-person classes in Dambulla plus flexible live online sessions across Sri Lanka.",
  },
  {
    icon: Compass,
    title: "Honest Korea Guidance",
    text: "Clear, transparent information on studying in South Korea and every step ahead.",
  },
];

export default function AboutHero() {
  return (
    <section className="ahero" aria-labelledby="about-title">
      <Rings className="ahero__rings" />
      <SakuraBranch variant="top-right" className="ahero__sakura-tr" />
      <SakuraBranch variant="bottom-left" className="ahero__sakura-bl" />

      <div className="container-x ahero__inner">
        <Breadcrumbs current="About Us" />

        <div className="ahero__grid">
          {/* Left Editorial Column */}
          <div className="ahero__copy">
            <div className="ahero__eyebrow-row">
              <p className="eyebrow">WELCOME TO OUR ACADEMY</p>
              <span className="ahero__kr-pill">
                <Sparkles size={13} aria-hidden="true" />
                <span className="korean">배움</span> · Learning &amp; Growth
              </span>
            </div>

            <h1 id="about-title" className="ahero__title">
              Opening Doors Through <span className="hero-accent">Korean</span> Education.
            </h1>

            <Reveal delay={0.12} className="ahero__lead">
              <p>
                A welcoming learning environment that empowers students to learn Korean and explore their educational ambitions in{" "}
                <strong>South Korea with AS Korean Higher Educational Academy</strong> from our home in Dambulla.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="ahero__actions">
                <Button href="/courses" size="lg" icon={<GraduationCap size={21} />}>
                  Explore Our Courses
                </Button>
                <Button href="/contact" variant="secondary" size="lg" arrow={false}>
                  Talk to Our Team
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right Layered Visual Showcase */}
          <Reveal delay={0.18} x={24} y={0} className="ahero__showcase">
            <div className="ahero__frame-accent" aria-hidden="true" />

            <div className="ahero__portrait">
              <Image
                src={IMG.heroBanner}
                alt="Student looking toward study opportunities in South Korea surrounded by cherry blossoms"
                fill
                priority
                sizes="(max-width: 960px) 92vw, 520px"
                className="ahero__portrait-img"
              />
              <div className="ahero__portrait-overlay" aria-hidden="true" />
            </div>

            <div className="ahero__badge-float">
              <StudyKoreaBadge topText="Learn &" bottomText="Study in Korea" />
            </div>

            <div className="ahero__card-float">
              <span className="ahero__card-flag">
                <KoreanFlag />
              </span>
              <div className="ahero__card-text">
                <strong>Online &amp; In-Person Academy</strong>
                <span>Post-A/L &amp; beginner-friendly pathways</span>
              </div>
            </div>

            <Petals className="ahero__petals" />
          </Reveal>
        </div>

        {/* Bottom 3-Pillar Highlight Strip */}
        <ul className="ahero__highlights" aria-label="Academy highlights">
          {HIGHLIGHTS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={0.25 + i * 0.08} y={20} className="ahero__highlight-card">
              <span className="ahero__highlight-icon" aria-hidden="true">
                <item.icon size={22} strokeWidth={1.75} />
              </span>
              <div>
                <h2 className="ahero__highlight-title">{item.title}</h2>
                <p className="ahero__highlight-text">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
