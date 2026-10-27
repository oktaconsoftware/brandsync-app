import { useState } from "react";
import { Camera, Instagram, Menu, Phone, ShoppingBag, Star, X, ArrowUpRight, Aperture, Sliders } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";
import useReviewCta from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";
import InlineText from "../components/InlineText";

/**
 * Theme 13: Portfolio & Personal Brand
 * Suitable for: Photographers, creative directors, artists, visual storytellers, independent authors.
 * Aesthetic: Museum archival minimalism, stark monochromatic contrast, generous whitespace, image-led.
 */
export default function PortfolioCreatorTheme({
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
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const bizName = headerData.businessName || business?.businessName || "Julian Vance";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0",
    bizNameClass: "min-w-0 font-serif text-sm sm:text-lg tracking-wider sm:tracking-widest uppercase text-zinc-900 truncate",
    navLinkClass: "whitespace-nowrap hover:text-black transition text-xs font-mono uppercase tracking-widest text-zinc-500",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white text-xs font-mono uppercase tracking-widest transition shrink-0 whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-zinc-800 hover:bg-zinc-100 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 border border-zinc-200 px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs",
    pillLinkClass: "whitespace-nowrap px-3 py-0.5 text-xs font-mono uppercase tracking-wider text-zinc-600 hover:text-black transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-20 sm:py-32 max-w-7xl mx-auto",
    titleClass: "text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-zinc-950 tracking-tight leading-[1.08] mb-6",
    subtitleClass: "text-zinc-500 font-mono text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2",
    descClass: "text-zinc-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl font-normal",
    buttonClass: "inline-flex items-center justify-center px-8 py-4 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-mono uppercase tracking-widest transition",
    imageContainerClass: "border border-zinc-200 aspect-[16/10] max-h-120 w-full bg-zinc-100 overflow-hidden shadow-xs",
    cardClass: "bg-white border border-zinc-200 p-8 sm:p-12 shadow-xs space-y-4",
    badgeClass: "bg-zinc-100 text-zinc-800 text-[10px] sm:text-xs font-mono uppercase tracking-widest px-3 py-1 inline-block mb-3 border border-zinc-200",
    overlayBg: "bg-black/75 backdrop-blur-xs",
    overlayTitleClass: "text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-white tracking-tight leading-[1.08] mb-6",
    overlaySubtitleClass: "text-zinc-400 font-mono text-[11px] uppercase tracking-widest mb-4",
    overlayDescClass: "text-zinc-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto font-normal",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-20 sm:py-32 border-t border-zinc-200 bg-white",
    titleClass: "text-3xl sm:text-5xl font-serif font-light text-zinc-950 tracking-tight leading-tight mb-4",
    descClass: "text-zinc-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "text-zinc-700 font-mono text-[10px] sm:text-xs uppercase tracking-widest bg-zinc-100 px-3 py-1 border border-zinc-200 inline-block mb-3",
    imageContainerClass: "relative border border-zinc-200 aspect-[3/4] max-h-100 w-full group overflow-hidden bg-zinc-50",
    cardClass: "bg-zinc-50 border border-zinc-200 p-8 sm:p-12 space-y-4",
    bannerOverlayBg: "bg-zinc-950/80",
    bannerTitleClass: "text-3xl sm:text-5xl font-serif font-light text-white leading-tight mb-4 tracking-tight",
    bannerDescClass: "text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-normal",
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
    business,
  });

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-black selection:text-white">
      {/* Top Gallery Bar */}
      <div className="bg-white text-zinc-500 text-[10px] font-mono py-2.5 px-4 sm:px-8 border-b border-zinc-200 flex justify-between items-center tracking-widest">
        <InlineText
          as="span"
          sectionKey="themeOverrides.portfolio-creator"
          fieldKey="topBarTitle"
          value={headerData?.themeOverrides?.["portfolio-creator"]?.topBarTitle}
          fallback="ARCHIVE & MONOGRAPH EDITION // 2026"
        />
        <InlineText
          as="span"
          sectionKey="themeOverrides.portfolio-creator"
          fieldKey="topBarSubtitle"
          value={headerData?.themeOverrides?.["portfolio-creator"]?.topBarSubtitle}
          fallback="GLOBAL COMMISSIONS & LICENSING"
          className="hidden sm:inline"
        />
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex min-h-[56px] items-center py-2 sm:min-h-[72px] sm:py-3.5">
            <div className="min-w-0 flex-1">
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
          </div>
        </div>

        {/* Mobile Dropdown */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-200 px-4 py-5 space-y-3 font-mono text-xs uppercase tracking-wider">
            <div className="pb-2 border-b border-zinc-100">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Navigation</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href || item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-2 py-1 text-zinc-600 hover:text-black transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {headerData.ctaText && (
              <div className="pt-2">
                <a
                  href={headerData.ctaLink || "#contact"}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-mono uppercase tracking-widest transition"
                >
                  {headerData.ctaText}
                </a>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <HeroSectionRenderer
        style={heroData.style}
        heroData={heroData}
        heroImg={heroImg}
        business={business}
        themeStyle={heroTheme}
        themeConfig={heroTheme}
        defaultSubtitle="Visual Arts • Editorial Narrative"
        defaultTitle={`The Visual Monographs of ${bizName}`}
        defaultDescription="Capturing elusive stillness and nuanced humanity across fine art monographs, commercial editorials, and architectural commissions worldwide."
        defaultButtonText="View Selected Works"
      />

      {/* About Section */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        business={business}
        themeStyle={aboutTheme}
        themeConfig={aboutTheme}
        defaultBadge="Artist Monograph"
        defaultTitle="Purity of Medium. Restraint in Form."
        defaultDescription="Working between Paris, Kyoto, and New York, Julian Vance investigates memory, spatial silence, and architectural geometry. His monographs have been featured in international biennials and permanent gallery archives."
      />

      {/* Portfolio Works / Photo Exhibition */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-200 bg-white py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 flex items-end justify-between border-b border-zinc-300 pb-6">
              <div>
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="photosEyebrow"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.photosEyebrow}
                  fallback="CATALOGUE"
                  className="text-zinc-400 font-mono text-[11px] uppercase tracking-widest block mb-2"
                />
                <InlineText
                  as="h2"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="photosTitle"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.photosTitle}
                  fallback="Exhibited Plates"
                  className="text-3xl sm:text-5xl font-serif font-light text-zinc-950"
                />
              </div>
              <span className="font-mono text-xs text-zinc-400 hidden sm:inline">{activePhotos.length} ARCHIVAL WORKS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url || photo}
                    alt={photo.alt || `Archival Plate ${i + 1}`}
                    className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Creative Commissions & Services */}
      {services && services.length > 0 && (
        <section id="services" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-200 bg-zinc-100 py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6 border-b border-zinc-300 pb-6">
              <div>
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="servicesEyebrow"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.servicesEyebrow}
                  fallback="COMMISSIONS"
                  className="text-zinc-500 font-mono text-[11px] uppercase tracking-widest block mb-2"
                />
                <InlineText
                  as="h2"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="servicesTitle"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.servicesTitle}
                  fallback="Bespoke Engagements"
                  className="text-3xl sm:text-5xl font-serif font-light text-zinc-950"
                />
              </div>
              <InlineText
                as="p"
                sectionKey="themeOverrides.portfolio-creator"
                fieldKey="servicesDescription"
                value={headerData?.themeOverrides?.["portfolio-creator"]?.servicesDescription}
                fallback="Available for select editorial spreads, commercial campaigns, and private collectors globally."
                className="text-zinc-600 text-xs sm:text-sm max-w-md font-normal"
                multiline={true}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <OfferingCardRenderer
                  key={service.id || index}
                  item={service}
                  index={index}
                  theme="portfolio-creator"
                  type="service"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Limited Edition Prints / Products */}
      {products && products.length > 0 && (
        <section id="products" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-200 bg-white py-20 sm:py-32 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6 border-b border-zinc-300 pb-6">
              <div>
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="productsEyebrow"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.productsEyebrow}
                  fallback="ACQUISITIONS"
                  className="text-zinc-500 font-mono text-[11px] uppercase tracking-widest block mb-2"
                />
                <InlineText
                  as="h2"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="productsTitle"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.productsTitle}
                  fallback="Fine Art Prints & Editions"
                  className="text-3xl sm:text-5xl font-serif font-light text-zinc-950"
                />
              </div>
              <InlineText
                as="p"
                sectionKey="themeOverrides.portfolio-creator"
                fieldKey="productsDescription"
                value={headerData?.themeOverrides?.["portfolio-creator"]?.productsDescription}
                fallback="Museum-grade Hahnemühle rag prints, individually numbered and signed in archival pigment ink."
                className="text-zinc-600 text-xs sm:text-sm max-w-md font-normal"
                multiline={true}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
              {products.map((product, index) => (
                <OfferingCardRenderer
                  key={product.id || index}
                  item={product}
                  index={index}
                  theme="portfolio-creator"
                  type="product"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Monograph Section */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-200 bg-zinc-50 px-4 sm:px-8 py-16 text-center">
          <InlineText
            as="p"
            sectionKey="themeOverrides.portfolio-creator"
            fieldKey="instagramEyebrow"
            value={headerData?.themeOverrides?.["portfolio-creator"]?.instagramEyebrow}
            fallback="MONOGRAPH DISPATCH"
            className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1"
          />
          <p className="font-serif text-base sm:text-xl text-zinc-950 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white font-mono uppercase text-xs tracking-widest transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.portfolio-creator"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["portfolio-creator"]?.instagramCtaText}
                fallback="Open Instagram Monograph"
              />
            </a>
          )}
        </section>
      )}

      {/* Motion Archive / YouTube */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-200 bg-zinc-100/60 px-4 sm:px-8 py-20 sm:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 flex items-end justify-between border-b border-zinc-300 pb-6">
              <div>
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="videosEyebrow"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.videosEyebrow}
                  fallback="MOTION ARCHIVE"
                  className="text-zinc-500 font-mono text-[11px] uppercase tracking-widest block mb-2"
                />
                <InlineText
                  as="h2"
                  sectionKey="themeOverrides.portfolio-creator"
                  fieldKey="videosTitle"
                  value={headerData?.themeOverrides?.["portfolio-creator"]?.videosTitle}
                  fallback="Visual Documentaries"
                  className="text-3xl sm:text-5xl font-serif font-light text-zinc-950"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-3">
                    {vidId ? (
                      <div className="aspect-video border border-zinc-300 bg-black shadow-xs w-full overflow-hidden">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Artist documentary"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="font-mono text-xs text-zinc-600 uppercase tracking-wider">{video.title}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-zinc-800 bg-[#09090B] px-4 py-20 sm:py-28 text-center text-white relative"
          aria-label="Art Collector and Client Reviews"
        >
          <div className="relative z-10 mx-auto max-w-3xl border border-zinc-800 bg-zinc-950/80 p-8 sm:p-14 relative shadow-2xs">
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-zinc-500 mb-4" aria-hidden="true">
              MONOGRAPH 08 // CRITICAL DIALOGUE
            </div>
            <div>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-zinc-400 inline-block mb-3">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Art Collector & Client Notes"
                />
              </span>
            </div>
            <h2 className="font-light text-2xl sm:text-4xl md:text-5xl uppercase tracking-wide text-white max-w-2xl mx-auto mb-4 leading-tight">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Rate Your Creative Experience"}
              />
            </h2>
            <p className="font-light text-xs sm:text-sm leading-relaxed text-zinc-400 max-w-md mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Every project and commission is personal. Thank you for rating our studio on Google."}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-none border border-white bg-white px-9 sm:px-12 py-4 text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.26em] text-zinc-950 transition-all duration-300 hover:bg-transparent hover:text-white active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={14} className="shrink-0 fill-zinc-950 text-zinc-950 group-hover:fill-white group-hover:text-white transition-colors duration-300" aria-hidden="true" />
                  <InlineText
                    as="span"
                    sectionKey="reviewsData"
                    fieldKey="buttonText"
                    value={reviewsData?.buttonText}
                    fallback={reviewCta.buttonText}
                  />
                  <ArrowUpRight size={13} className="shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-none border border-white/50 bg-white/70 px-9 sm:px-12 py-4 text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.26em] text-zinc-950 opacity-60 cursor-not-allowed"
                  >
                    <Star size={14} className="shrink-0 fill-zinc-950 text-zinc-950" aria-hidden="true" />
                    <InlineText
                      as="span"
                      sectionKey="reviewsData"
                      fieldKey="buttonText"
                      value={reviewsData?.buttonText}
                      fallback={reviewCta.buttonText}
                    />
                    <ArrowUpRight size={13} className="shrink-0 opacity-50" aria-hidden="true" />
                  </button>
                  <ReviewCtaEditorNotice />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <ContactSectionRenderer
        footerData={footerData}
        business={business}
        theme="portfolio-creator"
      />

      {/* Minimal Footer */}
      <footer className="w-full min-w-0 bg-[#09090B] text-zinc-400 text-xs border-t border-zinc-800 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-4">
              {showLogo && logo && (
                <img src={logo} alt={bizName} className="w-8 h-8 object-contain filter invert" />
              )}
              <span className="font-serif uppercase tracking-widest text-zinc-100 font-normal">{bizName}</span>
            </div>
            <InlineText
              as="p"
              sectionKey="footerData"
              fieldKey="description"
              value={footerData?.description}
              fallback="Visual monographs, archival fine art prints, and international gallery exhibitions."
              className="text-[11px] font-mono text-zinc-400 max-w-sm"
            />
          </div>
          <p className="text-[10px] font-mono text-zinc-500">
            © {new Date().getFullYear()} {bizName}.{" "}
            <InlineText
              as="span"
              sectionKey="themeOverrides.portfolio-creator"
              fieldKey="footerTagline"
              value={headerData?.themeOverrides?.["portfolio-creator"]?.footerTagline}
              fallback="ALL MONOGRAPHS PROTECTED UNDER INTERNATIONAL COPYRIGHT."
            />
          </p>
          <div className="flex gap-8 text-[11px] font-mono uppercase tracking-widest text-zinc-400">
            <a href="#photos" className="hover:text-white transition">Catalogue</a>
            <a href="#products" className="hover:text-white transition">Acquisitions</a>
            <a href="#contact" className="hover:text-white transition">Studio</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
