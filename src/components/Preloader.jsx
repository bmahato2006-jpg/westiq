import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      tl.fromTo(
        labelRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      ).to(containerRef.current, {
        yPercent: -100,
        duration: 0.55,
        ease: "power4.inOut",
        delay: 0.25,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 h-[100dvh] z-[100] bg-[#F6F4EF] flex flex-col items-center justify-center border-b border-[#E5E0D8]"
      aria-hidden="true"
    >
      <div ref={labelRef} className="text-center">
        <p className="font-display font-extrabold text-3xl tracking-tight text-[#121212]">
          WESTIQ<span className="text-[#D9381E]">.</span>
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#121212]/55 mt-2">
          Print Atelier
        </p>
      </div>
    </div>
  );
}
