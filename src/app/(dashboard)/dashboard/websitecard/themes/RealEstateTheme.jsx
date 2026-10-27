import { useState } from "react";
import { Building, Calendar, Instagram, Menu, Phone, ShoppingBag, Star, X, MapPin, Compass, ArrowUpRight } from "lucide-react";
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
 * Theme 6: Real Estate & Estates
 * Suitable for: Builders, property developers, luxury realtors, brokerage firms.
 * Aesthetic: Architectural grandeur, deep navy backdrops, burnished gold accents, property spec cards.
 */
export default function RealEstateTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Metropolitan Estates";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-[#C8963E]/40",
    bizNameClass: "min-w-0 font-bold text-sm sm:text-base tracking-normal sm:tracking-[0.15em] text-white uppercase truncate",
    navLinkClass: "whitespace-nowrap hover:text-[#C8963E] transition-colors text-[11px] uppercase tracking-wider font-bold text-slate-300",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-[#C8963E] hover:bg-[#b88632] text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition shrink-0 shadow-md whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-[#1C2541]/90 border border-slate-700/80 px-3.5 py-1.5 rounded-xl shadow-lg",
    pillLinkClass: "whitespace-nowrap px-3 py-1 text-[11px] uppercase tracking-wider font-bold text-slate-300 hover:text-[#C8963E] transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase",
    subtitleClass: "text-[#C8963E] font-bold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-[#C8963E] hover:bg-[#b88632] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-slate-700 shadow-2xl aspect-[16/10] max-h-96 w-full",
    cardClass: "bg-[#101935] border border-slate-700 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4",
    badgeClass: "bg-[#C8963E]/15 text-[#C8963E] border border-[#C8963E]/30 text-[10px] uppercase tracking-[0.25em] px-4 py-1.5 rounded-full inline-block mb-3 font-bold",
    overlayBg: "bg-[#0B132B]/85 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase",
    overlaySubtitleClass: "text-[#C8963E] font-bold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#101935]",
    titleClass: "text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug mb-4 uppercase",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-[#C8963E] text-[10px] uppercase tracking-[0.25em] bg-[#C8963E]/10 px-3.5 py-1 rounded-md border border-[#C8963E]/30 inline-block mb-3 font-bold",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-slate-700 shadow-xl aspect-square max-h-96 w-full group",
    cardClass: "bg-[#0B132B] border border-slate-700 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-5",
    bannerOverlayBg: "bg-[#0B132B]/85",
    bannerTitleClass: "text-2xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight uppercase",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    <div className="bg-[#0B132B] text-slate-100 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-800 sm:rounded-2xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-800 bg-[#0B132B]/95 backdrop-blur-md sticky top-0 z-30 relative">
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
          <div className="md:hidden absolute top-full inset-x-0 bg-[#101935] border-b border-slate-700 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="pb-3 border-b border-slate-700">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C8963E]">Estate Portfolio</span>
            </div>
            <nav className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-300 hover:text-[#C8963E] hover:bg-slate-800 text-xs uppercase tracking-wider transition"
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
                  className="block text-center w-full py-3 bg-[#C8963E] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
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

      {/* 3. ABOUT DEVELOPER */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. PROPERTIES & ESTATES (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#0B132B]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="real-estate"
              sectionPrefix="products"
              headerData={headerData}
              eyebrow="Exclusive Listings"
              title="Featured Properties & Penthouses"
              description="Prime commercial hubs, luxury residential villas, and architectural developments."
              containerClass="text-center space-y-2"
              eyebrowClass="text-[#C8963E] font-bold text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#C8963E]/10 px-4 py-1.5 rounded-md border border-[#C8963E]/30 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase"
              descClass="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="real-estate"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES & BROKERAGE (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#101935]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="real-estate"
              sectionPrefix="services"
              headerData={headerData}
              eyebrow="Advisory & Development"
              title="Real Estate Advisory Services"
              description="Comprehensive asset management, architectural feasibility, and private brokerage."
              containerClass="text-center space-y-2"
              eyebrowClass="text-[#C8963E] font-bold text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#C8963E]/10 px-4 py-1.5 rounded-md border border-[#C8963E]/30 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase"
              descClass="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="real-estate"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-8 py-14 border-t border-slate-800 text-center bg-[#0d152f]">
          <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C8963E] mb-1">
            <InlineText
              as="span"
              sectionKey="themeOverrides.real-estate"
              fieldKey="instagramEyebrow"
              value={headerData?.themeOverrides?.["real-estate"]?.instagramEyebrow}
              fallback="Architectural Highlights"
            />
          </p>
          <p className="text-base sm:text-lg font-bold text-white mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#C8963E] text-[#C8963E] hover:bg-[#C8963E] hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.real-estate"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["real-estate"]?.instagramCtaText}
                fallback="Open Instagram Portfolio"
              />
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#0A0F24]">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="real-estate"
              sectionPrefix="photos"
              headerData={headerData}
              title="Property Photography"
              titleClass="text-xs uppercase tracking-[0.25em] font-bold text-[#C8963E] text-center mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url}
                    alt={photo.alt || `Property photo ${i + 1}`}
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
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#0d152f]">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="real-estate"
              sectionPrefix="videos"
              headerData={headerData}
              title="Architectural Walkthroughs"
              titleClass="text-xs uppercase tracking-[0.25em] font-bold text-[#C8963E] text-center mb-10"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-2">
                    {vidId ? (
                      <div className="aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-black shadow-xl w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Property video"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="text-xs font-bold text-slate-300">{video.title}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. Real Estate Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-slate-800 bg-[#0B132B] px-4 py-20 sm:py-28 text-center text-slate-100 relative overflow-hidden"
          aria-label="Property Advisory Reviews Call to Action"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0e1733] to-[#070c1b]"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-3xl rounded-xl border border-[#C8963E]/35 bg-[#111C3D]/85 p-8 sm:p-14 shadow-2xl backdrop-blur-md relative overflow-hidden">
            <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#C8963E]/70" aria-hidden="true" />
            <span className="absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#C8963E]/70" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-[#C8963E]/70" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#C8963E]/70" aria-hidden="true" />

            <div>
              <span className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded border border-[#C8963E]/30 bg-[#C8963E]/10 text-[#C8963E] text-xs font-semibold uppercase tracking-[0.22em]">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Client Reputation"
                />
              </span>
            </div>
            <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white mb-4 leading-tight max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Rate Our Property Advisory"}
              />
            </h2>
            <p className="font-light text-xs sm:text-sm md:text-base leading-relaxed text-slate-300 max-w-lg mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Trusted counsel in premier estates. Help home buyers and investors discover our advisory standards."}
                multiline={true}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#D8A758] via-[#C8963E] to-[#A87928] px-8 sm:px-11 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-950 shadow-[0_12px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8963E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B132B]"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={15} className="shrink-0 fill-[#0c0d10] text-[#0c0d10]" aria-hidden="true" />
                  <span>
                    <InlineText
                      as="span"
                      sectionKey="reviewsData"
                      fieldKey="buttonText"
                      value={reviewsData?.buttonText}
                      fallback={reviewCta.buttonText || "Rate Us on Google"}
                    />
                  </span>
                  <ArrowUpRight size={14} className="shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#D8A758] via-[#C8963E] to-[#A87928] px-8 sm:px-11 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-950 opacity-50 cursor-not-allowed"
                  >
                    <Star size={15} className="shrink-0 fill-[#0c0d10] text-[#0c0d10]" aria-hidden="true" />
                    <span>
                      <InlineText
                        as="span"
                        sectionKey="reviewsData"
                        fieldKey="buttonText"
                        value={reviewsData?.buttonText}
                        fallback={reviewCta.buttonText || "Rate Us on Google"}
                      />
                    </span>
                    <ArrowUpRight size={14} className="shrink-0 opacity-50" aria-hidden="true" />
                  </button>
                  <ReviewCtaEditorNotice />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 10. CONTACT / INQUIRY */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="real-estate"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-[#070b1a] border-t border-slate-800 text-slate-300 text-center space-y-4">
        <p className="font-bold text-base tracking-[0.2em] text-[#C8963E] uppercase">{bizName}</p>
        <InlineText
          as="p"
          sectionKey="footerData"
          fieldKey="description"
          value={footerData.description}
          fallback={footerData.description}
          placeholder="Add firm description..."
          multiline={true}
          className="text-slate-400 text-xs max-w-md mx-auto font-light"
        />
        <div className="text-xs text-slate-400 space-y-1 font-light pt-1">
          {footerData.phone && <p>📞 Brokerage Desk: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Corporate Office: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-6 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}.{" "}
          <InlineText
            as="span"
            sectionKey="themeOverrides.real-estate"
            fieldKey="footerTagline"
            value={headerData?.themeOverrides?.["real-estate"]?.footerTagline}
            fallback="Licensed Real Estate & Architectural Holdings."
          />
        </p>
      </footer>
    </div>
  );
}
