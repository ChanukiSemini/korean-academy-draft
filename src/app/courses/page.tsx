import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import CoursesHero from "@/sections/courses/CoursesHero";
import CourseIntro from "@/sections/courses/CourseIntro";
import DegreeProgrammes from "@/sections/courses/DegreeProgrammes";
import CourseDetailsRequirements from "@/sections/courses/CourseDetailsRequirements";
import IntakeRegistration from "@/sections/courses/IntakeRegistration";
import CourseCategories from "@/sections/courses/CourseCategories";
import LearningFormats from "@/sections/courses/LearningFormats";
import LearningPath from "@/sections/courses/LearningPath";
import Intakes from "@/sections/courses/Intakes";
import FaqSection from "@/components/sections-shared/FaqSection";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import { COURSE_FAQS } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Korean Language Courses: Beginner to Advanced",
  description: "Explore Beginner, Intermediate and Advanced Korean language courses online and in person in Dambulla, Sri Lanka. Enquire about the next intake.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <CoursesHero />
      <CourseIntro />
      <DegreeProgrammes />
      <CourseDetailsRequirements />
      <IntakeRegistration />
      <CourseCategories />
      <LearningFormats />
      <LearningPath />
      <Intakes />
      <FaqSection items={COURSE_FAQS} title="Course Questions, Answered." eyebrow="Course FAQs" tint />
      <CTABanner
        title="Ready to Start Learning Korean?"
        text="Send us a message and we'll help you find the right place to begin."
        word="한글"
        actions={
          <>
            <Button href={whatsappLink("Hello, I'd like to enquire about Korean courses.")} size="lg" arrow={false} icon={<MessageCircle size={20} />}>Enquire on WhatsApp</Button>
            <Button href="/contact" variant="ghost-light" size="lg">Contact Us</Button>
          </>
        }
      />
    </>
  );
}

