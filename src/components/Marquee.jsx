import React from "react";

const ROW_ONE = [
  "240 GSM COMBED COTTON",
  "•",
  "SUBLIMATION CERAMIC MUGS",
  "•",
  "LASER-CUT ACRYLIC KEYCHAINS",
  "•",
  "MATTE WOODEN FRAMES",
  "•",
  "PRINTED IN-HOUSE",
  "•",
];

const ROW_TWO = [
  "DISPATCHED IN 24 HRS",
  "•",
  "SINGLE PIECE OR 500",
  "•",
  "BULK COLLEGE & STUDIO ORDERS",
  "•",
  "PAN-INDIA DELIVERY",
  "•",
  "STARTS ₹99",
  "•",
];

export default function Marquee() {
  return (
    <section
      aria-label="Studio Highlights"
      className="marquee-wrapper bg-[#121212] text-[#F6F4EF] py-3.5 border-y border-[#121212] overflow-hidden select-none"
    >
      <div className="animate-marquee-left items-center gap-6 whitespace-nowrap">
        {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, i) => (
          <span
            key={i}
            className={
              item === "•"
                ? "text-[#F6F4EF]/35 text-sm"
                : "font-display font-bold text-xs sm:text-sm tracking-wider uppercase"
            }
          >
            {item}
          </span>
        ))}
      </div>

      <div className="animate-marquee-right items-center gap-6 whitespace-nowrap mt-1.5 opacity-65">
        {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, i) => (
          <span
            key={i}
            className={
              item === "•"
                ? "text-[#F6F4EF]/35 text-xs"
                : "font-mono text-[11px] tracking-widest uppercase"
            }
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
