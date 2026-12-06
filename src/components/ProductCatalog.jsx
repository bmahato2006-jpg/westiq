import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  CATALOG_PRODUCTS,
  LOOKBOOK_FEATURED,
  COMBO_BANNER_ITEM,
} from "../data/products";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  "All",
  "T-Shirts",
  "Cups & Mugs",
  "Keychains",
  "Photo Frames",
  "Gift Combos",
];

export default function ProductCatalog({ onCustomizeProduct, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef(null);

  const filtered =
    activeCategory === "All"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".editorial-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const [featuredTee, stackedMug, stackedFrame] = LOOKBOOK_FEATURED;

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="py-16 sm:py-24 border-b border-[#E5E0D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* ASYMMETRIC LOOKBOOK GRID */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#121212]/55">
                02 / Editorial Lookbook
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#121212] mt-2">
                Single piece or 500 —{" "}
                <span className="font-serif italic font-normal">
                  same sharp print.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#121212]/65 max-w-xs">
              Heavyweight blanks curated in-house for sharp colour reproduction.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 border-b border-[#E5E0D8]">
            {/* Large Featured T-Shirt Visual */}
            <div className="lg:col-span-7 lg:border-r border-[#E5E0D8] py-6 lg:pr-8">
              <div
                data-cursor="VIEW"
                className="group relative aspect-[4/5] overflow-hidden bg-[#EAE6DD] editorial-reveal"
              >
                <img
                  src={featuredTee.image}
                  alt={featuredTee.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Quick-add bar sliding up on hover */}
                <div className="absolute inset-x-0 bottom-0 bg-[#F6F4EF]/95 border-t border-[#E5E0D8] p-4 flex items-center justify-between gap-3 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 ease-out">
                  <div>
                    <p className="font-display font-bold text-base tracking-tight text-[#121212]">
                      {featuredTee.title}
                    </p>
                    <p className="font-mono text-xs text-[#121212]/65">
                      ₹{featuredTee.price}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onCustomizeProduct(featuredTee.type)}
                      className="px-3.5 py-2 text-xs font-medium border border-[#121212]/25 text-[#121212] hover:border-[#121212]"
                    >
                      Customize
                    </button>
                    <button
                      onClick={() =>
                        onAddToCart({
                          id: featuredTee.id,
                          type: featuredTee.type,
                          title: featuredTee.title,
                          price: featuredTee.price,
                          color: featuredTee.defaultColor,
                          size: "L",
                          customText: "WESTIQ",
                          quantity: 1,
                        })
                      }
                      className="px-4 py-2 text-xs font-medium bg-[#121212] text-[#F6F4EF] hover:bg-[#D9381E] transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg tracking-tight text-[#121212]">
                    {featuredTee.title}
                  </h3>
                  <p className="text-sm text-[#121212]/65">
                    {featuredTee.subtitle}
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold text-[#121212]">
                  ₹{featuredTee.price}
                </span>
              </div>
            </div>

            {/* 2 Stacked Smaller Mug / Frame Cards */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#E5E0D8]">
              {[stackedMug, stackedFrame].map((item) => (
                <div key={item.id} className="py-6 lg:pl-8 flex-1 flex flex-col justify-between">
                  <div
                    data-cursor="VIEW"
                    className="group relative aspect-[4/3] overflow-hidden bg-[#EAE6DD] editorial-reveal"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-[#F6F4EF]/95 border-t border-[#E5E0D8] p-3 flex items-center justify-between gap-2 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 ease-out">
                      <span className="font-mono text-xs text-[#121212]">
                        ₹{item.price}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onCustomizeProduct(item.type)}
                          className="px-3 py-1.5 text-xs font-medium border border-[#121212]/25 text-[#121212]"
                        >
                          Customize
                        </button>
                        <button
                          onClick={() =>
                            onAddToCart({
                              id: item.id,
                              type: item.type,
                              title: item.title,
                              price: item.price,
                              color: item.defaultColor,
                              size: "Standard",
                              customText: "WESTIQ",
                              quantity: 1,
                            })
                          }
                          className="px-3.5 py-1.5 text-xs font-medium bg-[#121212] text-[#F6F4EF] hover:bg-[#D9381E] transition-colors"
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display font-bold text-base tracking-tight text-[#121212]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#121212]/65 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#121212] shrink-0">
                      ₹{item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FILTERABLE CATALOG */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <h3 className="font-display font-bold text-2xl tracking-tight text-[#121212]">
              All Studio Blanks
            </h3>
            <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`snap-start shrink-0 px-4 py-2 text-xs font-medium border transition-colors ${
                      active
                        ? "bg-[#121212] text-[#F6F4EF] border-[#121212]"
                        : "bg-transparent text-[#121212]/70 border-[#E5E0D8] hover:border-[#121212]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((item) => (
              <article key={item.id} className="group flex flex-col">
                <div
                  data-cursor="VIEW"
                  className="relative aspect-[4/5] overflow-hidden bg-[#EAE6DD] border border-[#E5E0D8]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Quick-Add Bar sliding up on hover (always visible on mobile) */}
                  <div className="absolute inset-x-0 bottom-0 bg-[#F6F4EF]/95 border-t border-[#E5E0D8] p-2 sm:p-3 grid grid-cols-2 gap-1.5 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <button
                      onClick={() =>
                        onCustomizeProduct(
                          item.type === "combo" ? "tshirt" : item.type
                        )
                      }
                      className="py-1.5 text-[11px] font-medium border border-[#121212]/25 text-[#121212] hover:border-[#121212]"
                    >
                      Customize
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
                          customText: "WESTIQ",
                          quantity: 1,
                        })
                      }
                      className="py-1.5 text-[11px] font-medium bg-[#121212] text-[#F6F4EF] hover:bg-[#D9381E] transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display font-bold text-sm tracking-tight text-[#121212] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#121212]/60 mt-0.5 line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="text-right font-mono shrink-0">
                    <span className="block text-xs font-semibold text-[#121212]">
                      ₹{item.price}
                    </span>
                    <span className="block text-[10px] line-through text-[#121212]/40">
                      ₹{item.mrp}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CLEAN GIFT COMBO STRIP */}
        <div className="border border-[#E5E0D8] bg-white p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#121212]/55">
              Gift Edition • Save ₹{COMBO_BANNER_ITEM.mrp - COMBO_BANNER_ITEM.price}
            </p>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#121212]">
              {COMBO_BANNER_ITEM.title}
            </h3>
            <p className="text-sm text-[#121212]/70 max-w-lg">
              {COMBO_BANNER_ITEM.subtitle}. Packed in kraft studio boxing.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="font-mono">
                <span className="text-sm line-through text-[#121212]/40 mr-2">
                  ₹{COMBO_BANNER_ITEM.mrp}
                </span>
                <span className="text-2xl font-bold text-[#121212]">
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D9381E] text-white font-medium text-sm hover:bg-[#b82d17] transition-colors"
              >
                <span>Add Gift Box</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>
          </div>
          <div className="md:col-span-5 aspect-[4/3] overflow-hidden bg-[#EAE6DD] border border-[#E5E0D8]">
            <img
              src={COMBO_BANNER_ITEM.image}
              alt={COMBO_BANNER_ITEM.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
