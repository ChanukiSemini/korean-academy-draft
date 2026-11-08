import Image from "next/image";
import { Quote } from "lucide-react";
import "./StoryCard.css";

type Props = {
  image?: string;
  imageAlt?: string;
  title: string;
  text: string;
  /** Only pass if verified */
  name?: string;
  placeholder?: boolean;
  variant?: "photo" | "quote";
};

/** Student story card. `placeholder` renders an honest, clearly marked empty slot. */
export default function StoryCard({ image, imageAlt = "", title, text, name, placeholder, variant = "photo" }: Props) {
  return (
    <article className={`story-card story-card--${variant} ${placeholder ? "is-placeholder" : ""}`}>
      {variant === "photo" && image && (
        <div className="story-card__media">
          <Image src={image} alt={imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="story-card__img" />
        </div>
      )}
      <div className="story-card__body">
        {variant === "quote" && <Quote size={28} className="story-card__q" aria-hidden="true" />}
        {placeholder && <span className="story-card__tag">Placeholder</span>}
        <h3>{title}</h3>
        <p>{text}</p>
        {name && <p className="story-card__name">{name}</p>}
      </div>
    </article>
  );
}

