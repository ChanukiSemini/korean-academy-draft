import Reveal from "./Reveal";
import { Petals, Rings, KoreanWord } from "./Decor";
import "./CTABanner.css";

type Props = {
  title: string;
  text?: string;
  /** Pass <Button> elements */
  actions: React.ReactNode;
  word?: string;
};

/** Reusable navy conversion banner. */
export default function CTABanner({ title, text, actions, word = "시작" }: Props) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <Rings className="cta__rings" />
      <Petals className="cta__petals" />
      <KoreanWord className="cta__word">{word}</KoreanWord>
      <div className="container-x cta__inner">
        <Reveal><h2 id="cta-title" className="cta__title">{title}</h2></Reveal>
        {text && <Reveal delay={0.1}><p className="cta__text">{text}</p></Reveal>}
        <Reveal delay={0.2}><div className="cta__actions">{actions}</div></Reveal>
      </div>
    </section>
  );
}

