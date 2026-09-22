import React from "react";
import { Package, Zap, ShoppingBag } from "lucide-react";
import { formatPrice } from "./helpers";
import { useCart } from "@/components/cart/CartContext";

/**
 * OfferingCardRenderer
 * Renders a single Product or Service card with:
 * - Premium, clean, modern typography & aesthetics
 * - Fixed responsive image container with `object-contain` ensuring ANY image aspect ratio works without cropping or distorting
 * - Line-clamped content to handle short/long text without layout jumping
 * - Theme-matched styling for modern, minimal, bold, luxury, and fashion themes
 * - "Add to Cart" button integrated seamlessly across all themes
 */
export default function OfferingCardRenderer({
  item,
  type = "product", // "product" | "service"
  theme = "modern",
}) {
  const { openAddToCart } = useCart();

  if (!item) return null;

  const isDarkBold = theme === "bold";
  const isDarkLuxury = theme === "luxury";
  const isFashion = theme === "fashion";
  const isMinimal = theme === "minimal";

  // Card Container Styles
  let cardClass = "group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between h-full";
  let imageBgClass = "bg-slate-50/80 border-b border-slate-100";
  let titleClass = "font-semibold text-xs sm:text-sm text-slate-800 line-clamp-1 group-hover:text-[#3956BC] transition";
  let priceClass = "font-semibold text-xs text-[#3956BC] bg-blue-50/80 px-2.5 py-0.5 rounded-md border border-blue-100/60 shrink-0";
  let descClass = "text-slate-500 text-[11px] sm:text-xs leading-relaxed line-clamp-2";
  let btnClass = "w-full mt-3 py-2 px-3 bg-[#3956BC] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs hover:shadow";
  let placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-slate-300" /> : <Zap className="w-8 h-8 text-slate-300" />;

  if (isDarkBold) {
    cardClass = "group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:border-slate-700 transition-all duration-300 flex flex-col justify-between h-full";
    imageBgClass = "bg-slate-950/70 border-b border-slate-800/80";
    titleClass = "font-bold text-xs sm:text-sm text-white line-clamp-1 group-hover:text-amber-400 transition";
    priceClass = "font-semibold text-xs text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-md border border-amber-400/20 shrink-0";
    descClass = "text-slate-400 text-[11px] sm:text-xs leading-relaxed line-clamp-2";
    btnClass = "w-full mt-3 py-2 px-3 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs";
    placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-slate-700" /> : <Zap className="w-8 h-8 text-slate-700" />;
  } else if (isDarkLuxury) {
    cardClass = "group bg-[#0b0f19] border border-emerald-900/30 rounded-xl overflow-hidden shadow-sm hover:border-emerald-700/40 transition-all duration-300 flex flex-col justify-between h-full";
    imageBgClass = "bg-slate-950/90 border-b border-emerald-900/20";
    titleClass = "font-semibold text-xs sm:text-sm text-slate-200 font-sans line-clamp-1 group-hover:text-emerald-400 transition";
    priceClass = "font-semibold text-xs text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800/40 shrink-0";
    descClass = "text-slate-400 text-[11px] sm:text-xs font-sans leading-relaxed line-clamp-2";
    btnClass = "w-full mt-3 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-medium transition flex items-center justify-center gap-1.5 border border-emerald-500/30 shadow-xs";
    placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-emerald-900/60" /> : <Zap className="w-8 h-8 text-emerald-900/60" />;
  } else if (isFashion) {
    cardClass = "group bg-stone-50/90 border border-stone-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-stone-300 transition-all duration-300 flex flex-col justify-between h-full";
    imageBgClass = "bg-stone-100/70 border-b border-stone-200/70";
    titleClass = "font-bold text-xs sm:text-sm text-stone-900 line-clamp-1 group-hover:text-rose-900 transition";
    priceClass = "font-serif italic text-xs text-rose-900 font-semibold bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-100 shrink-0";
    descClass = "text-stone-500 text-[11px] sm:text-xs leading-relaxed line-clamp-2";
    btnClass = "w-full mt-3 py-2 px-3 bg-rose-900 hover:bg-rose-950 text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-xs";
    placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-stone-300" /> : <Zap className="w-8 h-8 text-stone-300" />;
  } else if (isMinimal) {
    cardClass = "group bg-white border border-slate-200/80 rounded-xl overflow-hidden hover:border-slate-400 transition-all duration-300 flex flex-col justify-between h-full";
    imageBgClass = "bg-slate-50 border-b border-slate-100";
    titleClass = "font-medium text-xs sm:text-sm text-slate-900 line-clamp-1";
    priceClass = "font-medium text-xs text-slate-700 bg-slate-100 px-2 py-0.5 rounded shrink-0";
    descClass = "text-slate-500 text-[11px] sm:text-xs leading-snug line-clamp-2";
    btnClass = "w-full mt-3 py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-xs";
  }

  const formattedPrice = item.price ? formatPrice(item.price) : "";

  return (
    <div className={cardClass}>
      {/* RESPONSIVE FIXED IMAGE CONTAINER WITH object-contain */}
      <div className={`relative w-full aspect-4/3 ${imageBgClass} p-3 flex items-center justify-center overflow-hidden`}>
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.title || (type === "product" ? "Product" : "Service")}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 opacity-70">
            {placeholderIcon}
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
              No Image
            </span>
          </div>
        )}
      </div>

      {/* CARD CONTENT AREA */}
      <div className="p-3.5 sm:p-4 space-y-2 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex justify-between items-start gap-2">
            <h4 className={titleClass} title={item.title}>
              {item.title || (type === "product" ? "Untitled Product" : "Untitled Service")}
            </h4>
            {formattedPrice && <span className={priceClass}>{formattedPrice}</span>}
          </div>
          {item.description && (
            <p className={descClass} title={item.description}>
              {item.description}
            </p>
          )}
        </div>

        {/* ADD TO CART ACTION */}
        <button
          type="button"
          onClick={() => openAddToCart(item, type)}
          className={btnClass}
          aria-label={`Add ${item.title || (type === 'product' ? 'Product' : 'Service')} to cart`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
