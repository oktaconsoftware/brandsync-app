import React from "react";

/**
 * AboutSectionRenderer
 * Renders 5 dynamic responsive About Us layout styles while preserving theme-specific styling.
 *
 * Typography Rule: Elegant medium/regular weights (400-600), NO bold/heavy weights, NO pure black.
 */
export default function AboutSectionRenderer({
  style = "style1",
  aboutData = {},
  aboutImg = "",
  bizName = "",
  themeStyle = {},
  themeConfig,
  business = {},
  defaultBadge = "About Us",
  defaultTitle,
  defaultDescription,
}) {
  const activeStyle = style || aboutData?.style || "style1";
  const activeThemeStyle =
    themeStyle && Object.keys(themeStyle).length > 0
      ? themeStyle
      : themeConfig || {};

  const {
    containerClass = "px-4 sm:px-8 py-12 sm:py-20 border-t border-slate-200/80 bg-white",
    titleClass = "text-2xl sm:text-3xl font-medium text-slate-900 tracking-tight leading-snug mb-3",
    descClass = "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass = "text-slate-700 font-medium text-[10px] sm:text-[11px] uppercase tracking-widest bg-slate-100 px-3.5 py-1 rounded-full border border-slate-200 inline-block mb-3",
    imageContainerClass = "relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-square max-h-80 w-full group",
    cardClass = "bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-md space-y-4",
    bannerOverlayBg = "bg-slate-950/75",
    bannerTitleClass = "text-2xl sm:text-4xl font-medium text-white leading-tight mb-3 tracking-tight",
    bannerDescClass = "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-normal",
    storyBadgeClass,
  } = activeThemeStyle;

  const resolvedBizName = bizName || business?.businessName || "";
  const title = aboutData.title || defaultTitle || (resolvedBizName ? `About ${resolvedBizName}` : "About Us");
  const description = aboutData.description || defaultDescription || "";
  const badge = defaultBadge || "About Us";
  const resolvedImg =
    aboutImg ||
    aboutData.imageUrl ||
    aboutData.image ||
    business?.coverImage ||
    business?.bannerUrl ||
    business?.logoUrl ||
    "";

  if (!title && !description && !resolvedImg) {
    return null;
  }

  const floatingBadgeClass =
    storyBadgeClass ||
    badgeClass ||
    "px-3 py-1 bg-black/60 backdrop-blur-md text-white font-medium text-[10px] uppercase tracking-widest rounded-full";

  /* =========================================================
     STYLE 1: CONTENT LEFT / IMAGE RIGHT
  ========================================================= */
  if (activeStyle === "style1" || activeStyle === "image-right") {
    return (
      <section id="about" className={containerClass}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={`space-y-3 ${resolvedImg ? "md:col-span-7" : "md:col-span-12 text-center max-w-3xl mx-auto"}`}>
            <span className={badgeClass}>{badge}</span>
            <h2 className={titleClass}>{title}</h2>
            {description && <p className={descClass}>{description}</p>}
          </div>
          {resolvedImg && (
            <div className="md:col-span-5">
              <div className={imageContainerClass}>
                <img src={resolvedImg} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className={`absolute top-3 left-3 ${floatingBadgeClass}`}>
                  Our Story
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 2: IMAGE LEFT / CONTENT RIGHT
  ========================================================= */
  if (activeStyle === "style2" || activeStyle === "image-left") {
    return (
      <section id="about" className={containerClass}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {resolvedImg && (
            <div className="md:col-span-5 order-2 md:order-1">
              <div className={imageContainerClass}>
                <img src={resolvedImg} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className={`absolute top-3 left-3 ${floatingBadgeClass}`}>
                  Our Story
                </div>
              </div>
            </div>
          )}
          <div className={`space-y-3 ${resolvedImg ? "md:col-span-7 order-1 md:order-2" : "md:col-span-12 text-center max-w-3xl mx-auto"}`}>
            <span className={badgeClass}>{badge}</span>
            <h2 className={titleClass}>{title}</h2>
            {description && <p className={descClass}>{description}</p>}
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 3: CENTERED ABOUT SECTION
  ========================================================= */
  if (activeStyle === "style3" || activeStyle === "centered") {
    return (
      <section id="about" className={containerClass}>
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className={badgeClass}>{badge}</span>
          <h2 className={titleClass}>{title}</h2>
          {resolvedImg && (
            <div className="my-6 rounded-2xl overflow-hidden border border-slate-200/80 max-h-80 w-full shadow-md mx-auto">
              <img src={resolvedImg} alt={title} className="w-full h-full object-cover" />
            </div>
          )}
          {description && <p className={descClass}>{description}</p>}
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 4: FULL WIDTH IMAGE + CONTENT BANNER LAYOUT
  ========================================================= */
  if (activeStyle === "style4" || activeStyle === "full-banner") {
    return (
      <section id="about" className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/60">
          <div
            className="relative min-h-[360px] sm:min-h-[440px] bg-cover bg-center flex items-center justify-center p-6 sm:p-12 text-center"
            style={{ backgroundImage: resolvedImg ? `url(${resolvedImg})` : "none" }}
          >
            <div className={`absolute inset-0 ${bannerOverlayBg}`} />
            <div className="relative z-10 max-w-3xl mx-auto space-y-4">
              <span className={badgeClass}>
                {badge}
              </span>
              <h2 className={bannerTitleClass}>{title}</h2>
              {description && <p className={bannerDescClass}>{description}</p>}
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 5: PREMIUM CARD / MODERN LAYOUT
  ========================================================= */
  return (
    <section id="about" className={containerClass}>
      <div className="max-w-5xl mx-auto">
        <div className={cardClass}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {resolvedImg && (
              <div className="md:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-square max-h-72 w-full">
                  <img src={resolvedImg} alt={title} className="w-full h-full object-cover" />
                </div>
              </div>
            )}
            <div className={`space-y-3 ${resolvedImg ? "md:col-span-7" : "md:col-span-12"}`}>
              <span className={badgeClass}>{badge}</span>
              <h2 className={titleClass}>{title}</h2>
              {description && <p className={descClass}>{description}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
