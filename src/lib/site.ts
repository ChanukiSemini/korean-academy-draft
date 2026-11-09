/**
 * Central brand + navigation data. Edit here; every page reads from this file.
 * Strings are kept in plain objects so a Sinhala translation layer can be added later.
 */
export const SITE = {
  name: "AS Korean Higher Educational Academy",
  shortName: "AS Korean",
  url: "https://askorean.lk", // TODO: replace with the live domain
  tagline: "Your Journey to Korea Starts Here",
  phone: "+94 76 841 9183",
  phoneHref: "tel:+94768419183",
  whatsappNumber: "94768419183",
  email: "aselachaminda778@gmail.com",
  mainLocation: "Dambulla, Sri Lanka",
  serviceAreas: ["Kekirawa", "Kurunegala", "Galewela"],
  /** Add verified social profile URLs here. Empty entries are hidden. */
  social: [
    { label: "Facebook", href: "" },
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
  "Hello AS Korean Higher Educational Academy, I would like to know more about your Korean language classes.";

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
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

