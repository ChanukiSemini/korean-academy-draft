import type { Metadata } from "next";
import StoriesHero from "@/sections/stories/StoriesHero";
import StoriesComingSoon from "@/sections/stories/StoriesComingSoon";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Student Success Stories",
  description: "Explore real student stories, university visits, and journeys in South Korea from AS Korean Higher Educational Academy.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  return (
    <>
      <StoriesHero />
      <StoriesComingSoon />
    </>
  );
}
