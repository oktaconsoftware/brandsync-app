"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Menu, X } from "lucide-react";
import InlineText from "../components/InlineText";
import { useInlineEdit } from "../components/InlineEditContext";

/**
 * HeaderSectionRenderer
 * Renders dynamic, responsive, and refined Header layouts across all 14 themes:
 * Desktop Styles:
 * 1. Style 1 - Classic (Logo Left, Nav Right, CTA Right)
 * 2. Style 2 - Centered / Stacked (Logo Center Top, Nav Below)
 * 3. Style 3 - Brand Left + Navigation + CTA
 * 4. Style 4 - Minimal (Spacious, clean branding & menu)
 * 5. Style 5 - Premium / Floating Pill Container
 * 6. Style 6 - Centered Split Navigation (Strict grid-cols-[1fr_auto_1fr] for mathematical centering)
 *
 * Mobile Layout Rule:
 * ALWAYS independent of desktop style:
 * - Left: Business logo and/or business name (respects logoDisplayMode)
 * - Right: Accessible hamburger menu button (44px min touch target)
 * - Navigation links & applicable CTAs placed cleanly inside the mobile menu drawer.
 */
export default function HeaderSectionRenderer({
  style = "style1",
  headerData = {},
  business = {},
  navItems = [],
  isMobileMenuOpen = false,
  setIsMobileMenuOpen = () => {},
  themeStyle = {},
  themeConfig,
  showLogo = true,
  isEditor: isEditorProp,
}) {
  const inlineEdit = useInlineEdit();
  const isEditor =
    isEditorProp !== undefined ? Boolean(isEditorProp) : Boolean(inlineEdit?.isEditor);
  const activeStyle = style || headerData?.style || "style1";
  const activeThemeStyle =
    themeStyle && Object.keys(themeStyle).length > 0
      ? themeStyle
      : themeConfig || {};

  const {
    logoClass = "w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-lg shadow-2xs shrink-0",
    bizNameClass = "font-medium text-xs sm:text-sm tracking-tight text-slate-900 truncate",
    navLinkClass = "hover:text-slate-900 transition-colors text-[11px] font-medium text-slate-600",
    ctaClass = "hidden md:inline-flex px-3.5 sm:px-4 py-1.5 sm:py-2 bg-slate-900 text-white text-[11px] sm:text-xs font-medium rounded-xl shadow-2xs hover:bg-slate-800 transition shrink-0 ml-2",
    mobileButtonClass = "p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition focus:outline-none",
    pillNavClass = "hidden md:flex items-center gap-1.5 bg-slate-100/90 border border-slate-200/80 p-1.5 rounded-full shadow-2xs",
    pillLinkClass = "px-3.5 py-1 rounded-full text-[11px] font-medium transition hover:bg-white text-slate-700 hover:text-slate-900",
  } = activeThemeStyle;

  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const rawLogo = headerData.logo || headerData.logoUrl || business?.logoUrl || "";

  // Graceful broken image fallback
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [rawLogo]);

  const hasValidLogo = Boolean(rawLogo) && !imageError && showLogo !== false;
  const logoDisplayMode = headerData.logoDisplayMode || "auto";

  // Dynamic aspect ratio detection for Auto mode fallback
  const [detectedRatio, setDetectedRatio] = useState(null);

  useEffect(() => {
    if (!rawLogo || headerData.logoAspectRatio) return;
    if (typeof window !== "undefined") {
      const img = new window.Image();
      img.onload = () => {
        if (img.naturalWidth && img.naturalHeight) {
          setDetectedRatio(img.naturalWidth / img.naturalHeight);
        }
      };
      img.onerror = () => {
        setImageError(true);
      };
      img.src = rawLogo;
    }
  }, [rawLogo, headerData.logoAspectRatio]);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight && !headerData.logoAspectRatio) {
      setDetectedRatio(naturalWidth / naturalHeight);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Determine aspect ratio and orientation
  const effectiveAspectRatio = useMemo(() => {
    if (headerData.logoAspectRatio) {
      const num = Number(headerData.logoAspectRatio);
      if (!isNaN(num) && num > 0) return num;
    }
    return detectedRatio || 1;
  }, [headerData.logoAspectRatio, detectedRatio]);

  // Horizontal logos have width noticeably greater than height (> 1.15)
  const isHorizontalLogo = effectiveAspectRatio > 1.15;

  // Determine visibility of logo and business name based on logoDisplayMode
  const { shouldShowLogoImg, shouldShowBizName } = useMemo(() => {
    // If no valid logo available (or broken), show business name so header is never empty
    if (!hasValidLogo) {
      return { shouldShowLogoImg: false, shouldShowBizName: Boolean(bizName) };
    }

    if (logoDisplayMode === "name_only") {
      return { shouldShowLogoImg: false, shouldShowBizName: true };
    }

    if (logoDisplayMode === "logo_only") {
      return { shouldShowLogoImg: true, shouldShowBizName: false };
    }

    if (logoDisplayMode === "logo_and_name") {
      return { shouldShowLogoImg: true, shouldShowBizName: Boolean(bizName) };
    }

    // "auto" mode:
    // Horizontal logo -> Logo Only (contains wordmark)
    // Vertical or square logo -> Logo + Business Name
    return {
      shouldShowLogoImg: true,
      shouldShowBizName: !isHorizontalLogo && Boolean(bizName),
    };
  }, [hasValidLogo, logoDisplayMode, isHorizontalLogo, bizName]);

  // Compute final logo classes:
  // - Respect intrinsic aspect ratio
  // - Sizing targets: ~28px mobile / ~32px desktop for square;
  //   ~96px mobile / ~130px desktop for horizontal with name;
  //   ~120px mobile / ~160px desktop for horizontal without name.
  // - Strip rounded-full from dynamic horizontal logos to prevent pill distortion
  // - Strip fixed width classes to allow natural aspect ratio without tiny sliver collapse
  const finalLogoClass = useMemo(() => {
    let cleaned = logoClass
      .replace(/\b([a-z]{2}:)?w-\d+(\.\d+)?\b/g, "")
      .replace(/\b([a-z]{2}:)?max-w-\[?[^\]\s]+\]?\b/g, "")
      .replace(/\s+/g, " ")
      .trim();

    // Prevent rounded-full distortion on horizontal logos
    if (isHorizontalLogo) {
      cleaned = cleaned
        .replace(/\brounded-full\b/g, "rounded-md")
        .replace(/\brounded-3xl\b/g, "rounded-md")
        .replace(/\brounded-2xl\b/g, "rounded-md");
    }

    // Ensure object-contain is strictly used, never object-cover
    if (cleaned.includes("object-cover")) {
      cleaned = cleaned.replace(/\bobject-cover\b/g, "object-contain");
    } else if (!cleaned.includes("object-contain")) {
      cleaned += " object-contain";
    }

    if (isHorizontalLogo) {
      if (shouldShowBizName) {
        return `${cleaned} w-auto !h-7 sm:!h-8 max-w-[96px] sm:max-w-[130px] shrink-0`;
      } else {
        return `${cleaned} w-auto !h-7.5 sm:!h-9 max-w-[120px] sm:max-w-[160px] shrink-0`;
      }
    } else {
      return `${cleaned} !h-7 !w-7 sm:!h-8 sm:!w-8 shrink-0`;
    }
  }, [logoClass, isHorizontalLogo, shouldShowBizName]);

  const navList = Array.isArray(navItems) ? navItems : [];
  const showNav = headerData.showNavigation !== false && navList.length > 0;
  const ctaText = headerData.ctaText || "";
  const ctaLink = headerData.ctaLink || "#";

  // Clean, robust navigation link class with guaranteed single-line layout and proper alignment
  const finalNavLinkClass = useMemo(() => {
    let cls = navLinkClass || "";
    if (!cls.includes("whitespace-nowrap")) {
      cls += " whitespace-nowrap";
    }
    if (!cls.includes("shrink-0")) {
      cls += " shrink-0";
    }
    return cls.replace(/\s+/g, " ").trim();
  }, [navLinkClass]);

  // Clean, robust pill link class
  const finalPillLinkClass = useMemo(() => {
    let cls = pillLinkClass || "";
    if (!cls.includes("whitespace-nowrap")) {
      cls += " whitespace-nowrap";
    }
    if (!cls.includes("shrink-0")) {
      cls += " shrink-0";
    }
    return cls.replace(/\s+/g, " ").trim();
  }, [pillLinkClass]);

  // Clean pill nav container with flex and no clipping
  const finalPillNavClass = useMemo(() => {
    let cls = pillNavClass || "";
    if (!cls.includes("shrink-0")) {
      cls += " shrink-0";
    }
    if (!cls.includes("min-w-0")) {
      cls += " min-w-0";
    }
    return cls.replace(/\s+/g, " ").trim();
  }, [pillNavClass]);

  // Clean, robust CTA button class:
  // - Enforce inline-flex with vertical centering
  // - Prevent rogue margins (e.g. ml-3, ml-2) from pushing CTA past the container edge
  // - Prevent wrapping or clipping on tablet viewports
  const finalCtaClass = useMemo(() => {
    let cls = ctaClass || "";
    cls = cls.replace(/\binline-block\b/g, "inline-flex");
    if (!cls.includes("inline-flex") && !cls.includes("flex")) {
      cls += " inline-flex";
    }
    if (!cls.includes("items-center")) cls += " items-center";
    if (!cls.includes("justify-center")) cls += " justify-center";
    if (!cls.includes("whitespace-nowrap")) cls += " whitespace-nowrap";
    if (!cls.includes("shrink-0")) cls += " shrink-0";
    // Strip fixed margin-left so flex gaps control spacing uniformly without pushing past boundary
    cls = cls.replace(/\b([a-z]{2}:)?ml-\d+(\.\d+)?\b/g, "");
    return cls.replace(/\s+/g, " ").trim();
  }, [ctaClass]);

  // Clean mobile menu button class (strip any md:hidden so the button element itself is not hidden when mobile bar is visible)
  const finalMobileButtonClass = useMemo(() => {
    return (mobileButtonClass || "")
      .replace(/\b([a-z]{2}:)?hidden\b/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }, [mobileButtonClass]);

  const mobileMenuButton = (
    <button
      type="button"
      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      className={`${finalMobileButtonClass} min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0`}
      aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={Boolean(isMobileMenuOpen)}
    >
      {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
    </button>
  );

  const renderBrand = (containerClass = "flex items-center gap-2.5 min-w-0") => (
    <div className={containerClass}>
      {shouldShowLogoImg && (
        <img
          src={rawLogo}
          alt={bizName || "Logo"}
          onLoad={handleImageLoad}
          onError={handleImageError}
          className={finalLogoClass}
          style={{
            maxHeight: isHorizontalLogo ? (shouldShowBizName ? "32px" : "36px") : "32px",
            objectFit: "contain",
          }}
        />
      )}
      {shouldShowBizName && (
        <span className={`min-w-0 ${bizNameClass}`}>
          <InlineText
            as="span"
            sectionKey="headerData"
            fieldKey="businessName"
            value={headerData?.businessName}
            fallback={bizName}
            placeholder="Business Name..."
            className="inline-block"
          />
        </span>
      )}
    </div>
  );

  const renderDesktopCta = () => {
    if (!ctaText && !isEditor) return null;
    return (
      <a
        href={isEditor ? undefined : ctaLink}
        onClick={(e) => {
          if (isEditor) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className={finalCtaClass}
      >
        <InlineText
          as="span"
          sectionKey="headerData"
          fieldKey="ctaText"
          value={headerData?.ctaText}
          fallback="Contact Us"
          placeholder="Contact Us"
          className="inline-block"
        />
      </a>
    );
  };

  const renderNavItem = (item, linkClass = finalNavLinkClass) => (
    <a
      key={item.key || item.href}
      href={isEditor ? undefined : item.href}
      onClick={(e) => {
        if (isEditor) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      className={linkClass}
    >
      <InlineText
        as="span"
        sectionKey="navLabels"
        fieldKey={item.key}
        value={headerData?.navLabels?.[item.key]}
        fallback={item.label}
        placeholder={item.label}
        className="inline-block"
      />
    </a>
  );

  return (
    <div className="w-full">
      {/* =========================================================
          MOBILE HEADER (Enforced across all 14 themes):
          - Left: Brand (Logo and/or Name)
          - Right: Hamburger Menu Button (44px min touch target)
          - Desktop layout styles NEVER displace mobile brand
          ========================================================= */}
      <div className="flex md:hidden items-center justify-between gap-3 w-full min-h-[44px]">
        {renderBrand("flex items-center gap-2 sm:gap-2.5 min-w-0 max-w-[calc(100%-54px)]")}

        {showNav && (
          <div className="shrink-0 flex items-center justify-end">
            {mobileMenuButton}
          </div>
        )}
      </div>

      {/* =========================================================
          DESKTOP HEADER (Independent layout styles preserved):
          ========================================================= */}
      <div className="hidden md:block w-full">
        {/* STYLE 6: CENTERED SPLIT NAVIGATION (Strict grid-cols-[1fr_auto_1fr]) */}
        {(activeStyle === "style6" || activeStyle === "centered-split") && (() => {
          const midpoint = Math.ceil(navList.length / 2);
          const leftMenuItems = navList.slice(0, midpoint);
          const rightMenuItems = navList.slice(midpoint);

          return (
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-3 lg:gap-6 w-full">
              <div className="flex items-center justify-end gap-1.5 md:gap-2.5 lg:gap-4 xl:gap-6 min-w-0">
                {showNav && leftMenuItems.map((item) => renderNavItem(item, finalNavLinkClass))}
              </div>

              {renderBrand("flex items-center justify-center gap-2 md:gap-2.5 lg:gap-3 px-2 md:px-3 lg:px-4 shrink-0")}

              <div className="flex items-center justify-start gap-1.5 md:gap-2.5 lg:gap-4 xl:gap-6 min-w-0">
                {showNav && rightMenuItems.map((item) => renderNavItem(item, finalNavLinkClass))}
                {renderDesktopCta()}
              </div>
            </div>
          );
        })()}

        {/* STYLE 2: CENTERED / STACKED HEADER */}
        {(activeStyle === "style2" || activeStyle === "centered") && (
          <div className="flex flex-col items-center justify-center gap-2 sm:gap-2.5 w-full py-1">
            {renderBrand("flex items-center justify-center gap-2 sm:gap-2.5 lg:gap-3 min-w-0")}
            {showNav && (
              <nav className="flex items-center justify-center flex-wrap gap-2 md:gap-3.5 lg:gap-6 pt-2 border-t border-slate-200/40 w-full">
                {navList.map((item) => renderNavItem(item, finalNavLinkClass))}
                {renderDesktopCta()}
              </nav>
            )}
          </div>
        )}

        {/* STYLE 3: BRAND LEFT + NAVIGATION + CTA */}
        {(activeStyle === "style3" || activeStyle === "brand-cta") && (
          <div className="flex items-center justify-between gap-2 md:gap-3 lg:gap-6 w-full min-w-0">
            {renderBrand("flex items-center gap-2 md:gap-2.5 lg:gap-3 min-w-0 shrink-0 max-w-[170px] md:max-w-[200px] lg:max-w-none")}
            {showNav && (
              <nav className="flex items-center gap-1.5 md:gap-2.5 lg:gap-4 xl:gap-6 min-w-0">
                {navList.map((item) => renderNavItem(item, finalNavLinkClass))}
              </nav>
            )}
            {renderDesktopCta()}
          </div>
        )}

        {/* STYLE 4: MINIMAL HEADER */}
        {(activeStyle === "style4" || activeStyle === "minimal") && (
          <div className="flex items-center justify-between gap-3 md:gap-4 lg:gap-8 w-full py-1 min-w-0">
            {renderBrand("flex items-center gap-2 md:gap-2.5 lg:gap-3 min-w-0 shrink")}
            {showNav && (
              <nav className="flex items-center gap-2 md:gap-3 lg:gap-5 xl:gap-7 min-w-0">
                {navList.map((item) => renderNavItem(item, finalNavLinkClass))}
              </nav>
            )}
            {renderDesktopCta()}
          </div>
        )}

        {/* STYLE 5: PREMIUM FLOATING PILL NAV */}
        {(activeStyle === "style5" || activeStyle === "premium-pill") && (
          <div className="flex items-center justify-between gap-2 md:gap-3 lg:gap-4 w-full min-w-0">
            {renderBrand("flex items-center gap-2 md:gap-2.5 lg:gap-3 min-w-0 shrink-0 max-w-[170px] md:max-w-[200px] lg:max-w-none")}
            {showNav && (
              <nav className={`${finalPillNavClass} shrink-0`}>
                {navList.map((item) => renderNavItem(item, finalPillLinkClass))}
              </nav>
            )}
            {renderDesktopCta()}
          </div>
        )}

        {/* STYLE 1: CLASSIC (DEFAULT: LOGO LEFT, NAV RIGHT, CTA) */}
        {activeStyle !== "style2" &&
          activeStyle !== "centered" &&
          activeStyle !== "style3" &&
          activeStyle !== "brand-cta" &&
          activeStyle !== "style4" &&
          activeStyle !== "minimal" &&
          activeStyle !== "style5" &&
          activeStyle !== "premium-pill" &&
          activeStyle !== "style6" &&
          activeStyle !== "centered-split" && (
            <div className="flex items-center justify-between gap-3 md:gap-4 lg:gap-6 w-full min-w-0">
              {renderBrand("flex items-center gap-2 md:gap-2.5 lg:gap-3 min-w-0 shrink")}
              <div className="flex items-center gap-2 md:gap-3 lg:gap-5 xl:gap-6 shrink-0">
                {showNav && (
                  <nav className="flex items-center gap-1.5 md:gap-2.5 lg:gap-4 xl:gap-6">
                    {navList.map((item) => renderNavItem(item, finalNavLinkClass))}
                  </nav>
                )}
                {renderDesktopCta()}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
