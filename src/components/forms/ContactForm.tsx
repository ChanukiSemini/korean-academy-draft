"use client";

import { useState } from "react";
import { Mail, Pencil, Phone, Send, User } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import "./ContactForm.css";

type Values = { name: string; phone: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: "", phone: "", email: "", message: "" };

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
  const [sent, setSent] = useState(false);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      `Hello ${SITE.shortName}, I'd like to send a message.`,
      "",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      ...(values.email.trim() ? [`Email: ${values.email.trim()}`] : []),
      `Message: ${values.message.trim()}`,
    ];
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className="cf" onSubmit={onSubmit} noValidate>
      <div className="cf__field">
        <label htmlFor="cf-name">Full Name <span aria-hidden="true">*</span></label>
        <div className={`cf__wrap ${errors.name ? "has-error" : ""}`}>
          <User size={18} className="cf__icon" aria-hidden="true" />
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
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
        <label htmlFor="cf-phone">Phone Number <span aria-hidden="true">*</span></label>
        <div className={`cf__wrap ${errors.phone ? "has-error" : ""}`}>
          <Phone size={18} className="cf__icon" aria-hidden="true" />
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Enter your phone number"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "cf-phone-err" : undefined}
            required
          />
        </div>
        {errors.phone && <p id="cf-phone-err" className="cf__err" role="alert">{errors.phone}</p>}
      </div>

      <div className="cf__field">
        <label htmlFor="cf-email">Email Address</label>
        <div className={`cf__wrap ${errors.email ? "has-error" : ""}`}>
          <Mail size={18} className="cf__icon" aria-hidden="true" />
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={values.email}
            onChange={set("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
          />
        </div>
        {errors.email && <p id="cf-email-err" className="cf__err" role="alert">{errors.email}</p>}
      </div>

      <div className="cf__field">
        <label htmlFor="cf-message">Your Message <span aria-hidden="true">*</span></label>
        <div className={`cf__wrap cf__wrap--area ${errors.message ? "has-error" : ""}`}>
          <Pencil size={18} className="cf__icon cf__icon--top" aria-hidden="true" />
          <textarea
            id="cf-message"
            rows={5}
            placeholder="Type your message here..."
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
        <Send size={18} aria-hidden="true" />
        <span>Send Message</span>
      </button>

      {sent && (
        <p className="cf__ok" role="status">
          WhatsApp should now be open with your message ready. If it didn&rsquo;t open,{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">tap here to chat</a>.
        </p>
      )}
    </form>
  );
}
