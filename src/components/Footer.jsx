import React from "react";
import { STUDIO_CONFIG } from "../config";

export default function Footer({ onScrollTo }) {
  return (
    <footer className="bg-[#141311] text-[#F7F3EC] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display font-extrabold text-2xl tracking-tight">
            {STUDIO_CONFIG.shortName}
          </p>
          <p className="font-mono text-xs text-[#F7F3EC]/60 mt-1">
            {STUDIO_CONFIG.tagline} • T-Shirts • Mugs • Keychains • Photo Frames
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-xs font-medium text-[#F7F3EC]/80">
          <button onClick={() => onScrollTo("catalog")} className="hover:text-[#F59E0B]">
            Catalog
          </button>
          <button onClick={() => onScrollTo("studio")} className="hover:text-[#F59E0B]">
            Live Print Studio
          </button>
          <button onClick={() => onScrollTo("process")} className="hover:text-[#F59E0B]">
            How It Works
          </button>
          <button onClick={() => onScrollTo("reviews")} className="hover:text-[#F59E0B]">
            Reviews
          </button>
        </div>

        <p className="font-mono text-[11px] text-[#F7F3EC]/50">
          © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
