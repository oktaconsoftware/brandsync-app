import React from "react";
import {
  Package,
  Zap,
  ShoppingBag,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  UtensilsCrossed,
  Heart,
  Award,
  Compass,
  Building,
  Dumbbell,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Palette,
  Camera,
} from "lucide-react";
import { formatPrice } from "./helpers";
import { useCart } from "@/components/cart/CartContext";
import { THEME_RENDER_MAP } from "./themeRegistry";

/**
 * OfferingCardRenderer
 * Renders category-specific, Shopify-grade Product and Service cards:
 * - 14 Distinct Theme Card Layouts specifically designed for each business category
 * - Products: Rooms/suites, food dishes, fashion apparel, retail merchandise, wellness items,
 *   property units, building materials, gym memberships, academic courses, healthcare packages,
 *   consulting retainers, creative kits, fine art prints, wedding packages.
 * - Services: Concierge, catering, personal styling, retail warranties, spa treatments,
 *   property advisory, general contracting, personal training, tutoring, medical consultations,
 *   legal practices, studio campaigns, creative shoots, wedding planning.
 * - Add to Cart / Booking action integrated seamlessly across all themes.
 * - Preserves all existing product & service data without inventing unsupported fields.
 */
export default function OfferingCardRenderer({
  item,
  type = "product", // "product" | "service"
  theme = "hospitality-luxury",
}) {
  const { openAddToCart } = useCart();

  if (!item) return null;

  const cleanTheme = String(theme || "").toLowerCase().trim();
  const resolvedTheme = THEME_RENDER_MAP[cleanTheme] || cleanTheme || "hospitality-luxury";
  const formattedPrice = formatPrice(item.price);
  const title = item.title || (type === "product" ? "Featured Item" : "Featured Service");
  const description = item.description || "";
  const hasImg = Boolean(item.imageUrl && item.imageUrl.trim());

  // Quick helper to handle Add to Cart / Booking trigger
  const handleAction = () => {
    openAddToCart(item, type);
  };

  /* =========================================================================
     1. LUXURY HOSPITALITY (Suites, Villas, Stays & Concierge Experiences)
  ========================================================================= */
  if (resolvedTheme === "hospitality-luxury") {
    if (type === "product") {
      return (
        <div className="group bg-[#141418] border border-[#C5A880]/30 rounded-2xl overflow-hidden shadow-xl hover:border-[#C5A880]/70 transition-all duration-300 flex flex-col justify-between h-full">
          {/* Room / Suite Image */}
          <div className="relative aspect-[16/10] bg-[#0c0d10] overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#1a1b22] text-[#C5A880]/50">
                <Compass className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase tracking-widest">Luxury Suite</span>
              </div>
            )}
            <div className="absolute top-3 left-3 bg-[#0c0d10]/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#C5A880]/30">
              <span className="text-[9px] uppercase tracking-widest text-[#C5A880] font-medium">Sanctuary Stay</span>
            </div>
          </div>

          {/* Details */}
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-sm sm:text-base text-slate-100 font-normal group-hover:text-[#C5A880] transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-serif text-xs text-[#C5A880] shrink-0 font-normal">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 font-normal font-sans">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-[#C5A880] to-[#b39369] hover:from-[#d1b58f] hover:to-[#c5a880] text-slate-950 text-xs font-medium tracking-wider uppercase rounded-xl transition shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Reserve Suite</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Resort Amenity & Concierge Experience
    return (
      <div className="group bg-[#121318] border border-[#C5A880]/20 rounded-2xl p-5 hover:border-[#C5A880]/50 transition-all duration-300 flex flex-col justify-between h-full">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-medium bg-[#C5A880]/10 px-2.5 py-1 rounded-full border border-[#C5A880]/20">
              Bespoke Experience
            </span>
            {formattedPrice && (
              <span className="font-serif text-xs text-slate-200">{formattedPrice}</span>
            )}
          </div>
          <h3 className="font-serif text-base text-slate-100 font-normal group-hover:text-[#C5A880] transition">
            {title}
          </h3>
          {description && (
            <p className="text-slate-400 text-xs leading-relaxed font-normal">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-[#C5A880]/50 hover:bg-[#C5A880] text-[#C5A880] hover:text-slate-950 text-xs font-medium rounded-xl transition flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Inquire Experience</span>
        </button>
      </div>
    );
  }

  /* =========================================================================
     2. RESTAURANT & CAFE (Dishes, Bakery, Food & Catering)
  ========================================================================= */
  if (resolvedTheme === "restaurant-cafe") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-stone-200/90 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-amber-400 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-square sm:aspect-[4/3] bg-stone-50 overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-amber-50/50 text-amber-700/40">
                <UtensilsCrossed className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Kitchen Special</span>
              </div>
            )}
            <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-stone-200 text-stone-800 text-[10px] font-bold tracking-wider">
              Fresh Daily
            </div>
          </div>

          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-sm sm:text-base text-stone-900 group-hover:text-amber-700 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-bold text-xs sm:text-sm text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-stone-500 text-xs leading-relaxed line-clamp-2 font-normal">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Order</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Catering & Private Banquets
    return (
      <div className="group bg-white border border-amber-200/80 rounded-2xl p-5 shadow-xs hover:border-amber-400 transition-all flex flex-col justify-between h-full">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-widest text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
              Catering Service
            </span>
            {formattedPrice && <span className="font-bold text-xs text-stone-800">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-base text-stone-900 group-hover:text-amber-700 transition">
            {title}
          </h3>
          {description && (
            <p className="text-stone-500 text-xs leading-relaxed font-normal">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
        >
          <UtensilsCrossed className="w-3.5 h-3.5" />
          <span>Book Catering</span>
        </button>
      </div>
    );
  }

  /* =========================================================================
     3. FASHION & LUXURY RETAIL (Lookbook Apparel, Boutiques & Styling)
  ========================================================================= */
  if (resolvedTheme === "fashion-boutique") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-stone-200 rounded-none overflow-hidden hover:border-stone-400 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[3/4] bg-stone-100 overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 text-stone-400">
                <Package className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase tracking-widest font-serif">Maison Edit</span>
              </div>
            )}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans text-stone-900">
              Boutique
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <h3 className="font-serif text-sm text-stone-900 group-hover:text-rose-900 transition line-clamp-1">
                {title}
              </h3>
              {formattedPrice && (
                <p className="text-xs font-serif italic text-rose-950">
                  {formattedPrice}
                </p>
              )}
              {description && (
                <p className="text-stone-500 text-[11px] leading-relaxed line-clamp-2 font-normal font-sans pt-1">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-3 bg-stone-900 hover:bg-rose-950 text-white text-xs font-medium uppercase tracking-widest transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Personal Styling & Couture
    return (
      <div className="group bg-stone-50 border border-stone-200 p-5 hover:border-stone-400 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <span className="text-[9px] uppercase tracking-widest text-rose-900 font-medium">
            Atelier Service
          </span>
          <h3 className="font-serif text-sm text-stone-900 group-hover:text-rose-900 transition">
            {title}
          </h3>
          {formattedPrice && <p className="font-serif italic text-xs text-rose-950">{formattedPrice}</p>}
          {description && (
            <p className="text-stone-500 text-xs leading-relaxed font-normal pt-1">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white text-xs font-medium uppercase tracking-wider transition"
        >
          Book Consultation
        </button>
      </div>
    );
  }

  /* =========================================================================
     4. MODERN RETAIL & E-COMMERCE (General Store, Tech, Goods)
  ========================================================================= */
  if (resolvedTheme === "modern-retail") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-blue-400 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-square bg-slate-50 overflow-hidden p-3 flex items-center justify-center">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <Package className="w-10 h-10 text-slate-300" />
            )}
            <div className="absolute top-2.5 right-2.5 bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-2 py-0.5 rounded-md text-[10px] font-bold">
              In Stock
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between space-y-3 border-t border-slate-100">
            <div className="space-y-1">
              <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition line-clamp-1">
                {title}
              </h3>
              {formattedPrice && (
                <p className="font-black text-sm text-blue-600">
                  {formattedPrice}
                </p>
              )}
              {description && (
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 font-normal">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-xs"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Extended Warranty & Delivery
    return (
      <div className="group bg-slate-50 border border-slate-200 rounded-2xl p-4 hover:border-blue-400 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              Store Service
            </span>
            {formattedPrice && <span className="font-bold text-xs text-slate-800">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-sm text-slate-900">{title}</h3>
          {description && <p className="text-slate-500 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-3 w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
        >
          Add Service
        </button>
      </div>
    );
  }

  /* =========================================================================
     5. SALON & SPA (Wellness, Treatments & Organic Care)
  ========================================================================= */
  if (resolvedTheme === "salon-spa") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-[#2D5A46]/20 rounded-3xl overflow-hidden shadow-sm hover:border-[#2D5A46]/50 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-square bg-[#F6F8F6] overflow-hidden p-3 flex items-center justify-center">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <Heart className="w-8 h-8 text-[#2D5A46]/40" />
            )}
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider text-[#2D5A46] font-medium border border-[#2D5A46]/20">
              Botanical Care
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <h3 className="font-serif text-sm text-slate-900 group-hover:text-[#2D5A46] transition line-clamp-1">
                {title}
              </h3>
              {formattedPrice && (
                <p className="font-serif text-xs text-[#2D5A46] font-medium">
                  {formattedPrice}
                </p>
              )}
              {description && (
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 font-normal font-sans">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-3 bg-[#2D5A46] hover:bg-[#234737] text-white text-xs font-medium rounded-full transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Care Bag</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Spa Treatment & Therapy
    return (
      <div className="group bg-[#F6F8F6] border border-[#2D5A46]/20 rounded-3xl p-5 hover:border-[#2D5A46]/50 transition flex flex-col justify-between h-full">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-[#2D5A46] font-medium bg-white px-3 py-1 rounded-full border border-[#2D5A46]/15">
              Spa Ritual
            </span>
            {formattedPrice && (
              <span className="font-serif text-xs text-[#2D5A46] font-medium">{formattedPrice}</span>
            )}
          </div>
          <h3 className="font-serif text-base text-slate-900 group-hover:text-[#2D5A46] transition">
            {title}
          </h3>
          {description && (
            <p className="text-slate-600 text-xs leading-relaxed font-normal">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2.5 px-4 bg-white hover:bg-[#2D5A46] text-[#2D5A46] hover:text-white border border-[#2D5A46]/30 text-xs font-medium rounded-full transition flex items-center justify-center gap-1.5"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Treatment</span>
        </button>
      </div>
    );
  }

  /* =========================================================================
     6. REAL ESTATE (Properties, Estates, Units & Brokerage)
  ========================================================================= */
  if (resolvedTheme === "real-estate") {
    if (type === "product") {
      return (
        <div className="group bg-[#101935] border border-slate-700/80 rounded-2xl overflow-hidden shadow-xl hover:border-[#C8963E] transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[16/10] bg-[#0B132B] overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
                <Building className="w-8 h-8 mb-1 text-[#C8963E]" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Exclusive Estate</span>
              </div>
            )}
            <div className="absolute top-3 left-3 bg-[#0B132B]/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#C8963E]/40 text-[#C8963E] text-[10px] font-bold uppercase tracking-wider">
              Prime Listing
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#C8963E] transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-black text-xs text-[#C8963E] shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 font-normal">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-[#C8963E] hover:bg-[#d6a54f] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Private Tour</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Property Advisory
    return (
      <div className="group bg-[#101935] border border-slate-700 p-5 rounded-2xl hover:border-[#C8963E] transition flex flex-col justify-between h-full">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8963E] bg-[#C8963E]/10 px-2.5 py-1 rounded-md border border-[#C8963E]/30">
              Advisory Service
            </span>
            {formattedPrice && <span className="font-bold text-xs text-white">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-base text-white group-hover:text-[#C8963E] transition">{title}</h3>
          {description && <p className="text-slate-400 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-[#C8963E] text-[#C8963E] hover:bg-[#C8963E] hover:text-slate-950 text-xs font-bold rounded-xl transition"
        >
          Consult Agent
        </button>
      </div>
    );
  }

  /* =========================================================================
     7. CONSTRUCTION & ARCHITECTURE (Materials, Modules & Engineering)
  ========================================================================= */
  if (resolvedTheme === "construction-architecture") {
    if (type === "product") {
      return (
        <div className="group bg-[#1E293B] border border-slate-700 rounded-xl overflow-hidden hover:border-amber-500 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[16/10] bg-[#0F172A] overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
                <Building className="w-8 h-8 mb-1 text-amber-500" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Build Spec</span>
              </div>
            )}
            <div className="absolute top-2.5 left-2.5 bg-amber-500 text-slate-950 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider">
              Industrial Grade
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-amber-400 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-mono text-xs text-amber-400 shrink-0 font-bold">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition flex items-center justify-center gap-2"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Request Estimate</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Contracting & Drafting
    return (
      <div className="group bg-[#1E293B] border border-slate-700 p-4 rounded-xl hover:border-amber-500 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
              Contracting
            </span>
            {formattedPrice && <span className="font-mono text-xs text-slate-300">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-sm text-white">{title}</h3>
          {description && <p className="text-slate-400 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-3 w-full py-2 px-3 border border-slate-600 hover:border-amber-500 text-white text-xs font-bold rounded-lg transition"
        >
          Request Proposal
        </button>
      </div>
    );
  }

  /* =========================================================================
     8. FITNESS & ATHLETIC CLUB (Memberships, Plans & Coaching)
  ========================================================================= */
  if (resolvedTheme === "fitness-gym") {
    if (type === "product") {
      return (
        <div className="group bg-[#11131A] border border-slate-800 rounded-2xl overflow-hidden hover:border-rose-500 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[16/10] bg-[#090A0F] overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-600">
                <Dumbbell className="w-8 h-8 mb-1 text-rose-500" />
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Club Tier</span>
              </div>
            )}
            <div className="absolute top-2.5 left-2.5 bg-rose-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
              Pro Tier
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-black text-sm sm:text-base text-white group-hover:text-rose-400 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-black text-xs text-rose-400 shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Enroll In Plan</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Personal Training & Bootcamps
    return (
      <div className="group bg-[#11131A] border border-slate-800 p-5 rounded-2xl hover:border-rose-500 transition flex flex-col justify-between h-full">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-black text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md">
              Training Session
            </span>
            {formattedPrice && <span className="font-bold text-xs text-white">{formattedPrice}</span>}
          </div>
          <h3 className="font-black text-base text-white">{title}</h3>
          {description && <p className="text-slate-400 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-rose-500 text-rose-400 hover:bg-rose-600 hover:text-white text-xs font-black uppercase rounded-xl transition"
        >
          Book Coach
        </button>
      </div>
    );
  }

  /* =========================================================================
     9. EDUCATION & INSTITUTES (Courses, Syllabus & Tuition)
  ========================================================================= */
  if (resolvedTheme === "education-institute") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-blue-700 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[16/10] bg-slate-50 overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                <GraduationCap className="w-8 h-8 mb-1 text-blue-700" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Curriculum Module</span>
              </div>
            )}
            <div className="absolute top-2.5 left-2.5 bg-blue-900 text-white px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
              Accredited
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-blue-800 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-bold text-xs text-blue-800 bg-blue-50 px-2 py-0.5 rounded shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Enroll Course</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Tutoring & Mentorship
    return (
      <div className="group bg-white border border-slate-200 p-5 rounded-2xl hover:border-blue-700 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded">
              Mentorship Program
            </span>
            {formattedPrice && <span className="font-bold text-xs text-slate-800">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-base text-slate-900">{title}</h3>
          {description && <p className="text-slate-600 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white text-xs font-bold rounded-xl transition"
        >
          Apply for Guidance
        </button>
      </div>
    );
  }

  /* =========================================================================
     10. MEDICAL & HEALTHCARE (Clinical Care, Checkups & Treatments)
  ========================================================================= */
  if (resolvedTheme === "medical-healthcare") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-teal-100 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-teal-500 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[16/10] bg-teal-50/50 overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-teal-600/50">
                <Stethoscope className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Clinical Package</span>
              </div>
            )}
            <div className="absolute top-2.5 left-2.5 bg-teal-600 text-white px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
              Verified Care
            </div>
          </div>

          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-teal-700 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-bold text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Book Package</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Doctor Consultation & Therapy
    return (
      <div className="group bg-white border border-teal-100 p-5 rounded-2xl hover:border-teal-500 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
              Consultation
            </span>
            {formattedPrice && <span className="font-bold text-xs text-slate-800">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-sm text-slate-900">{title}</h3>
          {description && <p className="text-slate-500 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-3 w-full py-2 px-3 border border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white text-xs font-bold rounded-xl transition"
        >
          Book Appointment
        </button>
      </div>
    );
  }

  /* =========================================================================
     11. PROFESSIONAL SERVICES (Consulting, Retainers & Legal)
  ========================================================================= */
  if (resolvedTheme === "professional-services") {
    if (type === "product") {
      return (
        <div className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs hover:border-slate-800 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                Executive Retainer
              </span>
              <div className="flex items-start justify-between gap-2 pt-1">
                <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-blue-900 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-mono text-xs text-slate-900 font-bold shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-2"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Retain Advisory</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Advisory Practice
    return (
      <div className="group bg-white border border-slate-200 p-5 rounded-xl hover:border-slate-800 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-500">Practice Area</span>
            {formattedPrice && <span className="font-mono text-xs text-slate-900 font-bold">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-base text-slate-900">{title}</h3>
          {description && <p className="text-slate-600 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white text-xs font-bold rounded-lg transition"
        >
          Schedule Consultation
        </button>
      </div>
    );
  }

  /* =========================================================================
     12. CREATIVE AGENCY (Design Assets, Kits & Studio Deliverables)
  ========================================================================= */
  if (resolvedTheme === "creative-agency") {
    if (type === "product") {
      return (
        <div className="group bg-[#141522] border border-violet-500/30 rounded-2xl overflow-hidden hover:border-violet-400 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-[16/10] bg-[#0D0E15] overflow-hidden">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-violet-400/50">
                <Palette className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Design Asset</span>
              </div>
            )}
            <div className="absolute top-2.5 left-2.5 bg-violet-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold">
              Agency Kit
            </div>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-violet-400 transition line-clamp-1">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-bold text-xs text-violet-400 shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2.5 px-4 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Acquire License</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Studio Deliverables
    return (
      <div className="group bg-[#141522] border border-violet-500/20 p-5 rounded-2xl hover:border-violet-400 transition flex flex-col justify-between h-full">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-md">
              Creative Service
            </span>
            {formattedPrice && <span className="font-bold text-xs text-white">{formattedPrice}</span>}
          </div>
          <h3 className="font-bold text-base text-white">{title}</h3>
          {description && <p className="text-slate-400 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-violet-500 text-violet-400 hover:bg-violet-600 hover:text-white text-xs font-bold rounded-xl transition"
        >
          Start Project
        </button>
      </div>
    );
  }

  /* =========================================================================
     13. PORTFOLIO & PERSONAL BRAND (Fine Art Prints & Shoots)
  ========================================================================= */
  if (resolvedTheme === "portfolio-creator") {
    if (type === "product") {
      return (
        <div className="group bg-[#121215] border border-zinc-800 rounded-none overflow-hidden hover:border-zinc-500 transition-all duration-300 flex flex-col justify-between h-full">
          <div className="relative aspect-square bg-[#09090B] overflow-hidden p-3 flex items-center justify-center">
            {hasImg ? (
              <img
                src={item.imageUrl}
                alt={title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-zinc-600">
                <Camera className="w-8 h-8 mb-1" />
                <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500">Fine Art Print</span>
              </div>
            )}
            <div className="absolute top-3 left-3 bg-zinc-900/90 text-zinc-300 px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider border border-zinc-700">
              Limited Edition
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-medium text-zinc-200 group-hover:text-white transition line-clamp-1 font-mono">
                  {title}
                </h3>
                {formattedPrice && (
                  <span className="font-mono text-xs text-zinc-400 shrink-0">
                    {formattedPrice}
                  </span>
                )}
              </div>
              {description && (
                <p className="text-zinc-500 text-[11px] leading-relaxed line-clamp-2">
                  {description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="w-full py-2 px-3 bg-zinc-100 hover:bg-white text-zinc-950 font-mono text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Collect Print</span>
            </button>
          </div>
        </div>
      );
    }

    // Service: Creative Commission
    return (
      <div className="group bg-[#121215] border border-zinc-800 p-5 hover:border-zinc-500 transition flex flex-col justify-between h-full">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-mono text-zinc-400">Commission</span>
            {formattedPrice && <span className="font-mono text-xs text-zinc-200">{formattedPrice}</span>}
          </div>
          <h3 className="text-sm font-medium text-zinc-100 font-mono">{title}</h3>
          {description && <p className="text-zinc-400 text-xs leading-relaxed">{description}</p>}
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="mt-4 w-full py-2 px-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 text-xs font-mono uppercase transition"
        >
          Book Commission
        </button>
      </div>
    );
  }

  /* =========================================================================
     14. WEDDING & EVENTS (Celebration Packages & Styling)
  ========================================================================= */
  // Default to wedding-events for any remaining or fallback
  if (type === "product") {
    return (
      <div className="group bg-[#FFFDFB] border border-rose-200/80 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-rose-400 transition-all duration-300 flex flex-col justify-between h-full">
        <div className="relative aspect-[16/10] bg-rose-50/40 overflow-hidden">
          {hasImg ? (
            <img
              src={item.imageUrl}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-rose-300">
              <Heart className="w-8 h-8 mb-1" />
              <span className="text-[10px] uppercase font-serif tracking-widest text-rose-400">Celebration Edit</span>
            </div>
          )}
          <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[9px] uppercase font-serif tracking-wider text-rose-900 border border-rose-200">
            Bespoke Package
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-sm sm:text-base text-slate-900 group-hover:text-rose-900 transition line-clamp-1">
                {title}
              </h3>
              {formattedPrice && (
                <span className="font-serif italic text-xs sm:text-sm text-rose-900 shrink-0">
                  {formattedPrice}
                </span>
              )}
            </div>
            {description && (
              <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 font-normal font-sans">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleAction}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 text-white font-medium text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve Package</span>
          </button>
        </div>
      </div>
    );
  }

  // Service: Wedding Planning & Styling
  return (
    <div className="group bg-[#FFFDFB] border border-rose-200/70 p-5 rounded-2xl hover:border-rose-400 transition flex flex-col justify-between h-full">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-serif tracking-widest text-rose-900 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200/50">
            Event Styling
          </span>
          {formattedPrice && <span className="font-serif italic text-xs text-rose-950">{formattedPrice}</span>}
        </div>
        <h3 className="font-serif text-base text-slate-900 group-hover:text-rose-900 transition">{title}</h3>
        {description && <p className="text-slate-500 text-xs leading-relaxed font-normal">{description}</p>}
      </div>
      <button
        type="button"
        onClick={handleAction}
        className="mt-4 w-full py-2 px-3 border border-rose-300 text-rose-900 hover:bg-rose-900 hover:text-white text-xs font-serif rounded-xl transition"
      >
        Book Date & Consult
      </button>
    </div>
  );
}
