import Reveal from "@/components/ui/Reveal";
import { SakuraBranch } from "@/components/ui/Decor";
import "./CourseDetailsRequirements.css";

const SCHEDULE_ROWS = [
  { label: "Course Period", value: "8 weeks per level" },
  { label: "Class Schedule", value: "Monday – Thursday, 2 hours per class\n(Total 32 hours per level)" },
  { label: "Class Format", value: "In-person (at the academy) / Online (live class)" },
  { label: "Tuition Fee", value: "KRW 500,000 per level" },
  { label: "Certificate", value: "Official completion certificate upon passing" },
] as const;

const ENTRY_ROWS = [
  {
    title: "D-4-1\n(Korean Language)",
    tone: "rose",
    points: [
      "Completed A/L (any stream)",
      "Minimum 25 years or younger",
      "Basic academic records",
    ],
  },
  {
    title: "D-2\n(Degree Programme)",
    tone: "blue",
    points: [
      "TOPIK Level 2 (or higher, depending on major)",
      "IELTS 5.5 (some majors)",
      "Relevant academic qualifications (A/L or equivalent)",
    ],
  },
  {
    title: "Master's\nProgramme",
    tone: "mint",
    points: [
      "TOPIK Level 2 (or higher)",
      "IELTS 5.5",
      "Bachelor's degree (relevant field)",
    ],
  },
] as const;

export default function CourseDetailsRequirements() {
  return (
    <section id="course-details" className="cdr" aria-labelledby="cdr-title">
      <SakuraBranch variant="top-left" className="cdr__sakura-tl" />
      <SakuraBranch variant="bottom-right" className="cdr__sakura-br" />
      <div className="cdr__watermark" aria-hidden="true">
        <span>ADMISSION</span>
        <span>INFORMATION</span>
      </div>

      <div className="container-x cdr__inner">
        <header className="cdr__head">
          <Reveal>
            <h2 id="cdr-title" className="cdr__title">
              Course Details &amp; <span className="cdr__accent">Entry Requirements.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="cdr__sub">
              Key information about course duration, class schedule, and admission requirements for each programme.
            </p>
          </Reveal>
        </header>

        <div className="cdr__grid">
          <Reveal className="cdr__card">
            <h3 className="cdr__card-title">Course Details &amp; Class Schedule</h3>
            <div className="cdr__table">
              {SCHEDULE_ROWS.map((row) => (
                <div key={row.label} className="cdr__row">
                  <div className="cdr__label">{row.label}</div>
                  <div className="cdr__value">{row.value}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="cdr__card">
            <h3 className="cdr__card-title">Entry Requirements</h3>
            <div className="cdr__req-list">
              {ENTRY_ROWS.map((req) => (
                <div key={req.title} className="cdr__req-row">
                  <div className={`cdr__req-label cdr__req-label--${req.tone}`}>{req.title}</div>
                  <ul className="cdr__req-points">
                    {req.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
