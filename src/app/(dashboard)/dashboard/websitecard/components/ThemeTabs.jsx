"use client";

import React from "react";
import { THEME_CATEGORIES, THEMES_REGISTRY } from "../themes/themeRegistry";

/**
 * ThemeTabs
 * Category filtering tabs with count badges and smooth active indicators.
 * Mobile-friendly with horizontal scroll and zero page overflow.
 */
export default function ThemeTabs({
  activeCategory = "all",
  onSelectCategory,
}) {
  const getCategoryCount = (catId) => {
    if (catId === "all") return THEMES_REGISTRY.length;
    return THEMES_REGISTRY.filter((t) => t.categories.includes(catId)).length;
  };

  return (
    <div className="w-full overflow-x-auto pb-1 -mb-1">
      <div className="flex items-center gap-1.5 min-w-max p-1 bg-slate-100/90 border border-slate-200/80 rounded-2xl">
        {THEME_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const count = getCategoryCount(cat.id);

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 ${
                isActive
                  ? "bg-white text-[#3956BC] shadow-xs border border-slate-200/60"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                  isActive
                    ? "bg-blue-50 text-[#3956BC]"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
