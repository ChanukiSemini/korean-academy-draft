import SectionHeading from "@/components/ui/SectionHeading";
import ImageGallery from "@/components/ui/ImageGallery";
import { GALLERY } from "@/lib/content";
import "./JourneyGallery.css";

export default function JourneyGallery() {
  return (
    <section className="section section--tint jg" aria-labelledby="jg-title">
      <div className="container-x">
        <SectionHeading eyebrow="Student Journey Gallery" title={<span id="jg-title">Moments Worth Remembering.</span>} text="Filter by category and tap any photo to enlarge. Demonstration images are shown until real, verified photographs are added." />
        <div className="jg__gallery"><ImageGallery items={GALLERY} filterable /></div>
      </div>
    </section>
  );
}

