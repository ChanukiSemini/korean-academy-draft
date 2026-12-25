import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import "./TeamSection.css";

const MEMBERS = [
  {
    name: "A. M. A. C. Adhikari",
    role: "Director",
    bio: "Leading the academy with a vision to create brighter futures for Sri Lankan students in Korea.",
  },
  {
    name: "V. K. D. Chathuranga",
    role: "Korean Language Lecturer",
    bio: "An experienced Korean language lecturer, dedicated to helping students build strong language skills for their studies in Korea.",
  },
  {
    name: "A. M. S. P. Adhikari",
    role: "Kurunegala Manager",
    bio: "Overseeing student guidance and support in the Kurunegala branch, ensuring a smooth and successful application process.",
  },
  {
    name: "P. H. S. Fernando",
    role: "Dambulla Manager",
    bio: "Managing student services in the Dambulla branch and providing personalised guidance for Korean higher education.",
  },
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
            <Reveal as="li" key={m.name} delay={i * 0.08} className="team__card-wrap">
              <div className="team__pink" aria-hidden="true" />
              <article className="team__card">
                <div className="team__photo" role="img" aria-label={`Photo placeholder for ${m.name}`}>
                  <User size={38} strokeWidth={1.4} aria-hidden="true" />
                  <span>Photo</span>
                </div>
                <div className="team__body">
                  <h3>{m.name}</h3>
                  <span className="team__role">{m.role}</span>
                  <p className="team__bio">{m.bio}</p>
                  <Link href="/contact" className="team__arrow" aria-label={`Contact ${m.name}`}>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
