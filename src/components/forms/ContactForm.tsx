"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { SITE, whatsappLink } from "@/lib/site";
import "./ContactForm.css";

const INTERESTS = ["Korean Language Classes", "Online Classes", "In-Person Classes", "Study in Korea Guidance", "General Enquiry"];
const FORMATS = ["Online", "In-Person", "No preference"];

type Values = { name: string; phone: string; email: string; interest: string; format: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: "", phone: "", email: "", interest: "", format: "No preference", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (!/^[\d\s+()-]+$/.test(v.phone.trim()) || digits.length < 9 || digits.length > 15) e.phone = "Please enter a valid phone number (e.g. 07X XXX XXXX).";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address or leave it blank.";
  if (!v.interest) e.interest = "Please choose what you're interested in.";
  if (v.message.length > 1000) e.message = "Please keep your message under 1000 characters.";
  return e;
}

/**
 * No backend is configured, so this opens WhatsApp with the details pre-filled.
 * Nothing is stored or emailed. The UI says so explicitly.
 */
export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setSent(false);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const lines: string[] = [
      `Hello ${SITE.shortName}, I'd like to send an enquiry.`,
      "",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      ...(values.email.trim() ? [`Email: ${values.email.trim()}`] : []),
      `Interested in: ${values.interest}`,
      `Preferred format: ${values.format}`,
      ...(values.message.trim() ? [`Message: ${values.message.trim()}`] : []),
    ];
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field = (k: keyof Values) => ({
    id: `cf-${k}`,
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `cf-${k}-err` : undefined,
    className: `cf__input ${errors[k] ? "has-error" : ""}`,
  });
  const err = (k: keyof Values) => errors[k] && <p id={`cf-${k}-err`} className="cf__err" role="alert">{errors[k]}</p>;

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <div className="cf__row">
        <div className="cf__field">
          <label htmlFor="cf-name">Full Name <span aria-hidden="true">*</span></label>
          <input {...field("name")} type="text" autoComplete="name" value={values.name} onChange={set("name")} required />
          {err("name")}
        </div>
        <div className="cf__field">
          <label htmlFor="cf-phone">Phone Number <span aria-hidden="true">*</span></label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} required />
          {err("phone")}
        </div>
      </div>
      <div className="cf__field">
        <label htmlFor="cf-email">Email Address <small>(optional)</small></label>
        <input {...field("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} />
        {err("email")}
      </div>
      <div className="cf__field">
        <label htmlFor="cf-interest">Interested In <span aria-hidden="true">*</span></label>
        <select {...field("interest")} value={values.interest} onChange={set("interest")} required>
          <option value="">Select an option</option>
          {INTERESTS.map((o) => <option key={o}>{o}</option>)}
        </select>
        {err("interest")}
      </div>
      <fieldset className="cf__field cf__fieldset">
        <legend>Preferred Learning Format</legend>
        <div className="cf__radios">
          {FORMATS.map((f) => (
            <label key={f} className={`cf__radio ${values.format === f ? "is-on" : ""}`}>
              <input type="radio" name="format" value={f} checked={values.format === f} onChange={set("format")} />
              {f}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="cf__field">
        <label htmlFor="cf-message">Message <small>(optional)</small></label>
        <textarea {...field("message")} rows={4} value={values.message} onChange={set("message")} />
        {err("message")}
      </div>
      <Button type="submit" size="lg" arrow={false} icon={<Send size={18} />} className="cf__submit">Send Enquiry</Button>
      <p className="cf__hint">This opens WhatsApp with your details pre-filled. Your enquiry is sent only when you press send in WhatsApp. It isn&rsquo;t stored or emailed by this website.</p>
      {sent && <p className="cf__ok" role="status">WhatsApp should now be open. If it didn&rsquo;t open, <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">tap here to chat</a> or call {SITE.phone}.</p>}
    </form>
  );
}
