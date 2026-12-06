import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";

export default function WhatsAppFloat() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi WESTIQ! I'd like help with a custom print order."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-[#121212] text-[#F6F4EF] border border-[#121212] hover:bg-[#D9381E] hover:border-[#D9381E] transition-colors text-xs font-medium"
    >
      <MessageCircle className="w-4 h-4 stroke-[1.75]" />
      <span>WhatsApp</span>
    </a>
  );
}
