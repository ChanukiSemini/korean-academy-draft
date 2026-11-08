import Image from "next/image";
import Link from "next/link";
import { IMG, SITE } from "@/lib/site";
import "./Logo.css";

/** Exact academy logo, shown in a clean container (original has a pale background). */
export default function Logo({ variant = "light", priority }: { variant?: "light" | "dark"; priority?: boolean }) {
  return (
    <Link href="/" className={`logo logo--${variant}`} aria-label={`${SITE.name} — home`}>
      <Image src={IMG.logo} alt={`${SITE.name} logo`} width={800} height={216} priority={priority} className="logo__img" />
    </Link>
  );
}

