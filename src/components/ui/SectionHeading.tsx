import Reveal from "./Reveal";
import "./SectionHeading.css";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, text, align = "left", light, as: Tag = "h2", className = "" }: Props) {
  return (
    <div className={`sh sh--${align} ${light ? "sh--light" : ""} ${className}`.trim()}>
      {eyebrow && <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>}
      <Reveal delay={0.08}><Tag className="sh__title">{title}</Tag></Reveal>
      {text && <Reveal delay={0.16}><p className="sh__text">{text}</p></Reveal>}
    </div>
  );
}

