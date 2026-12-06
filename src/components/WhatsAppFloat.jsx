import React from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";

export default function WhatsAppFloat() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi INKCRAFT STUDIO! I'd like help with a custom print order."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-magnetic
      data-cursor="CHAT"
      aria-label="Order on WhatsApp"
      className="hidden md:flex fixed bottom-5 right-6 z-40 group items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] text-white shadow-[0_14px_30px_-6px_rgba(22,163,74,0.55)] hover:bg-[#15803D] transition-all"
    >
      <span className="absolute inset-0 rounded-full bg-[#16A34A] animate-pulse-ring pointer-events-none" />
      <MessageCircle className="w-5 h-5 relative z-10" />
      <span className="hidden sm:inline font-semibold text-xs tracking-wide relative z-10">
        WhatsApp Us
      </span>
    </a>
  );
}
