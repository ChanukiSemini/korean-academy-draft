import Reveal from "./Reveal";
import { Petals, SakuraBranch, KoreanWord, StudyKoreaBadge } from "./Decor";
import "./CTABanner.css";

type Props = {
  title: string;
  text?: string;
  /** Pass <Button> elements */
  actions: React.ReactNode;
  word?: string;
};

/** Reusable Korean Spring Sky & Sakura conversion banner matching the hero theme. */
export default function CTABanner({ title, text, actions, word = "시작" }: Props) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <SakuraBranch variant="top-right" className="cta__sakura-tr" />
      <SakuraBranch variant="bottom-left" className="cta__sakura-bl" />
      <Petals className="cta__petals" />
      <KoreanWord className="cta__word">{word}</KoreanWord>
      <div className="container-x cta__inner">
        <Reveal>
          <StudyKoreaBadge topText="Study in" bottomText="South Korea" className="cta__badge" />
        </Reveal>
        <Reveal><h2 id="cta-title" className="cta__title">{title}</h2></Reveal>
        {text && <Reveal delay={0.1}><p className="cta__text">{text}</p></Reveal>}
        <Reveal delay={0.2}><div className="cta__actions">{actions}</div></Reveal>
      </div>
    </section>
  );
}
