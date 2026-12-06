import React, { useState } from "react";
import { ShoppingBag, Wand2, Gift, Sparkles } from "lucide-react";
import ProductMockup from "./ProductMockup";
import { CATALOG_PRODUCTS, COMBO_BANNER_ITEM } from "../data/studioData";

const CATEGORIES = ["All", "T-Shirts", "Cups & Mugs", "Keychains", "Photo Frames", "Gift Combos"];

export default function ProductCatalog({ onCustomizeProduct, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((item) => item.category === activeCategory);

  const handleCardTilt = (e) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const resetCardTilt = (e) => {
    e.currentTarget.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <section id="catalog" className="relative py-16 sm:py-24 border-b border-[#E7E0D5]">
      <span className="reg-mark absolute top-5 left-5 text-[#141311]/30" />
      <span className="reg-mark absolute top-5 right-5 text-[#141311]/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E63B2E] font-semibold">
              02 / Curated Studio Blanks
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#141311] mt-2">
              READY TO{" "}
              <span className="font-serif italic font-normal text-[#E63B2E]">
                Personalize
              </span>
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`snap-start shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#141311] text-[#F7F3EC] shadow-sm"
                      : "bg-white text-[#141311]/75 border border-[#E7E0D5] hover:border-[#141311]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Mobile / 3-Column Desktop Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              data-tilt-card
              onMouseMove={handleCardTilt}
              onMouseLeave={resetCardTilt}
              data-cursor="VIEW"
              className="group bg-white rounded-2xl sm:rounded-3xl border border-[#E7E0D5] p-3 sm:p-5 flex flex-col justify-between transition-transform duration-200 ease-out shadow-xs hover:shadow-[0_20px_45px_-15px_rgba(20,19,17,0.12)]"
            >
              <div>
                {/* Top Badge & Price */}
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2 sm:mb-3">
                  <span
                    className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: item.badgeColor }}
                  >
                    {item.badge}
                  </span>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className="text-[10px] sm:text-xs line-through text-[#141311]/40">
                      ₹{item.mrp}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#141311]">
                      ₹{item.price}
                    </span>
                  </div>
                </div>

                {/* Mockup Preview Stage */}
                <div className="h-36 sm:h-56 rounded-xl sm:rounded-2xl bg-[#F7F3EC]/75 border border-[#E7E0D5]/70 flex items-center justify-center p-2 sm:p-4 overflow-hidden mb-3 sm:mb-4">
                  <ProductMockup
                    type={item.type}
                    colorHex={item.defaultColor}
                    presetId={item.presetId}
                    customText={item.customText}
                    textColor="auto"
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <h3 className="font-display font-bold text-sm sm:text-lg text-[#141311] leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#141311]/65 mt-1 line-clamp-2">
                  {item.subtitle}
                </p>
              </div>

              {/* Card Actions */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5 mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-[#E7E0D5]">
                <button
                  onClick={() =>
                    onCustomizeProduct(item.type === "combo" ? "tshirt" : item.type)
                  }
                  data-cursor="CUSTOMIZE"
                  className="inline-flex items-center justify-center gap-1 py-2 px-2 sm:py-2.5 sm:px-3 rounded-xl bg-[#F7F3EC] border border-[#E7E0D5] text-[#141311] text-[11px] sm:text-xs font-semibold hover:bg-[#141311] hover:text-[#F7F3EC] transition-colors"
                >
                  <Wand2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">Customize</span>
                </button>
                <button
                  onClick={() =>
                    onAddToCart({
                      id: item.id,
                      type: item.type,
                      title: item.title,
                      price: item.price,
                      color: item.defaultColor,
                      size: item.type === "tshirt" ? "L" : "Standard",
                      customText: item.customText,
                      quantity: 1,
                    })
                  }
                  data-cursor="ADD +"
                  className="inline-flex items-center justify-center gap-1 py-2 px-2 sm:py-2.5 sm:px-3 rounded-xl bg-[#141311] text-[#F7F3EC] text-[11px] sm:text-xs font-semibold hover:bg-[#E63B2E] transition-colors"
                >
                  <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span>+ Add</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Highlighted Bestseller Gift Combo Banner */}
        <div className="mt-12 rounded-3xl bg-[#141311] text-[#F7F3EC] p-6 sm:p-10 border border-[#141311] relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#E63B2E]/20 blur-2xl pointer-events-none" />
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F59E0B] text-[#141311] font-mono text-[11px] font-bold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" />
                <span>Bestseller Gift Combo • Save 48%</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                {COMBO_BANNER_ITEM.title}
              </h3>
              <p className="text-sm sm:text-base text-[#F7F3EC]/75">
                {COMBO_BANNER_ITEM.subtitle} — packed in our signature kraft gift
                box with a handwritten note card.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="font-mono">
                  <span className="text-sm line-through text-[#F7F3EC]/45 mr-2">
                    ₹{COMBO_BANNER_ITEM.mrp}
                  </span>
                  <span className="text-3xl font-bold text-[#F59E0B]">
                    ₹{COMBO_BANNER_ITEM.price}
                  </span>
                </div>
                <button
                  onClick={() =>
                    onAddToCart({
                      id: COMBO_BANNER_ITEM.id,
                      type: "combo",
                      title: COMBO_BANNER_ITEM.title,
                      price: COMBO_BANNER_ITEM.price,
                      color: COMBO_BANNER_ITEM.color,
                      size: COMBO_BANNER_ITEM.size,
                      customText: COMBO_BANNER_ITEM.customText,
                      quantity: 1,
                    })
                  }
                  data-magnetic
                  data-cursor="ADD +"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E63B2E] text-white font-semibold text-sm hover:bg-[#d12f23] transition-colors shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>1-Click Add Combo to Bag</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 h-52 sm:h-60 flex items-center justify-center">
              <ProductMockup
                type="combo"
                presetId="polaroid-love"
                customText="GIFT BOX"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
