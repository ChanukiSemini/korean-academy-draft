import type { Metadata } from "next";
import HomeHero from "@/sections/home/HomeHero";
import IntroSection from "@/sections/home/IntroSection";
import WhyChoose from "@/sections/home/WhyChoose";
import ProgramsSection from "@/sections/home/ProgramsSection";
import JourneySection from "@/sections/home/JourneySection";
import InspirationSection from "@/sections/home/InspirationSection";
import StoriesPreview from "@/sections/home/StoriesPreview";
import FaqSection from "@/components/sections-shared/FaqSection";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import { MessageCircle } from "lucide-react";
import { HOME_FAQS } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Korean Language Classes in Dambulla | Study in Korea Guidance",
  description: "Learn Korean online or in person in Dambulla, Sri Lanka, and explore study-in-Korea guidance. Serving Kekirawa, Kurunegala and Galewela. Enquire today.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <IntroSection />
      <WhyChoose />
      <ProgramsSection />
      <JourneySection />
      <InspirationSection />
      <StoriesPreview />
      <FaqSection items={HOME_FAQS} title="Questions About Learning Korean?" />
      <CTABanner
        title="Your Future Could Begin with One Conversation."
        text="Connect with our team and discover the next step in your Korean learning journey."
        actions={
          <>
            <Button href={whatsappLink()} variant="primary" size="lg" arrow={false} icon={<MessageCircle size={20} />}>Chat on WhatsApp</Button>
            <Button href="/contact" variant="ghost-light" size="lg">Contact Us</Button>
          </>
        }
      />
    </>
  );
}
