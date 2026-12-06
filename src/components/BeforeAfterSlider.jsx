import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { HERO_FEATURED } from "../data/products";

export default function BeforeAfterSlider() {
  const [activeProd, setActiveProd] = useState(HERO_FEATURED[0]);
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section id="before-after" className="py-16 sm:py-24 border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#121212]/55">
              01 / Blank vs. Printed
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#121212] mt-2">
              Raw blank to{" "}
              <span className="font-serif italic font-normal">
                finished edition.
              </span>
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {HERO_FEATURED.slice(0, 3).map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveProd(item)}
                className={`shrink-0 px-4 py-2 text-xs font-medium border transition-colors ${
                  activeProd.id === item.id
                    ? "bg-[#121212] text-[#F6F4EF] border-[#121212]"
                    : "bg-transparent text-[#121212]/70 border-[#E5E0D8] hover:border-[#121212]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            isDragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updatePosition(e.clientX);
          }}
          onPointerMove={(e) => {
            if (isDragging.current) updatePosition(e.clientX);
          }}
          onPointerUp={() => {
            isDragging.current = false;
          }}
          onTouchStart={(e) => {
            isDragging.current = true;
            if (e.touches[0]) updatePosition(e.touches[0].clientX);
          }}
          onTouchMove={(e) => {
            if (isDragging.current && e.touches[0]) updatePosition(e.touches[0].clientX);
          }}
          onTouchEnd={() => {
            isDragging.current = false;
          }}
          data-cursor="DRAG"
          style={{ touchAction: "pan-y" }}
          className="relative h-[300px] sm:h-[440px] border border-[#E5E0D8] overflow-hidden select-none bg-[#EAE6DD]"
        >
          {/* RIGHT: Printed Studio Edition */}
          <div className="absolute inset-0">
            <img
              src={activeProd.image}
              alt={`${activeProd.label} printed`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#121212]/10 flex items-center justify-center pointer-events-none">
              <div className="px-4 py-2 bg-[#F6F4EF]/90 border border-[#E5E0D8] font-display font-bold text-xs sm:text-sm tracking-tight text-[#121212]">
                WESTIQ STUDIO EDITION
              </div>
            </div>
            <span className="absolute top-4 right-4 px-3 py-1 bg-[#121212] text-[#F6F4EF] font-mono text-[10px] uppercase tracking-widest">
              Printed
            </span>
          </div>

          {/* LEFT: Raw Unprinted Blank */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={activeProd.image}
              alt={`${activeProd.label} blank`}
              className="w-full h-full object-cover grayscale contrast-90 brightness-105"
            />
            <span className="absolute top-4 left-4 px-3 py-1 bg-[#F6F4EF] border border-[#E5E0D8] text-[#121212] font-mono text-[10px] uppercase tracking-widest">
              Raw Blank
            </span>
          </div>

          {/* Hairline Divider & Handle */}
          <div
            className="absolute top-0 bottom-0 w-[1px] bg-[#121212] pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121212] text-[#F6F4EF] flex items-center justify-center">
              <MoveHorizontal className="w-4 h-4 stroke-[1.75]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
