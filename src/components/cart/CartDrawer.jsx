"use client";

import React, { useState } from "react";
import { useCart } from "./CartContext";
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MapPin,
  Phone,
  User,
  ArrowRight,
  Package,
  Sparkles,
  Edit2,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { getCartThemeTokens } from "./cartThemeTokens";

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    items,
    updateQuantity,
    removeItem,
    clearCart,
    customerDetails,
    updateCustomerDetails,
    subtotal,
    grandTotal,
    placeOrder,
    isSubmittingOrder,
    orderError,
    theme,
  } = useCart();

  const tokens = getCartThemeTokens(theme);

  const [isEditingCustomer, setIsEditingCustomer] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editAddress, setEditAddress] = useState("");

  if (!isCartOpen) return null;

  const startEditCustomer = () => {
    setEditName(customerDetails.name || "");
    setEditPhone(customerDetails.phone || "");
    setEditAddress(customerDetails.address || "");
    setIsEditingCustomer(true);
  };

  const saveEditCustomer = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editPhone.trim() || !editAddress.trim()) return;

    updateCustomerDetails({
      name: editName.trim(),
      phone: editPhone.trim(),
      address: editAddress.trim(),
    });
    setIsEditingCustomer(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 animate-in fade-in"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="px-6 pt-[calc(1rem+var(--safe-area-top))] pb-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 ${tokens.rounded || "rounded-xl"} bg-slate-100 ${tokens.accentText} flex items-center justify-center font-bold`}>
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`font-bold text-slate-900 text-base ${tokens.headingFont}`}>{tokens.cartTitle || "Your Cart"}</h3>
                <p className="text-xs text-slate-500">
                  {items.length} {items.length === 1 ? "item" : "items"} selected
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[11px] font-semibold text-slate-400 hover:text-rose-500 transition px-2 py-1 rounded-md"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={closeCart}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400">
                  <ShoppingBag className="w-8 h-8 opacity-60" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-base">Your Cart is Empty</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Browse our products and services and click &quot;Add to Cart&quot; to begin your order.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  className="px-5 py-2.5 bg-[#3956BC] text-white text-xs font-bold rounded-xl shadow-md hover:bg-blue-700 transition"
                >
                  Explore Offerings
                </button>
              </div>
            ) : (
              <>
                {/* List of Cart Items */}
                <div className="space-y-3">
                  {items.map((item) => {
                    const isService = item.type === "service";
                    return (
                      <div
                        key={`${item.type}-${item.id}`}
                        className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-start gap-3.5 group hover:border-slate-300 transition"
                      >
                        {/* Item Image */}
                        <div className="w-14 h-14 rounded-xl bg-white border border-slate-200/60 overflow-hidden shrink-0 flex items-center justify-center p-1">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Package className="w-6 h-6 text-slate-300" />
                          )}
                        </div>

                        {/* Item Info */}
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span
                                className={`inline-block text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                                  isService
                                    ? "bg-purple-100 text-purple-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}
                              >
                                {isService ? "Service" : "Product"}
                              </span>
                              <h5 className="font-semibold text-xs text-slate-900 truncate">
                                {item.title}
                              </h5>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id, item.type)}
                              className="text-slate-400 hover:text-rose-500 p-1 transition"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Rate & Stepper */}
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-bold text-[#3956BC]">
                              ₹{(item.total || item.priceNumeric * item.quantity).toLocaleString("en-IN")}
                              <span className="text-[10px] font-normal text-slate-400 ml-1">
                                (₹{item.priceNumeric.toLocaleString("en-IN")}/ea)
                              </span>
                            </span>

                            <div className="flex items-center border border-slate-200 rounded-lg bg-white p-0.5 shadow-2xs">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.type, -1)}
                                className="w-6 h-6 rounded bg-slate-50 hover:bg-slate-100 text-slate-600 flex items-center justify-center font-bold transition"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center font-bold text-xs text-slate-800">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, item.type, 1)}
                                className="w-6 h-6 rounded bg-slate-50 hover:bg-slate-100 text-slate-600 flex items-center justify-center font-bold transition"
                                aria-label="Increase"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Customer Details Summary / Edit Box */}
                <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#3956BC]" />
                      Delivery Details
                    </span>
                    {!isEditingCustomer && (
                      <button
                        type="button"
                        onClick={startEditCustomer}
                        className="text-[11px] font-bold text-[#3956BC] hover:underline flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                    )}
                  </div>

                  {isEditingCustomer ? (
                    <form onSubmit={saveEditCustomer} className="space-y-2.5 pt-1">
                      <input
                        type="text"
                        placeholder="Full Name *"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Mobile Number *"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                        required
                      />
                      <textarea
                        rows={2}
                        placeholder="Delivery Address *"
                        value={editAddress}
                        onChange={(e) => setEditAddress(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs"
                        required
                      />
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setIsEditingCustomer(false)}
                          className="px-2.5 py-1 text-xs text-slate-500 hover:text-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3 py-1 bg-[#3956BC] text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" /> Save
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="text-xs space-y-1 text-slate-600">
                      <p className="font-semibold text-slate-900">
                        {customerDetails.name || "Name not provided"}
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-500">
                        <Phone className="w-3 h-3 text-slate-400" />
                        {customerDetails.phone || "Phone not provided"}
                      </p>
                      <p className="flex items-start gap-1.5 text-slate-500">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                          {customerDetails.address || "Address not provided"}
                        </span>
                      </p>
                    </div>
                  )}
                </div>

                {orderError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{orderError}</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer / Order Checkout Button */}
          {items.length > 0 && (
            <div className="p-6 pb-[calc(1.5rem+var(--safe-area-bottom))] border-t border-slate-100 bg-slate-50/80 space-y-3.5">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-slate-900 pt-1 border-t border-slate-200/60">
                  <span>Grand Total</span>
                  <span className={`text-base font-black ${tokens.accentText}`}>
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => placeOrder()}
                disabled={isSubmittingOrder}
                className={`w-full py-3.5 ${tokens.primaryBg || "bg-[#3956BC]"} ${tokens.primaryHoverBg || "hover:bg-blue-700"} disabled:opacity-60 ${tokens.primaryText || "text-white"} font-bold text-sm ${tokens.rounded || "rounded-xl"} shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2`}
              >
                {isSubmittingOrder ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing Order...
                  </>
                ) : (
                  <>
                    {tokens.checkoutBtnLabel || "Place Order via WhatsApp"}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-slate-400 leading-tight">
                Order details will be confirmed directly with the business on WhatsApp.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
