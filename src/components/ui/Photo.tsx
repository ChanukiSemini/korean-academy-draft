import Image from "next/image";
import "./Photo.css";

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position, e.g. "50% 20%" */
  position?: string;
  rounded?: boolean;
};

/**
 * Optimised responsive image. Parent decides size (aspect-ratio / height).
 * Below-the-fold images lazy-load by default; pass `priority` for the hero.
 */
export default function Photo({ src, alt, sizes = "(max-width: 768px) 100vw, 50vw", priority, className = "", position, rounded = true }: Props) {
  return (
    <div className={`photo ${rounded ? "photo--rounded" : ""} ${className}`.trim()}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo__img" style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}

