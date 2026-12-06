import React from "react";
import { Home, Grid2x2, Flame, ShoppingBag } from "lucide-react";

export default function MobileBottomBar({
  activeTab,
  cartCount,
  onScrollTo,
  onOpenCart,
}) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-lg bg-[#F7F3EC]/92 border-t border-[#E7E0D5] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-10px_rgba(20,19,17,0.12)]"
    >
      <div className="grid grid-cols-4 items-center gap-1.5 max-w-md mx-auto">
        {/* Home */}
        <button
          onClick={() => onScrollTo("hero")}
          className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
            activeTab === "hero"
              ? "text-[#E63B2E] font-bold"
              : "text-[#141311]/70 font-medium"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[11px] mt-0.5">Home</span>
        </button>

        {/* Catalog */}
        <button
          onClick={() => onScrollTo("catalog")}
          className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
            activeTab === "catalog"
              ? "text-[#E63B2E] font-bold"
              : "text-[#141311]/70 font-medium"
          }`}
        >
          <Grid2x2 className="w-5 h-5" />
          <span className="text-[11px] mt-0.5">Catalog</span>
        </button>

        {/* Highlighted Center Studio Pill */}
        <button
          onClick={() => onScrollTo("studio")}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-2xl bg-[#141311] text-[#F7F3EC] shadow-md active:scale-95 transition-transform"
        >
          <Flame className="w-5 h-5 text-[#F59E0B]" />
          <span className="text-[11px] font-bold mt-0.5">Studio</span>
        </button>

        {/* Bag */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1.5 rounded-2xl text-[#141311]/80 font-medium active:scale-95 transition-transform"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E63B2E] text-white font-mono text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </div>
          <span className="text-[11px] mt-0.5">Bag</span>
        </button>
      </div>
    </nav>
  );
}
