import React, { useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  Tag,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { STUDIO_CONFIG, WHATSAPP_NUMBER } from "../config";

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
}) {
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied
    ? Math.round((subtotal * STUDIO_CONFIG.promoDiscountPercent) / 100)
    : 0;
  const afterDiscount = subtotal - discount;
  const freeDeliveryLeft = Math.max(
    0,
    STUDIO_CONFIG.freeDeliveryThreshold - afterDiscount
  );
  const deliveryFee =
    items.length === 0 || freeDeliveryLeft === 0 ? 0 : STUDIO_CONFIG.deliveryCharge;
  const grandTotal = afterDiscount + deliveryFee;
  const progressPct = Math.min(
    100,
    Math.round((afterDiscount / STUDIO_CONFIG.freeDeliveryThreshold) * 100)
  );

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === STUDIO_CONFIG.promoCode) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoApplied(false);
      setPromoError(`Invalid code. Try ${STUDIO_CONFIG.promoCode}`);
    }
  };

  const buildWhatsAppCheckoutUrl = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} × ${item.quantity} (₹${item.price * item.quantity})\n   • Colour: ${item.color} | Size: ${item.size}${
          item.customText ? ` | Text: "${item.customText}"` : ""
        }`
    );

    const message = [
      `Hi *${STUDIO_CONFIG.brandName}*! I want to place an order:`,
      "",
      ...lines,
      "",
      `Subtotal: ₹${subtotal}`,
      promoApplied ? `Promo (${STUDIO_CONFIG.promoCode}): -₹${discount}` : null,
      `Delivery: ${deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}`,
      `*Total Payable: ₹${grandTotal}*`,
      "",
      "Please share payment & mockup confirmation!",
    ]
      .filter((l) => l !== null)
      .join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#141311]/55 backdrop-blur-xs"
      />

      {/* Bottom Sheet on Mobile (90dvh) / Slide-Over Drawer on Desktop */}
      <aside className="relative z-10 w-full sm:max-w-md bg-[#F7F3EC] h-[90dvh] sm:h-full rounded-t-3xl sm:rounded-none flex flex-col border-t sm:border-t-0 sm:border-l border-[#E7E0D5] shadow-2xl overflow-hidden">
        {/* Mobile Bottom-Sheet Drag Handle */}
        <div className="sm:hidden bg-white pt-2.5 pb-1 flex justify-center">
          <span className="w-10 h-1 rounded-full bg-[#141311]/20" />
        </div>

        {/* Header */}
        <div className="px-5 py-3.5 sm:py-4 bg-white border-b border-[#E7E0D5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E63B2E]" />
            <h2 className="font-display font-extrabold text-lg text-[#141311]">
              YOUR PRINT BAG ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 rounded-full hover:bg-[#F7F3EC] text-[#141311]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="px-5 py-3 bg-white border-b border-[#E7E0D5]">
          <div className="flex items-center justify-between text-xs font-medium mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[#141311]">
              <Truck className="w-3.5 h-3.5 text-[#1D4ED8]" />
              {freeDeliveryLeft === 0 && items.length > 0 ? (
                <strong className="text-[#16A34A]">
                  Unlocked FREE Pan-India Delivery!
                </strong>
              ) : (
                <>
                  Add <strong>₹{freeDeliveryLeft}</strong> more for{" "}
                  <strong>FREE Delivery</strong>
                </>
              )}
            </span>
            <span className="font-mono text-[11px] text-[#141311]/60">
              {progressPct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#F7F3EC] overflow-hidden border border-[#E7E0D5]">
            <div
              className="h-full bg-[#16A34A] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-white border border-[#E7E0D5] flex items-center justify-center mb-3">
                <ShoppingBag className="w-6 h-6 text-[#141311]/40" />
              </div>
              <p className="font-display font-bold text-base text-[#141311]">
                Your bag is empty
              </p>
              <p className="text-xs text-[#141311]/60 mt-1 max-w-[220px]">
                Customize a tee, mug, keychain, or frame in our Live Print Studio!
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#E7E0D5] p-4 flex flex-col gap-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#141311]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#141311]/60 mt-0.5">
                      {item.color} • Size: {item.size}
                    </p>
                    {item.customText && (
                      <p className="font-mono text-[11px] text-[#1D4ED8] mt-0.5">
                        Text: “{item.customText}”
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove item"
                    className="p-1.5 rounded-lg text-[#141311]/40 hover:text-[#E63B2E] hover:bg-[#F7F3EC]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E7E0D5]">
                  <div className="inline-flex items-center gap-2 bg-[#F7F3EC] rounded-lg p-1 border border-[#E7E0D5]">
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-md bg-white flex items-center justify-center hover:bg-[#141311] hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono text-xs font-bold px-1.5">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-md bg-white flex items-center justify-center hover:bg-[#141311] hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#141311]">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer: Sticky Promo & WhatsApp Checkout */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 pb-[max(1rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E7E0D5] space-y-3.5 sticky bottom-0">
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#141311]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={`Promo code (${STUDIO_CONFIG.promoCode})`}
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#F7F3EC] border border-[#E7E0D5] font-mono text-xs uppercase focus:outline-none focus:border-[#141311]"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#141311] text-[#F7F3EC] font-mono text-xs font-bold hover:bg-[#E63B2E] transition-colors"
              >
                APPLY
              </button>
            </form>
            {promoApplied && (
              <p className="font-mono text-[11px] text-[#16A34A] font-semibold">
                ✓ {STUDIO_CONFIG.promoCode} applied — 10% OFF (-₹{discount})
              </p>
            )}
            {promoError && (
              <p className="font-mono text-[11px] text-[#E63B2E]">{promoError}</p>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-[#141311]/70">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#16A34A]">
                  <span>Discount (10%)</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#141311]/70">
                <span>Pan-India Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#141311] pt-2 border-t border-[#E7E0D5]">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            {/* Place Order on WhatsApp */}
            <a
              href={buildWhatsAppCheckoutUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-[#16A34A] text-white font-semibold text-sm hover:bg-[#15803D] transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Place Order on WhatsApp • ₹{grandTotal}</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
