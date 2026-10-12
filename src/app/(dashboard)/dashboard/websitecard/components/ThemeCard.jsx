"use client";

import React from "react";
import { ArrowRight, Check, Eye } from "lucide-react";

/**
 * ThemeCard
 * Compact, ultra-premium theme card component:
 * 1. Slim browser frame with status dots and theme category
 * 2. High-fidelity visual miniature preview (aspect-ratio scaled to compact size)
 * 3. Compact typography, curated palette swatches, and clean tags
 * 4. Interactive selection state:
 *    - Stationary halo highlight
 *    - In-card compact "Select Theme" confirmation button
 *    - Device preview trigger
 */
export default function ThemeCard({
  theme,
  isSelected = false,
  instanceKey = "",
  onSelect,
  onConfirm,
  onOpenPreview,
  hasDragged = false,
}) {
  const handleCardClick = (e) => {
    if (hasDragged) return;
    onSelect(theme.id, instanceKey);
  };

  const handleCardKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(theme.id, instanceKey);
    }
  };

  const handleConfirmClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (onConfirm) {
      onConfirm(theme.id, e);
    }
  };

  const handlePreviewClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (onOpenPreview) {
      onOpenPreview(theme.id, e);
    }
  };

  // Dedicated miniature visual layout per theme ID (scaled down & compact)
  const renderThemeMiniPreview = () => {
    switch (theme.id) {
      case "hospitality-luxury":
      case "luxury":
        return (
          <div className="w-full h-full bg-[#0A0D14] p-2 flex flex-col justify-between text-amber-200">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-0.5">
              <div className="w-8 h-1 bg-[#C5A880] tracking-widest rounded-xs" />
              <div className="w-1.5 h-1.5 rotate-45 border border-[#C5A880]" />
            </div>
            <div className="text-center space-y-1 my-auto p-1.5 border border-[#C5A880]/30 bg-black/60 rounded-xs">
              <div className="w-3/4 mx-auto h-1.5 bg-amber-100 rounded-xs" />
              <div className="w-1/2 mx-auto h-0.5 bg-[#C5A880]/80 rounded-xs" />
              <div className="w-10 mx-auto h-2 border border-[#C5A880] rounded-xs flex items-center justify-center mt-0.5">
                <div className="w-4 h-0.5 bg-[#C5A880]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-black/80 border border-[#C5A880]/20 rounded-xs" />
              <div className="h-3.5 bg-black/80 border border-[#C5A880]/20 rounded-xs" />
            </div>
          </div>
        );

      case "restaurant-cafe":
      case "craft":
        return (
          <div className="w-full h-full bg-[#FDFBF7] p-2 flex flex-col justify-between text-stone-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-amber-200/80">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#EA580C]" />
                <div className="w-8 h-1 bg-stone-900 rounded-xs" />
              </div>
              <div className="w-3 h-0.5 bg-amber-600 rounded-xs" />
            </div>
            <div className="bg-white rounded-md p-1.5 border border-amber-200 shadow-2xs space-y-1 my-auto">
              <div className="w-4/5 h-1.5 bg-stone-900 rounded-xs" />
              <div className="w-1/2 h-0.5 bg-amber-700 rounded-xs" />
              <div className="w-9 h-2 bg-[#EA580C] rounded-xs mt-0.5 flex items-center justify-center">
                <div className="w-4 h-0.5 bg-white rounded-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-amber-50 rounded border border-amber-200/80" />
              <div className="h-3.5 bg-amber-50 rounded border border-amber-200/80" />
            </div>
          </div>
        );

      case "fashion-boutique":
      case "fashion":
        return (
          <div className="w-full h-full bg-[#FAF9F6] p-2 flex flex-col justify-between text-stone-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-stone-200">
              <div className="w-8 h-1 bg-stone-900 tracking-widest" />
              <div className="w-2 h-2 border border-stone-900 rounded-full" />
            </div>
            <div className="grid grid-cols-2 gap-1 my-auto">
              <div className="h-8 bg-stone-200/80 rounded-xs border border-stone-300/50" />
              <div className="space-y-1 flex flex-col justify-center">
                <div className="w-full h-1.5 bg-stone-950 rounded-xs" />
                <div className="w-2/3 h-0.5 bg-stone-500 rounded-xs" />
                <div className="w-7 h-1.5 bg-stone-900 rounded-xs mt-0.5" />
              </div>
            </div>
            <div className="w-full h-1.5 bg-stone-900 rounded-xs" />
          </div>
        );

      case "modern-retail":
      case "modern":
      case "urban":
        return (
          <div className="w-full h-full bg-[#F8FAFC] p-2 flex flex-col justify-between text-slate-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-slate-200">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                <div className="w-8 h-1 bg-slate-900 rounded-xs" />
              </div>
              <div className="w-3 h-1 bg-blue-100 rounded-xs" />
            </div>
            <div className="bg-white rounded-md p-1.5 border border-slate-200 shadow-2xs space-y-1 my-auto">
              <div className="w-3/4 h-1.5 bg-slate-900 rounded-xs" />
              <div className="w-1/2 h-0.5 bg-blue-600 rounded-xs" />
              <div className="w-10 h-2 bg-[#2563EB] rounded-xs mt-0.5 flex items-center justify-center">
                <div className="w-5 h-0.5 bg-white rounded-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-slate-100 rounded border border-slate-200" />
              <div className="h-3.5 bg-slate-100 rounded border border-slate-200" />
            </div>
          </div>
        );

      case "salon-spa":
      case "zen":
        return (
          <div className="w-full h-full bg-[#F6F8F6] p-2 flex flex-col justify-between text-[#2D5A46]">
            <div className="flex items-center justify-between pb-0.5 border-b border-[#2D5A46]/20">
              <div className="w-8 h-0.5 bg-[#2D5A46] rounded-full" />
              <div className="w-2 h-2 rounded-full bg-[#2D5A46]/30" />
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#2D5A46]/20 shadow-2xs space-y-1 my-auto">
              <div className="w-3/4 h-1.5 bg-[#2D5A46] rounded-full" />
              <div className="w-1/2 h-0.5 bg-[#9B7255] rounded-full" />
              <div className="w-9 h-1.5 bg-[#2D5A46] rounded-full mt-0.5" />
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3 bg-[#E8EFE9] rounded-full" />
              <div className="h-3 bg-[#E8EFE9] rounded-full" />
            </div>
          </div>
        );

      case "real-estate":
      case "prestige":
        return (
          <div className="w-full h-full bg-[#0B132B] p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between pb-0.5 border-b border-slate-700">
              <div className="w-8 h-1 bg-[#C8963E] rounded-xs" />
              <div className="w-1.5 h-1.5 bg-[#C8963E] rotate-45" />
            </div>
            <div className="bg-[#1C2541] rounded-md p-1.5 border border-slate-700 space-y-1 my-auto">
              <div className="w-4/5 h-1.5 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#C8963E] rounded-xs" />
              <div className="w-10 h-2 bg-[#C8963E] rounded-xs flex items-center justify-center mt-0.5">
                <div className="w-5 h-0.5 bg-slate-950" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-[#101935] rounded border border-slate-800" />
              <div className="h-3.5 bg-[#101935] rounded border border-slate-800" />
            </div>
          </div>
        );

      case "construction-architecture":
      case "nova":
        return (
          <div className="w-full h-full bg-[#0F172A] p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between pb-0.5 border-b border-slate-800">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-xs bg-[#D97706]" />
                <div className="w-8 h-1 bg-white font-mono" />
              </div>
              <div className="w-2 h-2 border border-[#D97706]" />
            </div>
            <div className="bg-[#1E293B] rounded p-1.5 border border-slate-700 space-y-1 my-auto font-mono">
              <div className="w-3/4 h-1.5 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#D97706] rounded-xs" />
              <div className="w-9 h-2 bg-[#D97706] rounded-xs flex items-center justify-center mt-0.5">
                <div className="w-4 h-0.5 bg-slate-950" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-slate-900 border border-slate-800" />
              <div className="h-3.5 bg-slate-900 border border-slate-800" />
            </div>
          </div>
        );

      case "fitness-gym":
      case "bold":
        return (
          <div className="w-full h-full bg-[#09090B] p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between pb-0.5 border-b border-zinc-800">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-[#DC2626] rounded-xs" />
                <div className="w-8 h-1 bg-white font-black" />
              </div>
              <div className="w-2 h-2 bg-[#DC2626]" />
            </div>
            <div className="bg-zinc-900 rounded p-1.5 border border-zinc-800 space-y-1 my-auto">
              <div className="w-4/5 h-1.5 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#DC2626] rounded-xs" />
              <div className="w-10 h-2 bg-[#DC2626] rounded-xs mt-0.5 flex items-center justify-center">
                <div className="w-5 h-0.5 bg-white" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-zinc-900 border border-zinc-800" />
              <div className="h-3.5 bg-zinc-900 border border-zinc-800" />
            </div>
          </div>
        );

      case "education-institute":
      case "heritage":
        return (
          <div className="w-full h-full bg-[#FDFBF7] p-2 flex flex-col justify-between text-[#0B1E36]">
            <div className="flex items-center justify-between pb-0.5 border-b border-[#0B1E36]/20">
              <div className="w-8 h-1 bg-[#0B1E36] rounded-xs" />
              <div className="w-2 h-2 rounded-full border border-[#D97706]" />
            </div>
            <div className="bg-white rounded p-1.5 border border-[#0B1E36]/20 shadow-2xs space-y-1 my-auto">
              <div className="w-3/4 h-1.5 bg-[#0B1E36] rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#D97706] rounded-xs" />
              <div className="w-9 h-1.5 bg-[#0B1E36] rounded-xs mt-0.5" />
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-[#F0EDE6] rounded border border-[#0B1E36]/10" />
              <div className="h-3.5 bg-[#F0EDE6] rounded border border-[#0B1E36]/10" />
            </div>
          </div>
        );

      case "medical-healthcare":
        return (
          <div className="w-full h-full bg-[#F0FDFA] p-2 flex flex-col justify-between text-slate-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-teal-200">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-xs bg-[#0D9488]" />
                <div className="w-8 h-1 bg-slate-900 rounded-xs" />
              </div>
              <div className="w-2 h-2 rounded-full bg-teal-200" />
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-teal-200 shadow-2xs space-y-1 my-auto">
              <div className="w-3/4 h-1.5 bg-slate-900 rounded-xs" />
              <div className="w-1/2 h-0.5 bg-teal-600 rounded-xs" />
              <div className="w-10 h-2 bg-[#0D9488] rounded-md mt-0.5 flex items-center justify-center">
                <div className="w-5 h-0.5 bg-white rounded-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-teal-50 rounded border border-teal-200" />
              <div className="h-3.5 bg-teal-50 rounded border border-teal-200" />
            </div>
          </div>
        );

      case "professional-services":
        return (
          <div className="w-full h-full bg-[#F8FAFC] p-2 flex flex-col justify-between text-slate-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-slate-200">
              <div className="w-8 h-1 bg-[#1E3A5F] rounded-xs" />
              <div className="w-2 h-2 rounded-xs bg-slate-300" />
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-slate-200 shadow-2xs space-y-1 my-auto">
              <div className="w-4/5 h-1.5 bg-slate-900 rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#1E3A5F] rounded-xs" />
              <div className="w-9 h-2 bg-[#1E3A5F] rounded-xs mt-0.5 flex items-center justify-center">
                <div className="w-4 h-0.5 bg-white rounded-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-slate-100 rounded border border-slate-200" />
              <div className="h-3.5 bg-slate-100 rounded border border-slate-200" />
            </div>
          </div>
        );

      case "creative-agency":
      case "aurora":
        return (
          <div className="w-full h-full bg-[#090A0F] p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between pb-0.5 border-b border-zinc-800">
              <div className="w-8 h-1 bg-white uppercase font-mono" />
              <div className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
            </div>
            <div className="bg-zinc-900 rounded-lg p-1.5 border border-zinc-800 space-y-1 my-auto">
              <div className="w-4/5 h-1.5 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#7C3AED] rounded-xs" />
              <div className="w-10 h-2 bg-[#7C3AED] rounded-full mt-0.5 flex items-center justify-center">
                <div className="w-5 h-0.5 bg-white rounded-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-zinc-900 border border-zinc-800" />
              <div className="h-3.5 bg-zinc-900 border border-zinc-800" />
            </div>
          </div>
        );

      case "portfolio-creator":
      case "minimal":
        return (
          <div className="w-full h-full bg-[#FAFAFA] p-2 flex flex-col justify-between text-zinc-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-zinc-200">
              <div className="w-8 h-1 bg-zinc-900 tracking-widest" />
              <div className="w-1.5 h-1.5 border border-zinc-900" />
            </div>
            <div className="space-y-1 my-auto p-1.5 border border-zinc-200 bg-white">
              <div className="w-full h-1.5 bg-zinc-900" />
              <div className="w-2/3 h-0.5 bg-zinc-400" />
              <div className="w-8 h-2 bg-zinc-900 mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-1 pt-0.5 border-t border-zinc-200">
              <div className="h-3.5 border border-zinc-200" />
              <div className="h-3.5 border border-zinc-200" />
            </div>
          </div>
        );

      case "wedding-events":
      case "editorial":
        return (
          <div className="w-full h-full bg-[#FFFDFD] p-2 flex flex-col justify-between text-stone-900">
            <div className="flex items-center justify-between pb-0.5 border-b border-rose-200">
              <div className="w-8 h-1 bg-stone-900 italic font-serif" />
              <div className="w-2 h-2 rounded-full bg-rose-200" />
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-rose-200 shadow-2xs space-y-1 my-auto">
              <div className="w-3/4 h-1.5 bg-stone-900 rounded-xs" />
              <div className="w-1/2 h-0.5 bg-[#F43F5E] rounded-xs" />
              <div className="w-9 h-2 bg-[#F43F5E] rounded-full mt-0.5 flex items-center justify-center">
                <div className="w-4 h-0.5 bg-white rounded-xs" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-3.5 bg-rose-50 rounded border border-rose-100" />
              <div className="h-3.5 bg-rose-50 rounded border border-rose-100" />
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-full bg-slate-100 p-2 flex flex-col justify-between">
            <div className="w-8 h-1 bg-slate-700 rounded" />
            <div className="w-3/4 h-1.5 bg-slate-400 rounded" />
            <div className="w-full h-2 bg-slate-800 rounded" />
          </div>
        );
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className={`group relative w-[210px] sm:w-[225px] md:w-[235px] shrink-0 text-left rounded-2xl border transition-all duration-200 flex flex-col overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3956BC] select-none cursor-pointer ${
        isSelected
          ? "border-[#3956BC] bg-white ring-2 ring-[#3956BC]/25 shadow-lg scale-[1.01] z-20"
          : "border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-md z-10"
      }`}
      aria-label={`Select ${theme.name} theme`}
      aria-pressed={isSelected}
    >
      {/* 1. SLIM MOCK BROWSER HEADER */}
      <div className="px-2.5 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-rose-400 transition" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-amber-400 transition" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-emerald-400 transition" />
        </div>

        <div className="flex items-center gap-1">
          <span className="px-1.5 py-0.2 rounded text-[8px] font-black uppercase tracking-wider bg-slate-200/70 text-slate-500">
            {theme.category}
          </span>
          {theme.badge && (
            <span
              className={`px-1.5 py-0.2 rounded text-[8px] font-bold ${
                isSelected
                  ? "bg-[#3956BC] text-white"
                  : "bg-blue-50 text-[#3956BC]"
              }`}
            >
              {theme.badge}
            </span>
          )}
        </div>
      </div>

      {/* 2. COMPACT VISUAL MINIATURE PREVIEW WINDOW */}
      <div className="relative w-full h-[105px] sm:h-[115px] overflow-hidden bg-slate-100 border-b border-slate-100">
        {renderThemeMiniPreview()}

        {/* Selected Overlay Pill */}
        {isSelected && (
          <div className="absolute top-1.5 left-1.5 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#3956BC] text-white text-[10px] font-bold shadow-xs">
            <Check size={10} className="stroke-[3]" />
            <span>Selected</span>
          </div>
        )}

        {/* Quick Preview Eye Button */}
        <button
          type="button"
          onClick={handlePreviewClick}
          className="absolute top-1.5 right-1.5 p-1 rounded-md bg-slate-900/60 hover:bg-slate-950 backdrop-blur-xs text-white opacity-0 group-hover:opacity-100 transition shadow-2xs z-20"
          title={`Preview ${theme.name}`}
          aria-label={`Preview ${theme.name}`}
        >
          <Eye size={11} />
        </button>
      </div>

      {/* 3. COMPACT THEME DETAILS */}
      <div className="p-2 sm:p-2.5 bg-white flex flex-col flex-1 justify-between gap-1.5">
        <div className="space-y-0.5">
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full shrink-0 shadow-2xs"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <h4
                className={`text-xs sm:text-[13px] font-bold tracking-tight truncate ${
                  isSelected ? "text-[#3956BC]" : "text-slate-900"
                }`}
              >
                {theme.name}
              </h4>
            </div>

            {/* Color Palette Indicator Dots */}
            <div className="flex items-center gap-0.5 shrink-0">
              {(theme.palette || []).slice(0, 3).map((col, idx) => (
                <span
                  key={idx}
                  className="w-1.5 h-1.5 rounded-full border border-slate-200/90 shrink-0"
                  style={{ backgroundColor: col }}
                  title={`Palette: ${col}`}
                />
              ))}
            </div>
          </div>

          <p className="text-[10px] text-slate-500 font-medium truncate">
            {theme.tagline}
          </p>
        </div>

        {/* 4. COMPACT SELECTION / CONFIRMATION ACTIONS */}
        <div className="pt-0.5">
          {isSelected ? (
            <div className="space-y-1">
              {/* PRIMARY COMPACT SELECT THEME BUTTON */}
              <button
                type="button"
                onClick={handleConfirmClick}
                className="w-full py-1.5 px-2.5 rounded-lg bg-[#3956BC] hover:bg-blue-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs transition-all active:scale-[0.98]"
                title={`Confirm ${theme.name} theme`}
              >
                <Check size={12} className="stroke-[3]" />
                <span>Select Theme</span>
                <ArrowRight size={11} />
              </button>

              <button
                type="button"
                onClick={handlePreviewClick}
                className="w-full text-[10px] font-semibold text-slate-400 hover:text-slate-700 flex items-center justify-center gap-1 transition"
              >
                <Eye size={10} />
                <span>Full Preview</span>
              </button>
            </div>
          ) : (
            <div className="w-full py-1 px-2 rounded-lg bg-slate-50 group-hover:bg-blue-50/60 border border-slate-200/60 group-hover:border-blue-200/70 transition flex items-center justify-between text-[10px] text-slate-500 group-hover:text-[#3956BC]">
              <span className="font-semibold">Select</span>
              <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
