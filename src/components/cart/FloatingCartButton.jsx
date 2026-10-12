"use client";

import React from "react";
import { useCart } from "./CartContext";
import { ShoppingBag } from "lucide-react";
import { getCartThemeTokens } from "./cartThemeTokens";

export default function FloatingCartButton() {
  const { totalItemCount, openCart, isCartOpen, theme } = useCart();
  const tokens = getCartThemeTokens(theme);

  // If cart drawer is open, keep floating button hidden to avoid overlay conflicts
  if (isCartOpen) return null;

  return (
    <button
      type="button"
      onClick={openCart}
      className={`fixed bottom-[calc(1.5rem+var(--safe-area-bottom))] right-6 z-40 flex items-center gap-2.5 px-4 py-3 ${tokens.floatingButtonBg} rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 group`}
      aria-label="Open Cart"
    >
      <div className="relative">
        <ShoppingBag className="w-5 h-5 transition-transform group-hover:-rotate-6" />
        {totalItemCount > 0 && (
          <span className={`absolute -top-2 -right-2 ${tokens.floatingBadgeBg} text-[10px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs animate-in zoom-in-50 duration-200`}>
            {totalItemCount > 99 ? "99+" : totalItemCount}
          </span>
        )}
      </div>
      <span className="text-xs font-bold tracking-wide pr-1">
        {totalItemCount > 0 ? `${totalItemCount} Items` : "Cart"}
      </span>
    </button>
  );
}
