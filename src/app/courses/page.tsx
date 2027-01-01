import type { Metadata } from "next";
import CoursesHero from "@/sections/courses/CoursesHero";
import CourseIntro from "@/sections/courses/CourseIntro";
import DegreeProgrammes from "@/sections/courses/DegreeProgrammes";
import CourseDetailsRequirements from "@/sections/courses/CourseDetailsRequirements";
import IntakeRegistration from "@/sections/courses/IntakeRegistration";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Korean Language Classes in Kurunegala & Dambulla | Courses & TOPIK",
  description: "Explore Korean language classes (Beginner to Advanced), TOPIK preparation, Associate, Bachelor's and Master's degree programmes in South Korea. Branches in Kurunegala and Dambulla, Sri Lanka.",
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
    </>
  );
}
