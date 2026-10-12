/**
 * Theme-Adaptive Cart & Checkout Tokens
 * Provides curated, Shopify-grade styling for Add to Cart Modal, Cart Drawer,
 * Floating Cart Button, and Order Success Modal across all 14 business themes.
 */

import { THEME_RENDER_MAP } from "@/app/(dashboard)/dashboard/websitecard/themes/themeRegistry";

export function getCartThemeTokens(rawTheme = "hospitality-luxury") {
  const clean = String(rawTheme || "").toLowerCase().trim();
  const theme = THEME_RENDER_MAP[clean] || clean || "hospitality-luxury";

  switch (theme) {
    case "hospitality-luxury":
      return {
        themeId: "hospitality-luxury",
        primaryBg: "bg-[#C5A880]",
        primaryHoverBg: "hover:bg-[#b59569]",
        primaryText: "text-slate-950",
        accentText: "text-[#C5A880]",
        borderClass: "border-[#C5A880]/30",
        badgeBg: "bg-[#C5A880]/15 text-[#C5A880] border border-[#C5A880]/30",
        fontFamily: "font-serif",
        headingFont: "font-serif",
        cartTitle: "Your Reservation Bag",
        checkoutBtnLabel: "Confirm Reservation via WhatsApp",
        floatingButtonBg: "bg-[#141418] border border-[#C5A880]/50 text-[#C5A880]",
        floatingBadgeBg: "bg-[#C5A880] text-slate-950",
        rounded: "rounded-xl",
      };

    case "restaurant-cafe":
      return {
        themeId: "restaurant-cafe",
        primaryBg: "bg-amber-600",
        primaryHoverBg: "hover:bg-amber-700",
        primaryText: "text-white",
        accentText: "text-amber-700",
        borderClass: "border-amber-200",
        badgeBg: "bg-amber-50 text-amber-800 border border-amber-200",
        fontFamily: "font-sans",
        headingFont: "font-sans font-bold",
        cartTitle: "Your Order Bag",
        checkoutBtnLabel: "Send Order via WhatsApp",
        floatingButtonBg: "bg-amber-600 border border-amber-500 text-white",
        floatingBadgeBg: "bg-stone-900 text-white",
        rounded: "rounded-2xl",
      };

    case "fashion-boutique":
      return {
        themeId: "fashion-boutique",
        primaryBg: "bg-stone-900",
        primaryHoverBg: "hover:bg-rose-950",
        primaryText: "text-white",
        accentText: "text-rose-950",
        borderClass: "border-stone-300",
        badgeBg: "bg-stone-100 text-stone-900 border border-stone-200",
        fontFamily: "font-sans",
        headingFont: "font-serif font-normal",
        cartTitle: "Your Shopping Bag",
        checkoutBtnLabel: "Proceed to Order via WhatsApp",
        floatingButtonBg: "bg-stone-900 border border-stone-700 text-white",
        floatingBadgeBg: "bg-rose-900 text-white",
        rounded: "rounded-none",
      };

    case "modern-retail":
      return {
        themeId: "modern-retail",
        primaryBg: "bg-blue-600",
        primaryHoverBg: "hover:bg-blue-700",
        primaryText: "text-white",
        accentText: "text-blue-600",
        borderClass: "border-slate-200",
        badgeBg: "bg-blue-50 text-blue-700 border border-blue-200",
        fontFamily: "font-sans",
        headingFont: "font-sans font-black",
        cartTitle: "Your Shopping Cart",
        checkoutBtnLabel: "Checkout via WhatsApp",
        floatingButtonBg: "bg-blue-600 border border-blue-400 text-white",
        floatingBadgeBg: "bg-rose-500 text-white",
        rounded: "rounded-2xl",
      };

    case "salon-spa":
      return {
        themeId: "salon-spa",
        primaryBg: "bg-[#2D5A46]",
        primaryHoverBg: "hover:bg-[#234737]",
        primaryText: "text-white",
        accentText: "text-[#2D5A46]",
        borderClass: "border-[#2D5A46]/20",
        badgeBg: "bg-[#2D5A46]/10 text-[#2D5A46] border border-[#2D5A46]/20",
        fontFamily: "font-sans",
        headingFont: "font-serif font-normal",
        cartTitle: "Your Wellness Care Bag",
        checkoutBtnLabel: "Book & Order via WhatsApp",
        floatingButtonBg: "bg-[#2D5A46] border border-[#2D5A46]/40 text-white",
        floatingBadgeBg: "bg-[#9B7255] text-white",
        rounded: "rounded-full",
      };

    case "real-estate":
      return {
        themeId: "real-estate",
        primaryBg: "bg-[#C8963E]",
        primaryHoverBg: "hover:bg-[#b88632]",
        primaryText: "text-slate-950",
        accentText: "text-[#C8963E]",
        borderClass: "border-slate-700",
        badgeBg: "bg-[#C8963E]/15 text-[#C8963E] border border-[#C8963E]/30",
        fontFamily: "font-sans",
        headingFont: "font-sans font-bold uppercase",
        cartTitle: "Property Inquiries",
        checkoutBtnLabel: "Send Inquiry via WhatsApp",
        floatingButtonBg: "bg-[#0B132B] border border-[#C8963E]/50 text-[#C8963E]",
        floatingBadgeBg: "bg-[#C8963E] text-slate-950",
        rounded: "rounded-xl",
      };

    case "construction-architecture":
      return {
        themeId: "construction-architecture",
        primaryBg: "bg-amber-500",
        primaryHoverBg: "hover:bg-amber-400",
        primaryText: "text-slate-950",
        accentText: "text-amber-500",
        borderClass: "border-slate-700",
        badgeBg: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
        fontFamily: "font-mono",
        headingFont: "font-sans font-bold uppercase",
        cartTitle: "Estimate & Material Cart",
        checkoutBtnLabel: "Request Estimate via WhatsApp",
        floatingButtonBg: "bg-[#1E293B] border border-amber-500/40 text-amber-400",
        floatingBadgeBg: "bg-amber-500 text-slate-950",
        rounded: "rounded-lg",
      };

    case "fitness-gym":
      return {
        themeId: "fitness-gym",
        primaryBg: "bg-rose-600",
        primaryHoverBg: "hover:bg-rose-500",
        primaryText: "text-white",
        accentText: "text-rose-400",
        borderClass: "border-slate-800",
        badgeBg: "bg-rose-600/15 text-rose-400 border border-rose-500/30",
        fontFamily: "font-sans",
        headingFont: "font-sans font-black uppercase",
        cartTitle: "Your Athletic Club Cart",
        checkoutBtnLabel: "Confirm Enrollment via WhatsApp",
        floatingButtonBg: "bg-rose-600 border border-rose-400 text-white",
        floatingBadgeBg: "bg-slate-950 text-white",
        rounded: "rounded-xl",
      };

    case "education-institute":
      return {
        themeId: "education-institute",
        primaryBg: "bg-blue-900",
        primaryHoverBg: "hover:bg-blue-800",
        primaryText: "text-white",
        accentText: "text-blue-900",
        borderClass: "border-slate-200",
        badgeBg: "bg-blue-50 text-blue-900 border border-blue-200",
        fontFamily: "font-sans",
        headingFont: "font-serif font-bold",
        cartTitle: "Your Enrollment Bag",
        checkoutBtnLabel: "Enroll via WhatsApp",
        floatingButtonBg: "bg-blue-900 border border-blue-700 text-white",
        floatingBadgeBg: "bg-amber-600 text-white",
        rounded: "rounded-xl",
      };

    case "medical-healthcare":
      return {
        themeId: "medical-healthcare",
        primaryBg: "bg-teal-600",
        primaryHoverBg: "hover:bg-teal-700",
        primaryText: "text-white",
        accentText: "text-teal-700",
        borderClass: "border-teal-100",
        badgeBg: "bg-teal-50 text-teal-700 border border-teal-200",
        fontFamily: "font-sans",
        headingFont: "font-sans font-bold",
        cartTitle: "Your Health Packages",
        checkoutBtnLabel: "Book Care via WhatsApp",
        floatingButtonBg: "bg-teal-600 border border-teal-400 text-white",
        floatingBadgeBg: "bg-slate-900 text-white",
        rounded: "rounded-xl",
      };

    case "professional-services":
      return {
        themeId: "professional-services",
        primaryBg: "bg-slate-900",
        primaryHoverBg: "hover:bg-slate-800",
        primaryText: "text-white",
        accentText: "text-slate-900",
        borderClass: "border-slate-200",
        badgeBg: "bg-slate-100 text-slate-800 border border-slate-300",
        fontFamily: "font-sans",
        headingFont: "font-sans font-bold",
        cartTitle: "Advisory Retainer Cart",
        checkoutBtnLabel: "Confirm Advisory via WhatsApp",
        floatingButtonBg: "bg-slate-900 border border-slate-700 text-white",
        floatingBadgeBg: "bg-amber-600 text-white",
        rounded: "rounded-lg",
      };

    case "creative-agency":
      return {
        themeId: "creative-agency",
        primaryBg: "bg-violet-600",
        primaryHoverBg: "hover:bg-violet-500",
        primaryText: "text-white",
        accentText: "text-violet-400",
        borderClass: "border-violet-500/30",
        badgeBg: "bg-violet-600/15 text-violet-400 border border-violet-500/30",
        fontFamily: "font-sans",
        headingFont: "font-sans font-black",
        cartTitle: "Studio Assets & Services",
        checkoutBtnLabel: "Start Project via WhatsApp",
        floatingButtonBg: "bg-violet-600 border border-violet-400 text-white",
        floatingBadgeBg: "bg-[#0D0E15] text-white",
        rounded: "rounded-xl",
      };

    case "portfolio-creator":
      return {
        themeId: "portfolio-creator",
        primaryBg: "bg-zinc-100",
        primaryHoverBg: "hover:bg-white",
        primaryText: "text-zinc-950",
        accentText: "text-zinc-200",
        borderClass: "border-zinc-800",
        badgeBg: "bg-zinc-900 text-zinc-300 border border-zinc-700",
        fontFamily: "font-mono",
        headingFont: "font-mono font-medium",
        cartTitle: "Fine Art Print Cart",
        checkoutBtnLabel: "Acquire via WhatsApp",
        floatingButtonBg: "bg-zinc-900 border border-zinc-700 text-white",
        floatingBadgeBg: "bg-white text-zinc-950",
        rounded: "rounded-none",
      };

    case "wedding-events":
    default:
      return {
        themeId: "wedding-events",
        primaryBg: "bg-rose-600",
        primaryHoverBg: "hover:bg-rose-700",
        primaryText: "text-white",
        accentText: "text-rose-900",
        borderClass: "border-rose-200",
        badgeBg: "bg-rose-50 text-rose-900 border border-rose-200",
        fontFamily: "font-sans",
        headingFont: "font-serif font-normal",
        cartTitle: "Celebration Package Bag",
        checkoutBtnLabel: "Reserve Date via WhatsApp",
        floatingButtonBg: "bg-rose-600 border border-rose-400 text-white",
        floatingBadgeBg: "bg-amber-600 text-white",
        rounded: "rounded-2xl",
      };
  }
}
