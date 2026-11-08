import { IMG } from "./site";

/* ---------- Courses (PROPOSED categories — editable until confirmed) ---------- */
export type Course = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  audience: string;
  focus: string[];
  format: string; // only "to be confirmed" until academy confirms
  image: string;
  imageAlt: string;
  modes: string[];
};

export const COURSES: Course[] = [
  {
    slug: "beginner",
    number: "01",
    title: "Beginner Korean",
    short: "Start from the basics and build a strong foundation in Korean.",
    description:
      "A friendly starting point for students who are new to Korean. Learn to read Hangul, say hello, and build the confidence to keep going.",
    audience: "Students with no previous Korean knowledge, including recent A/L school leavers.",
    focus: ["Reading and writing Hangul", "Everyday greetings and phrases", "Basic pronunciation"],
    format: "Class format to be confirmed — ask our team",
    image: IMG.classroom,
    imageAlt: "Illustrative Korean classroom with Hangul on the board",
    modes: ["Online", "In-Person"],
  },
  {
    slug: "intermediate",
    number: "02",
    title: "Intermediate Korean",
    short: "Improve your communication and language skills with practical learning.",
    description:
      "For learners who know the basics and want stronger communication and comprehension through guided practice and real-life topics.",
    audience: "Learners who can read Hangul and want to speak and understand more.",
    focus: ["Conversation practice", "Listening comprehension", "Grammar in context"],
    format: "Class format to be confirmed — ask our team",
    image: IMG.blossom,
    imageAlt: "Illustrative cherry blossom street in South Korea",
    modes: ["Online", "In-Person"],
  },
  {
    slug: "advanced",
    number: "03",
    title: "Advanced Korean",
    short: "Take your Korean to the next level with higher-level language learning.",
    description:
      "For learners who want to deepen their Korean proficiency with more complex reading, writing and discussion.",
    audience: "Learners comfortable with everyday Korean who want to go further.",
    focus: ["Advanced reading and writing", "Fluent discussion", "Preparing for further study"],
    format: "Class format to be confirmed — ask our team",
    image: IMG.campus,
    imageAlt: "Illustrative Korean campus with traditional architecture",
    modes: ["Online", "In-Person"],
  },
];

/* ---------- FAQs ---------- */
export type Faq = { q: string; a: string };

export const HOME_FAQS: Faq[] = [
  {
    q: "Who can join Korean language classes?",
    a: "Our classes are designed for students and young adults who are curious about Korean, including those who have just completed their A/L examinations. No previous Korean knowledge is needed to begin. Contact us and we'll help you find a suitable starting point.",
  },
  {
    q: "Are online classes available?",
    a: "Yes, we offer online learning so you can study from home. Please message us for current class details and availability.",
  },
  {
    q: "Do you provide in-person classes?",
    a: "Yes, in-person classes are available at our academy in Dambulla. Reach out to ask about the current in-person options.",
  },
  {
    q: "How can I learn about studying in South Korea?",
    a: "We offer educational consultation and general guidance, including information about student visas. Every student's situation is different, and we cannot guarantee admissions, visas, scholarships or jobs. We'll help you understand the options and next steps.",
  },
  {
    q: "How do I register or enquire?",
    a: "The quickest way is WhatsApp on +94 76 841 9183. You can also use the enquiry form on our Contact page, or call or email us. Our team will reply with the next steps.",
  },
];

export const COURSE_FAQS: Faq[] = [
  {
    q: "Do I need previous Korean language knowledge?",
    a: "No. Our Beginner Korean category is designed for students who are starting from the very beginning.",
  },
  {
    q: "Can I attend classes online?",
    a: "Online learning is available. Ask our team about the current online options and how they work.",
  },
  {
    q: "How do I choose the right course?",
    a: "Tell us about your current level and goals and we will suggest a suitable starting point. If you're unsure, start a conversation. We're happy to guide you.",
  },
  {
    q: "How can I get information about fees and schedules?",
    a: "Fees and schedules are shared directly by our team so you always get current, accurate details. Send us a WhatsApp message or use the enquiry form.",
  },
];

export const CONTACT_FAQS: Faq[] = [
  {
    q: "How do I enquire about classes?",
    a: "Use the form on this page, message us on WhatsApp, call +94 76 841 9183 or email us. We'll get back to you as soon as we can.",
  },
  {
    q: "How do I register for a course?",
    a: "Start with an enquiry. Our team will explain the current registration steps, available classes and anything you need to prepare.",
  },
  {
    q: "Can I learn online?",
    a: "Yes. Online classes are available. Tell us you're interested in online learning when you enquire.",
  },
  {
    q: "Can I get a consultation about studying in Korea?",
    a: "Yes. We offer educational consultation and general guidance. We can explain the options, but we can't guarantee admissions, visas, scholarships or jobs.",
  },
];

/* ---------- Journey ---------- */
export const JOURNEY_STEPS = [
  { n: "01", title: "Discover Your Options", text: "Talk with our team about your goals and what Korean education could look like for you." },
  { n: "02", title: "Start Learning Korean", text: "Begin with Hangul and build practical language skills at your own pace." },
  { n: "03", title: "Explore Study Pathways", text: "Learn about study options in South Korea and what each pathway involves." },
  { n: "04", title: "Prepare for Your Next Step", text: "Understand the information and preparation that may help, with guidance along the way. Outcomes are never guaranteed." },
];

export const LEARNING_LEVELS = [
  { n: "1", title: "Hangul & First Words", text: "Read the Korean alphabet and use basic phrases." },
  { n: "2", title: "Everyday Conversation", text: "Hold simple conversations and understand common expressions." },
  { n: "3", title: "Confident Communication", text: "Express your ideas and follow longer conversations." },
  { n: "4", title: "Deeper Proficiency", text: "Handle richer reading, writing and discussion." },
];

/* ---------- Stories (REAL content only) ----------
 * Add verified photos / quotes / videos here. Anything left empty renders an honest
 * "coming soon" placeholder rather than invented content.
 */
export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: "Academy Life" | "Student Experiences" | "Korea Journeys" | "Celebrations";
  tall?: boolean;
  placeholder?: boolean;
};

export const GALLERY: GalleryItem[] = [
  { src: IMG.classroom, alt: "Placeholder for an academy classroom photograph", caption: "Academy classroom (replace with real photo)", category: "Academy Life", tall: true, placeholder: true },
  { src: IMG.student, alt: "Placeholder for a student portrait", caption: "Student portrait (replace with real photo)", category: "Student Experiences", placeholder: true },
  { src: IMG.skyline, alt: "Placeholder for a Korea journey photograph", caption: "Korea journey (replace with real photo)", category: "Korea Journeys", placeholder: true },
  { src: IMG.blossom, alt: "Placeholder for a celebration photograph", caption: "Celebration (replace with real photo)", category: "Celebrations", tall: true, placeholder: true },
  { src: IMG.campus, alt: "Placeholder for an academy event photograph", caption: "Academy event (replace with real photo)", category: "Academy Life", placeholder: true },
  { src: IMG.person, alt: "Placeholder for a student group photograph", caption: "Student group (replace with real photo)", category: "Student Experiences", tall: true, placeholder: true },
];

export type Testimonial = { quote: string; name: string; detail?: string };
/** Add ONLY verified quotes with permission. Leave empty until then. */
export const TESTIMONIALS: Testimonial[] = [];

export type VideoItem = { title: string; url: string };
/** Add verified video URLs. Leave empty to show placeholders. */
export const VIDEOS: VideoItem[] = [];

export const TEAM = [
  { name: "Instructor Name", role: "Korean Language Instructor", bio: "Short biography to be added by the academy. Qualifications and experience will be listed once confirmed." },
  { name: "Instructor Name", role: "Korean Language Instructor", bio: "Short biography to be added by the academy. Qualifications and experience will be listed once confirmed." },
  { name: "Team Member Name", role: "Student Guidance Advisor", bio: "Short biography to be added by the academy. Role details will be confirmed before publishing." },
];

