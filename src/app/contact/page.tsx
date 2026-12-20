import type { Metadata } from "next";
import ContactMain from "@/sections/contact/ContactMain";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | AS Korean Higher Educational Academy",
  description: "Get in touch with our team for course information, university consultation, visa guidance, or any other enquiries. Branches in Kurunegala and Dambulla.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactMain />;
}
