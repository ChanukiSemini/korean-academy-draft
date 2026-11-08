import ContactForm from "@/components/forms/ContactForm";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import "./EnquirySection.css";

export default function EnquirySection() {
  return (
    <section className="section enq" aria-labelledby="enq-title">
      <div className="container-x enq__grid">
        <div className="enq__intro">
          <SectionHeading eyebrow="Send an Enquiry" title={<span id="enq-title">Tell Us a Little About You.</span>} text="Share your details and what you're interested in. We'll pick up the conversation on WhatsApp." />
          <Reveal delay={0.2}>
            <ol className="enq__steps">
              <li><span>1</span>Fill in the form</li>
              <li><span>2</span>WhatsApp opens with your details ready</li>
              <li><span>3</span>Press send and our team will reply</li>
            </ol>
          </Reveal>
        </div>
        <Reveal className="enq__card"><ContactForm /></Reveal>
      </div>
    </section>
  );
}

