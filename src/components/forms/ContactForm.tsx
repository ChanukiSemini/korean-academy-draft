"use client";

import { useState } from "react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { SITE, whatsappLink } from "@/lib/site";
import "./ContactForm.css";

const SERVICES = [
  "University Consultation",
  "Korean Language Classes",
  "TOPIK Preparation",
  "Student Visa Guidance",
  "Interview Preparation",
  "Financial Documentation Guidance",
] as const;

type Values = { name: string; phone: string; email: string; message: string; services: string[] };
type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

const EMPTY: Values = { name: "", phone: "", email: "", message: "", services: [] };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (!/^[\d\s+()-]+$/.test(v.phone.trim()) || digits.length < 9 || digits.length > 15) {
    e.phone = "Please enter a valid phone number.";
  }
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    e.email = "Please enter a valid email address or leave it blank.";
  }
  if (v.message.trim().length < 3) e.message = "Please enter your message.";
  if (v.message.length > 1000) e.message = "Please keep your message under 1000 characters.";
  return e;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState("");

  const set = (k: "name" | "phone" | "email" | "message") => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  function toggleService(service: string) {
    setValues((p) => ({
      ...p,
      services: p.services.includes(service)
        ? p.services.filter((s) => s !== service)
        : [...p.services, service],
    }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setSent("");
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const lines: string[] = [
      "Hello AS Korean Higher Educational Academy, I would like more information.",
      "",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      ...(values.email.trim() ? [`Email: ${values.email.trim()}`] : []),
      ...(values.services.length ? [`Services: ${values.services.join(", ")}`] : []),
      `Message: ${values.message.trim()}`,
    ];
    const link = whatsappLink(lines.join("\n"));
    window.open(link, "_blank", "noopener,noreferrer");
    setSent(link);
  }

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <fieldset className="cf__fieldset">
        <legend>What can we help you with?</legend>
        <div className="cf__chips">
          {SERVICES.map((s) => (
            <label key={s} className="cf__chip">
              <input
                type="checkbox"
                className="sr-only"
                checked={values.services.includes(s)}
                onChange={() => toggleService(s)}
              />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="cf__row">
        <div className="cf__field">
          <label htmlFor="cf-name">Full name <span aria-hidden="true">*</span></label>
          <div className={`cf__wrap ${errors.name ? "has-error" : ""}`}>
            <input
              id="cf-name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "cf-name-err" : undefined}
              required
            />
          </div>
          {errors.name && <p id="cf-name-err" className="cf__err" role="alert">{errors.name}</p>}
        </div>

        <div className="cf__field">
          <label htmlFor="cf-phone">Phone number <span aria-hidden="true">*</span></label>
          <div className={`cf__wrap ${errors.phone ? "has-error" : ""}`}>
            <input
              id="cf-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="07X XXX XXXX"
              value={values.phone}
              onChange={set("phone")}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "cf-phone-err" : undefined}
              required
            />
          </div>
          {errors.phone && <p id="cf-phone-err" className="cf__err" role="alert">{errors.phone}</p>}
        </div>
      </div>

      <div className="cf__field">
        <label htmlFor="cf-email">Email <span className="cf__opt">(optional)</span></label>
        <div className={`cf__wrap ${errors.email ? "has-error" : ""}`}>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="you@mail.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
          />
        </div>
        {errors.email && <p id="cf-email-err" className="cf__err" role="alert">{errors.email}</p>}
      </div>

      <div className="cf__field">
        <label htmlFor="cf-message">Your message <span aria-hidden="true">*</span></label>
        <div className={`cf__wrap ${errors.message ? "has-error" : ""}`}>
          <textarea
            id="cf-message"
            rows={4}
            placeholder="For example: I finished my A/Ls and want to start learning Korean."
            value={values.message}
            onChange={set("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "cf-message-err" : undefined}
            required
          />
        </div>
        {errors.message && <p id="cf-message-err" className="cf__err" role="alert">{errors.message}</p>}
      </div>

      <button type="submit" className="cf__submit">
        <WhatsAppIcon size={20} />
        <span>Send on WhatsApp</span>
      </button>
      {!sent && <p className="cf__note">WhatsApp opens with your message filled in. Press send there to finish.</p>}

      {sent && (
        <p className="cf__ok" role="status">
          Your message is ready in WhatsApp. Press send there to finish. If WhatsApp didn&rsquo;t open,{" "}
          <a href={sent} target="_blank" rel="noopener noreferrer">open it here</a>.
        </p>
      )}
    </form>
  );
}
