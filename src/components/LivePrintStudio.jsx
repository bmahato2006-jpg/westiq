import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Upload, Flame, ShoppingBag, MessageCircle, Sliders } from "lucide-react";
import { PRODUCT_TYPES } from "../data/products";
import { WHATSAPP_NUMBER } from "../config";

const TEXT_COLORS = [
  { name: "Ink Black", hex: "#121212" },
  { name: "Warm Paper", hex: "#F6F4EF" },
  { name: "Vermilion", hex: "#D9381E" },
];

export default function LivePrintStudio({ selectedProductType, onAddToCart }) {
  const [productKey, setProductKey] = useState(selectedProductType || "tshirt");
  const currentProduct = PRODUCT_TYPES[productKey];

  const [baseColor, setBaseColor] = useState(PRODUCT_TYPES.tshirt.colors[0]);
  const [size, setSize] = useState(PRODUCT_TYPES.tshirt.sizes[2] || "L");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [customText, setCustomText] = useState("WESTIQ");
  const [textColor, setTextColor] = useState("#121212");
  const [textFont, setTextFont] = useState("Syne");
  const [scale, setScale] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const [isPressing, setIsPressing] = useState(false);
  const [pressProgress, setPressProgress] = useState(0);
  const [pressDone, setPressDone] = useState(false);

  const platenRef = useRef(null);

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

  const discountRate = quantity >= 15 ? 0.25 : quantity >= 5 ? 0.15 : 0;
  const unitPrice = Math.round(currentProduct.basePrice * (1 - discountRate));
  const perPieceSavings = currentProduct.basePrice - unitPrice;
  const totalPrice = unitPrice * quantity;

  const handleHeatPress = () => {
    if (isPressing) return;
    setIsPressing(true);
    setPressDone(false);
    setPressProgress(0);

    if (platenRef.current) {
      gsap.fromTo(
        platenRef.current,
        { y: -260 },
        { y: 0, duration: 0.45, ease: "power3.inOut" }
      );
    }

    const start = Date.now();
    const duration = 2200;
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setPressProgress(pct);
      if (elapsed >= duration) {
        clearInterval(interval);
        if (platenRef.current) {
          gsap.to(platenRef.current, {
            y: -260,
            duration: 0.45,
            ease: "power3.out",
            onComplete: () => {
              setIsPressing(false);
              setPressDone(true);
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
      customText: customText || "Artwork Only",
      quantity,
    });
  };

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi WESTIQ! I'd like to order:\n• Product: Custom ${currentProduct.name}\n• Base Colour: ${baseColor.name}\n• Size: ${size}\n• Quantity: ${quantity} pc(s) (₹${unitPrice}/pc = ₹${totalPrice})\n• Custom Text: "${customText || "None"}"\n• Artwork: ${uploadedImage ? "Custom Photo Upload (will send here)" : "Studio Typography"}`
  )}`;

  return (
    <section id="studio" className="py-16 sm:py-24 border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-6 border-b border-[#E5E0D8]">
          <p className="font-mono text-xs uppercase tracking-widest text-[#121212]/55">
            03 / Interactive Print Studio
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#121212] mt-2">
            Preview your{" "}
            <span className="font-serif italic font-normal">
              custom print.
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Sticky Editorial Studio Canvas */}
          <div className="lg:col-span-6 sticky top-14 lg:top-24 z-20">
            <div className="bg-white border border-[#E5E0D8] p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[11px] text-[#121212]/65">
                <span className="uppercase tracking-wider">
                  {isPressing
                    ? "Heat Press • 195°C"
                    : pressDone
                      ? "Press Complete"
                      : "Live Preview"}
                </span>
                <span className="truncate">{currentProduct.spec}</span>
              </div>

              {/* Aspect-Locked Product Photography + Live Artwork Overlay */}
              <div className="relative h-[34dvh] min-h-[210px] max-h-[280px] lg:max-h-none lg:h-[420px] w-full overflow-hidden bg-[#EAE6DD] border border-[#E5E0D8]">
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover"
                />

                {/* Live Custom Artwork / Text Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div
                    className="flex flex-col items-center justify-center p-3 transition-transform duration-200"
                    style={{ transform: `scale(${scale})` }}
                  >
                    {uploadedImage && (
                      <div className="w-20 h-20 sm:w-28 sm:h-28 overflow-hidden border border-[#121212]/20 bg-white mb-2">
                        <img
                          src={uploadedImage}
                          alt="Uploaded artwork"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    {customText && (
                      <span
                        className="px-2.5 py-1 bg-[#F6F4EF]/85 border border-[#E5E0D8] font-bold tracking-tight text-center max-w-[180px] truncate"
                        style={{
                          color: textColor,
                          fontFamily:
                            textFont === "Serif"
                              ? '"Instrument Serif", serif'
                              : textFont === "Mono"
                                ? '"JetBrains Mono", monospace'
                                : '"Syne", sans-serif',
                          fontStyle: textFont === "Serif" ? "italic" : "normal",
                          fontSize: "13px",
                        }}
                      >
                        {customText}
                      </span>
                    )}
                  </div>
                </div>

                {/* Restrained Mechanical Platen */}
                <div
                  ref={platenRef}
                  style={{ transform: "translateY(-260px)" }}
                  className="absolute inset-x-0 top-0 h-full bg-[#121212] text-[#F6F4EF] flex flex-col items-center justify-center p-6 pointer-events-none"
                >
                  <Flame className="w-6 h-6 text-[#D9381E] mb-2 stroke-[1.75]" />
                  <p className="font-mono text-xs uppercase tracking-widest">
                    Thermal Transfer • 195°C
                  </p>
                  <div className="w-full max-w-[200px] h-1 bg-white/15 mt-4 overflow-hidden">
                    <div
                      className="h-full bg-[#D9381E] transition-all duration-75"
                      style={{ width: `${pressProgress}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] mt-2 opacity-70">
                    {pressProgress}%
                  </span>
                </div>
              </div>

              {/* Heat Press Trigger */}
              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={handleHeatPress}
                  disabled={isPressing}
                  data-cursor="PRINT"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#121212] text-[#F6F4EF] text-xs sm:text-sm font-medium hover:bg-[#D9381E] disabled:opacity-60 transition-colors"
                >
                  <Flame className="w-4 h-4 stroke-[1.75]" />
                  <span>
                    {isPressing ? "Pressing..." : "Heat Press Preview"}
                  </span>
                </button>
                {pressDone && (
                  <span className="font-mono text-xs text-[#121212] px-3 py-2 border border-[#E5E0D8]">
                    Ready
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Controls & Bulk Calculator */}
          <div className="lg:col-span-6 space-y-6 bg-white border border-[#E5E0D8] p-5 sm:p-8">
            {/* 1. Product */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-2">
                1. Product
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {Object.values(PRODUCT_TYPES).map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => handleProductSwitch(prod.id)}
                    className={`py-2.5 px-3 text-xs font-medium border transition-colors ${
                      productKey === prod.id
                        ? "bg-[#121212] text-[#F6F4EF] border-[#121212]"
                        : "bg-transparent text-[#121212] border-[#E5E0D8] hover:border-[#121212]"
                    }`}
                  >
                    {prod.shortName}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Base Colour & Size */}
            <div className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-[#E5E0D8]">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-2">
                  2. Colour ({baseColor.name})
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {currentProduct.colors.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setBaseColor(c)}
                      title={c.name}
                      className={`min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 sm:w-7 sm:h-7 rounded-full border transition-transform ${
                        baseColor.hex === c.hex
                          ? "ring-2 ring-[#121212] ring-offset-2 border-[#121212]"
                          : "border-[#121212]/25"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-2">
                  3. Size
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {currentProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                        size === s
                          ? "bg-[#121212] text-[#F6F4EF] border-[#121212]"
                          : "bg-transparent text-[#121212] border-[#E5E0D8]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Photo Upload */}
            <div className="pt-4 border-t border-[#E5E0D8]">
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-[11px] uppercase tracking-wider text-[#121212]/55">
                  4. Upload Artwork
                </label>
                {uploadedImage && (
                  <button
                    onClick={() => setUploadedImage(null)}
                    className="font-mono text-[11px] text-[#D9381E] underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <label className="flex items-center justify-center gap-2 py-3 px-4 border border-dashed border-[#121212]/30 bg-[#F6F4EF]/50 hover:border-[#121212] cursor-pointer transition-colors text-xs font-medium text-[#121212]">
                <Upload className="w-4 h-4 stroke-[1.75]" />
                <span>
                  {uploadedImage ? "Change Uploaded Image" : "Upload Photo (PNG / JPG)"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* 4. Text, Font, Colour & Scale */}
            <div className="space-y-4 pt-4 border-t border-[#E5E0D8]">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-1.5">
                    5. Custom Text
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Type text..."
                    className="w-full px-3.5 py-2.5 bg-[#F6F4EF]/60 border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#121212]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-1.5">
                    Typeface
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {["Syne", "Serif", "Mono"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setTextFont(f)}
                        className={`py-2.5 text-xs font-medium border ${
                          textFont === f
                            ? "bg-[#121212] text-[#F6F4EF] border-[#121212]"
                            : "bg-transparent text-[#121212] border-[#E5E0D8]"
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
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-1.5">
                    Text Ink
                  </label>
                  <div className="flex items-center gap-2.5">
                    {TEXT_COLORS.map((tc) => (
                      <button
                        key={tc.hex}
                        onClick={() => setTextColor(tc.hex)}
                        title={tc.name}
                        className={`w-6 h-6 rounded-full border ${
                          textColor === tc.hex
                            ? "ring-2 ring-[#121212] ring-offset-1 border-[#121212]"
                            : "border-[#121212]/25"
                        }`}
                        style={{ backgroundColor: tc.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#121212]/55 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Sliders className="w-3 h-3" /> Scale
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
                    className="w-full accent-[#121212]"
                  />
                </div>
              </div>
            </div>

            {/* 5. Bulk Tier Calculator */}
            <div className="bg-[#F6F4EF] border border-[#E5E0D8] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="uppercase tracking-wider text-[#121212]/70">
                  Quantity &amp; Bulk Pricing
                </span>
                <span className="text-[#121212]/60">
                  5+ (15% off) • 15+ (25% off)
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 bg-white border border-[#E5E0D8] font-medium hover:border-[#121212]"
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
                    className="w-14 text-center py-1.5 bg-white border border-[#E5E0D8] font-mono text-sm font-semibold"
                  />
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 bg-white border border-[#E5E0D8] font-medium hover:border-[#121212]"
                  >
                    +
                  </button>
                </div>

                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-[#121212]">
                    ₹{totalPrice}{" "}
                    <span className="text-xs font-normal text-[#121212]/60">
                      (₹{unitPrice}/pc)
                    </span>
                  </div>
                  {perPieceSavings > 0 && (
                    <div className="text-[11px] text-[#D9381E]">
                      Saving ₹{perPieceSavings}/pc
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 6. CTAs */}
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <button
                onClick={handleAddCustomToBag}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#D9381E] text-white font-medium text-sm hover:bg-[#b82d17] transition-colors"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                <span>Add Custom Design</span>
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-[#121212] text-[#121212] font-medium text-sm hover:bg-[#121212] hover:text-[#F6F4EF] transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
