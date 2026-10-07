"use client";

import React, { useMemo, useState } from "react";
import { Palette, Search } from "lucide-react";
import { getThemeById, getThemesByCategory, THEMES_REGISTRY } from "../themes/themeRegistry";
import ThemeTabs from "./ThemeTabs";
import ThemeCard from "./ThemeCard";

/**
 * ThemeGallery
 * Clean theme selection gallery:
 * 1. Category filter tabs + Search bar
 * 2. Responsive layout: Compact single horizontal row (swipeable) on mobile; grid on tablet/desktop (3 on sm, 4 on md, 6 on lg/xl)
 *
 * The Live Website Preview is rendered universally below the active editor by the parent WebsiteBuilder layout.
 */
export default function ThemeGallery({
  selectedTheme = "modern",
  onSelectTheme,
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filtered themes based on category and search query
  const filteredThemes = useMemo(() => {
    let list = getThemesByCategory(activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.tagline?.toLowerCase().includes(q) ||
          t.category?.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* 1. THEME FILTER TABS & SEARCH BAR (ABOVE THEME GRID) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Category Tabs */}
        <div className="flex-1 min-w-0">
          <ThemeTabs
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64 shrink-0">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search themes..."
            className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-200 rounded-2xl outline-none focus:border-[#3956BC] focus:ring-2 focus:ring-blue-100 text-slate-800 shadow-2xs transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400 hover:text-slate-600 font-bold"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* 2. THEME CARDS: COMPACT HORIZONTAL ROW ON MOBILE, 6 COLUMNS ON DESKTOP */}
      {filteredThemes.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-3xl border border-slate-200 space-y-2">
          <Palette size={32} className="text-slate-300 mx-auto" />
          <p className="text-sm font-black text-slate-700">No themes found</p>
          <p className="text-xs text-slate-400">Try searching for a different keyword or choose another category.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="mt-2 px-4 py-1.5 text-xs font-bold text-[#3956BC] bg-blue-50 rounded-xl hover:bg-blue-100 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="flex sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 gap-2.5 sm:gap-4 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 pt-0.5 sm:pt-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {filteredThemes.map((themeItem) => (
            <ThemeCard
              key={themeItem.id}
              theme={themeItem}
              isSelected={selectedTheme === themeItem.id}
              onSelect={onSelectTheme}
            />
          ))}
        </div>
      )}
    </div>
  );
}
