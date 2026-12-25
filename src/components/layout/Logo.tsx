import Image from "next/image";
import Link from "next/link";
import { IMG, SITE } from "@/lib/site";
import "./Logo.css";

export default function Logo({ variant = "light", priority }: { variant?: "light" | "dark"; priority?: boolean }) {
  return (
    <Link href="/" className={`logo logo--${variant}`} aria-label={`${SITE.name} — home`}>
      <Image
        src={IMG.logo}
        alt={`${SITE.name} logo`}
        width={1069}
        height={1092}
        priority={priority}
        className="logo__img"
      />
      <span className="logo__text">
        <span>AS KOREAN</span>
        <span>HIGHER EDUCATIONAL</span>
        <span>ACADEMY</span>
      </span>
    </Link>
  );
}
