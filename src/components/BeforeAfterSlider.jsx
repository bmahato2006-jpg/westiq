import React, { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import ProductMockup from "./ProductMockup";

const SLIDER_PRODUCTS = [
  { id: "tshirt", label: "Oversized Tee", color: "#F5F0E6", preset: "chai-club", text: "CHAI & CHAOS" },
  { id: "mug", label: "Coffee Mug", color: "#FFFFFF", preset: "polaroid-love", text: "MORNING BREW" },
  { id: "frame", label: "Photo Frame", color: "#8B5A2B", preset: "retro-sun", text: "GOLDEN HOUR" },
];

export default function BeforeAfterSlider() {
  const [activeProd, setActiveProd] = useState(SLIDER_PRODUCTS[0]);
  const [position, setPosition] = useState(52);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, pct)));
  };

  const handlePointerDown = (e) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <section id="before-after" className="relative py-16 sm:py-24 border-b border-[#E7E0D5]">
      <span className="reg-mark absolute top-5 left-5 text-[#141311]/30" />
      <span className="reg-mark absolute top-5 right-5 text-[#141311]/30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E63B2E] font-semibold">
              01 / Tactile Transformation
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#141311] mt-2">
              BLANK CANVAS TO{" "}
              <span className="font-serif italic font-normal text-[#1D4ED8]">
                Statement Piece
              </span>
            </h2>
          </div>

          {/* Product Switcher */}
          <div className="inline-flex p-1 rounded-full bg-white border border-[#E7E0D5]">
            {SLIDER_PRODUCTS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveProd(item)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeProd.id === item.id
                    ? "bg-[#141311] text-[#F7F3EC]"
                    : "text-[#141311]/70 hover:text-[#141311]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Draggable Comparison Stage (touch + pointer) */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onTouchStart={(e) => {
            isDragging.current = true;
            if (e.touches[0]) updatePosition(e.touches[0].clientX);
          }}
          onTouchMove={(e) => {
            if (!isDragging.current || !e.touches[0]) return;
            updatePosition(e.touches[0].clientX);
          }}
          onTouchEnd={() => {
            isDragging.current = false;
          }}
          data-cursor="DRAG"
          style={{ touchAction: "pan-y" }}
          className="relative h-[300px] sm:h-[420px] rounded-3xl bg-white border border-[#E7E0D5] overflow-hidden select-none shadow-[0_20px_50px_-15px_rgba(20,19,17,0.08)]"
        >
          {/* RIGHT LAYER: Printed Result (Full background) */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#FFFDF9] studio-grid">
            <div className="w-[260px] h-[280px] sm:w-[320px] sm:h-[340px]">
              <ProductMockup
                type={activeProd.id}
                colorHex={activeProd.color}
                presetId={activeProd.preset}
                customText={activeProd.text}
                textColor="auto"
              />
            </div>
            <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#141311] text-[#F7F3EC] font-mono text-[11px] font-semibold tracking-wider uppercase">
              AFTER • HD PRINTED
            </span>
          </div>

          {/* LEFT LAYER: Blank Product (Clipped by position%) */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-[#F3EFE6]"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <div className="w-[260px] h-[280px] sm:w-[320px] sm:h-[340px]">
              <ProductMockup
                type={activeProd.id}
                colorHex={activeProd.color}
                isBlank={true}
              />
            </div>
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white border border-[#E7E0D5] text-[#141311] font-mono text-[11px] font-semibold tracking-wider uppercase">
              BEFORE • RAW BLANK
            </span>
          </div>

          {/* Divider Line & Handle */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-[#141311] pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#E63B2E] text-white border-2 border-white shadow-lg flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
