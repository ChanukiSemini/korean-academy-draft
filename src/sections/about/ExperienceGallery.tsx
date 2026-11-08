import SectionHeading from "@/components/ui/SectionHeading";
import ImageGallery from "@/components/ui/ImageGallery";
import { GALLERY } from "@/lib/content";
import "./ExperienceGallery.css";

export default function ExperienceGallery() {
  return (
    <section className="section xg" aria-labelledby="xg-title">
      <div className="container-x">
        <SectionHeading eyebrow="Learning Experience" title={<span id="xg-title">Life at the Academy.</span>} text="Classroom, workshop and student moments. Demonstration images will be replaced by authentic academy photographs." />
        <div className="xg__gallery"><ImageGallery items={GALLERY} /></div>
      </div>
    </section>
  );
}

