import React, { useEffect, useState } from "react";
import { Star, BadgeCheck, X, ShoppingBag } from "lucide-react";
import { REVIEWS_DATA, LIVE_TOAST_ORDERS } from "../data/studioData";

export default function Reviews() {
  const [toastIndex, setToastIndex] = useState(0);
  const [toastDismissed, setToastDismissed] = useState(false);

  useEffect(() => {
    if (toastDismissed) return;
    const timer = setInterval(() => {
      setToastIndex((prev) => (prev + 1) % LIVE_TOAST_ORDERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [toastDismissed]);

  const currentOrder = LIVE_TOAST_ORDERS[toastIndex];

  return (
    <section id="reviews" className="relative py-16 sm:py-24 border-b border-[#E7E0D5]">
      <span className="reg-mark absolute top-5 left-5 text-[#141311]/30" />
      <span className="reg-mark absolute top-5 right-5 text-[#141311]/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E63B2E] font-semibold">
              05 / Studio Wall of Love
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#141311] mt-2">
              LOVED ACROSS{" "}
              <span className="font-serif italic font-normal text-[#1D4ED8]">
                28+ Indian Cities
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E7E0D5] font-mono text-xs">
            <span className="flex text-[#F59E0B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span className="font-bold text-[#141311]">4.9 / 5.0</span>
            <span className="text-[#141311]/55">(1,400+ Orders)</span>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS_DATA.map((rev) => (
            <article
              key={rev.id}
              className={`${rev.span} bg-white rounded-3xl border border-[#E7E0D5] p-6 sm:p-7 flex flex-col justify-between shadow-xs`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F7F3EC] border border-[#E7E0D5] font-mono text-[10px] font-semibold text-[#141311]">
                    <BadgeCheck className="w-3 h-3 text-[#16A34A]" />
                    {rev.tag}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#141311]/85 leading-relaxed">
                  “{rev.quote}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E0D5] flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-sm text-[#141311]">
                    {rev.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#141311]/55">
                    {rev.city} • {rev.product}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Subtle Dismissible Bottom-Left Live Order Toast */}
      {!toastDismissed && (
        <div className="fixed bottom-20 md:bottom-5 left-3 right-3 sm:right-auto sm:left-6 z-30 sm:max-w-xs bg-white/95 backdrop-blur-md border border-[#E7E0D5] rounded-2xl p-3 sm:p-3.5 shadow-[0_16px_40px_-10px_rgba(20,19,17,0.18)] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#141311] text-[#F7F3EC] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <div className="text-xs leading-snug pr-2">
            <p className="text-[#141311] font-medium">
              <strong className="font-semibold">{currentOrder.name}</strong> from{" "}
              {currentOrder.city} ordered{" "}
              <span className="text-[#E63B2E] font-semibold">
                {currentOrder.item}
              </span>
            </p>
            <p className="font-mono text-[10px] text-[#141311]/50 mt-0.5">
              {currentOrder.time} • Verified Print
            </p>
          </div>
          <button
            onClick={() => setToastDismissed(true)}
            aria-label="Dismiss recent order notification"
            className="p-1 rounded-full hover:bg-[#F7F3EC] text-[#141311]/50 hover:text-[#141311]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
