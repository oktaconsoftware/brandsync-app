"use client";

import React from "react";
import { THEMES, getNormalizedThemeId } from "./themes/themeConfig";
import { Check } from "lucide-react";

export default function MenuThemeSelector({ selectedTheme, onSelectTheme }) {
  const normalizedSelected = getNormalizedThemeId(selectedTheme);
  const themeList = Object.values(THEMES);

  return (
    <section className="w-full">
      {/* HEADER */}
      <div className="mb-2 flex items-center justify-between px-0.5">
        <div className="min-w-0">
          <h2 className="text-xs font-bold tracking-tight text-slate-900 sm:text-sm">
            Theme Style
          </h2>
          <p className="mt-0.5 text-[9px] text-slate-500 sm:text-[11px]">
            Choose your menu design ({themeList.length} Styles).
          </p>
        </div>
      </div>

      {/* THEME GRID */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-7 sm:gap-2">
        {themeList.map((theme) => {
          const isSelected = normalizedSelected === theme.id;
          const colors = theme.colors || {};
          const background = colors.background || "#FFFFFF";
          const heading = colors.heading || "#111827";
          const accent = colors.accent || colors.price || heading;
          const isSingleCol = theme.layout?.columns === 1;

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              aria-pressed={isSelected}
              title={`${theme.name} (${isSingleCol ? "1 Column" : "2 Columns"})`}
              className={`
                group
                relative
                flex
                min-w-0
                w-full
                flex-col
                overflow-hidden
                rounded-lg
                border
                bg-white
                text-left
                transition-all
                duration-150
                cursor-pointer
                ${
                  isSelected
                    ? "border-slate-900 ring-2 ring-slate-900/40 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 hover:shadow-2xs"
                }
              `}
            >
              {/* THEME PREVIEW THUMBNAIL (A4 PROPORTION) */}
              <div
                className="relative aspect-[1/1.2] w-full overflow-hidden bg-slate-100"
                style={{ backgroundColor: background }}
              >
                {/* PREVIEW BACKGROUND IMAGE IF AVAILABLE */}
                {theme.preview ? (
                  <img
                    src={theme.preview}
                    alt={theme.name}
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-105 ${
                      theme.objectPosition === "bottom" ||
                      theme.id === "theme12" ||
                      theme.id === "theme14" ||
                      theme.id === "theme16" ||
                      theme.id === "theme18"
                        ? "object-bottom"
                        : "object-center"
                    }`}
                  />
                ) : (
                  /* VECTOR / CSS THEME FALLBACK */
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center p-2"
                    style={{ backgroundColor: background }}
                  >
                    <div
                      className="text-[7px] font-extrabold text-center truncate w-full"
                      style={{ color: heading, fontFamily: theme.fontFamilyHeader }}
                    >
                      {theme.name}
                    </div>
                  </div>
                )}

                {/* 1-COL / 2-COL PILL BADGE */}
                <span className="absolute bottom-1 left-1 rounded bg-black/60 backdrop-blur-xs px-1 py-0.5 text-[7px] font-semibold text-white">
                  {isSingleCol ? "1 Col" : "2 Col"}
                </span>

                {/* SELECTED CHECKMARK BADGE */}
                {isSelected && (
                  <div className="absolute right-1 top-1 z-20 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-white shadow">
                    <Check size={9} strokeWidth={3} />
                  </div>
                )}
              </div>

              {/* THEME NAME & ACCENT */}
              <div
                className={`
                  flex
                  min-h-[26px]
                  items-center
                  justify-between
                  gap-1
                  border-t
                  px-1.5
                  py-1
                  ${isSelected ? "border-slate-200 bg-slate-50" : "border-slate-100 bg-white"}
                `}
              >
                <span
                  className={`truncate text-[8px] sm:text-[9px] ${
                    isSelected ? "font-bold text-slate-950" : "font-semibold text-slate-700"
                  }`}
                >
                  {theme.name}
                </span>

                <span
                  className="h-2 w-2 shrink-0 rounded-full border border-black/10"
                  style={{ backgroundColor: accent }}
                  title="Theme Accent"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
