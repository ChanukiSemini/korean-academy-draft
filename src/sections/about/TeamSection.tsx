import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import "./TeamSection.css";

function StaffAvatarIcon() {
  return (
    <svg width="58" height="58" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="20" r="11" fill="currentColor" />
      <path
        d="M12 50C12 40.5 20.5 34 32 34C43.5 34 52 40.5 52 50C52 52.8 49.8 55 47 55H17C14.2 55 12 52.8 12 50Z"
        fill="currentColor"
      />
      <path d="M29.2 34.4L32 38.2L34.8 34.4H29.2Z" fill="#f3f4f6" />
      <path d="M30.5 38.4L29.2 48.2L32 51.4L34.8 48.2L33.5 38.4H30.5Z" fill="#f3f4f6" />
    </svg>
  );
}

const MEMBERS = [
  { name: "A. M. A. C. Adhikari", role: "Director" },
  { name: "V. K. D. Chathuranga", role: "Kurunegala Manager" },
  { name: "A. M. S. P. Adhikari", role: "Dambulla Manager" },
  { name: "W. G. Dilhani Sanjeewani Nawarathna", role: "Korean Language Lecturer" },
] as const;

export default function TeamSection() {
  return (
    <section className="team" aria-labelledby="team-title">
      <Image
        src="/images/about/team-bg.jpg"
        alt=""
        width={1920}
        height={860}
        sizes="100vw"
        className="team__bg"
      />

      <div className="container-x team__inner">
        <header className="team__head">
          <Reveal>
            <h2 id="team-title" className="team__title">
              Meet Our <span className="team__accent">Team</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="team__kicker">THE PEOPLE BEHIND YOUR SUCCESS</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="team__sub">
              A dedicated team of experienced lecturers and staff, committed to guiding and supporting your Korean
              education journey.
            </p>
          </Reveal>
        </header>

        <ul className="team__grid">
          {MEMBERS.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.08} className="team__member">
              <div className="team__avatar" aria-hidden="true">
                <StaffAvatarIcon />
              </div>
              <h3 className="team__name">{m.name}</h3>
              <span className="team__role">{m.role}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
