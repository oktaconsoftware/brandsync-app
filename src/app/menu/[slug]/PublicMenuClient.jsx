"use client";

import React, { useState } from "react";
import MenuPreview from "@/app/(dashboard)/components/MenuPreview";
import { Search, Sparkles, Utensils, Share2, Check, ArrowUp } from "lucide-react";

export default function PublicMenuClient({
  businessName,
  logoUrl,
  themeId,
  categories = [],
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [copied, setCopied] = useState(false);

  // Filter items based on search term
  const filteredCategories = categories
    .map((cat) => {
      const filteredItems = cat.items.filter(
        (item) =>
          item.submenuName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.description &&
            item.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      return { ...cat, items: filteredItems };
    })
    .filter((cat) => {
      if (activeCategory !== "all" && String(cat.menuId) !== String(activeCategory)) {
        return false;
      }
      return cat.items.length > 0;
    });

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-6 px-3 sm:px-6">
      {/* TOP BRAND BAR */}
      <header className="w-full max-w-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md rounded-2xl p-4 mb-6 shadow-2xl flex items-center justify-between sticky top-3 z-30">
        <div className="flex items-center gap-3 min-w-0">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={businessName}
              className="w-10 h-10 rounded-xl object-contain bg-white/10 p-1 shrink-0 border border-slate-700"
            />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-lg shrink-0">
              <Utensils size={20} />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-base font-bold text-white truncate">
              {businessName}
            </h1>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <Sparkles size={11} className="text-amber-400" /> Official Digital Menu
            </p>
          </div>
        </div>

        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl border border-slate-700 transition cursor-pointer shrink-0 active:scale-95"
        >
          {copied ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
          <span>{copied ? "Link Copied" : "Share"}</span>
        </button>
      </header>

      {/* SEARCH BAR & CATEGORY PILLS */}
      <div className="w-full max-w-2xl space-y-3 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search food, drinks, or specials..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition shadow-inner"
          />
        </div>

        {/* Category Filter Pills */}
        {categories.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              All Items
            </button>
            {categories.map((cat) => (
              <button
                key={cat.menuId}
                onClick={() => setActiveCategory(String(cat.menuId))}
                className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer ${
                  String(activeCategory) === String(cat.menuId)
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
                }`}
              >
                {cat.menuName}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MAIN MENU CARD PREVIEW DISPLAY */}
      <main className="w-full max-w-2xl">
        <MenuPreview
          themeId={themeId}
          businessName={businessName}
          logoUrl={logoUrl}
          categories={filteredCategories}
        />
      </main>

      {/* FOOTER */}
      <footer className="w-full max-w-2xl mt-10 pt-6 border-t border-slate-900 text-center space-y-2 pb-8">
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition cursor-pointer mb-2"
        >
          <ArrowUp size={14} /> Back to top
        </button>
        <p className="text-xs text-slate-500">
          Powered by <strong className="text-slate-300">BrandSync AI</strong> — Digital Menu &amp; Brand Automation
        </p>
      </footer>
    </div>
  );
}
