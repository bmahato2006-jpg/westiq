import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDownRight, Sparkles, ShieldCheck, Truck, Zap } from "lucide-react";
import ProductMockup from "./ProductMockup";
import { PRODUCT_TYPES } from "../data/studioData";

const PRODUCT_KEYS = Object.keys(PRODUCT_TYPES);

export default function HeroStage({ onStartCustomizing, onExploreCatalog }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const touchStartX = useRef(null);
  const [activeType, setActiveType] = useState("tshirt");
  const [activeColor, setActiveColor] = useState(PRODUCT_TYPES.tshirt.colors[0].hex);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const currentProduct = PRODUCT_TYPES[activeType];

  const handleSelectProduct = (typeKey) => {
    setActiveType(typeKey);
    setActiveColor(PRODUCT_TYPES[typeKey].colors[0].hex);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        delay: 1.05,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 16 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  // Mobile swipe left/right to cycle products on Hero Stage
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      const idx = PRODUCT_KEYS.indexOf(activeType);
      const nextIdx =
        diff < 0
          ? (idx + 1) % PRODUCT_KEYS.length
          : (idx - 1 + PRODUCT_KEYS.length) % PRODUCT_KEYS.length;
      handleSelectProduct(PRODUCT_KEYS[nextIdx]);
    }
    touchStartX.current = null;
  };

  const presetMap = {
    tshirt: "chai-club",
    mug: "polaroid-love",
    keychain: "retro-sun",
    frame: "studio-wave",
  };

  const textMap = {
    tshirt: "CHAI & CHAOS",
    mug: "MORNING BREW",
    keychain: "GOLDEN HR",
    frame: "INKCRAFT",
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden min-h-[calc(100dvh-3.5rem)] md:min-h-0 pt-6 pb-12 sm:pt-12 sm:pb-20 border-b border-[#E7E0D5]"
    >
      {/* Print Registration Corner Marks */}
      <span className="reg-mark absolute top-3 left-3 sm:top-4 sm:left-4 text-[#141311]/35" />
      <span className="reg-mark absolute top-3 right-3 sm:top-4 sm:right-4 text-[#141311]/35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
        {/* LEFT COLUMN (Headline + CTA first on mobile) */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E7E0D5] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#E63B2E]" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#141311]">
              Custom Print Atelier • India
            </span>
          </div>

          <h1 className="hero-stagger font-display font-extrabold text-[2.15rem] sm:text-5xl xl:text-[3.65rem] leading-[1.03] tracking-tight text-[#141311]">
            TURN YOUR{" "}
            <span className="font-serif italic font-normal text-[#E63B2E] text-[1.12em]">
              Memories
            </span>{" "}
            INTO WEARABLE ART.
          </h1>

          <p className="hero-stagger text-sm sm:text-lg text-[#141311]/75 max-w-xl leading-relaxed">
            Upload any photo or pick a studio graphic. We heat-press museum-grade,
            wash-proof prints onto heavyweight 240 GSM tees, ceramic mugs, cast
            acrylic keychains &amp; handcrafted teak frames.
          </p>

          {/* Indian Trust Strip */}
          <div className="hero-stagger flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2.5 px-3.5 rounded-2xl bg-white border border-[#E7E0D5] font-mono text-[11px] sm:text-xs text-[#141311]">
            <span className="inline-flex items-center gap-1 font-semibold text-[#E63B2E]">
              <Sparkles className="w-3.5 h-3.5" /> Starts ₹99
            </span>
            <span className="text-[#141311]/25">•</span>
            <span className="inline-flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-[#F59E0B]" /> 24-Hr Dispatch
            </span>
            <span className="text-[#141311]/25">•</span>
            <span className="inline-flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-[#1D4ED8]" /> Pan-India
            </span>
            <span className="text-[#141311]/25">•</span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" /> Wash-Proof HD
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="hero-stagger grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onStartCustomizing(activeType)}
              data-magnetic
              data-cursor="CUSTOMIZE"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-full bg-[#141311] text-[#F7F3EC] font-semibold text-sm hover:bg-[#E63B2E] transition-colors duration-200 shadow-md"
            >
              <span>Start Customizing</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              onClick={onExploreCatalog}
              data-magnetic
              data-cursor="VIEW"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 rounded-full bg-white border border-[#141311]/20 text-[#141311] font-semibold text-sm hover:border-[#141311] transition-colors"
            >
              <span>Explore Bestsellers</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Swipeable Compact Stage on Mobile / 3D Tilt on Desktop */}
        <div className="lg:col-span-6 hero-stagger">
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            data-cursor="TILT 3D"
            className="relative rounded-3xl bg-white border border-[#E7E0D5] p-4 sm:p-7 shadow-[0_24px_60px_-15px_rgba(20,19,17,0.1)] studio-grid"
            style={{ perspective: "1000px", touchAction: "pan-y" }}
          >
            {/* Top Stage Bar */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#F7F3EC] border border-[#E7E0D5] font-mono text-[10px] sm:text-[11px] font-semibold text-[#141311]">
                  SWIPE / 3D STAGE
                </span>
                <span className="font-mono text-[11px] text-[#141311]/60 hidden sm:inline">
                  {currentProduct.spec}
                </span>
              </div>
              <span className="font-mono text-sm font-bold text-[#E63B2E]">
                ₹{currentProduct.basePrice}
              </span>
            </div>

            {/* Mockup Container */}
            <div
              className="relative h-[230px] sm:h-[320px] flex items-center justify-center transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <ProductMockup
                type={activeType}
                colorHex={activeColor}
                presetId={presetMap[activeType]}
                customText={textMap[activeType]}
                textColor="auto"
              />

              <div
                className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 px-2.5 py-1 rounded-xl bg-[#141311] text-[#F7F3EC] font-mono text-[10px] tracking-wider uppercase shadow-lg"
                style={{ transform: "translateZ(30px)" }}
              >
                300 DPI • HD Press
              </div>
            </div>

            {/* Controls Footer: Horizontal Pill Switcher + Tap-Friendly Color Swatches */}
            <div className="mt-4 pt-4 border-t border-[#E7E0D5] flex flex-col gap-3.5">
              {/* Horizontal Scrollable Product Pills */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-0.5">
                {Object.values(PRODUCT_TYPES).map((prod) => {
                  const active = prod.id === activeType;
                  return (
                    <button
                      key={prod.id}
                      onClick={() => handleSelectProduct(prod.id)}
                      className={`snap-start shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#141311] text-[#F7F3EC] shadow-xs"
                          : "bg-[#F7F3EC] text-[#141311]/75 hover:text-[#141311] border border-[#E7E0D5]"
                      }`}
                    >
                      {prod.shortName}
                    </button>
                  );
                })}
              </div>

              {/* Tap-Friendly Color Swatches (min 40x40 on mobile) */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#141311]/55">
                  Ink / Base:
                </span>
                <div className="flex items-center gap-2.5">
                  {currentProduct.colors.map((c) => {
                    const selected = c.hex === activeColor;
                    return (
                      <button
                        key={c.hex}
                        onClick={() => setActiveColor(c.hex)}
                        title={c.name}
                        aria-label={`Select ${c.name}`}
                        className={`min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 sm:w-6 sm:h-6 rounded-full border transition-transform ${
                          selected
                            ? "scale-110 ring-2 ring-[#E63B2E] ring-offset-2 border-[#141311]"
                            : "border-[#141311]/25 hover:scale-110"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
