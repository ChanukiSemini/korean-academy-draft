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
    title: "Korean Classes in Kurunegala & Dambulla | AS Korean Higher Educational Academy Sri Lanka",
    description:
      "Leading Korean academy in Kurunegala and Dambulla, Sri Lanka. Join Korean language classes (online & in-person), TOPIK preparation, scholarships, and South Korea student visa guidance.",
    path: "/",
  }),
  title: { absolute: "Korean Classes in Kurunegala & Dambulla | AS Korean Higher Educational Academy Sri Lanka" },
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
