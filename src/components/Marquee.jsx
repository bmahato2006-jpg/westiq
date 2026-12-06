import React from "react";

const ROW_ONE = [
  "240 GSM OVERSIZED TEES",
  "•",
  "PHOTO COFFEE MUGS",
  "•",
  "CAST ACRYLIC KEYCHAINS",
  "•",
  "TEAK WOOD PHOTO FRAMES",
  "•",
  "NO MINIMUM ORDER (1 PC OK)",
  "•",
];

const ROW_TWO = [
  "BULK COLLEGE & FEST ORDERS",
  "•",
  "CORPORATE GIFT HAMPERS",
  "•",
  "24-HR STUDIO DISPATCH",
  "•",
  "WASH-PROOF HD SUBLIMATION",
  "•",
  "STARTS AT JUST ₹99",
  "•",
];

export default function Marquee() {
  return (
    <section
      aria-label="Studio Highlights"
      className="marquee-wrapper bg-[#141311] text-[#F7F3EC] py-4 border-y border-[#141311] overflow-hidden select-none"
    >
      {/* Row 1: Left */}
      <div className="animate-marquee-left items-center gap-6 whitespace-nowrap">
        {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, i) => (
          <span
            key={i}
            className={
              item === "•"
                ? "text-[#E63B2E] font-bold text-lg"
                : "font-display font-bold text-sm sm:text-base tracking-wider uppercase"
            }
          >
            {item}
          </span>
        ))}
      </div>

      {/* Row 2: Right */}
      <div className="animate-marquee-right items-center gap-6 whitespace-nowrap mt-2 opacity-80">
        {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, i) => (
          <span
            key={i}
            className={
              item === "•"
                ? "text-[#F59E0B] font-bold text-sm"
                : "font-mono text-xs sm:text-sm tracking-widest uppercase"
            }
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
