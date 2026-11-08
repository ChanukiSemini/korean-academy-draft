import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import ContactHero from "@/sections/contact/ContactHero";
import ContactInfo from "@/sections/contact/ContactInfo";
import EnquirySection from "@/sections/contact/EnquirySection";
import WhatsAppPanel from "@/sections/contact/WhatsAppPanel";
import LocationSection from "@/sections/contact/LocationSection";
import FaqSection from "@/components/sections-shared/FaqSection";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import { CONTACT_FAQS } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us: Korean Classes in Dambulla",
  description: "Contact AS Korean Higher Educational Academy in Dambulla, Sri Lanka. Call +94 76 841 9183, email, or enquire on WhatsApp about Korean classes and study guidance.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <EnquirySection />
      <WhatsAppPanel />
      <LocationSection />
      <FaqSection items={CONTACT_FAQS} title="Quick Answers." eyebrow="Contact FAQs" />
      <CTABanner
        title="Your Korean Learning Journey Starts with a Simple Hello."
        word="안녕"
        actions={
          <>
            <Button href={whatsappLink()} size="lg" arrow={false} icon={<MessageCircle size={20} />}>Say Hello on WhatsApp</Button>
            <Button href="/courses" variant="ghost-light" size="lg">Explore Courses</Button>
          </>
        }
      />
    </>
  );
}

