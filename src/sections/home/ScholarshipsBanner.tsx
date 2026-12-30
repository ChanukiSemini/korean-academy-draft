import Reveal from "@/components/ui/Reveal";
import "./ScholarshipsBanner.css";

const GROUPS = [
  {
    title: "IELTS",
    sub: "Valid IELTS score",
    rows: [
      { level: "Score 5.5", amount: "Rs. 500,000" },
      { level: "Score 6.0", amount: "Rs. 625,000" },
    ],
  },
  {
    title: "TOPIK",
    sub: "Before you leave for Korea",
    rows: [
      { level: "Level 2", amount: "Rs. 250,000" },
      { level: "Level 3", amount: "Rs. 500,000" },
      { level: "Level 4", amount: "Rs. 625,000" },
      { level: "Level 5", amount: "Full Discount", full: true },
    ],
  },
  {
    title: "TOPIK in Korea",
    sub: "For students already in Korea",
    rows: [
      { level: "Level 3", amount: "Rs. 75,000" },
      { level: "Level 4", amount: "Rs. 100,000" },
      { level: "Level 5", amount: "Rs. 125,000" },
    ],
  },
] as const;

export default function ScholarshipsBanner() {
  return (
    <section id="scholarships" className="schol" aria-labelledby="schol-title">
      <div className="container-x">
        <Reveal className="schol__card">
          <div className="schol__copy">
            <h2 id="schol-title" className="schol__title">
              <span>Scholarships for</span>
              <span className="schol__accent">Qualified Students</span>
            </h2>
            <p className="schol__text">
              Unlock financial support for your higher education in South Korea. The better your score, the bigger
              your discount.
            </p>
          </div>

          <div className="schol__groups">
            {GROUPS.map((g) => (
              <article key={g.title} className="schol__group">
                <header className="schol__group-head">
                  <h3 className="schol__group-title">{g.title}</h3>
                  <p className="schol__group-sub">{g.sub}</p>
                </header>

                <dl className="schol__list">
                  {g.rows.map((r) => (
                    <div key={r.level} className={`schol__row${"full" in r && r.full ? " is-full" : ""}`}>
                      <dt>{r.level}</dt>
                      <dd>{r.amount}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <p className="schol__note">
            All discounts are shown according to current rates and may change. Contact our team to confirm the latest
            rates and your eligibility.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
