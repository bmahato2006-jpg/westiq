import React from "react";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER, STUDIO_CONFIG } from "../config";

export default function Navbar({ cartCount, onOpenCart, onScrollTo }) {
  const navLinks = [
    { label: "Compare", target: "before-after" },
    { label: "Catalog", target: "catalog" },
    { label: "Print Studio", target: "studio" },
    { label: "Process", target: "process" },
    { label: "Reviews", target: "reviews" },
  ];

  const whatsappQuickUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi INKCRAFT STUDIO! I'd like to place a custom print order."
  )}`;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#F7F3EC]/88 border-b border-[#E7E0D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => onScrollTo("hero")}
          className="flex items-center gap-2 group text-left"
          data-cursor="HOME"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#E63B2E] group-hover:scale-125 transition-transform" />
          <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#141311]">
            {STUDIO_CONFIG.shortName}
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-[#E7E0D5] bg-white text-[#141311]/70">
            ATELIER
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => onScrollTo(link.target)}
              className="text-sm font-medium text-[#141311]/80 hover:text-[#141311] relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#E63B2E] hover:after:w-full after:transition-all after:duration-200"
              data-cursor="VIEW"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Compact Mobile WhatsApp Icon Button */}
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#16A34A] text-white shadow-sm active:scale-95 transition-transform"
          >
            <MessageCircle className="w-5 h-5" />
          </a>

          {/* Desktop Pulsing WhatsApp Order Pill */}
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-cursor="CHAT"
            className="relative hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#16A34A] text-white text-xs font-semibold tracking-wide hover:bg-[#15803D] transition-colors shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Order</span>
          </a>

          {/* Desktop Live Shopping Bag Button (mobile uses bottom bar) */}
          <button
            onClick={onOpenCart}
            data-magnetic
            data-cursor="BAG"
            className="hidden md:inline-flex relative items-center gap-2 px-3.5 py-2 rounded-full bg-[#141311] text-[#F7F3EC] text-xs font-semibold hover:bg-[#2A2825] transition-colors shadow-sm"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag</span>
            <span
              key={cartCount}
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#E63B2E] text-white font-mono text-[11px] font-bold"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
