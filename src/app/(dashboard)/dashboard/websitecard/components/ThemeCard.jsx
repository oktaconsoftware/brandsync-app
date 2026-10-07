"use client";

import React from "react";
import { Check } from "lucide-react";

/**
 * ThemeCard
 * Compact, premium theme card component.
 * Displays:
 * 1. Thumbnail visual representation of the theme layout & colors (aspect 16:10)
 * 2. Theme name (medium typography)
 * 3. Color palette swatches
 * 4. Active/selected state with checkmark indicator
 */
export default function ThemeCard({
  theme,
  isSelected = false,
  onSelect,
}) {
  const isDark = ["bold", "luxury", "nova", "urban", "prestige"].includes(theme.id);

  // Dedicated visual miniature layout per theme ID
  const renderThemeMiniPreview = () => {
    switch (theme.id) {
      case "modern":
        return (
          <div className="w-full h-full bg-slate-50 p-1.5 sm:p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-0.5 sm:pb-1">
              <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-blue-600 rounded" />
              <div className="flex gap-0.5">
                <div className="w-2.5 sm:w-3 h-0.5 sm:h-1 bg-slate-300 rounded-xs" />
                <div className="w-2.5 sm:w-3 h-0.5 sm:h-1 bg-slate-300 rounded-xs" />
              </div>
            </div>
            <div className="bg-white rounded sm:rounded-lg p-1 sm:p-1.5 border border-slate-200 shadow-2xs space-y-0.5 sm:space-y-1">
              <div className="w-3/4 h-1 sm:h-1.5 bg-slate-800 rounded-xs" />
              <div className="w-1/2 h-0.5 sm:h-1 bg-blue-500/70 rounded-xs" />
              <div className="w-8 sm:w-10 h-1.5 sm:h-2 bg-blue-600 rounded-xs sm:rounded-sm mt-0.5 sm:mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-0.5 sm:gap-1">
              <div className="h-2.5 sm:h-3 bg-white rounded border border-slate-200" />
              <div className="h-2.5 sm:h-3 bg-white rounded border border-slate-200" />
            </div>
          </div>
        );

      case "minimal":
        return (
          <div className="w-full h-full bg-white p-1.5 sm:p-2.5 flex flex-col justify-between border-b border-slate-100">
            <div className="flex items-center justify-between">
              <div className="w-5 sm:w-6 h-0.5 sm:h-1 bg-slate-900" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full border border-slate-900" />
            </div>
            <div className="space-y-0.5 sm:space-y-1 my-auto">
              <div className="w-full h-1 sm:h-1.5 bg-slate-900" />
              <div className="w-2/3 h-0.5 sm:h-1 bg-zinc-400" />
            </div>
            <div className="flex justify-between items-center pt-0.5 sm:pt-1 border-t border-zinc-200">
              <div className="w-5 sm:w-6 h-0.5 sm:h-1 bg-zinc-300" />
              <div className="w-3 sm:w-4 h-0.5 sm:h-1 bg-slate-900" />
            </div>
          </div>
        );

      case "bold":
        return (
          <div className="w-full h-full bg-[#090d16] p-1.5 sm:p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-amber-400 rounded-xs" />
              <div className="w-2.5 sm:w-3 h-2.5 sm:h-3 bg-amber-400/20 rounded flex items-center justify-center">
                <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-amber-400 rounded-xs" />
              </div>
            </div>
            <div className="space-y-0.5 sm:space-y-1 my-auto bg-slate-900/90 p-1 sm:p-1.5 rounded sm:rounded-md border border-slate-800">
              <div className="w-5/6 h-1.5 sm:h-2 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 sm:h-1 bg-amber-400 rounded-xs" />
            </div>
            <div className="w-full h-2 sm:h-2.5 bg-amber-400 rounded-xs flex items-center justify-center">
              <div className="w-5 sm:w-6 h-0.5 sm:h-1 bg-slate-950 rounded-xs" />
            </div>
          </div>
        );

      case "luxury":
        return (
          <div className="w-full h-full bg-[#0a0a0f] p-1.5 sm:p-2 flex flex-col justify-between text-amber-300">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-0.5 sm:pb-1">
              <div className="w-6 sm:w-8 h-0.5 sm:h-1 bg-amber-400 tracking-widest" />
              <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rotate-45 border border-amber-400" />
            </div>
            <div className="text-center space-y-0.5 sm:space-y-1 my-auto p-0.5 sm:p-1 border border-amber-500/30 bg-slate-950/50 rounded-xs sm:rounded-sm">
              <div className="w-3/4 mx-auto h-1 sm:h-1.5 bg-amber-200" />
              <div className="w-1/2 mx-auto h-0.5 bg-amber-400/60" />
            </div>
            <div className="w-full h-1.5 sm:h-2 border border-amber-400/80 rounded-xs flex items-center justify-center">
              <div className="w-5 sm:w-6 h-0.5 bg-amber-300" />
            </div>
          </div>
        );

      case "fashion":
        return (
          <div className="w-full h-full bg-[#fff5f7] p-1.5 sm:p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="w-8 sm:w-10 h-1 sm:h-1.5 bg-rose-900 rounded-xs" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-rose-400/30" />
            </div>
            <div className="grid grid-cols-2 gap-1 my-auto">
              <div className="h-5 sm:h-7 bg-rose-200/60 rounded-xs sm:rounded-sm border border-rose-300/40" />
              <div className="space-y-0.5 sm:space-y-1 flex flex-col justify-center">
                <div className="w-full h-1 sm:h-1.5 bg-rose-950 rounded-xs" />
                <div className="w-2/3 h-0.5 sm:h-1 bg-rose-400 rounded-xs" />
              </div>
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-rose-600 rounded-xs" />
          </div>
        );

      case "aurora":
        return (
          <div className="w-full h-full bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-1.5 sm:p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-indigo-400 rounded-full" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-purple-400 animate-pulse" />
            </div>
            <div className="bg-white/10 backdrop-blur-xs p-1 sm:p-1.5 rounded-lg sm:rounded-xl border border-white/15 space-y-0.5 sm:space-y-1 shadow-sm">
              <div className="w-4/5 h-1 sm:h-1.5 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 sm:h-1 bg-indigo-300 rounded-xs" />
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
          </div>
        );

      case "editorial":
        return (
          <div className="w-full h-full bg-[#fbfbfa] p-1.5 sm:p-2 flex flex-col justify-between text-zinc-900">
            <div className="border-t-2 border-b border-zinc-900 py-0.5 flex justify-between items-center">
              <div className="w-10 sm:w-12 h-1 sm:h-1.5 bg-zinc-900" />
              <div className="w-3 sm:w-4 h-0.5 bg-zinc-500" />
            </div>
            <div className="space-y-0.5 sm:space-y-1 my-auto">
              <div className="w-full h-1.5 sm:h-2 bg-zinc-900" />
              <div className="grid grid-cols-2 gap-0.5 sm:gap-1 pt-0.5">
                <div className="h-2.5 sm:h-3 bg-zinc-200" />
                <div className="space-y-0.5">
                  <div className="w-full h-0.5 bg-zinc-400" />
                  <div className="w-4/5 h-0.5 bg-zinc-400" />
                </div>
              </div>
            </div>
            <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-zinc-900" />
          </div>
        );

      case "nova":
        return (
          <div className="w-full h-full bg-[#090d16] p-1.5 sm:p-2 flex flex-col justify-between text-cyan-400">
            <div className="flex items-center justify-between border-b border-cyan-500/30 pb-0.5 sm:pb-1">
              <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-cyan-400 rounded-xs" />
              <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-cyan-400 rounded-full shadow-[0_0_6px_#06b6d4]" />
            </div>
            <div className="bg-slate-900/90 p-1 sm:p-1.5 rounded border border-cyan-500/40 space-y-0.5 sm:space-y-1">
              <div className="w-3/4 h-1 sm:h-1.5 bg-white rounded-xs" />
              <div className="w-1/2 h-0.5 sm:h-1 bg-cyan-400/80 rounded-xs" />
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-cyan-500 rounded-xs flex items-center justify-center">
              <div className="w-5 sm:w-6 h-0.5 bg-slate-950" />
            </div>
          </div>
        );

      case "heritage":
        return (
          <div className="w-full h-full bg-[#fdfbf7] p-1.5 sm:p-2 flex flex-col justify-between text-amber-950">
            <div className="flex items-center justify-between border-b border-amber-900/20 pb-0.5">
              <div className="w-6 sm:w-8 h-0.5 sm:h-1 bg-amber-900" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 border border-amber-800 rounded-full" />
            </div>
            <div className="p-0.5 sm:p-1 border border-amber-800/40 bg-amber-50/50 rounded space-y-0.5 sm:space-y-1 my-auto text-center">
              <div className="w-3/4 mx-auto h-1 sm:h-1.5 bg-amber-950" />
              <div className="w-1/2 mx-auto h-0.5 bg-amber-700" />
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-amber-900 rounded-xs" />
          </div>
        );

      case "zen":
        return (
          <div className="w-full h-full bg-[#f2f6f3] p-1.5 sm:p-2.5 flex flex-col justify-between text-emerald-950">
            <div className="flex items-center justify-between">
              <div className="w-5 sm:w-6 h-0.5 sm:h-1 bg-emerald-900 rounded-full" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-emerald-300" />
            </div>
            <div className="space-y-1 sm:space-y-1.5 my-auto">
              <div className="w-2/3 h-1 sm:h-1.5 bg-emerald-950 rounded-full" />
              <div className="w-1/2 h-0.5 sm:h-1 bg-emerald-600/60 rounded-full" />
            </div>
            <div className="w-8 sm:w-10 h-1.5 sm:h-2 bg-emerald-800 rounded-full" />
          </div>
        );

      case "craft":
        return (
          <div className="w-full h-full bg-[#fff7ed] p-1.5 sm:p-2 flex flex-col justify-between text-orange-950">
            <div className="flex items-center justify-between border-b border-orange-200 pb-0.5 sm:pb-1">
              <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-orange-900 rounded-xs" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-orange-400 rounded-xs sm:rounded-sm" />
            </div>
            <div className="bg-white p-0.5 sm:p-1 rounded sm:rounded-md border border-orange-200 space-y-0.5 sm:space-y-1">
              <div className="w-4/5 h-1 sm:h-1.5 bg-orange-950 rounded-xs" />
              <div className="w-1/2 h-0.5 sm:h-1 bg-orange-600 rounded-xs" />
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-orange-700 rounded-xs" />
          </div>
        );

      case "urban":
        return (
          <div className="w-full h-full bg-[#18181b] p-1.5 sm:p-2 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between">
              <div className="w-8 sm:w-10 h-1.5 sm:h-2 bg-blue-600" />
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white" />
            </div>
            <div className="space-y-0.5 sm:space-y-1 my-auto">
              <div className="w-full h-1.5 sm:h-2 bg-white" />
              <div className="w-2/3 h-0.5 sm:h-1 bg-blue-400" />
            </div>
            <div className="w-full h-2 sm:h-2.5 bg-blue-600" />
          </div>
        );

      case "prestige":
        return (
          <div className="w-full h-full bg-[#030712] p-1.5 sm:p-2 flex flex-col justify-between text-amber-400">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-0.5">
              <div className="w-8 sm:w-10 h-0.5 sm:h-1 bg-amber-400 tracking-widest" />
              <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 bg-amber-400 rounded-full" />
            </div>
            <div className="border border-amber-500/30 p-1 sm:p-1.5 rounded-xs sm:rounded-sm bg-slate-950/80 space-y-0.5 sm:space-y-1 text-center my-auto">
              <div className="w-3/4 mx-auto h-1 sm:h-1.5 bg-amber-200" />
              <div className="w-1/2 mx-auto h-0.5 bg-amber-500/60" />
            </div>
            <div className="w-full h-1.5 sm:h-2 border border-amber-400/80 rounded-xs" />
          </div>
        );

      default:
        return (
          <div className="w-full h-full bg-slate-100 p-1.5 sm:p-2 flex flex-col justify-between">
            <div className="w-6 sm:w-8 h-1 sm:h-1.5 bg-slate-700 rounded" />
            <div className="w-3/4 h-1 sm:h-1.5 bg-slate-400 rounded" />
            <div className="w-full h-1.5 sm:h-2 bg-slate-800 rounded" />
          </div>
        );
    }
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(theme.id)}
      className={`group relative w-[118px] sm:w-full shrink-0 sm:shrink text-left rounded-xl sm:rounded-2xl border transition-all duration-200 flex flex-col overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3956BC] select-none ${
        isSelected
          ? "border-[#3956BC] bg-white ring-2 ring-[#3956BC]/25 shadow-md scale-[1.01]"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5"
      }`}
      aria-label={`Select ${theme.name} theme`}
      aria-pressed={isSelected}
    >
      {/* 1. COMPACT VISUAL THUMBNAIL PREVIEW (16:10 Aspect Ratio) */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100">
        {renderThemeMiniPreview()}

        {/* Selected Checkmark Badge Indicator */}
        {isSelected && (
          <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#3956BC] text-white flex items-center justify-center shadow-xs z-10 animate-in zoom-in-50 duration-150">
            <Check size={10} className="sm:hidden stroke-[3]" />
            <Check size={12} className="hidden sm:block stroke-[2.5]" />
          </div>
        )}
      </div>

      {/* 2. THEME NAME & PALETTE FOOTER */}
      <div className="p-1.5 sm:p-2.5 bg-white flex items-center justify-between gap-1 w-full min-w-0">
        <div className="flex items-center gap-1 min-w-0 flex-1">
          <span
            className={`text-[11px] sm:text-sm font-semibold sm:font-medium tracking-tight truncate ${
              isSelected ? "text-[#3956BC]" : "text-slate-900 group-hover:text-blue-600"
            }`}
          >
            {theme.name}
          </span>
        </div>

        {/* Color Palette Indicator Dots */}
        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          {(theme.palette || []).slice(0, 3).map((col, idx) => (
            <span
              key={idx}
              className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full border border-slate-200 shrink-0"
              style={{ backgroundColor: col }}
              title={`Palette color: ${col}`}
            />
          ))}
        </div>
      </div>
    </button>
  );
}
