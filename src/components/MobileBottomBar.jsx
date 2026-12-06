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
      className="md:hidden fixed bottom-0 inset-x-0 z-40 backdrop-blur-lg bg-[#F6F4EF]/95 border-t border-[#E5E0D8] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-4 items-center gap-1.5 max-w-md mx-auto">
        <button
          onClick={() => onScrollTo("hero")}
          className={`flex flex-col items-center justify-center py-1.5 transition-colors ${
            activeTab === "hero"
              ? "text-[#D9381E] font-semibold"
              : "text-[#121212]/65 font-medium"
          }`}
        >
          <Home className="w-5 h-5 stroke-[1.75]" />
          <span className="text-[11px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => onScrollTo("catalog")}
          className={`flex flex-col items-center justify-center py-1.5 transition-colors ${
            activeTab === "catalog"
              ? "text-[#D9381E] font-semibold"
              : "text-[#121212]/65 font-medium"
          }`}
        >
          <Grid2x2 className="w-5 h-5 stroke-[1.75]" />
          <span className="text-[11px] mt-0.5">Lookbook</span>
        </button>

        <button
          onClick={() => onScrollTo("studio")}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-full bg-[#121212] text-[#F6F4EF]"
        >
          <Flame className="w-4 h-4 stroke-[1.75]" />
          <span className="text-[11px] font-medium mt-0.5">Studio</span>
        </button>

        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1.5 text-[#121212]/75 font-medium"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#D9381E] text-white font-mono text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-0.5">Bag</span>
        </button>
      </div>
    </nav>
  );
}
