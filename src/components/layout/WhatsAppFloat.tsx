import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import "./WhatsAppFloat.css";

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <MessageCircle size={26} aria-hidden="true" />
      <span className="wa-float__label">Chat with us</span>
    </a>
  );
}

