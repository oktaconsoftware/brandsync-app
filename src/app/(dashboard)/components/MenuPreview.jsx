"use client";

import React, { useEffect, useMemo } from "react";
import { getThemeConfig } from "./themes/themeConfig";

/**
 * Smart 2-Column A4 Menu Pagination Algorithm.
 * Tracks Column 1 and Column 2 vertical heights independently so content flows
 * naturally across multiple A4 pages without overflowing or cutting off menu items.
 */
function paginateCategories(categories, styleVariant, layoutColumns = 2) {
  if (!categories || categories.length === 0) return [[]];

  // Adjust column height capacity based on padding and 1 vs 2 column layouts
  // Reserved bottom margin: little-joy-artisan uses 30 units to ensure no overflow onto reserved bottom line
  const MAX_COL_UNITS =
    styleVariant === "classic-minimal"
      ? 33
      : styleVariant === "little-joy-artisan"
      ? 30
      : styleVariant === "horangi-doodle"
      ? 35
      : layoutColumns === 1
      ? 36
      : 39;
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

      // In 1-column mode, all items accumulate into Col 1
      const targetIsCol1 = layoutColumns === 1 ? true : currentPage.length % 2 === 0;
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
      if (layoutColumns === 1) {
        col1Units += neededUnits;
      } else if (currentPage.length % 2 === 0) {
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
  const { colors, logo: logoConfig, styleVariant, layout, sketches, decorations } = config;
  const activeSketches = sketches || decorations || {};
  const layoutColumns = layout?.columns || 2;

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
  const pages = useMemo(
    () => paginateCategories(categories, styleVariant, layoutColumns),
    [categories, styleVariant, layoutColumns]
  );

  const logoMode = logoConfig?.mode || "watermark";
  const watermarkOpacity = logoConfig?.opacity || 0.06;
  const isDark = styleVariant === "obsidian-gold" || styleVariant === "brewhaus-cobalt" || styleVariant === "midnight-cobalt";

  return (
    <div className="print-area space-y-8 w-full">
      {pages.map((pageCategories, pageIndex) => (
        <div
          key={`a4-page-${pageIndex}`}
          className={`a4-page relative w-full aspect-[1/1.414] shadow-xl rounded-xl overflow-hidden flex flex-col transition-colors duration-300 select-none ${
            isDark ? "dark-theme" : ""
          }`}
          style={{
            backgroundColor: colors.background,
            color: colors.text,
            fontFamily: config.fontFamilyBody,
            border: `1px solid ${colors.border}40`,
          }}
        >
          {/* THEME BACKGROUND IMAGE FROM PUBLIC FOLDER FOR ORIGINAL 4 THEMES */}
          {(styleVariant === "classic-minimal" ||
            styleVariant === "lavender-elegance" ||
            styleVariant === "botanical-teal" ||
            styleVariant === "obsidian-gold") &&
            config.preview && (
              <img
                src={config.preview}
                alt={config.name}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
              />
            )}

          {/* TOP HEADER CHECKERBOARD BANNER */}
          {activeSketches.topBanner || activeSketches.checkerHeader ? (
            <div
              className="absolute top-0 left-0 right-0 z-10 pointer-events-none overflow-hidden h-10"
              dangerouslySetInnerHTML={{
                __html: activeSketches.topBanner || activeSketches.checkerHeader,
              }}
            />
          ) : null}

          {/* SIDE CHECKERBOARD FLANKS */}
          {activeSketches.sideCheckerBorder && (
            <>
              <div
                className="absolute top-0 bottom-0 left-0 w-5 z-10 pointer-events-none overflow-hidden opacity-90"
                dangerouslySetInnerHTML={{ __html: activeSketches.sideCheckerBorder }}
              />
              <div
                className="absolute top-0 bottom-0 right-0 w-5 z-10 pointer-events-none overflow-hidden opacity-90"
                dangerouslySetInnerHTML={{ __html: activeSketches.sideCheckerBorder }}
              />
            </>
          )}

          {/* BACKGROUND WATERMARK SKETCH */}
          {activeSketches.backgroundWatermark && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-20"
              dangerouslySetInnerHTML={{ __html: activeSketches.backgroundWatermark }}
            />
          )}

          {/* THEME ARTWORK / MASCOT / SKETCH SCENE */}
          {styleVariant !== "little-joy-artisan" &&
            (activeSketches.mascot ||
              activeSketches.mascotSvg ||
              activeSketches.sketchSvg ||
              activeSketches.footerSketch ||
              activeSketches.footerCreature ||
              activeSketches.tigerMascot ||
              activeSketches.skatingMascot ||
              activeSketches.foodTruckScene) && (
              <div
                className={`absolute pointer-events-none z-10 w-28 h-28 sm:w-36 sm:h-36 ${
                  activeSketches.mascotPosition === "top-right"
                    ? "top-5 right-5"
                    : activeSketches.truckScenePosition === "bottom-left"
                    ? "bottom-4 left-4"
                    : "bottom-4 right-4"
                }`}
                dangerouslySetInnerHTML={{
                  __html:
                    activeSketches.mascot ||
                    activeSketches.mascotSvg ||
                    activeSketches.sketchSvg ||
                    activeSketches.footerSketch ||
                    activeSketches.footerCreature ||
                    activeSketches.tigerMascot ||
                    activeSketches.skatingMascot ||
                    activeSketches.foodTruckScene,
                }}
              />
            )}

          {/* LITTLE JOY SPECIFIC BOTTOM-RIGHT CREATURE & SPEECH BUBBLE */}
          {styleVariant === "little-joy-artisan" && (
            <div className="absolute bottom-4 right-4 pointer-events-none z-10 flex flex-col items-end">
              {activeSketches.speechBubble && (
                <div
                  className="w-32 h-14 -mb-3 mr-2"
                  dangerouslySetInnerHTML={{ __html: activeSketches.speechBubble }}
                />
              )}
              {activeSketches.footerCreature && (
                <div
                  className="w-32 h-28 sm:w-36 sm:h-32"
                  dangerouslySetInnerHTML={{ __html: activeSketches.footerCreature }}
                />
              )}
            </div>
          )}

          {/* SPEECH BUBBLE FOR OTHER THEMES */}
          {styleVariant !== "little-joy-artisan" && activeSketches.speechBubble && (
            <div
              className="absolute bottom-36 right-4 pointer-events-none z-10 w-32 h-14"
              dangerouslySetInnerHTML={{ __html: activeSketches.speechBubble }}
            />
          )}

          {/* FLOATING STICKER */}
          {(activeSketches.sticker || activeSketches.ourMenuSticker) && (
            <div
              className="absolute top-16 right-5 pointer-events-none z-10 w-32 h-12"
              dangerouslySetInnerHTML={{
                __html: activeSketches.sticker || activeSketches.ourMenuSticker,
              }}
            />
          )}

          {/* VERTICAL BADGE */}
          {activeSketches.verticalBadge && (
            <div
              className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none z-10"
              dangerouslySetInnerHTML={{ __html: activeSketches.verticalBadge }}
            />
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
          <div
            className={`relative z-10 flex flex-col h-full justify-between ${
              styleVariant === "classic-minimal" ? "p-8 sm:p-20" : "p-5 sm:p-12"
            }`}
          >
            <div>
              {/* BUSINESS HEADER */}
              {styleVariant === "little-joy-artisan" ? (
                <div className="flex items-start justify-between pb-4 mb-4">
                  {/* Left: Title + Surfer Mascot */}
                  <div className="flex items-center gap-2">
                    <h1
                      className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E4E73] lowercase"
                      style={{ fontFamily: config.fontFamilyHeader }}
                    >
                      {businessName || "little joy"}
                    </h1>
                    {activeSketches.headerSurferDoodle && (
                      <div
                        className="w-20 h-12 pointer-events-none -mt-3"
                        dangerouslySetInnerHTML={{ __html: activeSketches.headerSurferDoodle }}
                      />
                    )}
                  </div>

                  {/* Right: Open Daily Box */}
                  <div className="text-right text-[#0E4E73] font-sans">
                    <div className="font-extrabold text-xs sm:text-sm tracking-tight lowercase">
                      open daily
                    </div>
                    <div className="text-[9px] sm:text-[11px] font-semibold opacity-85 lowercase">
                      mon - fri 6:30am - 6:00pm
                    </div>
                    <div className="text-[9px] sm:text-[11px] font-semibold opacity-85 lowercase">
                      sat &amp; sun 7:00am - 6:00pm
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center pb-5 mb-5">
                  {activeSketches.headerFlourish && (
                    <div
                      className="w-16 h-10 mx-auto mb-1 pointer-events-none"
                      dangerouslySetInnerHTML={{ __html: activeSketches.headerFlourish }}
                    />
                  )}

                  <h1
                    className={`text-2xl sm:text-3xl font-bold tracking-wide mb-1 ${
                      styleVariant === "horangi-doodle"
                        ? "text-[#1153C2] text-3xl sm:text-4xl font-black lowercase tracking-tight"
                        : ""
                    }`}
                    style={{
                      fontFamily: config.fontFamilyHeader,
                      color: styleVariant === "horangi-doodle" ? "#1153C2" : colors.heading,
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
              )}

              {/* DYNAMIC MENU LAYOUT FOR THIS PAGE (1 OR 2 COLUMNS) */}
              {pageCategories.length === 0 ? (
                <div className="text-center py-16 text-sm opacity-60">
                  No menu categories added yet. Use the editor on the left to add items.
                </div>
              ) : (
                <div
                  className={
                    layoutColumns === 1
                      ? "space-y-6 max-w-xl mx-auto"
                      : "grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-4 sm:gap-y-6"
                  }
                >
                  {pageCategories.map((category) => {
                    const isSeasonals =
                      styleVariant === "little-joy-artisan" &&
                      (category.menuName.toLowerCase().includes("seasonal") ||
                        category.menuName.toLowerCase().includes("special"));

                    if (isSeasonals) {
                      return (
                        <div
                          key={category.menuId}
                          className="bg-[#0E4E73] text-white p-6 rounded-[2rem] rounded-tr-[3.5rem] rounded-bl-[2.5rem] shadow-none space-y-3.5 break-inside-avoid relative overflow-hidden"
                        >
                          <div className="pb-1 border-b border-white/20">
                            <h2
                              className="text-2xl font-extrabold tracking-tight lowercase text-white"
                              style={{ fontFamily: config.fontFamilyHeader }}
                            >
                              {category.menuName}
                            </h2>
                          </div>

                          <div className="space-y-3">
                            {category.items.map((item) => (
                              <div key={item.submenuId} className="space-y-0.5">
                                <div className="flex justify-between items-baseline gap-2">
                                  <span className="font-bold text-sm leading-snug lowercase text-white">
                                    {item.submenuName}
                                  </span>
                                  <span className="font-bold text-sm whitespace-nowrap text-white">
                                    {item.price}
                                  </span>
                                </div>
                                {item.description && (
                                  <p className="text-[11px] leading-normal opacity-90 italic text-cyan-100">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={category.menuId}
                        className="space-y-3 break-inside-avoid"
                      >
                        {/* CATEGORY HEADING */}
                        <div
                          className="pb-1 border-b mb-3"
                          style={{ borderColor: colors.lineDivider }}
                        >
                          <h2
                            className={`text-base sm:text-lg font-bold tracking-wider uppercase text-center sm:text-left flex items-center gap-2 ${
                              styleVariant === "little-joy-artisan"
                                ? "lowercase text-[#0E4E73] text-xl font-extrabold"
                                : styleVariant === "horangi-doodle"
                                ? "lowercase text-[#1153C2] text-xl sm:text-2xl font-black tracking-tight"
                                : ""
                            }`}
                            style={{
                              fontFamily: config.fontFamilyHeader,
                              color: colors.heading,
                            }}
                          >
                            {/* Horangi Category Doodle Icon if available */}
                            {styleVariant === "horangi-doodle" && activeSketches.icons && (
                              <span
                                className="w-6 h-6 inline-block text-[#1153C2]"
                                dangerouslySetInnerHTML={{
                                  __html:
                                    activeSketches.icons[category.menuName.toLowerCase()] ||
                                    activeSketches.icons.hotCup ||
                                    "",
                                }}
                              />
                            )}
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
                                  className={`font-medium text-sm leading-snug ${
                                    styleVariant === "little-joy-artisan"
                                      ? "font-bold text-[#0E4E73] lowercase text-base"
                                      : styleVariant === "horangi-doodle"
                                      ? "font-bold text-[#1153C2] lowercase text-base"
                                      : ""
                                  }`}
                                  style={{
                                    fontFamily: config.fontFamilyBody,
                                    color: colors.text,
                                  }}
                                >
                                  {item.submenuName}
                                </span>

                                {styleVariant !== "little-joy-artisan" && styleVariant !== "horangi-doodle" && (
                                  <span
                                    className="h-[1px] flex-1 border-b border-dotted mx-1 opacity-40"
                                    style={{ borderColor: colors.lineDivider }}
                                  />
                                )}

                                <span
                                  className={`font-semibold text-sm whitespace-nowrap ${
                                    styleVariant === "little-joy-artisan"
                                      ? "font-bold text-[#0E4E73]"
                                      : styleVariant === "horangi-doodle"
                                      ? "font-extrabold text-[#1153C2]"
                                      : ""
                                  }`}
                                  style={{
                                    fontFamily: config.fontFamilyPrice,
                                    color: colors.price,
                                  }}
                                >
                                  {item.price}
                                </span>
                              </div>

                              {item.description && (
                                <p
                                  className={`text-xs leading-normal opacity-75 pr-6 ${
                                    styleVariant === "little-joy-artisan"
                                      ? "italic text-[#59788A]"
                                      : styleVariant === "horangi-doodle"
                                      ? "italic text-[#5E7594] text-xs leading-relaxed"
                                      : ""
                                  }`}
                                  style={{ color: colors.subtext }}
                                >
                                  {item.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* LITTLE JOY MILK CHOICES BAR */}
            {styleVariant === "little-joy-artisan" && (
              <div className="flex items-center gap-2 mt-4 flex-wrap">
                {["oat,", "macadamia,", "whole,", "skim,", "breve"].map((pill) => (
                  <span
                    key={pill}
                    className="text-xs font-bold lowercase px-3 py-1 rounded-md bg-[#DDF0F7] text-[#0E4E73] border border-[#C6E4F0] shadow-2xs"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

            {/* BADGE BANNER / BOTTOM PILLS / FOOTER TEXT */}
            {styleVariant !== "little-joy-artisan" &&
              (layout?.footerBannerText || layout?.subHeaderBanner) && (
                <div
                  className="mt-4 text-center text-[9px] sm:text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 rounded-full mx-auto max-w-sm shadow-2xs border"
                  style={{
                    backgroundColor: colors.badgeBg || colors.accent || "#1153C2",
                    color: colors.badgeText || "#FFFFFF",
                    borderColor: colors.border,
                  }}
                >
                  {layout.footerBannerText || layout.subHeaderBanner}
                </div>
              )}

            {styleVariant !== "little-joy-artisan" && layout?.milkChoicesBar && (
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {layout.milkChoicesBar.map((pill) => (
                  <span
                    key={pill}
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-white/50"
                    style={{ borderColor: colors.border, color: colors.subtext }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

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
