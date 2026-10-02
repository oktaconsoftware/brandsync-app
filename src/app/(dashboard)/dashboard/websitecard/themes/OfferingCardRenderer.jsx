import React from "react";
import { Package, Zap, ShoppingBag } from "lucide-react";
import { formatPrice } from "./helpers";
import { useCart } from "@/components/cart/CartContext";

/**
 * OfferingCardRenderer
 * Renders a single Product or Service card with:
 * - Premium, clean, medium-weight typography & refined aesthetics
 * - Fixed responsive image container with `object-contain` ensuring ANY image aspect ratio works without cropping or distorting
 * - Line-clamped content to handle short/long text without layout jumping
 * - Theme-matched styling for all 13 production themes
 * - "Add to Cart" button integrated seamlessly across all themes
 *
 * Typography Rule: NO bold/heavy weights anywhere, NO pure black.
 */
export default function OfferingCardRenderer({
  item,
  type = "product", // "product" | "service"
  theme = "modern",
}) {
  const { openAddToCart } = useCart();

  if (!item) return null;

  // Default Modern styling (refined medium weight)
  let cardClass = "group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between h-full";
  let imageBgClass = "bg-slate-50/80 border-b border-slate-100";
  let titleClass = "font-medium text-xs sm:text-sm text-slate-900 line-clamp-1 group-hover:text-[#3956BC] transition";
  let priceClass = "font-medium text-xs text-[#3956BC] bg-blue-50/80 px-2.5 py-0.5 rounded-md border border-blue-100/60 shrink-0";
  let descClass = "text-slate-500 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
  let btnClass = "w-full mt-3 py-2 px-3 bg-[#3956BC] hover:bg-blue-700 text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-xs";
  let placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-slate-300" /> : <Zap className="w-8 h-8 text-slate-300" />;

  switch (theme) {
    case "minimal":
      cardClass = "group bg-white border border-slate-200/80 rounded-xl overflow-hidden hover:border-slate-400 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-slate-50 border-b border-slate-100";
      titleClass = "font-medium text-xs sm:text-sm text-slate-900 line-clamp-1";
      priceClass = "font-medium text-xs text-slate-700 bg-slate-100 px-2 py-0.5 rounded shrink-0";
      descClass = "text-slate-500 text-[11px] sm:text-xs leading-snug line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs";
      break;

    case "bold":
      cardClass = "group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:border-slate-700 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-slate-950/70 border-b border-slate-800/80";
      titleClass = "font-medium text-xs sm:text-sm text-white line-clamp-1 group-hover:text-amber-400 transition";
      priceClass = "font-medium text-xs text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-md border border-amber-400/20 shrink-0";
      descClass = "text-slate-400 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-slate-700" /> : <Zap className="w-8 h-8 text-slate-700" />;
      break;

    case "luxury":
      cardClass = "group bg-[#0b0f19] border border-amber-500/20 rounded-xl overflow-hidden shadow-sm hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-slate-950/90 border-b border-amber-500/15";
      titleClass = "font-serif font-medium text-xs sm:text-sm text-slate-100 line-clamp-1 group-hover:text-amber-300 transition";
      priceClass = "font-serif text-xs text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded border border-amber-500/30 shrink-0";
      descClass = "text-slate-400 text-[11px] sm:text-xs font-sans leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 rounded-lg text-xs font-medium tracking-wide transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-amber-900/60" /> : <Zap className="w-8 h-8 text-amber-900/60" />;
      break;

    case "fashion":
      cardClass = "group bg-stone-50/90 border border-stone-200/90 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-stone-300 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-stone-100/70 border-b border-stone-200/70";
      titleClass = "font-serif font-medium text-xs sm:text-sm text-stone-900 line-clamp-1 group-hover:text-rose-900 transition";
      priceClass = "font-serif italic text-xs text-rose-900 font-medium bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-100 shrink-0";
      descClass = "text-stone-500 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-rose-900 hover:bg-rose-950 text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-stone-300" /> : <Zap className="w-8 h-8 text-stone-300" />;
      break;

    case "aurora":
      cardClass = "group bg-white/95 border border-indigo-100/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-indigo-300/80 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-gradient-to-b from-indigo-50/60 to-purple-50/30 border-b border-indigo-50";
      titleClass = "font-medium text-xs sm:text-sm text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition";
      priceClass = "font-medium text-xs text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100 shrink-0";
      descClass = "text-slate-500 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-indigo-200" /> : <Zap className="w-8 h-8 text-indigo-200" />;
      break;

    case "editorial":
      cardClass = "group bg-white border border-zinc-900 rounded-none overflow-hidden shadow-[2px_2px_0px_0px_rgba(24,24,27,0.9)] hover:shadow-[4px_4px_0px_0px_rgba(24,24,27,0.9)] transition-all duration-200 flex flex-col justify-between h-full";
      imageBgClass = "bg-zinc-100 border-b border-zinc-900";
      titleClass = "font-serif font-medium text-xs sm:text-sm text-zinc-900 line-clamp-1 group-hover:underline";
      priceClass = "font-mono text-xs text-zinc-900 bg-zinc-100 px-2 py-0.5 border border-zinc-900 shrink-0 font-medium";
      descClass = "text-zinc-600 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-sans font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded-none text-xs font-medium uppercase tracking-wider transition flex items-center justify-center gap-1.5";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-zinc-400" /> : <Zap className="w-8 h-8 text-zinc-400" />;
      break;

    case "nova":
      cardClass = "group bg-[#0d1424] border border-cyan-500/20 rounded-xl overflow-hidden shadow-lg hover:border-cyan-400/50 hover:shadow-cyan-950/40 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-[#090d16] border-b border-cyan-500/15";
      titleClass = "font-medium text-xs sm:text-sm text-slate-100 line-clamp-1 group-hover:text-cyan-400 transition font-sans";
      priceClass = "font-mono text-xs text-cyan-400 bg-cyan-950/60 px-2.5 py-0.5 rounded border border-cyan-500/30 shrink-0 font-medium";
      descClass = "text-slate-400 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 rounded-lg text-xs font-medium uppercase tracking-wider transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-cyan-900/60" /> : <Zap className="w-8 h-8 text-cyan-900/60" />;
      break;

    case "heritage":
      cardClass = "group bg-[#fdfbf7] border border-amber-900/20 rounded-xl overflow-hidden shadow-2xs hover:border-amber-700/40 hover:shadow-sm transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-[#f7f3eb] border-b border-amber-900/15";
      titleClass = "font-serif font-medium text-xs sm:text-sm text-amber-950 line-clamp-1 group-hover:text-amber-700 transition";
      priceClass = "font-serif text-xs text-amber-900 bg-amber-100/70 px-2.5 py-0.5 rounded border border-amber-300/60 shrink-0 font-medium";
      descClass = "text-amber-900/70 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-amber-800 hover:bg-amber-900 text-amber-50 rounded-lg text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-amber-300" /> : <Zap className="w-8 h-8 text-amber-300" />;
      break;

    case "zen":
      cardClass = "group bg-white/90 border border-teal-100/80 rounded-2xl overflow-hidden shadow-2xs hover:border-teal-300 hover:shadow-sm transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-[#f4f7f4] border-b border-teal-50";
      titleClass = "font-medium text-xs sm:text-sm text-slate-800 line-clamp-1 group-hover:text-teal-700 transition";
      priceClass = "font-medium text-xs text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100 shrink-0";
      descClass = "text-slate-500 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-light";
      btnClass = "w-full mt-3 py-2 px-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-teal-200" /> : <Zap className="w-8 h-8 text-teal-200" />;
      break;

    case "craft":
      cardClass = "group bg-[#fffbf9] border border-orange-200/90 rounded-2xl overflow-hidden shadow-2xs hover:border-orange-400 hover:shadow-sm transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-orange-50/70 border-b border-orange-200/80";
      titleClass = "font-medium text-xs sm:text-sm text-stone-900 line-clamp-1 group-hover:text-orange-700 transition";
      priceClass = "font-medium text-xs text-orange-700 bg-orange-100/80 px-2.5 py-0.5 rounded-lg border border-orange-300/60 shrink-0";
      descClass = "text-stone-600 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2 px-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-medium transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-orange-300" /> : <Zap className="w-8 h-8 text-orange-300" />;
      break;

    case "urban":
      cardClass = "group bg-[#11131a] border border-slate-800 rounded-xl overflow-hidden shadow-md hover:border-blue-500 hover:shadow-blue-950/50 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-[#090a0f] border-b border-slate-800";
      titleClass = "font-medium text-xs sm:text-sm uppercase tracking-wide text-white line-clamp-1 group-hover:text-blue-400 transition";
      priceClass = "font-medium text-xs text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded border border-blue-500/30 shrink-0";
      descClass = "text-slate-400 text-[11px] sm:text-xs leading-relaxed line-clamp-2 font-normal";
      btnClass = "w-full mt-3 py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-medium uppercase tracking-wider transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-slate-700" /> : <Zap className="w-8 h-8 text-slate-700" />;
      break;

    case "prestige":
      cardClass = "group bg-[#0a1124] border border-amber-400/25 rounded-xl overflow-hidden shadow-xl hover:border-amber-400/50 hover:shadow-amber-950/30 transition-all duration-300 flex flex-col justify-between h-full";
      imageBgClass = "bg-[#060a14] border-b border-amber-400/15";
      titleClass = "font-serif text-xs sm:text-sm text-slate-100 tracking-wide line-clamp-1 group-hover:text-amber-300 transition font-medium";
      priceClass = "font-serif text-xs text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded border border-amber-400/30 shrink-0 font-medium";
      descClass = "text-slate-400 text-[11px] sm:text-xs font-light leading-relaxed line-clamp-2";
      btnClass = "w-full mt-3 py-2 px-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 rounded-lg text-xs font-medium tracking-wider transition flex items-center justify-center gap-1.5 shadow-2xs";
      placeholderIcon = type === "product" ? <Package className="w-8 h-8 text-amber-900/50" /> : <Zap className="w-8 h-8 text-amber-900/50" />;
      break;

    default:
      break;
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
            <span className="text-[10px] uppercase tracking-wider font-medium text-slate-400">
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
