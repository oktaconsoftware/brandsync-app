"use client";

import React, { useEffect, useMemo } from "react";
import { getThemeConfig } from "./themes/themeConfig";

/**
 * Smart 2-Column A4 Menu Pagination Algorithm.
 * Tracks Column 1 and Column 2 vertical heights independently so content flows
 * naturally across multiple A4 pages without overflowing or cutting off menu items.
 */
function paginateCategories(categories) {
  if (!categories || categories.length === 0) return [[]];

  // Maximum allowed units per column in an A4 page (~297mm height)
  // Header: 12 units, Padding: 8 units. Remaining vertical height per column = 45 units.
  const MAX_COL_UNITS = 45;
  const catHeaderUnits = 4.5;

  const pages = [];
  let currentPage = [];
  let col1Units = 0;
  let col2Units = 0;

  for (const cat of categories) {
    if (!cat.items || cat.items.length === 0) continue;

    let currentCatItems = [];

    for (const item of cat.items) {
      // Calculate realistic item height units
      let itemUnits = 2.8;
      if (item.description && item.description.trim().length > 0) {
        const descLen = item.description.trim().length;
        itemUnits += Math.max(1.2, Math.ceil(descLen / 35) * 1.2);
      }

      // Determine target column for the current category segment on this page
      // In grid-cols-2: items in even index categories go to Col 1, odd go to Col 2
      const targetIsCol1 = currentPage.length % 2 === 0;
      const targetColUnits = targetIsCol1 ? col1Units : col2Units;

      const neededUnits = (currentCatItems.length === 0 ? catHeaderUnits : 0) + itemUnits;

      // Check if adding this item exceeds the column capacity on the current page
      if (targetColUnits + neededUnits > MAX_COL_UNITS && (currentPage.length > 0 || currentCatItems.length > 0)) {
        // Save items collected so far into currentPage
        if (currentCatItems.length > 0) {
          const isContinuation = currentPage.some((c) => c.menuId === cat.menuId);
          currentPage.push({
            ...cat,
            menuName: isContinuation ? `${cat.menuName} (Cont.)` : cat.menuName,
            items: currentCatItems,
          });
          currentCatItems = [];
        }

        // Complete current page and start a new page
        pages.push(currentPage);
        currentPage = [];
        col1Units = 0;
        col2Units = 0;
      }

      currentCatItems.push(item);

      // Accumulate units into target column
      if (currentPage.length % 2 === 0) {
        col1Units += neededUnits;
      } else {
        col2Units += neededUnits;
      }
    }

    // Save remaining items of category to currentPage
    if (currentCatItems.length > 0) {
      const isContinuation =
        pages.some((p) => p.some((c) => c.menuId === cat.menuId)) ||
        currentPage.some((c) => c.menuId === cat.menuId);

      currentPage.push({
        ...cat,
        menuName: isContinuation ? `${cat.menuName} (Cont.)` : cat.menuName,
        items: currentCatItems,
      });
    }
  }

  if (currentPage.length > 0) {
    pages.push(currentPage);
  }

  return pages.length > 0 ? pages : [[]];
}

export default function MenuPreview({ themeId, businessName, logoUrl, categories = [] }) {
  const config = getThemeConfig(themeId);
  const { colors, logo: logoConfig, styleVariant } = config;

  // Dynamically inject Google Fonts for selected theme
  useEffect(() => {
    if (!config.googleFontsUrl) return;
    const linkId = `google-font-${config.id}`;
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = config.googleFontsUrl;
      document.head.appendChild(link);
    }
  }, [config]);

  // Paginate menu items into A4 pages
  const pages = useMemo(() => paginateCategories(categories), [categories]);

  const logoMode = logoConfig?.mode || "watermark";
  const watermarkOpacity = logoConfig?.opacity || 0.06;

  return (
    <div className="print-area space-y-8 w-full">
      {pages.map((pageCategories, pageIndex) => (
        <div
          key={`a4-page-${pageIndex}`}
          className={`a4-page relative w-full aspect-[1/1.414] shadow-xl rounded-xl overflow-hidden flex flex-col transition-colors duration-300 select-none ${
            styleVariant === "obsidian-gold" ? "dark-theme" : ""
          }`}
          style={{
            backgroundColor: colors.background,
            color: colors.text,
            fontFamily: config.fontFamilyBody,
            border: `1px solid ${colors.border}40`,
          }}
        >
          {/* BACKGROUND DECORATIVE BORDER CONTAINERS */}
          <div
            className="absolute inset-5 sm:inset-6 pointer-events-none rounded-lg"
            style={{
              border:
                styleVariant === "classic-minimal"
                  ? `3px double ${colors.border}`
                  : styleVariant === "obsidian-gold"
                  ? `1.5px solid ${colors.border}`
                  : `1px solid ${colors.border}80`,
            }}
          />

          {/* CORNER DECORATIONS FOR THEMES */}
          {styleVariant === "obsidian-gold" && (
            <>
              {/* TOP-LEFT GOLD ART-DECO CORNER */}
              <svg
                className="absolute top-6 left-6 w-8 h-8 pointer-events-none opacity-80"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path d="M0 0V40H4V4H40V0H0Z" fill={colors.heading} />
                <path d="M8 8V32H10V10H32V8H8Z" fill={colors.heading} opacity="0.6" />
              </svg>
              {/* TOP-RIGHT GOLD ART-DECO CORNER */}
              <svg
                className="absolute top-6 right-6 w-8 h-8 pointer-events-none opacity-80 rotate-90"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path d="M0 0V40H4V4H40V0H0Z" fill={colors.heading} />
                <path d="M8 8V32H10V10H32V8H8Z" fill={colors.heading} opacity="0.6" />
              </svg>
              {/* BOTTOM-LEFT GOLD CORNER */}
              <svg
                className="absolute bottom-6 left-6 w-8 h-8 pointer-events-none opacity-80 -rotate-90"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path d="M0 0V40H4V4H40V0H0Z" fill={colors.heading} />
                <path d="M8 8V32H10V10H32V8H8Z" fill={colors.heading} opacity="0.6" />
              </svg>
              {/* BOTTOM-RIGHT GOLD CORNER */}
              <svg
                className="absolute bottom-6 right-6 w-8 h-8 pointer-events-none opacity-80 rotate-180"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path d="M0 0V40H4V4H40V0H0Z" fill={colors.heading} />
                <path d="M8 8V32H10V10H32V8H8Z" fill={colors.heading} opacity="0.6" />
              </svg>
            </>
          )}

          {styleVariant === "lavender-elegance" && (
            <>
              {/* LAVENDER FLORAL CORNER SVGS */}
              <svg
                className="absolute top-6 left-6 w-9 h-9 pointer-events-none opacity-70"
                viewBox="0 0 50 50"
                fill="none"
              >
                <path
                  d="M5 5C20 5 45 10 45 45M5 5C5 20 10 45 45 45"
                  stroke={colors.accent}
                  strokeWidth="1.5"
                />
                <circle cx="5" cy="5" r="3" fill={colors.heading} />
              </svg>
              <svg
                className="absolute top-6 right-6 w-9 h-9 pointer-events-none opacity-70 scale-x-[-1]"
                viewBox="0 0 50 50"
                fill="none"
              >
                <path
                  d="M5 5C20 5 45 10 45 45M5 5C5 20 10 45 45 45"
                  stroke={colors.accent}
                  strokeWidth="1.5"
                />
                <circle cx="5" cy="5" r="3" fill={colors.heading} />
              </svg>
            </>
          )}

          {styleVariant === "botanical-teal" && (
            <>
              {/* BOTANICAL LEAF ACCENT SVGS */}
              <svg
                className="absolute top-6 left-6 w-8 h-8 pointer-events-none opacity-60"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path
                  d="M5 35C5 35 12 15 35 5C35 5 25 28 5 35Z"
                  fill={colors.accent}
                />
              </svg>
              <svg
                className="absolute top-6 right-6 w-8 h-8 pointer-events-none opacity-60 scale-x-[-1]"
                viewBox="0 0 40 40"
                fill="none"
              >
                <path
                  d="M5 35C5 35 12 15 35 5C35 5 25 28 5 35Z"
                  fill={colors.accent}
                />
              </svg>
            </>
          )}

          {/* WATERMARK LOGO LAYER */}
          {logoUrl && logoMode === "watermark" && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <img
                src={logoUrl}
                alt={businessName || "Watermark Logo"}
                className="w-72 h-72 object-contain"
                style={{ opacity: watermarkOpacity }}
              />
            </div>
          )}

          {/* MAIN MENU CONTENT LAYER */}
          <div className="relative z-10 p-7 sm:p-8 flex flex-col h-full justify-between">
            <div>
              {/* BUSINESS HEADER ON EVERY PAGE */}
              <div className="text-center pb-6 mb-6">
                <h1
                  className="text-2xl sm:text-3xl font-bold tracking-wide mb-1"
                  style={{
                    fontFamily: config.fontFamilyHeader,
                    color: colors.heading,
                  }}
                >
                  {businessName || "My Business"}
                </h1>

                <div className="flex items-center justify-center gap-3 mt-2">
                  <span
                    className="h-[1px] w-12"
                    style={{ backgroundColor: colors.lineDivider }}
                  />
                  <span
                    className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium"
                    style={{ color: colors.subtext }}
                  >
                    Specialty Menu
                  </span>
                  <span
                    className="h-[1px] w-12"
                    style={{ backgroundColor: colors.lineDivider }}
                  />
                </div>
              </div>

              {/* DYNAMIC TWO-COLUMN MENU LAYOUT FOR THIS PAGE */}
              {pageCategories.length === 0 ? (
                <div className="text-center py-16 text-sm opacity-60">
                  No menu categories added yet. Use the editor on the left to add items.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {pageCategories.map((category) => (
                    <div
                      key={category.menuId}
                      className="space-y-3 break-inside-avoid"
                    >
                      {/* CATEGORY HEADING */}
                      <div className="pb-1 border-b mb-3" style={{ borderColor: colors.lineDivider }}>
                        <h2
                          className="text-base sm:text-lg font-bold tracking-wider uppercase text-center sm:text-left"
                          style={{
                            fontFamily: config.fontFamilyHeader,
                            color: colors.heading,
                          }}
                        >
                          {category.menuName}
                        </h2>
                      </div>

                      {/* MENU ITEMS */}
                      <div className="space-y-3">
                        {category.items.map((item) => (
                          <div
                            key={item.submenuId}
                            className="space-y-0.5 break-inside-avoid"
                          >
                            <div className="flex justify-between items-baseline gap-2">
                              <span
                                className="font-medium text-sm leading-snug"
                                style={{
                                  fontFamily: config.fontFamilyBody,
                                  color: colors.text,
                                }}
                              >
                                {item.submenuName}
                              </span>

                              <span
                                className="h-[1px] flex-1 border-b border-dotted mx-1 opacity-40"
                                style={{ borderColor: colors.lineDivider }}
                              />

                              <span
                                className="font-semibold text-sm whitespace-nowrap"
                                style={{
                                  fontFamily: config.fontFamilyPrice,
                                  color: colors.price,
                                }}
                              >
                                ₹{item.price}
                              </span>
                            </div>

                            {item.description && (
                              <p
                                className="text-xs leading-normal opacity-75 pr-6"
                                style={{ color: colors.subtext }}
                              >
                                {item.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FOOTER LOGO MODE ONLY (IF ENABLED) */}
            {logoUrl && logoMode === "footer" && (
              <div className="mt-8 pt-4 border-t flex flex-col items-center justify-center text-center space-y-1" style={{ borderColor: colors.lineDivider }}>
                <img
                  src={logoUrl}
                  alt={businessName || "Business Logo"}
                  className="h-12 w-12 object-contain"
                />
                <span
                  className="font-semibold text-xs tracking-wider uppercase"
                  style={{ color: colors.heading }}
                >
                  {businessName}
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
