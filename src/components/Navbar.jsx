import React from "react";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER, STUDIO_CONFIG } from "../config";

export default function Navbar({ cartCount, onOpenCart, onScrollTo }) {
  const navLinks = [
    { label: "Lookbook", target: "catalog" },
    { label: "Compare", target: "before-after" },
    { label: "Print Studio", target: "studio" },
    { label: "Process", target: "process" },
    { label: "Specs", target: "studio-specs" },
  ];

  const whatsappQuickUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi WESTIQ! I'd like to place a custom print order."
  )}`;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#F6F4EF]/90 border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => onScrollTo("hero")}
          className="flex items-center gap-2 text-left"
        >
          <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#121212]">
            {STUDIO_CONFIG.shortName}
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => onScrollTo(link.target)}
              className="text-sm font-medium text-[#121212]/75 hover:text-[#121212] transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Compact Mobile WhatsApp Icon Button */}
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E5E0D8] bg-white text-[#121212]"
          >
            <MessageCircle className="w-4 h-4 stroke-[1.75]" />
          </a>

          {/* Desktop WhatsApp Link */}
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5E0D8] bg-white text-[#121212] text-xs font-medium hover:border-[#121212] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>WhatsApp</span>
          </a>

          {/* Desktop Shopping Bag Button */}
          <button
            onClick={onOpenCart}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212] text-[#F6F4EF] text-xs font-medium hover:bg-[#D9381E] transition-colors"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
