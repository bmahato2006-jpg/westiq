import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { HERO_FEATURED } from "../data/products";

export default function HeroStage({ onStartCustomizing, onExploreCatalog }) {
  const heroRef = useRef(null);
  const imageWrapRef = useRef(null);
  const touchStartX = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = HERO_FEATURED[activeIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal-text", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.95,
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 0.95,
            ease: "power3.inOut",
            delay: 0.9,
          }
        );
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      setActiveIndex((prev) =>
        diff < 0
          ? (prev + 1) % HERO_FEATURED.length
          : (prev - 1 + HERO_FEATURED.length) % HERO_FEATURED.length
      );
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 space-y-6">
          <p className="hero-reveal-text font-mono text-xs uppercase tracking-[0.18em] text-[#121212]/60">
            WESTIQ PRINT ATELIER — INDIA
          </p>

          <h1 className="hero-reveal-text font-display font-extrabold text-[2.35rem] sm:text-5xl xl:text-[3.75rem] leading-[1.01] tracking-tight text-[#121212]">
            Custom prints.{" "}
            <span className="font-serif italic font-normal text-[#121212]">
              Made to last.
            </span>
          </h1>

          <p className="hero-reveal-text text-sm sm:text-base text-[#121212]/75 max-w-md leading-relaxed">
            Printed in-house. Dispatched in 24 hrs. Single piece or 500 — same
            sharp print on heavyweight 240 GSM tees, ceramic mugs, cast acrylic
            keychains, and matte wooden frames.
          </p>

          {/* Grounded Studio Specs Strip */}
          <div className="hero-reveal-text grid grid-cols-3 gap-3 py-4 border-y border-[#E5E0D8] font-mono text-xs">
            <div>
              <p className="text-[#121212]/50 text-[10px] uppercase">Starting</p>
              <p className="font-semibold text-[#121212] mt-0.5">₹99 / pc</p>
            </div>
            <div>
              <p className="text-[#121212]/50 text-[10px] uppercase">Dispatch</p>
              <p className="font-semibold text-[#121212] mt-0.5">24 Hours</p>
            </div>
            <div>
              <p className="text-[#121212]/50 text-[10px] uppercase">Minimum</p>
              <p className="font-semibold text-[#121212] mt-0.5">1 Piece</p>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="hero-reveal-text flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onStartCustomizing(activeItem.id)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D9381E] text-white font-medium text-sm hover:bg-[#b82d17] transition-colors"
            >
              <span>Open Print Studio</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
            </button>
            <button
              onClick={onExploreCatalog}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#121212]/25 text-[#121212] font-medium text-sm hover:border-[#121212] transition-colors"
            >
              <span>View Lookbook</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Editorial Aspect-[4/5] Photography Showcase */}
        <div className="lg:col-span-6">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ touchAction: "pan-y" }}
            className="space-y-4"
          >
            <div
              ref={imageWrapRef}
              className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-[#EAE6DD] border border-[#E5E0D8]"
            >
              <img
                src={activeItem.image}
                alt={activeItem.label}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#121212]/70 via-[#121212]/20 to-transparent p-5 flex items-end justify-between text-[#F6F4EF]">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest opacity-80">
                    {activeItem.spec}
                  </p>
                  <p className="font-display font-bold text-xl tracking-tight">
                    {activeItem.label}
                  </p>
                </div>
                <p className="font-mono text-base font-semibold">
                  ₹{activeItem.price}
                </p>
              </div>
            </div>

            {/* Clean Product Selector Strip */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {HERO_FEATURED.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 px-4 py-2 text-xs font-medium border transition-colors ${
                      active
                        ? "bg-[#121212] text-[#F6F4EF] border-[#121212]"
                        : "bg-transparent text-[#121212]/70 border-[#E5E0D8] hover:border-[#121212]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
