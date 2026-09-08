"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { getThemeConfig } from "./themes/themeConfig";

/**
 * Smart A4 pagination.
 * Handles both 1-column (for theme11-16) and 2-column (for classic themes) layouts.
 */
function paginateCategories(categories, styleVariant, layoutColumns = 2) {
  if (!categories || categories.length === 0) {
    return [[]];
  }

  // Adjust column height capacity based on theme artwork and reserved bottom space
  const MAX_COL_UNITS =
    styleVariant === "theme16"
      ? 20 // Bottom ~35% reserved for food feast illustration
      : styleVariant === "theme17"
      ? 21 // Top border + bottom terrace table
      : styleVariant === "theme12" ||
        styleVariant === "theme13" ||
        styleVariant === "theme14" ||
        styleVariant === "theme18"
      ? 23 // Bottom reserved for kitchen utensils / spices / bistro illustration / waves
      : styleVariant === "theme11"
      ? 25 // Left 62% reserved for text (croissants on right)
      : styleVariant === "lavender-elegance"
      ? 28 // Lavender elegance border frame padding
      : layoutColumns === 1
      ? 26
      : styleVariant === "little-joy-artisan"
      ? 30
      : styleVariant === "horangi-doodle"
      ? 35
      : 39;

  const CAT_HEADER_UNITS = 3.8;
  const pages = [];
  let currentPage = [];
  let col1Units = 0;
  let col2Units = 0;

  const pushCurrentPage = () => {
    if (currentPage.length > 0) {
      pages.push(currentPage);
    }
    currentPage = [];
    col1Units = 0;
    col2Units = 0;
  };

  for (const category of categories) {
    if (!category?.items?.length) continue;

    let currentCategoryItems = [];

    for (const item of category.items) {
      let itemUnits = 2.4;
      const description = String(item.description || "").trim();
      if (description) {
        const descLength = description.length;
        itemUnits += Math.max(0.9, Math.ceil(descLength / 45) * 1.0);
      }

      const targetIsColumnOne =
        layoutColumns === 1 || currentPage.length % 2 === 0;

      const targetColumnUnits = targetIsColumnOne ? col1Units : col2Units;
      const requiredUnits =
        (currentCategoryItems.length === 0 ? CAT_HEADER_UNITS : 0) + itemUnits;

      if (
        targetColumnUnits + requiredUnits > MAX_COL_UNITS &&
        (currentPage.length > 0 || currentCategoryItems.length > 0)
      ) {
        if (currentCategoryItems.length > 0) {
          const alreadyStarted = currentPage.some(
            (cat) => cat.menuId === category.menuId
          );

          currentPage.push({
            ...category,
            menuName: alreadyStarted
              ? `${category.menuName} (Cont.)`
              : category.menuName,
            items: currentCategoryItems,
          });

          currentCategoryItems = [];
        }

        pushCurrentPage();
      }

      currentCategoryItems.push(item);

      const addedUnits =
        (currentCategoryItems.length === 1 ? CAT_HEADER_UNITS : 0) + itemUnits;

      if (layoutColumns === 1 || currentPage.length % 2 === 0) {
        col1Units += addedUnits;
      } else {
        col2Units += addedUnits;
      }
    }

    if (currentCategoryItems.length > 0) {
      const isContinuation =
        pages.some((page) =>
          page.some((cat) => cat.menuId === category.menuId)
        ) ||
        currentPage.some((cat) => cat.menuId === category.menuId);

      currentPage.push({
        ...category,
        menuName: isContinuation
          ? `${category.menuName} (Cont.)`
          : category.menuName,
        items: currentCategoryItems,
      });
    }
  }

  pushCurrentPage();
  return pages.length > 0 ? pages : [[]];
}

export default function MenuPreview({
  themeId,
  businessName,
  logoUrl,
  categories = [],
}) {
  const config = getThemeConfig(themeId);

  const {
    colors = {},
    logo: logoConfig,
    styleVariant,
    layout,
    sketches,
    decorations,
  } = config;

  const activeSketches = sketches || decorations || {};

  // Themes specifically configured to render in 2-column layout:
  // theme12: Rustic Kitchen
  // theme13: Hand-Drawn Bistro
  // theme14: Vintage Parchment
  // theme16: Gourmet Feast
  // theme18: Retro Vinyl Cafe
  const TWO_COLUMN_THEMES = [
    "theme12",
    "theme13",
    "theme14",
    "theme16",
    "theme18",
  ];

  const isTwoColumnTheme = TWO_COLUMN_THEMES.includes(styleVariant);
  const isSingleColumn =
    !isTwoColumnTheme &&
    (styleVariant?.startsWith("theme1") || layout?.columns === 1);
  const layoutColumns = isSingleColumn ? 1 : 2;

  /* ---------------------------------------
     RESPONSIVE CANVAS SCALING (DESKTOP MATCH)
     Ensures mobile screen preview matches desktop 100%
  --------------------------------------- */
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  const CANVAS_WIDTH = 680;
  const CANVAS_HEIGHT = Math.round(CANVAS_WIDTH * 1.4142); // 962px (standard A4 aspect ratio)

  useEffect(() => {
    if (!containerRef.current) return;

    const handleResize = () => {
      if (containerRef.current) {
        const availableWidth = containerRef.current.clientWidth;
        if (availableWidth > 0 && availableWidth < CANVAS_WIDTH) {
          setScale(availableWidth / CANVAS_WIDTH);
        } else {
          setScale(1);
        }
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let observer;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(handleResize);
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (observer) observer.disconnect();
    };
  }, [CANVAS_WIDTH]);

  /* ---------------------------------------
     GOOGLE FONT
  --------------------------------------- */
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

  /* ---------------------------------------
     PAGINATION
  --------------------------------------- */
  const pages = useMemo(
    () => paginateCategories(categories, styleVariant, layoutColumns),
    [categories, styleVariant, layoutColumns]
  );

  /* ---------------------------------------
     LOGO
  --------------------------------------- */
  const logoMode = logoConfig?.mode || "header";
  const watermarkOpacity = logoConfig?.opacity || 0.06;
  const safeBusinessName = String(businessName || "").trim();

  /* ---------------------------------------
     DARK THEMES
  --------------------------------------- */
  const isDark =
    styleVariant === "obsidian-gold" ||
    styleVariant === "brewhaus-cobalt" ||
    styleVariant === "midnight-cobalt";

  // Check if theme uses a full background image (theme11-16, lavender-elegance, obsidian-gold)
  const isImageTheme =
    Boolean(config.preview) &&
    (styleVariant?.startsWith("theme1") ||
      styleVariant === "lavender-elegance" ||
      styleVariant === "obsidian-gold");

  return (
    <div
      ref={containerRef}
      className="print-area w-full space-y-6 flex flex-col items-center"
    >
      {pages.map((pageCategories, pageIndex) => {
        const isScaled = scale < 1;
        const pageHeight = isScaled
          ? Math.round(CANVAS_HEIGHT * scale)
          : CANVAS_HEIGHT;
        const pageWidth = isScaled
          ? Math.round(CANVAS_WIDTH * scale)
          : CANVAS_WIDTH;

        return (
          <div
            key={`page-wrapper-${pageIndex}`}
            className="relative overflow-hidden transition-all duration-100 mx-auto"
            style={{
              width: isScaled ? `${pageWidth}px` : "100%",
              maxWidth: `${CANVAS_WIDTH}px`,
              height: `${pageHeight}px`,
            }}
          >
            <div
              key={`a4-page-${pageIndex}`}
              className={`
                a4-page
                relative
                flex
                flex-col
                overflow-hidden
                rounded-xl
                shadow-xl
                select-none
                ${isDark ? "dark-theme" : ""}
              `}
              style={{
                width: `${CANVAS_WIDTH}px`,
                height: `${CANVAS_HEIGHT}px`,
                transform: isScaled ? `scale(${scale})` : "none",
                transformOrigin: "top left",
                backgroundColor: colors.background || "#ffffff",
                color: colors.text || "#111827",
                fontFamily: config.fontFamilyBody,
                border: `1px solid ${
                  colors.border || colors.lineDivider || "#D1D5DB"
                }40`,
              }}
            >
              {/* =========================================
                  BACKGROUND IMAGE (For theme11-16 & image themes)
              ========================================= */}
              {isImageTheme && config.preview && (
                <img
                  src={config.preview}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-0 h-full w-full object-cover ${
                    config.objectPosition === "bottom" ||
                    styleVariant === "theme12" ||
                    styleVariant === "theme13" ||
                    styleVariant === "theme14" ||
                    styleVariant === "theme16" ||
                    styleVariant === "theme18"
                      ? "object-bottom"
                      : "object-center"
                  }`}
                  style={{
                    objectPosition:
                      config.objectPosition === "bottom" ||
                      styleVariant === "theme12" ||
                      styleVariant === "theme13" ||
                      styleVariant === "theme14" ||
                      styleVariant === "theme16" ||
                      styleVariant === "theme18"
                        ? "bottom center"
                        : "center center",
                  }}
                />
              )}

              {/* =========================================
                  TOP THEME DECORATION (SVG / Art)
              ========================================= */}
              {(activeSketches.topBanner || activeSketches.checkerHeader) && (
                <div
                  className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-10 overflow-hidden"
                  dangerouslySetInnerHTML={{
                    __html:
                      activeSketches.topBanner || activeSketches.checkerHeader,
                  }}
                />
              )}

              {/* =========================================
                  SIDE DECORATION (Calmo Bistro)
              ========================================= */}
              {activeSketches.sideCheckerBorder && (
                <>
                  <div
                    className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-5 overflow-hidden opacity-90"
                    dangerouslySetInnerHTML={{
                      __html: activeSketches.sideCheckerBorder,
                    }}
                  />
                  <div
                    className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-5 overflow-hidden opacity-90"
                    dangerouslySetInnerHTML={{
                      __html: activeSketches.sideCheckerBorder,
                    }}
                  />
                </>
              )}

              {/* =========================================
                  THEME ARTWORK MASCOTS / SKETCHES
              ========================================= */}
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
                    className={`
                      pointer-events-none
                      absolute
                      z-10
                      h-32
                      w-32
                      ${
                        activeSketches.mascotPosition === "top-right"
                          ? "right-6 top-6"
                          : activeSketches.truckScenePosition === "bottom-left"
                          ? "bottom-5 left-5"
                          : "bottom-5 right-5"
                      }
                    `}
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

              {/* LITTLE JOY CREATURE */}
              {styleVariant === "little-joy-artisan" &&
                activeSketches.footerCreature && (
                  <div className="pointer-events-none absolute bottom-5 right-5 z-10">
                    <div
                      className="h-32 w-32"
                      dangerouslySetInnerHTML={{
                        __html: activeSketches.footerCreature,
                      }}
                    />
                  </div>
                )}

              {/* SPEECH BUBBLE (LITTLE JOY) */}
              {activeSketches.speechBubble && (
                <div
                  className="pointer-events-none absolute bottom-36 right-6 z-10 h-14 w-32"
                  dangerouslySetInnerHTML={{
                    __html: activeSketches.speechBubble,
                  }}
                />
              )}

              {/* BACKGROUND WATERMARK (LITTLE JOY) */}
              {activeSketches.backgroundWatermark && (
                <div
                  className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-30"
                  dangerouslySetInnerHTML={{
                    __html: activeSketches.backgroundWatermark,
                  }}
                />
              )}

              {/* FOOTER LOGO (BREWHAUS) */}
              {activeSketches.footerLogo && (
                <div
                  className="pointer-events-none absolute bottom-5 left-8 z-10 h-12 w-36"
                  dangerouslySetInnerHTML={{
                    __html: activeSketches.footerLogo,
                  }}
                />
              )}

              {/* STICKER */}
              {(activeSketches.sticker || activeSketches.ourMenuSticker) && (
                <div
                  className="pointer-events-none absolute right-6 top-14 z-10 h-10 w-28"
                  dangerouslySetInnerHTML={{
                    __html:
                      activeSketches.sticker || activeSketches.ourMenuSticker,
                  }}
                />
              )}

              {/* VERTICAL BADGE (BREWHAUS) */}
              {activeSketches.verticalBadge && (
                <div
                  className="pointer-events-none absolute right-2 top-1/2 z-10 -translate-y-1/2"
                  dangerouslySetInnerHTML={{
                    __html: activeSketches.verticalBadge,
                  }}
                />
              )}

              {/* WATERMARK LOGO */}
              {logoUrl && logoMode === "watermark" && (
                <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
                  <img
                    src={logoUrl}
                    alt=""
                    aria-hidden="true"
                    className="h-72 w-72 object-contain"
                    style={{ opacity: watermarkOpacity }}
                  />
                </div>
              )}

              {/* =========================================
                  MAIN CONTENT CONTAINER
              ========================================= */}
              <main
                className={`
                  relative
                  z-20
                  flex
                  h-full
                  flex-col
                  ${
                    styleVariant === "theme11"
                      ? "px-6 py-6 pr-[38%]"
                      : styleVariant === "theme12"
                      ? "px-8 py-6 pb-32"
                      : styleVariant === "theme13"
                      ? "px-10 py-6 pb-36"
                      : styleVariant === "theme14"
                      ? "px-10 py-8 pb-36"
                      : styleVariant === "theme16"
                      ? "px-8 py-6 pb-44"
                      : styleVariant === "theme17"
                      ? "px-16 pt-14 pb-36"
                      : styleVariant === "theme18"
                      ? "px-10 pt-16 pb-28"
                      : styleVariant === "lavender-elegance"
                      ? "px-14 py-12"
                      : "px-10 py-10"
                  }
                `}
              >
                {/* =======================================
                    BUSINESS HEADER
                ======================================= */}
                <header
                  className={`relative shrink-0 ${
                    styleVariant === "theme11" ? "text-left" : "text-center"
                  }`}
                >
                  {/* HORANGI LOGO LOCKUP */}
                  {styleVariant === "horangi-doodle" && activeSketches.logoLockup && (
                    <div
                      className="mx-auto mb-1 h-11 w-44 pointer-events-none"
                      dangerouslySetInnerHTML={{ __html: activeSketches.logoLockup }}
                    />
                  )}

                  {/* LITTLE JOY CLOUD SURFER DOODLE */}
                  {styleVariant === "little-joy-artisan" && activeSketches.headerSurferDoodle && (
                    <div
                      className="absolute -top-3 left-4 h-12 w-20 pointer-events-none"
                      dangerouslySetInnerHTML={{ __html: activeSketches.headerSurferDoodle }}
                    />
                  )}

                  {/* CALMO HEADER ICONS */}
                  {styleVariant === "calmo-bistro" && activeSketches.headerIcons && (
                    <div
                      className="absolute -top-1 right-4 h-10 w-24 pointer-events-none"
                      dangerouslySetInnerHTML={{ __html: activeSketches.headerIcons }}
                    />
                  )}

                  {/* LOGO */}
                  {logoUrl && logoMode === "header" && (
                    <div
                      className={`mb-3 flex ${
                        styleVariant === "theme11"
                          ? "justify-start"
                          : "justify-center"
                      }`}
                    >
                      <img
                        src={logoUrl}
                        alt=""
                        aria-hidden="true"
                        className="h-14 w-14 object-contain"
                      />
                    </div>
                  )}

                  {/* BUSINESS NAME */}
                  {safeBusinessName && (
                    <h1
                      className={`
                        break-words
                        ${
                          styleVariant === "horangi-doodle"
                            ? "text-4xl font-black lowercase tracking-tight"
                            : styleVariant === "little-joy-artisan"
                            ? "text-4xl font-extrabold lowercase tracking-tight"
                            : "text-3xl font-bold tracking-wide"
                        }
                      `}
                      style={{
                        fontFamily: config.fontFamilyHeader,
                        color:
                          styleVariant === "horangi-doodle"
                            ? "#1153C2"
                            : colors.heading || colors.text,
                      }}
                    >
                      {safeBusinessName}
                    </h1>
                  )}

                  {/* HORANGI HEADER SWIRL */}
                  {styleVariant === "horangi-doodle" && activeSketches.headerFlourish && (
                    <div
                      className="mx-auto mt-1 h-7 w-20 pointer-events-none opacity-80"
                      dangerouslySetInnerHTML={{ __html: activeSketches.headerFlourish }}
                    />
                  )}

                  {/* SIMPLE DECORATIVE DIVIDER */}
                  <div
                    className={`mt-2.5 flex items-center gap-2 ${
                      styleVariant === "theme11"
                        ? "justify-start"
                        : "justify-center"
                    }`}
                  >
                    <span
                      className="h-px w-10 opacity-50"
                      style={{
                        backgroundColor:
                          colors.lineDivider || colors.border || colors.heading,
                      }}
                    />
                    <span
                      className="h-1 w-1 rounded-full opacity-70"
                      style={{
                        backgroundColor: colors.accent || colors.heading,
                      }}
                    />
                    <span
                      className="h-px w-10 opacity-50"
                      style={{
                        backgroundColor:
                          colors.lineDivider || colors.border || colors.heading,
                      }}
                    />
                  </div>
                </header>

                {/* =======================================
                    MENU CONTENT
                ======================================= */}
                <div className="min-h-0 flex-1 pt-7">
                  {pageCategories.length === 0 ? (
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center text-xs opacity-50">
                        No menu items yet.
                      </div>
                    </div>
                  ) : layoutColumns === 1 ? (
                    /* =======================================
                       ONE-COLUMN LAYOUT (FOR THEME 11 - 16)
                    ======================================= */
                    <div className="w-full space-y-6">
                      {pageCategories.map((category) => (
                        <section
                          key={`${category.menuId}-${category.menuName}`}
                          className="break-inside-avoid space-y-3"
                        >
                          {/* CATEGORY TITLE */}
                          <div
                            className="border-b pb-1.5"
                            style={{ borderColor: colors.lineDivider }}
                          >
                            <h2
                              className="break-words text-base font-bold uppercase tracking-[0.14em]"
                              style={{
                                fontFamily: config.fontFamilyHeader,
                                color: colors.heading || colors.text,
                              }}
                            >
                              {category.menuName}
                            </h2>
                          </div>

                          {/* ITEMS LIST (1 COLUMN WITH DOTTED LEADER) */}
                          <div className="space-y-2.5">
                            {category.items.map((item) => (
                              <MenuItem
                                key={`${item.menuId}-${item.submenuId}`}
                                item={item}
                                config={config}
                                colors={colors}
                                styleVariant={styleVariant}
                                dark={isDark}
                                isSingleColumn={true}
                              />
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  ) : (
                    /* =======================================
                       TWO-COLUMN LAYOUT (FOR OTHER THEMES)
                    ======================================= */
                    <div className="grid grid-cols-2 items-start gap-x-8 gap-y-8">
                      {pageCategories.map((category) => {
                        const isLittleJoy =
                          styleVariant === "little-joy-artisan";
                        const isHorangi =
                          styleVariant === "horangi-doodle";

                        if (isLittleJoy) {
                          return (
                            <section
                              key={`${category.menuId}-${category.menuName}`}
                              className="break-inside-avoid"
                            >
                              <div
                                className="mb-3 border-b pb-2"
                                style={{ borderColor: colors.lineDivider }}
                              >
                                <h2
                                  className="text-xl font-extrabold lowercase"
                                  style={{
                                    fontFamily: config.fontFamilyHeader,
                                    color: colors.heading || "#0E4E73",
                                  }}
                                >
                                  {category.menuName}
                                </h2>
                              </div>

                              <div className="space-y-3">
                                {category.items.map((item) => (
                                  <MenuItem
                                    key={`${item.menuId}-${item.submenuId}`}
                                    item={item}
                                    config={config}
                                    colors={colors}
                                    styleVariant={styleVariant}
                                    dark={isDark}
                                  />
                                ))}
                              </div>
                            </section>
                          );
                        }

                        if (isHorangi) {
                          return (
                            <section
                              key={`${category.menuId}-${category.menuName}`}
                              className="break-inside-avoid"
                            >
                              <div
                                className="mb-3 border-b pb-2"
                                style={{ borderColor: colors.lineDivider }}
                              >
                                <h2
                                  className="flex items-center gap-1.5 text-xl font-black lowercase tracking-tight"
                                  style={{
                                    fontFamily: config.fontFamilyHeader,
                                    color: "#1153C2",
                                  }}
                                >
                                  <span className="min-w-0 break-words">
                                    {category.menuName}
                                  </span>
                                </h2>
                              </div>

                              <div className="space-y-3">
                                {category.items.map((item) => (
                                  <MenuItem
                                    key={`${item.menuId}-${item.submenuId}`}
                                    item={item}
                                    config={config}
                                    colors={colors}
                                    styleVariant={styleVariant}
                                    dark={isDark}
                                  />
                                ))}
                              </div>
                            </section>
                          );
                        }

                        return (
                          <section
                            key={`${category.menuId}-${category.menuName}`}
                            className="break-inside-avoid"
                          >
                            <div
                              className="mb-3 border-b pb-1.5"
                              style={{ borderColor: colors.lineDivider }}
                            >
                              <h2
                                className="break-words text-base font-bold uppercase tracking-[0.14em]"
                                style={{
                                  fontFamily: config.fontFamilyHeader,
                                  color: colors.heading || colors.text,
                                }}
                              >
                                {category.menuName}
                              </h2>
                            </div>

                            <div className="space-y-3">
                              {category.items.map((item) => (
                                <MenuItem
                                  key={`${item.menuId}-${item.submenuId}`}
                                  item={item}
                                  config={config}
                                  colors={colors}
                                  styleVariant={styleVariant}
                                  dark={isDark}
                                />
                              ))}
                            </div>
                          </section>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* FOOTER LOGO */}
                {logoUrl && logoMode === "footer" && (
                  <footer
                    className="mt-4 flex shrink-0 flex-col items-center justify-center border-t pt-3 text-center"
                    style={{ borderColor: colors.lineDivider }}
                  >
                    <img
                      src={logoUrl}
                      alt=""
                      aria-hidden="true"
                      className="h-10 w-10 object-contain"
                    />
                    {safeBusinessName && (
                      <span
                        className="mt-1 text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: colors.heading }}
                      >
                        {safeBusinessName}
                      </span>
                    )}
                  </footer>
                )}
              </main>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =====================================================
   MENU ITEM COMPONENT
===================================================== */

function MenuItem({
  item,
  config,
  colors,
  styleVariant,
  dark,
  isSingleColumn = false,
}) {
  const itemName = String(item?.submenuName || "").trim();
  const price = String(item?.price ?? "").trim();
  const description = String(item?.description || "").trim();

  if (!itemName && !price && !description) {
    return null;
  }

  const isLittleJoy = styleVariant === "little-joy-artisan";
  const isHorangi = styleVariant === "horangi-doodle";

  return (
    <div className="break-inside-avoid">
      {/* ITEM NAME + DOTTED LEADER + PRICE */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2">
        <div className="min-w-0 flex items-baseline gap-1.5">
          <span
            className={`
              min-w-0
              break-words
              leading-snug
              ${
                isLittleJoy || isHorangi
                  ? "text-[15px] font-bold"
                  : "text-sm font-semibold"
              }
            `}
            style={{
              fontFamily: config.fontFamilyBody,
              color: colors.text || (dark ? "#FFFFFF" : "#111827"),
            }}
          >
            {itemName}
          </span>

          {/* DOT LEADER LINE */}
          {!isLittleJoy && !isHorangi && (
            <span
              className="min-w-3 flex-1 border-b border-dotted opacity-40"
              style={{ borderColor: colors.lineDivider || colors.text }}
            />
          )}
        </div>

        {/* PRICE */}
        {price && (
          <span
            className={`
              whitespace-nowrap
              text-right
              ${
                isLittleJoy
                  ? "text-sm font-bold"
                  : isHorangi
                  ? "text-sm font-extrabold"
                  : "text-sm font-bold"
              }
            `}
            style={{
              fontFamily: config.fontFamilyPrice,
              color: colors.price || colors.heading || colors.text,
            }}
          >
            ₹{price.replace(/^₹\s*/, "")}
          </span>
        )}
      </div>

      {/* DESCRIPTION */}
      {description && (
        <p
          className={`
            mt-0.5
            max-w-[92%]
            text-[11px]
            leading-relaxed
            opacity-75
            ${isLittleJoy || isHorangi ? "italic" : ""}
          `}
          style={{
            color: colors.subtext || colors.text,
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
