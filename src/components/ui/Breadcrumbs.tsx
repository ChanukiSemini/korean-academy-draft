import Link from "next/link";
import { ChevronRight } from "lucide-react";
import "./Breadcrumbs.css";

export default function Breadcrumbs({ current, light }: { current: string; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`crumbs ${light ? "crumbs--light" : ""}`}>
      <ol>
        <li><Link href="/">Home</Link></li>
        <li aria-hidden="true"><ChevronRight size={14} /></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

