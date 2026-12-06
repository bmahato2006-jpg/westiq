import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const barsRef = useRef([]);
  const crosshairRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      // Fast 1.2s CMYK ink-press sequence
      tl.fromTo(
        barsRef.current,
        { scaleY: 0, transformOrigin: "bottom center" },
        {
          scaleY: 1,
          duration: 0.42,
          stagger: 0.06,
          ease: "power3.out",
        }
      )
        .fromTo(
          crosshairRef.current,
          { scale: 0.6, rotation: -45, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.35, ease: "back.out(1.7)" },
          "-=0.25"
        )
        .fromTo(
          labelRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" },
          "-=0.2"
        )
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.48,
            ease: "power4.inOut",
            delay: 0.15,
          }
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  const cmyk = [
    { label: "C", color: "#00B4D8" },
    { label: "M", color: "#E63B2E" },
    { label: "Y", color: "#F59E0B" },
    { label: "K", color: "#141311" },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 h-[100dvh] z-[100] bg-[#F7F3EC] flex flex-col items-center justify-center border-b-2 border-[#141311]"
      aria-hidden="true"
    >
      {/* Registration Crosshair */}
      <div ref={crosshairRef} className="relative flex items-center justify-center mb-6">
        <div className="w-12 h-12 rounded-full border border-[#141311]/40 flex items-center justify-center">
          <div className="w-7 h-7 rounded-full border border-[#141311]" />
          <span className="absolute w-16 h-[1px] bg-[#141311]/60" />
          <span className="absolute h-16 w-[1px] bg-[#141311]/60" />
        </div>
      </div>

      {/* CMYK Ink Bars */}
      <div className="flex items-end gap-3 h-16 mb-5">
        {cmyk.map((ink, idx) => (
          <div key={ink.label} className="flex flex-col items-center gap-1.5">
            <div
              ref={(el) => (barsRef.current[idx] = el)}
              className="w-6 h-12 rounded-sm"
              style={{ backgroundColor: ink.color }}
            />
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#141311]">
              {ink.label}
            </span>
          </div>
        ))}
      </div>

      {/* Brand Stamp */}
      <div ref={labelRef} className="text-center">
        <p className="font-display font-extrabold text-xl tracking-tight text-[#141311]">
          INKCRAFT<span className="text-[#E63B2E]">.</span>
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#141311]/60 mt-1">
          Calibrating Print Press
        </p>
      </div>
    </div>
  );
}
