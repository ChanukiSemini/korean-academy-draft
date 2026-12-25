"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import "./StudentApplicationForm.css";

const INTAKES = ["March", "June", "September", "December"] as const;
const DEGREES = [
  "Associate Degree (2 Years)",
  "Bachelor Degree (4 Years)",
  "Master Degree (2 Years)",
] as const;

type FormState = {
  fullName: string;
  dob: string;
  age: string;
  address: string;
  olYear: string;
  olResult: string;
  alYear: string;
  alResult: string;
  otherQualifications: string;
  intake: string;
  ieltsTopik: string;
  degree: string;
  whatsapp: string;
  fatherName: string;
  fatherOccupation: string;
  fatherBusiness: string;
  motherName: string;
  motherOccupation: string;
  motherBusiness: string;
  siblings: string;
  currentActivity: string;
};

const INITIAL: FormState = {
  fullName: "",
  dob: "",
  age: "",
  address: "",
  olYear: "",
  olResult: "",
  alYear: "",
  alResult: "",
  otherQualifications: "",
  intake: "",
  ieltsTopik: "",
  degree: "",
  whatsapp: "",
  fatherName: "",
  fatherOccupation: "",
  fatherBusiness: "No",
  motherName: "",
  motherOccupation: "",
  motherBusiness: "No",
  siblings: "",
  currentActivity: "",
};

type Errors = Partial<Record<"fullName" | "dob" | "whatsapp" | "intake" | "degree", string>>;

export default function StudentApplicationForm() {
  const [v, setV] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setV((p) => ({ ...p, [k]: e.target.value }));
      if (k in errors) setErrors((p) => ({ ...p, [k]: undefined }));
    };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Errors = {};
    if (v.fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!v.dob) errs.dob = "Please select your date of birth.";
    const digits = v.whatsapp.replace(/[^\d]/g, "");
    if (!/^[\d\s+()-]+$/.test(v.whatsapp.trim()) || digits.length < 9 || digits.length > 15) {
      errs.whatsapp = "Please enter a valid WhatsApp number.";
    }
    if (!v.intake) errs.intake = "Please select your expected intake.";
    if (!v.degree) errs.degree = "Please select your expected degree.";

    setErrors(errs);
    setSent(false);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`saf-${first}`)?.focus();
      return;
    }

    const lines = [
      `Student Application Form — ${SITE.shortName}`,
      "",
      `1. Full Name: ${v.fullName.trim()}`,
      `2. Date of Birth: ${v.dob}`,
      `3. Age: ${v.age.trim() || "-"}`,
      `4. Address: ${v.address.trim() || "-"}`,
      `5. O/L Year: ${v.olYear.trim() || "-"}`,
      `6. O/L Result: ${v.olResult.trim() || "-"}`,
      `7. A/L Year: ${v.alYear.trim() || "-"}`,
      `8. A/L Result: ${v.alResult.trim() || "-"}`,
      `9. Other Qualifications: ${v.otherQualifications.trim() || "-"}`,
      `10. Expected Intake: ${v.intake}`,
      `11. IELTS / TOPIK Completed: ${v.ieltsTopik.trim() || "-"}`,
      `12. Expected Degree: ${v.degree}`,
      `13. WhatsApp Number: ${v.whatsapp.trim()}`,
      `14. Father's Name: ${v.fatherName.trim() || "-"}`,
      `15. Father's Occupation: ${v.fatherOccupation.trim() || "-"}`,
      `16. Father Owns a Business: ${v.fatherBusiness}`,
      `17. Mother's Name: ${v.motherName.trim() || "-"}`,
      `18. Mother's Occupation: ${v.motherOccupation.trim() || "-"}`,
      `19. Mother Owns a Business: ${v.motherBusiness}`,
      `20. Number of Siblings: ${v.siblings.trim() || "-"}`,
      `21. Currently Doing: ${v.currentActivity.trim() || "-"}`,
    ];

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="student-application" className="saf" aria-labelledby="saf-title">
      <div className="container-x saf__wrap">
        <header className="saf__head">
          <h2 id="saf-title" className="saf__title">
            Student <span className="saf__accent">Application Form.</span>
          </h2>
          <p className="saf__sub">
            Fill in your personal, educational, and family details below so our team can guide you toward the right
            study pathway in South Korea.
          </p>
        </header>

        <form className="saf__card" onSubmit={onSubmit} noValidate>
          {/* 1. Personal Details */}
          <fieldset className="saf__group">
            <legend className="saf__legend">01 · Personal Details</legend>
            <div className="saf__grid">
              <div className="saf__field saf__field--wide">
                <label htmlFor="saf-fullName">Full Name <span aria-hidden="true">*</span></label>
                <input
                  id="saf-fullName"
                  type="text"
                  placeholder="Enter your full name"
                  className={`saf__input ${errors.fullName ? "has-error" : ""}`}
                  value={v.fullName}
                  onChange={set("fullName")}
                  required
                />
                {errors.fullName && <p className="saf__err" role="alert">{errors.fullName}</p>}
              </div>

              <div className="saf__field">
                <label htmlFor="saf-dob">Date of Birth <span aria-hidden="true">*</span></label>
                <input
                  id="saf-dob"
                  type="date"
                  className={`saf__input ${errors.dob ? "has-error" : ""}`}
                  value={v.dob}
                  onChange={set("dob")}
                  required
                />
                {errors.dob && <p className="saf__err" role="alert">{errors.dob}</p>}
              </div>

              <div className="saf__field">
                <label htmlFor="saf-age">Age</label>
                <input
                  id="saf-age"
                  type="number"
                  min={15}
                  max={60}
                  placeholder="e.g. 20"
                  className="saf__input"
                  value={v.age}
                  onChange={set("age")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-whatsapp">WhatsApp Number <span aria-hidden="true">*</span></label>
                <input
                  id="saf-whatsapp"
                  type="tel"
                  inputMode="tel"
                  placeholder="e.g. +94 76 000 0000"
                  className={`saf__input ${errors.whatsapp ? "has-error" : ""}`}
                  value={v.whatsapp}
                  onChange={set("whatsapp")}
                  required
                />
                {errors.whatsapp && <p className="saf__err" role="alert">{errors.whatsapp}</p>}
              </div>

              <div className="saf__field">
                <label htmlFor="saf-currentActivity">What are you currently doing?</label>
                <input
                  id="saf-currentActivity"
                  type="text"
                  placeholder="e.g. Studying, working, awaiting results"
                  className="saf__input"
                  value={v.currentActivity}
                  onChange={set("currentActivity")}
                />
              </div>

              <div className="saf__field saf__field--wide">
                <label htmlFor="saf-address">Address</label>
                <input
                  id="saf-address"
                  type="text"
                  placeholder="Enter your residential address"
                  className="saf__input"
                  value={v.address}
                  onChange={set("address")}
                />
              </div>
            </div>
          </fieldset>

          {/* 2. Educational Qualifications */}
          <fieldset className="saf__group">
            <legend className="saf__legend">02 · Educational Qualifications</legend>
            <div className="saf__grid">
              <div className="saf__field">
                <label htmlFor="saf-olYear">O/L Year</label>
                <input
                  id="saf-olYear"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 2021"
                  className="saf__input"
                  value={v.olYear}
                  onChange={set("olYear")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-olResult">O/L Result</label>
                <input
                  id="saf-olResult"
                  type="text"
                  placeholder="e.g. 6A 2B 1C"
                  className="saf__input"
                  value={v.olResult}
                  onChange={set("olResult")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-alYear">A/L Year</label>
                <input
                  id="saf-alYear"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 2024"
                  className="saf__input"
                  value={v.alYear}
                  onChange={set("alYear")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-alResult">A/L Result</label>
                <input
                  id="saf-alResult"
                  type="text"
                  placeholder="e.g. 1A 2B (Commerce)"
                  className="saf__input"
                  value={v.alResult}
                  onChange={set("alResult")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-ieltsTopik">Have you completed IELTS or TOPIK?</label>
                <input
                  id="saf-ieltsTopik"
                  type="text"
                  placeholder="e.g. No / IELTS 6.0 / TOPIK Level 2"
                  className="saf__input"
                  value={v.ieltsTopik}
                  onChange={set("ieltsTopik")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-otherQualifications">Other Qualifications</label>
                <input
                  id="saf-otherQualifications"
                  type="text"
                  placeholder="Diplomas, certificates, etc."
                  className="saf__input"
                  value={v.otherQualifications}
                  onChange={set("otherQualifications")}
                />
              </div>
            </div>
          </fieldset>

          {/* 3. Study Plan in South Korea */}
          <fieldset className="saf__group">
            <legend className="saf__legend">03 · Study Plan in South Korea</legend>
            <div className="saf__grid">
              <div className="saf__field saf__field--wide">
                <label htmlFor="saf-intake">Expected Intake <span aria-hidden="true">*</span></label>
                <div id="saf-intake" tabIndex={-1} className="saf__pills" role="radiogroup" aria-label="Expected Intake">
                  {INTAKES.map((item) => (
                    <label key={item} className={`saf__pill ${v.intake === item ? "is-on" : ""}`}>
                      <input
                        type="radio"
                        name="intake"
                        value={item}
                        checked={v.intake === item}
                        onChange={set("intake")}
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
                {errors.intake && <p className="saf__err" role="alert">{errors.intake}</p>}
              </div>

              <div className="saf__field saf__field--wide">
                <label htmlFor="saf-degree">Expected Degree <span aria-hidden="true">*</span></label>
                <div id="saf-degree" tabIndex={-1} className="saf__pills" role="radiogroup" aria-label="Expected Degree">
                  {DEGREES.map((item) => (
                    <label key={item} className={`saf__pill ${v.degree === item ? "is-on" : ""}`}>
                      <input
                        type="radio"
                        name="degree"
                        value={item}
                        checked={v.degree === item}
                        onChange={set("degree")}
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
                {errors.degree && <p className="saf__err" role="alert">{errors.degree}</p>}
              </div>
            </div>
          </fieldset>

          {/* 4. Family Information */}
          <fieldset className="saf__group">
            <legend className="saf__legend">04 · Family Information</legend>
            <div className="saf__grid">
              <div className="saf__field">
                <label htmlFor="saf-fatherName">Father&rsquo;s Name</label>
                <input
                  id="saf-fatherName"
                  type="text"
                  placeholder="Enter father's name"
                  className="saf__input"
                  value={v.fatherName}
                  onChange={set("fatherName")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-fatherOccupation">Father&rsquo;s Occupation</label>
                <input
                  id="saf-fatherOccupation"
                  type="text"
                  placeholder="Enter father's occupation"
                  className="saf__input"
                  value={v.fatherOccupation}
                  onChange={set("fatherOccupation")}
                />
              </div>

              <div className="saf__field saf__field--wide">
                <label htmlFor="saf-fatherBusiness">Does Father own a business?</label>
                <select
                  id="saf-fatherBusiness"
                  className="saf__input"
                  value={v.fatherBusiness}
                  onChange={set("fatherBusiness")}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>

              <div className="saf__field">
                <label htmlFor="saf-motherName">Mother&rsquo;s Name</label>
                <input
                  id="saf-motherName"
                  type="text"
                  placeholder="Enter mother's name"
                  className="saf__input"
                  value={v.motherName}
                  onChange={set("motherName")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-motherOccupation">Mother&rsquo;s Occupation</label>
                <input
                  id="saf-motherOccupation"
                  type="text"
                  placeholder="Enter mother's occupation"
                  className="saf__input"
                  value={v.motherOccupation}
                  onChange={set("motherOccupation")}
                />
              </div>

              <div className="saf__field">
                <label htmlFor="saf-motherBusiness">Does Mother own a business?</label>
                <select
                  id="saf-motherBusiness"
                  className="saf__input"
                  value={v.motherBusiness}
                  onChange={set("motherBusiness")}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>

              <div className="saf__field">
                <label htmlFor="saf-siblings">Number of Siblings (Brothers &amp; Sisters)</label>
                <input
                  id="saf-siblings"
                  type="text"
                  placeholder="e.g. 2 (1 brother, 1 sister)"
                  className="saf__input"
                  value={v.siblings}
                  onChange={set("siblings")}
                />
              </div>
            </div>
          </fieldset>

          <div className="saf__foot">
            <button type="submit" className="saf__submit">
              <Send size={18} aria-hidden="true" />
              <span>Submit Application via WhatsApp</span>
            </button>
            <p className="saf__hint">
              Submitting opens WhatsApp with all your answers formatted and ready to send. Nothing is stored by this website.
            </p>
            {sent && (
              <p className="saf__ok" role="status">
                WhatsApp should now be open with your application details. If it didn&rsquo;t open,{" "}
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">tap here to chat</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
