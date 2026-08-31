"use client";

import React from "react";
import { THEMES, getNormalizedThemeId } from "./themes/themeConfig";
import { Check } from "lucide-react";

export default function MenuThemeSelector({ selectedTheme, onSelectTheme }) {
  const normalizedSelected = getNormalizedThemeId(selectedTheme);
  const themeList = Object.values(THEMES);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Select Theme Preset
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {themeList.map((theme) => {
          const isSelected = normalizedSelected === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              className={`group relative text-center rounded-lg border p-2 transition-all duration-150 flex flex-col items-center bg-white ${
                isSelected
                  ? "border-slate-900 ring-1 ring-slate-900 shadow-2xs"
                  : "border-slate-200 hover:border-slate-400"
              }`}
            >
              {/* COMPACT THUMBNAIL CONTAINER */}
              <div className="relative aspect-[1/1.414] w-full rounded overflow-hidden bg-slate-100 border border-slate-100 mb-2">
                <img
                  src={theme.preview}
                  alt={theme.name}
                  className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-102"
                />

                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 bg-slate-900 text-white p-0.5 rounded-full shadow-xs">
                    <Check size={12} />
                  </div>
                )}
              </div>

              {/* COMPACT THEME NAME */}
              <span
                className={`text-xs font-medium truncate w-full ${
                  isSelected ? "text-slate-900 font-semibold" : "text-slate-600"
                }`}
              >
                {theme.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
