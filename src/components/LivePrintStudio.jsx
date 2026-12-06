import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Upload,
  Flame,
  ShoppingBag,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Sliders,
} from "lucide-react";
import ProductMockup from "./ProductMockup";
import { PRODUCT_TYPES, GRAPHIC_PRESETS } from "../data/studioData";
import { WHATSAPP_NUMBER } from "../config";

const TEXT_COLORS = [
  { name: "Auto", hex: "auto" },
  { name: "Charcoal", hex: "#141311" },
  { name: "Cream", hex: "#F7F3EC" },
  { name: "Vermilion", hex: "#E63B2E" },
  { name: "Cobalt", hex: "#1D4ED8" },
  { name: "Marigold", hex: "#F59E0B" },
];

export default function LivePrintStudio({ selectedProductType, onAddToCart }) {
  const [productKey, setProductKey] = useState(selectedProductType || "tshirt");
  const currentProduct = PRODUCT_TYPES[productKey];

  const [baseColor, setBaseColor] = useState(PRODUCT_TYPES.tshirt.colors[0]);
  const [size, setSize] = useState(PRODUCT_TYPES.tshirt.sizes[2] || "L");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [presetId, setPresetId] = useState("chai-club");
  const [customText, setCustomText] = useState("INKCRAFT STUDIO");
  const [textColor, setTextColor] = useState("auto");
  const [textFont, setTextFont] = useState("Syne");
  const [scale, setScale] = useState(1);
  const [quantity, setQuantity] = useState(1);

  // Heat-Press Machine state
  const [isPressing, setIsPressing] = useState(false);
  const [pressProgress, setPressProgress] = useState(0);
  const [pressDone, setPressDone] = useState(false);
  const [showSteam, setShowSteam] = useState(false);

  const platenRef = useRef(null);

  // Sync external product selection (from Hero or Catalog)
  useEffect(() => {
    if (selectedProductType && PRODUCT_TYPES[selectedProductType]) {
      setProductKey(selectedProductType);
      setBaseColor(PRODUCT_TYPES[selectedProductType].colors[0]);
      setSize(PRODUCT_TYPES[selectedProductType].sizes[0]);
      setPressDone(false);
    }
  }, [selectedProductType]);

  const handleProductSwitch = (key) => {
    setProductKey(key);
    setBaseColor(PRODUCT_TYPES[key].colors[0]);
    setSize(PRODUCT_TYPES[key].sizes[0]);
    setPressDone(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result);
      setPressDone(false);
    };
    reader.readAsDataURL(file);
  };

  // Bulk Discount Calculator
  const discountRate = quantity >= 15 ? 0.25 : quantity >= 5 ? 0.15 : 0;
  const unitPrice = Math.round(currentProduct.basePrice * (1 - discountRate));
  const perPieceSavings = currentProduct.basePrice - unitPrice;
  const totalPrice = unitPrice * quantity;

  // Trigger Animated Mechanical Heat-Press
  const handleHeatPress = () => {
    if (isPressing) return;
    setIsPressing(true);
    setPressDone(false);
    setShowSteam(false);
    setPressProgress(0);

    // Animate platen descending
    if (platenRef.current) {
      gsap.fromTo(
        platenRef.current,
        { y: -220, opacity: 0.95 },
        { y: 0, duration: 0.45, ease: "power3.inOut" }
      );
    }

    const start = Date.now();
    const duration = 2500;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setPressProgress(pct);
      if (elapsed >= duration) {
        clearInterval(interval);
        // Lift platen back up
        if (platenRef.current) {
          gsap.to(platenRef.current, {
            y: -240,
            duration: 0.45,
            ease: "power3.out",
            onComplete: () => {
              setIsPressing(false);
              setPressDone(true);
              setShowSteam(true);
              setTimeout(() => setShowSteam(false), 1600);
            },
          });
        } else {
          setIsPressing(false);
          setPressDone(true);
        }
      }
    }, 40);
  };

  const handleAddCustomToBag = () => {
    onAddToCart({
      id: `custom-${productKey}-${Date.now()}`,
      type: productKey,
      title: `Custom ${currentProduct.name}`,
      price: unitPrice,
      color: baseColor.name,
      size,
      customText: customText || "Graphic Only",
      presetName: uploadedImage ? "Custom Photo Upload" : presetId,
      quantity,
    });
  };

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi INKCRAFT STUDIO! I'd like to order:\n• Product: Custom ${currentProduct.name}\n• Base Colour: ${baseColor.name}\n• Size: ${size}\n• Quantity: ${quantity} pc(s) (₹${unitPrice}/pc = ₹${totalPrice})\n• Custom Text: "${customText || "None"}"\n• Graphic: ${uploadedImage ? "My Uploaded Photo (will send image here)" : presetId}`
  )}`;

  return (
    <section id="studio" className="relative py-16 sm:py-24 border-b border-[#E7E0D5]">
      <span className="reg-mark absolute top-5 left-5 text-[#141311]/30" />
      <span className="reg-mark absolute top-5 right-5 text-[#141311]/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E63B2E] font-semibold">
            03 / Interactive Customizer
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#141311] mt-2">
            LIVE PRINT{" "}
            <span className="font-serif italic font-normal text-[#1D4ED8]">
              Heat-Press Studio
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: Mechanical Heat-Press Stage (Sticky on mobile ~40dvh & desktop) */}
          <div className="lg:col-span-6 sticky top-14 lg:top-24 z-20">
            <div className="relative rounded-3xl bg-white border border-[#E7E0D5] p-3.5 sm:p-6 lg:p-8 shadow-[0_24px_60px_-15px_rgba(20,19,17,0.14)] overflow-hidden studio-grid">
              {/* Top Spec Readout */}
              <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isPressing ? "bg-[#E63B2E] animate-ping" : "bg-[#16A34A]"
                    }`}
                  />
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#141311]">
                    {isPressing
                      ? "PRESSING AT 195°C..."
                      : pressDone
                        ? "HEAT-PRESS COMPLETE ✓"
                        : "PLATEN READY • 195°C"}
                  </span>
                </div>
                <span className="font-mono text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#F7F3EC] border border-[#E7E0D5] truncate max-w-[150px] sm:max-w-none">
                  {currentProduct.spec}
                </span>
              </div>

              {/* Mechanical Heat-Press Machine Chamber (~40dvh on mobile) */}
              <div className="relative h-[34dvh] min-h-[200px] max-h-[270px] lg:max-h-none lg:h-[380px] flex items-center justify-center rounded-2xl bg-[#F7F3EC]/60 border border-[#E7E0D5] overflow-hidden">
                {/* Product Mockup */}
                <div className="w-[180px] h-[200px] sm:w-[230px] sm:h-[250px] lg:w-[290px] lg:h-[320px]">
                  <ProductMockup
                    type={productKey}
                    colorHex={baseColor.hex}
                    presetId={presetId}
                    uploadedImage={uploadedImage}
                    customText={customText}
                    textColor={textColor}
                    textFont={textFont}
                    scale={scale}
                  />
                </div>

                {/* Descending Mechanical Heat-Press Platen */}
                <div
                  ref={platenRef}
                  style={{ transform: "translateY(-240px)" }}
                  className={`absolute inset-x-6 top-6 h-[78%] rounded-2xl border-2 border-[#141311] bg-gradient-to-b from-[#2A2825] to-[#141311] text-[#F7F3EC] flex flex-col items-center justify-center p-6 shadow-2xl pointer-events-none ${
                    isPressing ? "ring-4 ring-[#E63B2E]/50" : ""
                  }`}
                >
                  {/* Warm Heating Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#E63B2E]/35 via-transparent to-transparent" />
                  <Flame className="w-9 h-9 text-[#F59E0B] mb-2 animate-pulse relative z-10" />
                  <p className="font-mono text-xs uppercase tracking-widest relative z-10">
                    Thermal Transfer • 195°C
                  </p>
                  <div className="w-full max-w-[220px] h-2.5 bg-white/15 rounded-full overflow-hidden mt-4 relative z-10">
                    <div
                      className="h-full bg-gradient-to-r from-[#F59E0B] to-[#E63B2E] transition-all duration-75"
                      style={{ width: `${pressProgress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] mt-2 text-[#F7F3EC]/80 relative z-10">
                    {pressProgress}% Curing Ink
                  </span>
                </div>

                {/* Steam & Sparkle Particles after lift */}
                {showSteam && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    {[
                      { left: "28%", delay: "0s" },
                      { left: "44%", delay: "0.15s" },
                      { left: "58%", delay: "0.08s" },
                      { left: "70%", delay: "0.22s" },
                    ].map((p, idx) => (
                      <div
                        key={idx}
                        className="animate-steam absolute bottom-24 flex items-center gap-1"
                        style={{ left: p.left, animationDelay: p.delay }}
                      >
                        <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                        <span className="w-3 h-3 rounded-full bg-white/80 blur-[2px]" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Heat Press Trigger Button */}
              <div className="mt-3 sm:mt-5 flex flex-row items-center gap-2.5">
                <button
                  onClick={handleHeatPress}
                  disabled={isPressing}
                  data-magnetic
                  data-cursor="PRINT"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-4 sm:px-6 rounded-full bg-[#E63B2E] text-white font-display font-bold text-xs sm:text-sm tracking-wide hover:bg-[#cf3024] disabled:opacity-60 transition-all shadow-md"
                >
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>
                    {isPressing ? "HEAT PRESSING..." : "HEAT PRESS PREVIEW"}
                  </span>
                </button>
                {pressDone && (
                  <span className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-[#16A34A]/10 text-[#16A34A] font-mono text-[11px] font-semibold shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Ready
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Controls & Bulk Discount Calculator */}
          <div className="lg:col-span-6 space-y-6 bg-white rounded-3xl border border-[#E7E0D5] p-5 sm:p-8">
            {/* 1. Product Selector */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-2">
                1. Choose Product
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {Object.values(PRODUCT_TYPES).map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => handleProductSwitch(prod.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      productKey === prod.id
                        ? "bg-[#141311] text-[#F7F3EC] border-[#141311]"
                        : "bg-[#F7F3EC]/70 text-[#141311] border-[#E7E0D5] hover:border-[#141311]"
                    }`}
                  >
                    {prod.shortName}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Base Color & Size */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-2">
                  2. Base Colour ({baseColor.name})
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {currentProduct.colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setBaseColor(c)}
                      title={c.name}
                      className={`w-7 h-7 rounded-full border transition-transform ${
                        baseColor.hex === c.hex
                          ? "scale-115 ring-2 ring-[#E63B2E] ring-offset-2 border-[#141311]"
                          : "border-[#141311]/25 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-2">
                  3. Size / Variant
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {currentProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                        size === s
                          ? "bg-[#141311] text-[#F7F3EC] border-[#141311]"
                          : "bg-[#F7F3EC]/60 text-[#141311] border-[#E7E0D5]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Upload Photo OR Pick Preset */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-[11px] uppercase tracking-wider text-[#141311]/60">
                  4. Upload Photo or Pick Graphic
                </label>
                {uploadedImage && (
                  <button
                    onClick={() => setUploadedImage(null)}
                    className="font-mono text-[11px] text-[#E63B2E] underline"
                  >
                    Clear Photo
                  </button>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <label className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-dashed border-[#141311]/25 bg-[#F7F3EC]/60 hover:border-[#E63B2E] cursor-pointer transition-colors text-xs font-semibold text-[#141311]">
                  <Upload className="w-4 h-4 text-[#E63B2E]" />
                  <span>{uploadedImage ? "Change Photo" : "Upload Your Photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <div className="grid grid-cols-2 gap-1.5">
                  {GRAPHIC_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setUploadedImage(null);
                        setPresetId(p.id);
                      }}
                      className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold border text-left truncate transition-colors ${
                        !uploadedImage && presetId === p.id
                          ? "bg-[#141311] text-[#F7F3EC] border-[#141311]"
                          : "bg-white text-[#141311] border-[#E7E0D5] hover:border-[#141311]"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Custom Text, Font, Color & Scale */}
            <div className="space-y-4 pt-2 border-t border-[#E7E0D5]">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-1.5">
                    5. Custom Text
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Type name or quote..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F3EC]/70 border border-[#E7E0D5] text-sm font-medium focus:outline-none focus:border-[#141311]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-1.5">
                    Font Style
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["Syne", "Serif", "Mono"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setTextFont(f)}
                        className={`py-2.5 rounded-xl text-xs font-semibold border ${
                          textFont === f
                            ? "bg-[#141311] text-[#F7F3EC] border-[#141311]"
                            : "bg-[#F7F3EC]/60 text-[#141311] border-[#E7E0D5]"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-1.5">
                    Text Ink Colour
                  </label>
                  <div className="flex items-center gap-2">
                    {TEXT_COLORS.map((tc) => (
                      <button
                        key={tc.hex}
                        onClick={() => setTextColor(tc.hex)}
                        title={tc.name}
                        className={`w-6 h-6 rounded-full border text-[9px] font-bold flex items-center justify-center ${
                          textColor === tc.hex
                            ? "ring-2 ring-[#E63B2E] ring-offset-1 border-[#141311]"
                            : "border-[#141311]/25"
                        }`}
                        style={{
                          backgroundColor: tc.hex === "auto" ? "#F7F3EC" : tc.hex,
                        }}
                      >
                        {tc.hex === "auto" ? "A" : ""}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#141311]/60 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Sliders className="w-3 h-3" /> Artwork Scale
                    </span>
                    <span>{Math.round(scale * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0.7"
                    max="1.25"
                    step="0.05"
                    value={scale}
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className="w-full accent-[#E63B2E]"
                  />
                </div>
              </div>
            </div>

            {/* 5. Live Bulk Discount Calculator */}
            <div className="rounded-2xl bg-[#F7F3EC] border border-[#E7E0D5] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#141311]">
                  Live Bulk Discount Calculator
                </span>
                <div className="flex items-center gap-1.5 font-mono text-[10px]">
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      quantity < 5
                        ? "bg-[#141311] text-white"
                        : "bg-white text-[#141311]/60"
                    }`}
                  >
                    1+ Std
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      quantity >= 5 && quantity < 15
                        ? "bg-[#1D4ED8] text-white"
                        : "bg-white text-[#141311]/60"
                    }`}
                  >
                    5+ (15% OFF)
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      quantity >= 15
                        ? "bg-[#E63B2E] text-white"
                        : "bg-white text-[#141311]/60"
                    }`}
                  >
                    15+ (25% OFF)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-[#E7E0D5] font-bold hover:border-[#141311]"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                    }
                    className="w-16 text-center py-1.5 rounded-lg bg-white border border-[#E7E0D5] font-mono text-sm font-bold"
                  />
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-lg bg-white border border-[#E7E0D5] font-bold hover:border-[#141311]"
                  >
                    +
                  </button>
                </div>

                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-[#141311]">
                    ₹{totalPrice}{" "}
                    <span className="text-xs font-normal text-[#141311]/60">
                      (₹{unitPrice}/pc)
                    </span>
                  </div>
                  {perPieceSavings > 0 ? (
                    <div className="text-[11px] font-semibold text-[#16A34A]">
                      Saving ₹{perPieceSavings}/pc ({Math.round(discountRate * 100)}% OFF)
                    </div>
                  ) : (
                    <div className="text-[11px] text-[#141311]/55">
                      Add {5 - quantity} more for 15% OFF
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 6. Final Studio CTAs */}
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <button
                onClick={handleAddCustomToBag}
                data-magnetic
                data-cursor="ADD +"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#141311] text-[#F7F3EC] font-semibold text-sm hover:bg-[#E63B2E] transition-colors shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Custom Design to Bag</span>
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                data-cursor="CHAT"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#16A34A] text-white font-semibold text-sm hover:bg-[#15803D] transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Order</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
