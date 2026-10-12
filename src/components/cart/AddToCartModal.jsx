"use client";

import React, { useState } from "react";
import { useCart } from "./CartContext";
import { X, ShoppingBag, Plus, Minus, Check, MapPin, Phone, User, Package } from "lucide-react";
import { getCartThemeTokens } from "./cartThemeTokens";

function AddToCartForm({ item, type, customerDetails, onConfirm, onClose, tokens }) {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState(customerDetails.name || "");
  const [phone, setPhone] = useState(customerDetails.phone || "");
  const [address, setAddress] = useState(customerDetails.address || "");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Please enter your name.";

    const cleanPhone = phone.trim().replace(/[^\d]/g, "");
    if (!phone.trim()) {
      errs.phone = "Please enter your mobile number.";
    } else if (cleanPhone.length < 10) {
      errs.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!address.trim()) errs.address = "Please enter your address.";
    if (quantity < 1) errs.quantity = "Quantity must be at least 1.";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onConfirm({
      item,
      type,
      quantity,
      customerInfo: {
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
      },
    });
  };

  const isPreFilled = Boolean(customerDetails.name && customerDetails.phone && customerDetails.address);

  return (
    <div
      className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Modal Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#3956BC] flex items-center justify-center font-bold">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900">
              Add to Cart
            </h3>
            <p className="text-xs text-slate-500">
              {type === "service" ? "Service booking" : "Product purchase"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Modal Body / Scrollable Form */}
      <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5">
        {/* Selected Item Card */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="w-16 h-16 rounded-xl bg-white border border-slate-200/60 overflow-hidden shrink-0 flex items-center justify-center p-1">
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
          <div className="min-w-0 flex-1">
            <span
              className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-1 ${
                type === "service"
                  ? "bg-purple-100 text-purple-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {type === "service" ? "Service" : "Product"}
            </span>
            <h4 className="font-semibold text-sm text-slate-900 truncate">
              {item.title || "Untitled Item"}
            </h4>
            {item.price && (
              <p className="text-sm font-bold text-[#3956BC]">{item.price}</p>
            )}
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
            Quantity <span className="text-rose-500">*</span>
          </label>
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-slate-700 flex items-center justify-center font-bold transition disabled:opacity-40"
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setQuantity(isNaN(val) || val < 1 ? 1 : val);
                }}
                className="w-14 text-center font-bold text-sm bg-transparent border-0 focus:outline-hidden text-slate-900"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-lg bg-white shadow-2xs hover:bg-slate-100 text-slate-700 flex items-center justify-center font-bold transition"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-xs text-slate-500">
              {quantity} {quantity === 1 ? "unit" : "units"}
            </span>
          </div>
          {errors.quantity && (
            <p className="text-xs text-rose-500">{errors.quantity}</p>
          )}
        </div>

        {/* Customer Details Section */}
        <div className="space-y-3.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Customer Details
            </h4>
            {isPreFilled && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                <Check className="w-3 h-3" /> Saved details loaded
              </span>
            )}
          </div>

          {/* Customer Name */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="e.g. Rahul Patil"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
                }}
                className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-sm transition focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 ${
                  errors.name
                    ? "border-rose-400 bg-rose-50/30"
                    : "border-slate-200 bg-white"
                }`}
              />
            </div>
            {errors.name && (
              <p className="text-xs text-rose-500">{errors.name}</p>
            )}
          </div>

          {/* Mobile Number */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              Mobile Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                placeholder="e.g. 9822012345"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone)
                    setErrors((prev) => ({ ...prev, phone: null }));
                }}
                className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-sm transition focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 ${
                  errors.phone
                    ? "border-rose-400 bg-rose-50/30"
                    : "border-slate-200 bg-white"
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-rose-500">{errors.phone}</p>
            )}
          </div>

          {/* Delivery Address */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">
              Delivery / Service Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <textarea
                rows={2}
                placeholder="Street, Area, City, Pincode"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  if (errors.address)
                    setErrors((prev) => ({ ...prev, address: null }));
                }}
                className={`w-full pl-9 pr-3.5 py-2 rounded-xl border text-sm transition focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 ${
                  errors.address
                    ? "border-rose-400 bg-rose-50/30"
                    : "border-slate-200 bg-white"
                }`}
              />
            </div>
            {errors.address && (
              <p className="text-xs text-rose-500">{errors.address}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-5 py-2.5 ${tokens?.primaryBg || "bg-[#3956BC]"} ${tokens?.primaryHoverBg || "hover:bg-blue-700"} ${tokens?.primaryText || "text-white"} text-xs font-bold ${tokens?.rounded || "rounded-xl"} shadow-md hover:shadow-lg transition flex items-center gap-2`}
          >
            <ShoppingBag className="w-4 h-4" />
            Confirm & Add to Cart
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AddToCartModal() {
  const { activeModalItem, closeAddToCart, addToCart, customerDetails, theme } = useCart();
  const tokens = getCartThemeTokens(theme);

  if (!activeModalItem) return null;

  const { item, type = "product" } = activeModalItem;
  const modalKey = `${type}-${item.id || item.title}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <AddToCartForm
        key={modalKey}
        item={item}
        type={type}
        customerDetails={customerDetails}
        onConfirm={addToCart}
        onClose={closeAddToCart}
        tokens={tokens}
      />
    </div>
  );
}
