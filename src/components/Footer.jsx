import React from "react";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { STUDIO_CONFIG, WHATSAPP_NUMBER } from "../config";

export default function Footer({ onScrollTo }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi WESTIQ! I'd like to place a custom print order."
  )}`;

  return (
    <footer className="bg-[#121212] text-[#F6F4EF] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Direct WhatsApp CTA Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">
              Direct Studio Desk
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight mt-2">
              Need custom bulk prints or a quick proof?
            </h2>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D9381E] text-white font-medium text-sm hover:bg-[#b82d17] transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4 stroke-[1.75]" />
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
          </a>
        </div>

        {/* Studio Details Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-display font-extrabold text-xl tracking-tight">
              {STUDIO_CONFIG.shortName}
            </p>
            <p className="font-mono text-xs text-white/55 mt-2">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              Workshop Address
            </p>
            <p className="inline-flex items-start gap-2 text-white/80 leading-relaxed">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/50 stroke-[1.75]" />
              <span>{STUDIO_CONFIG.shopAddress}</span>
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/45">
              Follow &amp; Explore
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white"
              >
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                <span>Instagram: {STUDIO_CONFIG.instagramHandle}</span>
              </a>
              <div className="flex flex-wrap gap-4 text-xs text-white/60 pt-1">
                <button onClick={() => onScrollTo("catalog")} className="hover:text-white">
                  Lookbook
                </button>
                <button onClick={() => onScrollTo("studio")} className="hover:text-white">
                  Print Studio
                </button>
                <button onClick={() => onScrollTo("studio-specs")} className="hover:text-white">
                  Material Specs
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] text-white/45">
          <span>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}.
          </span>
          <span>Printed in-house • Dispatched in 24 hrs</span>
        </div>
      </div>
    </footer>
  );
}
