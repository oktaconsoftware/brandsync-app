import { useState } from "react";
import { Building, Instagram, Menu, Phone, ShoppingBag, Star, X, Hammer, ShieldAlert, Award, ArrowUpRight } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";
import useReviewCta from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";
import InlineText from "../components/InlineText";
import ThemeSectionHeading from "./ThemeSectionHeading";

/**
 * Theme 7: Construction & Architecture
 * Suitable for: Civil contractors, architectural firms, building suppliers, structural engineers.
 * Aesthetic: Technical precision, structural slate, engineering amber, robust quotation actions.
 */
export default function ConstructionArchitectureTheme({
  headerData = {},
  heroData = {},
  aboutData = {},
  services = [],
  products = [],
  instagramData = {},
  photosData = [],
  videosData = [],
  reviewsData = {},
  footerData = {},
  business = {},
  showLogo = true,
  isEditor = false,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bizName = headerData.businessName || business?.businessName || "Apex Build & Architecture";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-md shrink-0 border border-slate-700",
    bizNameClass: "min-w-0 font-black text-sm sm:text-base tracking-wider text-white uppercase truncate",
    navLinkClass: "whitespace-nowrap hover:text-amber-400 transition-colors text-xs uppercase font-bold tracking-wider text-slate-300",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider rounded-lg transition shrink-0 shadow-md whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-[#1E293B] border border-slate-700 px-3.5 py-1.5 rounded-lg shadow-md",
    pillLinkClass: "whitespace-nowrap px-3 py-1 text-xs uppercase tracking-wider font-bold text-slate-300 hover:text-amber-400 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase",
    subtitleClass: "text-amber-400 font-mono font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg shadow-lg transition",
    imageContainerClass: "rounded-xl overflow-hidden border border-slate-700 shadow-xl aspect-[16/10] max-h-96 w-full",
    cardClass: "bg-[#1E293B] border border-slate-700 rounded-xl p-8 sm:p-12 shadow-xl space-y-4",
    badgeClass: "bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-mono uppercase tracking-widest px-4 py-1.5 rounded inline-block mb-3 font-bold",
    overlayBg: "bg-[#0F172A]/85 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase",
    overlaySubtitleClass: "text-amber-400 font-mono font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-700 bg-[#1E293B]",
    titleClass: "text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug mb-4 uppercase",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-amber-400 text-[10px] font-mono uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30 inline-block mb-3 font-bold",
    imageContainerClass: "relative rounded-xl overflow-hidden border border-slate-700 shadow-xl aspect-square max-h-96 w-full group",
    cardClass: "bg-[#0F172A] border border-slate-700 rounded-xl p-8 sm:p-12 shadow-xl space-y-5",
    bannerOverlayBg: "bg-[#0F172A]/85",
    bannerTitleClass: "text-2xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight uppercase",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
  };

  const activeServices = (services || []).filter((s) => s && s.isActive !== false);
  const activeProducts = (products || []).filter((p) => p && p.isActive !== false);
  const activePhotos = (photosData || [])
    .map((p) => (typeof p === "string" ? { url: p } : p?.url ? p : p?.image ? { ...p, url: p.image } : null))
    .filter(Boolean)
    .slice(0, 6);
  const activeVideos = (videosData || []).filter((v) => v && (v.youtubeUrl || v.url || v.videoId));

  const navItems = getNavigationItems({
    headerData,
    activeServices,
    activeProducts,
    instagramData,
    activePhotos,
    activeVideos,
    reviewsData,
  });

  return (
    <div className="bg-[#0F172A] text-slate-100 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-700 sm:rounded-2xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-700 bg-[#0F172A]/95 backdrop-blur-md sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={headerTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE MENU */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#1E293B] border-b border-slate-700 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="pb-3 border-b border-slate-700">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-amber-400">Engineering Menu</span>
            </div>
            <nav className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-lg font-bold text-slate-300 hover:text-amber-400 hover:bg-slate-800 text-xs uppercase tracking-wider transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {headerData.ctaText && (
              <div className="pt-2">
                <a
                  href={headerData.ctaLink || "#"}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-center w-full py-3 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg shadow-md"
                >
                  {headerData.ctaText}
                </a>
              </div>
            )}
          </div>
        )}
      </header>

      {/* 2. HERO */}
      <HeroSectionRenderer
        style={heroData.style}
        heroData={heroData}
        heroImg={heroImg}
        themeStyle={heroTheme}
      />

      {/* 3. ABOUT COMPANY */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. MATERIALS & PREFAB (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-700 bg-[#0F172A]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="construction-architecture"
              sectionPrefix="products"
              headerData={headerData}
              eyebrow="Industrial Supply"
              title="Materials & Modular Building Systems"
              description="Certified structural steel, prefabricated modules, aggregates, and engineered components."
              containerClass="text-center space-y-2"
              eyebrowClass="text-amber-400 font-mono font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-amber-500/10 px-4 py-1.5 rounded border border-amber-500/30 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase"
              descClass="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="construction-architecture"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. CONTRACTING & ARCHITECTURE (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-700 bg-[#1E293B]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="construction-architecture"
              sectionPrefix="services"
              headerData={headerData}
              eyebrow="Engineering Capabilities"
              title="Contracting & Architectural Drafting"
              description="Full-turnkey general contracting, seismic structural audits, 3D BIM modeling, and site execution."
              containerClass="text-center space-y-2"
              eyebrowClass="text-amber-400 font-mono font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-amber-500/10 px-4 py-1.5 rounded border border-amber-500/30 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase"
              descClass="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="construction-architecture"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-8 py-14 border-t border-slate-700 text-center bg-[#141F33]">
          <InlineText
            as="p"
            sectionKey="themeOverrides.construction-architecture"
            fieldKey="instagramEyebrow"
            value={headerData?.themeOverrides?.["construction-architecture"]?.instagramEyebrow}
            fallback="On-Site Progress"
            className="text-[10px] uppercase font-mono tracking-widest font-bold text-amber-400 mb-1"
          />
          <p className="text-base sm:text-lg font-bold text-white mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.construction-architecture"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["construction-architecture"]?.instagramCtaText}
                fallback="Open Site Instagram"
              />
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-700 bg-[#0E1726]">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="construction-architecture"
              sectionPrefix="photos"
              headerData={headerData}
              title="Site Documentation & Built Works"
              titleClass="text-xs uppercase font-mono tracking-widest font-bold text-amber-400 text-center mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url}
                    alt={photo.alt || `Site photo ${i + 1}`}
                    className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. YOUTUBE */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-700 bg-[#141F33]">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="construction-architecture"
              sectionPrefix="videos"
              headerData={headerData}
              title="Project Timelapses & Engineering Overviews"
              titleClass="text-xs uppercase font-mono tracking-widest font-bold text-amber-400 text-center mb-10"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-2">
                    {vidId ? (
                      <div className="aspect-video rounded-xl overflow-hidden border border-slate-700 bg-black shadow-xl w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Project video"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="text-xs font-bold text-slate-300 font-mono">{video.title}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. Construction Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-slate-700 bg-[#0F172A] px-4 py-20 sm:py-26 text-center text-slate-200 relative overflow-hidden"
          aria-label="Quality Approvals Call to Action"
        >
          <div className="relative z-10 mx-auto max-w-3xl rounded-lg border-2 border-slate-700/80 bg-[#162036] p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-700/70 pb-3 mb-6 font-mono text-[10px] text-slate-400" aria-hidden="true">
              <span>SPEC // REVIEW_GATEWAY</span>
              <span>STATUS: VERIFIED</span>
            </div>
            <div>
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-amber-400 inline-block mb-3 border border-amber-500/30 bg-amber-500/10 px-3 py-1 rounded">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="// BUILD QUALITY APPROVALS"
                />
              </span>
            </div>
            <h2 className="font-black text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-white mb-3 leading-tight max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Client Reviews & Project Ratings"}
              />
            </h2>
            <p className="font-mono text-xs sm:text-sm leading-relaxed text-slate-400 max-w-lg mx-auto mb-8">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Delivered on schedule and strictly compliant with engineering standards. Rate our work on Google."}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded border-2 border-amber-500 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-widest px-8 sm:px-11 py-4 shadow-[0_8px_25px_rgba(245,158,11,0.25)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={15} className="shrink-0 fill-[#0c0d10] text-[#0c0d10]" aria-hidden="true" />
                  <InlineText
                    as="span"
                    sectionKey="reviewsData"
                    fieldKey="buttonText"
                    value={reviewsData?.buttonText}
                    fallback={reviewCta.buttonText}
                  />
                  <ArrowUpRight size={14} className="shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded border-2 border-amber-500 bg-amber-500 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-widest px-8 sm:px-11 py-4 opacity-50 cursor-not-allowed"
                  >
                    <Star size={15} className="shrink-0 fill-[#0c0d10] text-[#0c0d10]" aria-hidden="true" />
                    <InlineText
                      as="span"
                      sectionKey="reviewsData"
                      fieldKey="buttonText"
                      value={reviewsData?.buttonText}
                      fallback={reviewCta.buttonText}
                    />
                    <ArrowUpRight size={14} className="shrink-0 opacity-50" aria-hidden="true" />
                  </button>
                  <ReviewCtaEditorNotice />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 10. CONTACT / QUOTATION */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="construction-architecture"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-[#0A0F1D] border-t border-slate-700 text-slate-300 text-center space-y-4">
        <p className="font-black text-base tracking-wider text-amber-400 uppercase">{bizName}</p>
        <InlineText
          as="p"
          sectionKey="footerData"
          fieldKey="description"
          value={footerData.description}
          fallback="Certified engineering and construction contracting delivering high-performance structural projects."
          className="text-slate-400 text-xs max-w-md mx-auto"
        />
        <div className="text-xs text-slate-400 space-y-1 font-mono pt-1">
          {footerData.phone && <p>📞 Estimations Department: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Headquarters / Yard: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-6 border-t border-slate-800 max-w-xl mx-auto font-mono">
          © {new Date().getFullYear()} {bizName}.{" "}
          <InlineText
            as="span"
            sectionKey="themeOverrides.construction-architecture"
            fieldKey="footerTagline"
            value={headerData?.themeOverrides?.["construction-architecture"]?.footerTagline}
            fallback="ISO Certified Structural & Civil Contracting."
          />
        </p>
      </footer>
    </div>
  );
}
