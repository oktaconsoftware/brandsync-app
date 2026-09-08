import React from "react";

/**
 * AboutSectionRenderer
 * Renders 5 dynamic responsive About Us layout styles while preserving theme-specific styling.
 */
export default function AboutSectionRenderer({
  style = "style1",
  aboutData = {},
  aboutImg = "",
  bizName = "",
  themeStyle = {},
}) {
  const activeStyle = style || "style1";

  const {
    containerClass = "px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 bg-white",
    titleClass = "text-xl sm:text-3xl font-black text-slate-900 leading-tight mb-3",
    descClass = "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass = "text-[#3956BC] font-black text-[10px] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100 inline-block mb-2",
    imageContainerClass = "relative rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-square max-h-80 w-full group",
    cardClass = "bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg space-y-4",
    bannerOverlayBg = "bg-slate-950/75",
    bannerTitleClass = "text-2xl sm:text-4xl font-black text-white leading-tight mb-3",
    bannerDescClass = "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
  } = themeStyle;

  const title = aboutData.title || `About ${bizName || "Us"}`;
  const description = aboutData.description;

  if (!title && !description && !aboutImg) {
    return null;
  }

  /* =========================================================
     STYLE 1: CONTENT LEFT / IMAGE RIGHT
  ========================================================= */
  if (activeStyle === "style1" || activeStyle === "image-right") {
    return (
      <section id="about" className={containerClass}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className={`space-y-3 ${aboutImg ? "md:col-span-7" : "md:col-span-12 text-center max-w-3xl mx-auto"}`}>
            <span className={badgeClass}>About Us</span>
            <h2 className={titleClass}>{title}</h2>
            {description && <p className={descClass}>{description}</p>}
          </div>
          {aboutImg && (
            <div className="md:col-span-5">
              <div className={imageContainerClass}>
                <img src={aboutImg} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 left-3 px-3 py-1 bg-[#3956BC] text-white font-black text-[10px] uppercase rounded-full shadow-sm">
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
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {aboutImg && (
            <div className="md:col-span-5 order-2 md:order-1">
              <div className={imageContainerClass}>
                <img src={aboutImg} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 left-3 px-3 py-1 bg-[#3956BC] text-white font-black text-[10px] uppercase rounded-full shadow-sm">
                  Our Story
                </div>
              </div>
            </div>
          )}
          <div className={`space-y-3 ${aboutImg ? "md:col-span-7 order-1 md:order-2" : "md:col-span-12 text-center max-w-3xl mx-auto"}`}>
            <span className={badgeClass}>About Us</span>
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
          <span className={badgeClass}>About Us</span>
          <h2 className={titleClass}>{title}</h2>
          {aboutImg && (
            <div className="my-6 rounded-2xl overflow-hidden border border-slate-200 max-h-80 w-full shadow-md mx-auto">
              <img src={aboutImg} alt="" className="w-full h-full object-cover" />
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
      <section id="about" className="py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
          <div
            className="relative min-h-[360px] sm:min-h-[440px] bg-cover bg-center flex items-center justify-center p-6 sm:p-12 text-center"
            style={{ backgroundImage: aboutImg ? `url(${aboutImg})` : "none" }}
          >
            <div className={`absolute inset-0 ${bannerOverlayBg}`} />
            <div className="relative z-10 max-w-3xl mx-auto space-y-4">
              <span className="text-amber-400 font-bold text-xs uppercase tracking-widest bg-white/10 px-3.5 py-1 rounded-full border border-white/20 inline-block mb-1 backdrop-blur-md">
                About Us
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
            {aboutImg && (
              <div className="md:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-square max-h-72 w-full">
                  <img src={aboutImg} alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            )}
            <div className={`space-y-3 ${aboutImg ? "md:col-span-7" : "md:col-span-12"}`}>
              <span className={badgeClass}>Our Mission & Vision</span>
              <h2 className={titleClass}>{title}</h2>
              {description && <p className={descClass}>{description}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
