import type { Metadata } from "next";
import HomeHero from "@/sections/home/HomeHero";
import IntroSection from "@/sections/home/IntroSection";
import ScholarshipsBanner from "@/sections/home/ScholarshipsBanner";
import WhatWeDo from "@/sections/home/WhatWeDo";
import ProgramsSection from "@/sections/home/ProgramsSection";
import IntakesBanner from "@/sections/home/IntakesBanner";
import PartnershipSection from "@/sections/home/PartnershipSection";
import StoriesPreview from "@/sections/home/StoriesPreview";
import FaqSection from "@/components/sections-shared/FaqSection";
import { HOME_FAQS } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "AS Korean Higher Educational Academy (Pvt) Ltd — Your Gateway to South Korea",
    description: "Learn Korean online or in person in Dambulla and Kurunegala, Sri Lanka, and explore study-in-Korea guidance. Serving Kekirawa, Kurunegala and Galewela. Enquire today.",
    path: "/",
  }),
  title: { absolute: "AS Korean Higher Educational Academy (Pvt) Ltd — Your Gateway to South Korea" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <IntroSection />
      <ScholarshipsBanner />
      <WhatWeDo />
      <ProgramsSection />
      <IntakesBanner />
      <PartnershipSection />
      <StoriesPreview />
      <FaqSection
        items={HOME_FAQS}
        title={
          <>
            Questions About Learning <span className="faqs__accent">Korean?</span>
          </>
        }
      />
    </>
  );
}
