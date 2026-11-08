import type { Metadata } from "next";
import AboutHero from "@/sections/about/AboutHero";
import OurStory from "@/sections/about/OurStory";
import MissionVision from "@/sections/about/MissionVision";
import LearningApproach from "@/sections/about/LearningApproach";
import TeamSection from "@/sections/about/TeamSection";
import ExperienceGallery from "@/sections/about/ExperienceGallery";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About Our Korean Academy in Dambulla",
  description: "Meet AS Korean Higher Educational Academy in Dambulla, Sri Lanka: our story, mission, learning approach and the team helping students learn Korean.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <LearningApproach />
      <TeamSection />
      <ExperienceGallery />
      <CTABanner
        title="Let's Take the Next Step Together."
        text="Whether you're ready to start or just curious, we'd love to hear from you."
        word="함께"
        actions={
          <>
            <Button href="/courses" variant="primary" size="lg">Explore Courses</Button>
            <Button href="/contact" variant="ghost-light" size="lg">Contact Our Team</Button>
          </>
        }
      />
    </>
  );
}

