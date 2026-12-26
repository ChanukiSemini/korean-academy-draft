import type { Metadata } from "next";
import AboutHero from "@/sections/about/AboutHero";
import OurStory from "@/sections/about/OurStory";
import MissionVision from "@/sections/about/MissionVision";
import JourneyTimeline from "@/sections/about/JourneyTimeline";
import DirectorMessage from "@/sections/about/DirectorMessage";
import TeamSection from "@/sections/about/TeamSection";
import SupportServices from "@/sections/about/SupportServices";
import Partners from "@/sections/about/Partners";
import AboutCta from "@/sections/about/AboutCta";
import { buildMetadata } from "@/lib/metadata";
import "./about.css";

export const metadata: Metadata = buildMetadata({
  title: "About Our Korean Academy in Dambulla",
  description: "Meet AS Korean Higher Education (Pvt) Ltd in Dambulla, Sri Lanka: our story, mission and vision, and the end-to-end support we give students heading to universities in South Korea.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <div className="about-flow">
        <OurStory />
        <MissionVision />
        <JourneyTimeline />
        <DirectorMessage />
        <TeamSection />
        <SupportServices />
        <Partners />
        <AboutCta />
      </div>
    </>
  );
}
