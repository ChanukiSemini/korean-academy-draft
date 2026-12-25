import type { Metadata } from "next";
import CoursesHero from "@/sections/courses/CoursesHero";
import CourseIntro from "@/sections/courses/CourseIntro";
import DegreeProgrammes from "@/sections/courses/DegreeProgrammes";
import CourseDetailsRequirements from "@/sections/courses/CourseDetailsRequirements";
import IntakeRegistration from "@/sections/courses/IntakeRegistration";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Korean Language Courses: Beginner to Advanced",
  description: "Explore Beginner, Intermediate and Advanced Korean language courses, degree programmes, entry requirements, and 2027 intakes in Dambulla, Sri Lanka.",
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
