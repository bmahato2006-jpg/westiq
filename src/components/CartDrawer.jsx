import React, { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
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

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === STUDIO_CONFIG.promoCode) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoApplied(false);
      setPromoError(`Invalid code. Use ${STUDIO_CONFIG.promoCode}`);
    }
  };

  const buildWhatsAppCheckoutUrl = () => {
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} x ${item.quantity} (₹${item.price * item.quantity})\n   Colour: ${item.color} | Size: ${item.size}${
          item.customText ? ` | Text: "${item.customText}"` : ""
        }`
    );

    const message = [
      `Hi ${STUDIO_CONFIG.brandName}, I'd like to place an order:`,
      "",
      ...lines,
      "",
      `Subtotal: ₹${subtotal}`,
      promoApplied ? `Promo (${STUDIO_CONFIG.promoCode}): -₹${discount}` : null,
      `Delivery: ${deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}`,
      `Total: ₹${grandTotal}`,
    ]
      .filter((l) => l !== null)
      .join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#121212]/45 backdrop-blur-xs"
      />

      <aside className="relative z-10 w-full sm:max-w-md bg-[#F6F4EF] h-[90dvh] sm:h-full rounded-t-2xl sm:rounded-none flex flex-col border-t sm:border-t-0 sm:border-l border-[#E5E0D8] overflow-hidden">
        <div className="sm:hidden bg-white pt-2.5 pb-1 flex justify-center">
          <span className="w-10 h-1 rounded-full bg-[#121212]/15" />
        </div>

        <div className="px-5 py-4 bg-white border-b border-[#E5E0D8] flex items-center justify-between">
          <h2 className="font-display font-bold text-base tracking-tight text-[#121212]">
            Bag ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            onClick={onClose}
            aria-label="Close bag"
            className="p-1.5 text-[#121212]/70 hover:text-[#121212]"
          >
            <X className="w-5 h-5 stroke-[1.75]" />
          </button>
        </div>

        {/* Free Delivery Note */}
        <div className="px-5 py-2.5 bg-white border-b border-[#E5E0D8] font-mono text-[11px] text-[#121212]/70">
          {freeDeliveryLeft === 0 && items.length > 0
            ? "Free Pan-India delivery unlocked."
            : `Add ₹${freeDeliveryLeft} more for free Pan-India delivery.`}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-6 h-6 text-[#121212]/35 mb-3 stroke-[1.5]" />
              <p className="font-display font-bold text-sm text-[#121212]">
                Your bag is empty
              </p>
              <p className="text-xs text-[#121212]/55 mt-1">
                Select a product from the lookbook or open the Print Studio.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E5E0D8] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#121212]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#121212]/55 mt-0.5">
                      {item.color} • {item.size}
                    </p>
                    {item.customText && (
                      <p className="font-mono text-[11px] text-[#121212]/75 mt-0.5">
                        Text: “{item.customText}”
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove item"
                    className="p-1 text-[#121212]/40 hover:text-[#D9381E]"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.75]" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E0D8]">
                  <div className="inline-flex items-center border border-[#E5E0D8]">
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center hover:bg-[#F6F4EF]"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono text-xs font-semibold px-2.5">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center hover:bg-[#F6F4EF]"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#121212]">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 sm:p-5 pb-[max(1rem,env(safe-area-inset-bottom))] bg-white border-t border-[#E5E0D8] space-y-3.5 sticky bottom-0">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={`Promo code (${STUDIO_CONFIG.promoCode})`}
                className="flex-1 px-3 py-2 bg-[#F6F4EF] border border-[#E5E0D8] font-mono text-xs uppercase focus:outline-none focus:border-[#121212]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#121212] text-[#F6F4EF] font-mono text-xs font-medium hover:bg-[#D9381E] transition-colors"
              >
                Apply
              </button>
            </form>
            {promoApplied && (
              <p className="font-mono text-[11px] text-[#121212]">
                {STUDIO_CONFIG.promoCode} applied (-₹{discount})
              </p>
            )}
            {promoError && (
              <p className="font-mono text-[11px] text-[#D9381E]">{promoError}</p>
            )}

            <div className="space-y-1 text-xs font-mono">
              <div className="flex justify-between text-[#121212]/65">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#121212]">
                  <span>Discount (10%)</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-[#121212]/65">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#121212] pt-2 border-t border-[#E5E0D8]">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <a
              href={buildWhatsAppCheckoutUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#D9381E] text-white font-medium text-sm hover:bg-[#b82d17] transition-colors"
            >
              <MessageCircle className="w-4 h-4 stroke-[1.75]" />
              <span>Place Order on WhatsApp • ₹{grandTotal}</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
