"use client";

import React, { useState } from "react";
import { Check, Laptop, Monitor, Smartphone, Tablet, X } from "lucide-react";
import WebsitePreview from "./WebsitePreview";
import {
  getThemeById,
  normalizeTheme,
  THEME_RENDER_MAP,
} from "../themes/themeRegistry";

/**
 * ThemePreviewModal
 * Full-featured interactive theme preview drawer/modal featuring:
 * - Viewport Switcher (Desktop, Tablet, Mobile)
 * - Realistic website preview rendered using the user's actual data
 * - "Use This Theme" and "Close" controls
 */
export default function ThemePreviewModal({
  themeId,
  currentSelectedTheme,
  onSelectTheme,
  onClose,
  previewData = {},
}) {
  const [viewport, setViewport] = useState("desktop"); // "desktop" | "tablet" | "mobile"
  const themeMeta = getThemeById(themeId);
  const isCurrentlySelected =
    currentSelectedTheme === themeId ||
    normalizeTheme(currentSelectedTheme) === themeId ||
    THEME_RENDER_MAP[currentSelectedTheme] === themeId;

  const handleApply = () => {
    onSelectTheme(themeId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[600] bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[92vh] sm:h-[90vh] bg-slate-900 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. TOP HEADER CONTROLS BAR */}
        <div className="bg-slate-950 border-b border-slate-800 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Theme Info */}
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: themeMeta.primaryColor }}
            />
            <div className="truncate">
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm text-white truncate">
                  {themeMeta.name} Theme Preview
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                  {themeMeta.category}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate hidden sm:block">
                {themeMeta.tagline}
              </p>
            </div>
          </div>

          {/* VIEWPORT CONTROLS */}
          <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-xs">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewport === "desktop"
                  ? "bg-slate-800 text-white shadow-2xs"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Desktop View (Full Width)"
            >
              <Monitor size={14} />
              <span className="hidden sm:inline">Desktop</span>
            </button>

            <button
              type="button"
              onClick={() => setViewport("tablet")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewport === "tablet"
                  ? "bg-slate-800 text-white shadow-2xs"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Tablet View (768px)"
            >
              <Tablet size={14} />
              <span className="hidden sm:inline">Tablet</span>
            </button>

            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewport === "mobile"
                  ? "bg-slate-800 text-white shadow-2xs"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Mobile View (375px)"
            >
              <Smartphone size={14} />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleApply}
              className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition shadow-sm ${
                isCurrentlySelected
                  ? "bg-emerald-600 text-white"
                  : "bg-[#3956BC] hover:bg-blue-700 text-white"
              }`}
            >
              <Check size={14} className="stroke-[3]" />
              <span>{isCurrentlySelected ? "Current Theme" : "Use This Theme"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close Preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 2. PREVIEW SCROLLING CONTAINER WITH DEVICE SIMULATION */}
        <div className="flex-1 bg-slate-950/60 p-2 sm:p-6 overflow-y-auto flex items-start justify-center">
          <div
            className={`w-full transition-all duration-300 relative ${
              viewport === "mobile"
                ? "max-w-[375px] my-2 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden bg-white"
                : viewport === "tablet"
                ? "max-w-[768px] my-2 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden bg-white"
                : "max-w-5xl rounded-2xl border border-slate-800 shadow-2xl overflow-hidden bg-white"
            }`}
          >
            <WebsitePreview
              theme={themeId}
              showLogo={previewData.showLogo !== undefined && previewData.showLogo !== null ? Boolean(previewData.showLogo) : true}
              headerData={previewData.headerData}
              heroData={previewData.heroData}
              aboutData={previewData.aboutData}
              services={previewData.services}
              products={previewData.products}
              instagramData={previewData.instagramData}
              photosData={previewData.photosData}
              videosData={previewData.videosData}
              reviewsData={previewData.reviewsData}
              footerData={previewData.footerData}
              business={previewData.business}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
