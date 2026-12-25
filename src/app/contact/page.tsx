import type { Metadata } from "next";
import ContactMain from "@/sections/contact/ContactMain";
import ContactDirectory from "@/sections/contact/ContactDirectory";
import StudentApplicationForm from "@/sections/contact/StudentApplicationForm";
import FaqSection from "@/components/sections-shared/FaqSection";
import { CONTACT_FAQS } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: "Get in touch with our team for course information, university consultation, visa guidance, or any other enquiries. Branches in Kurunegala and Dambulla.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactMain />
      <ContactDirectory />
      <StudentApplicationForm />
      <FaqSection items={CONTACT_FAQS} title={<>Before You <span className="faqs__accent">Get in Touch.</span></>} />
    </>
  );
}
