import type { Metadata } from "next";
import StoriesHero from "@/sections/stories/StoriesHero";
import FeaturedStory from "@/sections/stories/FeaturedStory";
import JourneyGallery from "@/sections/stories/JourneyGallery";
import VideoTestimonials from "@/sections/stories/VideoTestimonials";
import StudentExperiences from "@/sections/stories/StudentExperiences";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Student Success Stories",
  description: "Discover the experiences and achievements of students connected with AS Korean Higher Educational Academy in Dambulla, Sri Lanka.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  return (
    <>
      <StoriesHero />
      <FeaturedStory />
      <JourneyGallery />
      <VideoTestimonials />
      <StudentExperiences />
      <CTABanner
        title="Your Story Could Be the Next Chapter."
        word="꿈"
        actions={
          <>
            <Button href="/courses" size="lg">Explore Courses</Button>
            <Button href="/contact" variant="ghost-light" size="lg">Start Your Enquiry</Button>
          </>
        }
      />
    </>
  );
}

