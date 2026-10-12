"use client";

import React from "react";
import { useCart } from "./CartContext";
import { CheckCircle2, MessageSquare, X, ArrowRight, ExternalLink } from "lucide-react";
import { getCartThemeTokens } from "./cartThemeTokens";

export default function OrderSuccessModal() {
  const { orderSuccess, closeOrderSuccess, theme } = useCart();
  const tokens = getCartThemeTokens(theme);

  if (!orderSuccess) return null;

  const { order, whatsappUrl, businessName } = orderSuccess;

  const handleOpenWhatsApp = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden text-center p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeOrderSuccess}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        {/* Header Content */}
        <div className="space-y-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
            Order Placed
          </span>
          <h3 className="text-xl font-bold text-slate-900">
            Order #{order?.orderNumber || "BS-XXXX"}
          </h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Your order has been recorded. Tap the button below to open WhatsApp and send your order details to <span className="font-semibold text-slate-700">{businessName || "the business"}</span>.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-left text-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Customer:</span>
            <span className="font-semibold text-slate-800">{order?.customerName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Mobile:</span>
            <span className="font-semibold text-slate-800">{order?.customerPhone}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-200/60 font-bold text-sm text-slate-900">
            <span>Grand Total:</span>
            <span className={tokens.accentText || "text-emerald-600"}>₹{order?.total ? order.total.toLocaleString("en-IN") : "0"}</span>
          </div>
        </div>

        {/* WhatsApp Action Button */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleOpenWhatsApp}
            className="w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm rounded-2xl shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2.5"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
            Send Order on WhatsApp
            <ExternalLink className="w-4 h-4 opacity-80" />
          </button>

          <p className="text-[11px] text-slate-400">
            * WhatsApp will open with your order details pre-filled. Simply tap <span className="font-semibold text-slate-600">Send</span>.
          </p>
        </div>

        {/* Continue Shopping Button */}
        <button
          type="button"
          onClick={closeOrderSuccess}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline underline-offset-4 transition"
        >
          Continue Browsing
        </button>
      </div>
    </div>
  );
}
