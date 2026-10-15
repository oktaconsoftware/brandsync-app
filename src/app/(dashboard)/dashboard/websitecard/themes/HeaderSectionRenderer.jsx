import React, { useState, useEffect, useMemo } from "react";
import { Menu, X } from "lucide-react";

/**
 * HeaderSectionRenderer
 * Renders 6 dynamic, responsive, and refined Header layout styles:
 * 1. Style 1 - Classic (Logo Left, Nav Right)
 * 2. Style 2 - Centered / Stacked (Logo Center Top, Nav Below)
 * 3. Style 3 - Brand Left + Navigation + CTA
 * 4. Style 4 - Minimal (Spacious, clean branding & menu)
 * 5. Style 5 - Premium / Floating Pill Container
 * 6. Style 6 - Centered Split Navigation (Strict grid-cols-[1fr_auto_1fr] for mathematical centering)
 *
 * Typography Rule: Elegant medium/regular weights (400-600), NO bold/heavy weights, NO pure black.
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
}) {
  const activeStyle = style || "style1";
  const activeThemeStyle = (themeStyle && Object.keys(themeStyle).length > 0) ? themeStyle : (themeConfig || {});

  const {
    logoClass = "w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-lg shadow-2xs shrink-0",
    bizNameClass = "font-medium text-xs sm:text-sm tracking-tight text-slate-900 truncate",
    navLinkClass = "hover:text-[#3956BC] transition-colors text-[11px] font-medium text-slate-600",
    ctaClass = "hidden sm:inline-block px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#3956BC] text-white text-[11px] sm:text-xs font-medium rounded-xl shadow-2xs hover:bg-blue-700 transition shrink-0 ml-2",
    mobileButtonClass = "md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition focus:outline-none",
    pillNavClass = "hidden md:flex items-center gap-1.5 bg-slate-100/90 border border-slate-200/80 p-1.5 rounded-full shadow-2xs",
    pillLinkClass = "px-3.5 py-1 rounded-full text-[11px] font-medium transition hover:bg-white text-slate-700 hover:text-slate-900",
  } = activeThemeStyle;

  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const rawLogo = headerData.logo || headerData.logoUrl || business?.logoUrl || "";
  const shouldShowLogo = showLogo !== false && Boolean(rawLogo);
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
      img.src = rawLogo;
    }
  }, [rawLogo, headerData.logoAspectRatio]);

  const handleImageLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight && !headerData.logoAspectRatio) {
      setDetectedRatio(naturalWidth / naturalHeight);
    }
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
  // Vertical (height > width) or square/near-square have ratio <= 1.15
  const isHorizontalLogo = effectiveAspectRatio > 1.15;

  // Determine whether to show the business name
  const shouldShowBizName = useMemo(() => {
    if (!shouldShowLogo) {
      // If logo is hidden via showLogo=false or missing, always show business name so header is never empty
      return Boolean(bizName);
    }
    if (logoDisplayMode === "logo_only") {
      return false;
    }
    if (logoDisplayMode === "logo_and_name") {
      return Boolean(bizName);
    }
    // "auto" mode (default):
    // Horizontal logo -> Logo Only (hide business name)
    // Vertical or square logo -> Logo + Business Name
    return !isHorizontalLogo && Boolean(bizName);
  }, [shouldShowLogo, logoDisplayMode, isHorizontalLogo, bizName]);

  // Compute logo styling: allow horizontal logos natural width without breaking fixed height
  const finalLogoClass = useMemo(() => {
    if (isHorizontalLogo && !shouldShowBizName) {
      const cleaned = logoClass.replace(/\b(w-\d+|sm:w-\d+)\b/g, "").replace(/\s+/g, " ").trim();
      return `${cleaned} w-auto max-w-[130px] sm:max-w-[180px]`;
    }
    return logoClass;
  }, [isHorizontalLogo, shouldShowBizName, logoClass]);

  const showNav =
    headerData.showNavigation !== false &&
    Array.isArray(navItems) &&
    navItems.length > 0;
  const ctaText = headerData.ctaText || "";
  const ctaLink = headerData.ctaLink || "#";

  const mobileMenuButton = (
    <button
      type="button"
      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      className={mobileButtonClass}
      aria-label={isMobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
    >
      {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
    </button>
  );

  const renderBrand = (containerClass = "") => (
    <div className={containerClass}>
      {shouldShowLogo && (
        <img
          src={rawLogo}
          alt={bizName || "Logo"}
          onLoad={handleImageLoad}
          className={finalLogoClass}
        />
      )}
      {shouldShowBizName && (
        <span className={bizNameClass}>{bizName}</span>
      )}
    </div>
  );

  /* =========================================================
     STYLE 6: CENTERED SPLIT NAVIGATION (Exact 1fr_auto_1fr)
  ========================================================= */
  if (activeStyle === "style6" || activeStyle === "centered-split") {
    const midpoint = Math.ceil(navItems.length / 2);
    const leftMenuItems = navItems.slice(0, midpoint);
    const rightMenuItems = navItems.slice(midpoint);

    return (
      <div className="w-full">
        {/* DESKTOP SPLIT NAVIGATION (Strict grid-cols-[1fr_auto_1fr] for mathematical centering) */}
        <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-6 w-full">
          {/* LEFT MENU ITEMS */}
          <div className="flex items-center justify-end gap-4 sm:gap-6 min-w-0">
            {showNav &&
              leftMenuItems.map((item) => (
                <a key={item.key || item.href} href={item.href} className={navLinkClass}>
                  {item.label}
                </a>
              ))}
          </div>

          {/* CENTER LOGO & BRAND NAME */}
          {renderBrand("flex items-center justify-center gap-2.5 sm:gap-3 px-4 shrink-0")}

          {/* RIGHT MENU ITEMS & CTA */}
          <div className="flex items-center justify-start gap-4 sm:gap-6 min-w-0">
            {showNav &&
              rightMenuItems.map((item) => (
                <a key={item.key || item.href} href={item.href} className={navLinkClass}>
                  {item.label}
                </a>
              ))}
            {ctaText && (
              <a href={ctaLink} className={ctaClass}>
                {ctaText}
              </a>
            )}
          </div>
        </div>

        {/* MOBILE FALLBACK HEADER */}
        <div className="md:hidden flex items-center justify-between w-full">
          {renderBrand("flex items-center gap-2.5 sm:gap-3 min-w-0")}
          <div className="flex items-center gap-2">
            {ctaText && (
              <a href={ctaLink} className={ctaClass}>
                {ctaText}
              </a>
            )}
            {showNav && mobileMenuButton}
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     STYLE 2: CENTERED / STACKED HEADER
  ========================================================= */
  if (activeStyle === "style2" || activeStyle === "centered") {
    return (
      <div className="flex flex-col items-center justify-center gap-2.5 w-full py-1">
        <div className="flex items-center justify-between w-full md:justify-center relative">
          {renderBrand("flex items-center justify-center gap-2.5 sm:gap-3 min-w-0 mx-auto md:mx-0")}
          {showNav && <div className="md:hidden absolute right-0">{mobileMenuButton}</div>}
        </div>

        {showNav && (
          <nav className="hidden md:flex items-center justify-center flex-wrap gap-6 pt-2 border-t border-slate-200/40 w-full">
            {navItems.map((item) => (
              <a key={item.key || item.href} href={item.href} className={navLinkClass}>
                {item.label}
              </a>
            ))}
            {ctaText && (
              <a href={ctaLink} className={ctaClass}>
                {ctaText}
              </a>
            )}
          </nav>
        )}
      </div>
    );
  }

  /* =========================================================
     STYLE 3: BRAND LEFT + NAVIGATION + CTA
  ========================================================= */
  if (activeStyle === "style3" || activeStyle === "brand-cta") {
    return (
      <div className="flex items-center justify-between gap-4 sm:gap-6 w-full">
        {renderBrand("flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0")}

        {showNav && (
          <nav className="hidden md:flex items-center gap-5 sm:gap-6">
            {navItems.map((item) => (
              <a key={item.key || item.href} href={item.href} className={navLinkClass}>
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {ctaText && (
            <a href={ctaLink} className={ctaClass}>
              {ctaText}
            </a>
          )}
          {showNav && mobileMenuButton}
        </div>
      </div>
    );
  }

  /* =========================================================
     STYLE 4: MINIMAL HEADER (SPACIOUS & ELEGANT)
  ========================================================= */
  if (activeStyle === "style4" || activeStyle === "minimal") {
    return (
      <div className="flex items-center justify-between gap-8 w-full py-1">
        {renderBrand("flex items-center gap-3 min-w-0")}

        {showNav && (
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a key={item.key || item.href} href={item.href} className={navLinkClass}>
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {ctaText && (
            <a href={ctaLink} className={ctaClass}>
              {ctaText}
            </a>
          )}
          {showNav && mobileMenuButton}
        </div>
      </div>
    );
  }

  /* =========================================================
     STYLE 5: PREMIUM FLOATING PILL NAV
  ========================================================= */
  if (activeStyle === "style5" || activeStyle === "premium-pill") {
    return (
      <div className="flex items-center justify-between gap-4 w-full">
        {renderBrand("flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0")}

        {showNav && (
          <nav className={pillNavClass}>
            {navItems.map((item) => (
              <a key={item.key || item.href} href={item.href} className={pillLinkClass}>
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {ctaText && (
            <a href={ctaLink} className={ctaClass}>
              {ctaText}
            </a>
          )}
          {showNav && mobileMenuButton}
        </div>
      </div>
    );
  }

  /* =========================================================
     STYLE 1: CLASSIC (LOGO LEFT, NAV RIGHT - DEFAULT)
  ========================================================= */
  return (
    <div className="flex items-center justify-between gap-4 w-full">
      {renderBrand("flex items-center gap-2.5 sm:gap-3 min-w-0")}

      {showNav && (
        <div className="flex items-center gap-5">
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <a key={item.key || item.href} href={item.href} className={navLinkClass}>
                {item.label}
              </a>
            ))}
          </nav>
          {mobileMenuButton}
        </div>
      )}

      {ctaText && (
        <a href={ctaLink} className={ctaClass}>
          {ctaText}
        </a>
      )}
    </div>
  );
}

