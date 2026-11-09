import Link from "next/link";
import { SITE } from "@/lib/site";
import "./Logo.css";

/** Crisp vector recreation of the AS Korean Higher Educational Academy logo matching the brand design. */
export default function Logo({ variant = "light", priority: _priority }: { variant?: "light" | "dark"; priority?: boolean }) {
  return (
    <Link href="/" className={`logo logo--${variant}`} aria-label={`${SITE.name} — home`}>
      <svg className="logo__mark" viewBox="0 0 120 76" fill="none" aria-hidden="true">
        {/* Red left wing of mortarboard */}
        <path
          d="M6 31L54 11L66 16L22 39L6 31Z"
          fill="#D31122"
        />
        {/* Navy right wing of mortarboard */}
        <path
          d="M72 18L104 31L60 47L32 38L72 18Z"
          fill="#092B57"
        />
        {/* Cap crown / base */}
        <path
          d="M31 41L60 51L88 40V58C88 58 76 49 59 51C42 53 31 61 31 61V41Z"
          fill="#092B57"
        />
        {/* Swoosh arc from bottom-left up toward airplane */}
        <path
          d="M24 68C12 63 18 44 45 29C63 19 78 13 88 10"
          stroke="#092B57"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M27 69C18 65 25 49 52 34"
          stroke="#092B57"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Tassel on right */}
        <path d="M97 34V57" stroke="#092B57" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="97" cy="46" r="2.3" fill="#092B57" />
        <path d="M95 57L97 62L99 57H95Z" fill="#092B57" />
        {/* Stylized 'AS' badge inside cap crown */}
        <rect x="49" y="34" width="18" height="12" rx="1.5" stroke="#ffffff" strokeWidth="1.5" fill="#092B57" />
        <text
          x="58"
          y="43.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="var(--font-h), sans-serif"
          letterSpacing="-0.03em"
        >
          AS
        </text>
        {/* Airplane icon at top-right */}
        <g transform="translate(88, 2) rotate(12)">
          <path
            d="M11 0L14 7L22 9L14 12L12 19L9 13L2 14L4 10L0 6L6 6L11 0Z"
            fill="#092B57"
          />
        </g>
      </svg>
      <span className="logo__text">
        <span>AS KOREAN</span>
        <span>HIGHER EDUCATIONAL</span>
        <span>ACADEMY</span>
      </span>
    </Link>
  );
}
