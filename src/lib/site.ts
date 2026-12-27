/**
 * Central brand + navigation data. Edit here; every page reads from this file.
 * Strings are kept in plain objects so a Sinhala translation layer can be added later.
 */
export const SITE = {
  name: "ASK Academy",
  shortName: "ASK Academy",
  url: "https://askorean.lk", // TODO: replace with the live domain
  tagline: "Your Journey to Korea Starts Here",
  phone: "+94 76 679 1569",
  phoneHref: "tel:+94766791569",
  whatsappNumber: "94766791569",
  email: "aselachaminda778@gmail.com",
  mainLocation: "Dambulla, Sri Lanka",
  serviceAreas: ["Kekirawa", "Kurunegala", "Galewela"],
  /** Add verified social profile URLs here. Empty entries are hidden. */
  social: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100072184163691" },
    { label: "Instagram", href: "" },
    { label: "TikTok", href: "" },
    { label: "YouTube", href: "" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Contact", href: "/contact" },
] as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello ASK Academy, I would like to know more about your Korean language classes.";

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappLink(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  number: string = SITE.whatsappNumber
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Image slots. Swap these paths for real photographs (put files in /public/images). */
export const IMG = {
  logo: "/images/logo.png",
  heroBanner: "/images/hero-banner.jpg",
  campus: "/images/campus.jpg",
  skyline: "/images/skyline.jpg",
  classroom: "/images/classroom.jpg",
  blossom: "/images/blossom.jpg",
  student: "/images/student.jpg",
  person: "/images/person.jpg",
} as const;


/**
 * Introduction video on the About page ("Who We Are").
 * To add it, set `src` to either:
 *   - a file placed in /public/videos, e.g. "/videos/introduction.mp4"
 *   - a YouTube link, e.g. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
 * While `src` is empty the page shows the cover image with a "coming soon" message on click.
 */
export const INTRO_VIDEO = {
  src: "https://drive.google.com/file/d/1qjWdFR6Cm_94Q7e1tlRxfX1HdxQBM-cd/view?usp=drive_link",
  /** Cover image shown before the video plays. */
  poster: "/images/about/intro-video-poster.jpg",
  duration: "6:00",
};

/* ---------- Contact page ---------- */

/** People to call or message on WhatsApp. `timeZone` drives the live local time shown beside each number. */
export const PHONE_CONTACTS = [
  { country: "South Korea", person: "Mr. Asela", phone: "+82 10 4864 7352", href: "tel:+821048647352", whatsapp: "821048647352", timeZone: "Asia/Seoul" },
  { country: "Sri Lanka", person: "Mr. Dilan", phone: "076 457 2471", href: "tel:+94764572471", whatsapp: "94764572471", timeZone: "Asia/Colombo" },
  { country: "Sri Lanka", person: "Ms. Sanjeewani", phone: "076 679 1569", href: "tel:+94766791569", whatsapp: "94766791569", timeZone: "Asia/Colombo" },
] as const;

/** Office hours in Sri Lanka time, 24-hour clock. `null` means closed. Index 0 is Sunday. */
export const OFFICE_HOURS: { day: string; hours: [open: number, close: number] | null }[] = [
  { day: "Sunday", hours: [8, 12] },
  { day: "Monday", hours: null },
  { day: "Tuesday", hours: [8, 14] },
  { day: "Wednesday", hours: [8, 14] },
  { day: "Thursday", hours: [8, 14] },
  { day: "Friday", hours: [8, 14] },
  { day: "Saturday", hours: [8, 14] },
];

export const BRANCHES = [
  { name: "Kurunegala", address: "No. 450/4, LAKWEL Yaththapalawa, Puththalam Road, Kurunegala" },
  { name: "Dambulla", address: "Dambulla, Sri Lanka" },
  { name: "Kekirawa", address: "Kekirawa, Sri Lanka" },
  { name: "Galewela", address: "Galewela, Sri Lanka" },
];
