import Link from "next/link";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site";
import type { Course } from "@/lib/content";
import "./CourseCard.css";

/** Editorial course card used on Home. */
export default function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <article className="course-card photo-hover" style={{ ["--offset" as string]: `${index * 28}px` }}>
      <div className="course-card__media">
        <Photo src={course.image} alt={course.imageAlt} sizes="(max-width: 768px) 100vw, 33vw" />
        <span className="course-card__num" aria-hidden="true">{course.number}</span>
        <ul className="course-card__modes">
          {course.modes.map((m) => <li key={m}>{m}</li>)}
        </ul>
      </div>
      <div className="course-card__body">
        <h3><Link href="/courses" className="course-card__link">{course.title}</Link></h3>
        <p>{course.short}</p>
        <Button href="/courses" variant="secondary" size="sm">Explore Course</Button>
        <a className="sr-only" href={whatsappLink(`Hello, I'd like to know more about ${course.title}.`)}>Enquire about {course.title} on WhatsApp</a>
      </div>
    </article>
  );
}

