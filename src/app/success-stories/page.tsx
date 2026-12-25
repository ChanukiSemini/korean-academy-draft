import type { Metadata } from "next";
import StoriesComingSoon from "@/sections/stories/StoriesComingSoon";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Student Success Stories — Coming Soon",
  description: "Genuine student experiences and journeys from AS Korean Higher Educational Academy are coming soon.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  return <StoriesComingSoon />;
}
