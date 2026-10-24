import React from "react";

/**
 * HeroSectionRenderer
 * Renders 5 dynamic, responsive, and professionally refined Hero layout styles.
 * Preserves theme-specific styling tokens while ensuring visually balanced layout hierarchy across all screen sizes.
 *
 * Typography Rule: Elegant medium/regular weights (400-600), NO bold/heavy weights, NO pure black.
 */
export default function HeroSectionRenderer({
  style = "style1",
  heroData = {},
  heroImg = "",
  themeStyle = {},
  themeConfig,
  business = {},
  defaultTitle,
  defaultSubtitle,
  defaultDescription,
  defaultButtonText,
}) {
  const activeStyle = style || heroData?.style || "style1";
  const activeThemeStyle =
    themeStyle && Object.keys(themeStyle).length > 0
      ? themeStyle
      : themeConfig || {};

  const {
    containerClass = "px-4 sm:px-6 py-12 sm:py-20 max-w-6xl mx-auto",
    titleClass = "text-3xl sm:text-4xl lg:text-5xl font-medium text-slate-900 tracking-tight leading-[1.15] mb-4",
    subtitleClass = "text-slate-600 font-medium text-xs sm:text-sm uppercase tracking-widest mb-3",
    descClass = "text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal",
    buttonClass = "inline-flex items-center justify-center px-6 sm:px-8 py-3 bg-slate-900 text-white text-xs sm:text-sm font-medium rounded-xl shadow-2xs hover:bg-slate-800 transition",
    imageContainerClass = "rounded-2xl overflow-hidden border border-slate-200/80 shadow-md max-h-80 sm:max-h-96 w-full",
    cardClass = "bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-lg",
    badgeClass = "bg-slate-100 text-slate-800 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest px-3.5 py-1 rounded-full inline-block mb-3",
    overlayBg = "bg-slate-950/75",
    overlayTitleClass = "text-3xl sm:text-5xl font-medium text-white tracking-tight leading-[1.15] mb-4 drop-shadow-sm",
    overlaySubtitleClass = "text-amber-300 font-medium text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass = "text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto font-normal",
  } = activeThemeStyle;

  const resolvedBizName = business?.businessName || "";
  const title = heroData.title || defaultTitle || (resolvedBizName ? `Welcome to ${resolvedBizName}` : "");
  const subtitle = heroData.subtitle || defaultSubtitle || "";
  const description = heroData.description || defaultDescription || "";
  const buttonText = heroData.buttonText || defaultButtonText || "";
  const buttonLink = heroData.buttonLink || (buttonText ? "#contact" : "#");
  const resolvedImg =
    heroImg ||
    heroData.image ||
    heroData.imageUrl ||
    business?.coverImage ||
    business?.bannerUrl ||
    business?.logoUrl ||
    "";
  const hasImg = Boolean(resolvedImg && resolvedImg.trim());

  if (!title && !subtitle && !description && !hasImg && !buttonText) {
    return null;
  }

  /* =========================================================
     STYLE 1: CONTENT LEFT / IMAGE RIGHT (or full width if no img)
  ========================================================= */
  if (activeStyle === "style1" || activeStyle === "image-right") {
    return (
      <section id="home" className={containerClass}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={`${hasImg ? "md:col-span-7 lg:col-span-7" : "md:col-span-12 max-w-3xl"} space-y-4 text-left`}>
            {subtitle && <p className={subtitleClass}>{subtitle}</p>}
            {title && <h1 className={titleClass}>{title}</h1>}
            {description && <p className={`${descClass} max-w-2xl`}>{description}</p>}
            {buttonText && (
              <div className="pt-2">
                <a href={buttonLink} className={buttonClass}>
                  {buttonText}
                </a>
              </div>
            )}
          </div>
          {hasImg && (
            <div className="md:col-span-5 lg:col-span-5 w-full">
              <div className={`relative w-full overflow-hidden flex items-center justify-center max-h-[360px] sm:max-h-[420px] aspect-[4/3] sm:aspect-auto ${imageContainerClass}`}>
                <img src={resolvedImg} alt={title || "Hero"} className="w-full h-full object-cover rounded-inherit" />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 2: IMAGE LEFT / CONTENT RIGHT (or full width if no img)
  ========================================================= */
  if (activeStyle === "style2" || activeStyle === "image-left") {
    return (
      <section id="home" className={containerClass}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {hasImg && (
            <div className="md:col-span-5 lg:col-span-5 order-2 md:order-1 w-full">
              <div className={`relative w-full overflow-hidden flex items-center justify-center max-h-[360px] sm:max-h-[420px] aspect-[4/3] sm:aspect-auto ${imageContainerClass}`}>
                <img src={resolvedImg} alt={title || "Hero"} className="w-full h-full object-cover rounded-inherit" />
              </div>
            </div>
          )}
          <div className={`${hasImg ? "md:col-span-7 lg:col-span-7 order-1 md:order-2" : "md:col-span-12 max-w-3xl"} space-y-4 text-left`}>
            {subtitle && <p className={subtitleClass}>{subtitle}</p>}
            {title && <h1 className={titleClass}>{title}</h1>}
            {description && <p className={`${descClass} max-w-2xl`}>{description}</p>}
            {buttonText && (
              <div className="pt-2">
                <a href={buttonLink} className={buttonClass}>
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 3: CENTERED SHOWCASE HERO
  ========================================================= */
  if (activeStyle === "style3" || activeStyle === "centered") {
    return (
      <section id="home" className={`${containerClass} text-center max-w-4xl mx-auto space-y-5 px-4 sm:px-6`}>
        {subtitle && <p className={`${subtitleClass} mx-auto`}>{subtitle}</p>}
        {title && <h1 className={`${titleClass} max-w-3xl mx-auto`}>{title}</h1>}
        {description && <p className={`${descClass} max-w-2xl mx-auto`}>{description}</p>}
        {buttonText && (
          <div className="pt-2 pb-2">
            <a href={buttonLink} className={buttonClass}>
              {buttonText}
            </a>
          </div>
        )}
        {hasImg && (
          <div className="mt-6 w-full max-w-3xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-slate-200/70 max-h-[360px] sm:max-h-[420px]">
            <img src={resolvedImg} alt={title || "Hero"} className="w-full h-full object-cover" />
          </div>
        )}
      </section>
    );
  }

  /* =========================================================
     STYLE 4: FULL BACKGROUND OVERLAY BANNER
  ========================================================= */
  if (activeStyle === "style4" || activeStyle === "full-bg") {
    return (
      <section id="home" className="relative w-full overflow-hidden my-4 sm:my-6 rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200/40">
        <div
          className={`relative min-h-[380px] sm:min-h-[460px] flex items-center justify-center p-6 sm:p-12 md:p-16 text-center ${
            hasImg ? "bg-cover bg-center" : "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900"
          }`}
          style={{ backgroundImage: hasImg ? `url(${resolvedImg})` : undefined }}
        >
          <div className={`absolute inset-0 ${overlayBg}`} />
          <div className="relative z-10 max-w-3xl mx-auto space-y-4 sm:space-y-5">
            {subtitle && <p className={overlaySubtitleClass}>{subtitle}</p>}
            {title && <h1 className={overlayTitleClass}>{title}</h1>}
            {description && <p className={overlayDescClass}>{description}</p>}
            {buttonText && (
              <div className="pt-2">
                <a href={buttonLink} className={buttonClass}>
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================
     STYLE 5: MODERN CREATIVE SPLIT / OVERLAPPING CARD LAYOUT
  ========================================================= */
  return (
    <section id="home" className={containerClass}>
      {hasImg ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative">
          <div className="lg:col-span-7 relative w-full">
            <div className="rounded-3xl overflow-hidden border border-slate-200/60 shadow-lg max-h-[360px] sm:max-h-[420px] w-full min-h-[240px]">
              <img src={resolvedImg} alt={title || "Hero"} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-5 relative z-10 w-full lg:-ml-12 lg:my-4">
            <div className={`${cardClass} space-y-3`}>
              {subtitle && <span className={badgeClass}>{subtitle}</span>}
              {title && <h1 className={titleClass}>{title}</h1>}
              {description && <p className={descClass}>{description}</p>}
              {buttonText && (
                <div className="pt-2">
                  <a href={buttonLink} className={buttonClass}>
                    {buttonText}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto">
          <div className={`${cardClass} space-y-4 text-left p-8 sm:p-10`}>
            {subtitle && <span className={badgeClass}>{subtitle}</span>}
            {title && <h1 className={titleClass}>{title}</h1>}
            {description && <p className={descClass}>{description}</p>}
            {buttonText && (
              <div className="pt-2">
                <a href={buttonLink} className={buttonClass}>
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
