import { MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { KoreanWord } from "@/components/ui/Decor";
import { SITE, whatsappLink } from "@/lib/site";
import "./WhatsAppPanel.css";

export default function WhatsAppPanel() {
  return (
    <section className="wap" aria-labelledby="wap-title">
      <div className="container-x">
        <Reveal className="wap__box">
          <KoreanWord className="wap__kr">안녕하세요</KoreanWord>
          <span className="wap__icon"><MessageCircle size={34} aria-hidden="true" /></span>
          <div className="wap__copy">
            <h2 id="wap-title">Prefer a Quick Conversation?</h2>
            <p>Message us directly on WhatsApp at {SITE.phone} and we&rsquo;ll answer your questions about classes and guidance.</p>
          </div>
          <Button href={whatsappLink()} variant="light" size="lg" arrow={false} icon={<MessageCircle size={20} />}>Chat with Us on WhatsApp</Button>
        </Reveal>
      </div>
    </section>
  );
}

