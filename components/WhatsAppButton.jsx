import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const url = "https://wa.me/918588895544?text=" + encodeURIComponent("Hi Cake Palace! I want to place a cake order.");
  return (
    <a className="whatsapp-button" href={url} target="_blank" rel="noopener noreferrer" aria-label="Chat with Cake Palace on WhatsApp">
      <MessageCircle fill="currentColor" />
      <span>WhatsApp</span>
    </a>
  );
}
