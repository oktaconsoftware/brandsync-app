import { useState } from "react";
import { Instagram, ShoppingBag, Star, X, Eye, Sparkles, ArrowUpRight } from "lucide-react";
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
 * Theme 3: Fashion & Luxury Retail
 * Suitable for: Clothing, designer wear, accessories, footwear, boutique ateliers.
 * Aesthetic: Runway editorial lookbook, rose-wine touches, sharp typography, minimal stone styling.
 */
export default function FashionBoutiqueTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Maison De Mode";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0",
    bizNameClass: "min-w-0 font-serif text-sm sm:text-base tracking-wider sm:tracking-[0.25em] text-stone-900 uppercase truncate font-normal",
    navLinkClass: "whitespace-nowrap hover:text-rose-900 transition text-[11px] uppercase tracking-widest font-medium text-stone-600",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-stone-900 text-white text-[11px] uppercase tracking-widest font-medium hover:bg-rose-950 transition shrink-0 whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-stone-900 hover:bg-stone-100 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 border-b border-stone-200 py-1",
    pillLinkClass: "whitespace-nowrap px-3 py-1 text-[11px] uppercase tracking-widest font-medium text-stone-600 hover:text-stone-950 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "font-serif text-3xl sm:text-6xl text-stone-950 tracking-tight leading-[1.08] mb-5 font-normal",
    subtitleClass: "text-rose-900 font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.3em] mb-3",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-stone-950 text-white text-xs uppercase tracking-widest font-medium hover:bg-rose-950 transition",
    imageContainerClass: "overflow-hidden border border-stone-200 shadow-md aspect-[3/4] max-h-96 w-full",
    cardClass: "bg-white border border-stone-200 p-8 sm:p-12 space-y-4",
    badgeClass: "text-stone-900 border border-stone-900 text-[9px] uppercase tracking-[0.25em] px-3.5 py-1 inline-block mb-3",
    overlayBg: "bg-stone-950/70",
    overlayTitleClass: "font-serif text-3xl sm:text-6xl text-white tracking-tight leading-[1.08] mb-5 font-normal",
    overlaySubtitleClass: "text-rose-200 font-medium text-xs sm:text-sm uppercase tracking-[0.3em] mb-3",
    overlayDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-stone-200 bg-white",
    titleClass: "font-serif text-2xl sm:text-4xl text-stone-900 tracking-tight leading-snug mb-4 font-normal",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-rose-900 text-[10px] uppercase tracking-[0.25em] inline-block mb-3 border-b border-rose-900 pb-0.5",
    imageContainerClass: "relative overflow-hidden border border-stone-200 shadow-xs aspect-[4/5] max-h-96 w-full group",
    cardClass: "bg-stone-50 border border-stone-200 p-8 sm:p-12 space-y-5",
    bannerOverlayBg: "bg-stone-950/75",
    bannerTitleClass: "font-serif text-2xl sm:text-5xl text-white leading-tight mb-4 tracking-tight font-normal",
    bannerDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    <div className="bg-[#FAF9F6] text-stone-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-stone-200 sm:rounded-2xl shadow-xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-stone-200 bg-white/95 backdrop-blur-md sticky top-0 z-30 relative">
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

        {/* MOBILE DRAWER */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-white border-b border-stone-200 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="pb-3 border-b border-stone-100">
              <span className="text-[10px] uppercase font-serif tracking-[0.25em] text-stone-900">Maison Directory</span>
            </div>
            <nav className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2 font-serif text-stone-800 hover:text-rose-900 text-xs uppercase tracking-widest transition"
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
                  className="block text-center w-full py-3 bg-stone-900 text-white font-medium text-xs uppercase tracking-widest"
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

      {/* 3. ABOUT MAISON */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. LOOKBOOK COLLECTION (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-stone-200 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="fashion-boutique"
              sectionPrefix="products"
              headerData={headerData}
              eyebrow="The Runway Edit"
              title="Curated Collection"
              description="Silhouettes, textures, and bespoke designs crafted with timeless atelier precision."
              containerClass="text-center space-y-2"
              eyebrowClass="text-rose-900 font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] inline-block border-b border-rose-900 pb-0.5"
              titleClass="font-serif text-2xl sm:text-4xl text-stone-900 tracking-tight font-normal"
              descClass="text-stone-500 text-xs sm:text-sm font-light max-w-md mx-auto"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="fashion-boutique"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. ATELIER SERVICES (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="fashion-boutique"
              sectionPrefix="services"
              headerData={headerData}
              eyebrow="Boutique Services"
              title="Atelier & Bespoke Styling"
              description="Personal wardrobe curation, bespoke tailoring, and bridal styling appointments."
              containerClass="text-center space-y-2"
              eyebrowClass="text-rose-900 font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] inline-block border-b border-rose-900 pb-0.5"
              titleClass="font-serif text-2xl sm:text-4xl text-stone-900 tracking-tight font-normal"
              descClass="text-stone-500 text-xs sm:text-sm font-light max-w-md mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="fashion-boutique"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-8 py-14 border-t border-stone-200 text-center bg-stone-100">
          <p className="text-[10px] uppercase tracking-[0.25em] font-serif text-stone-500 mb-1">
            <InlineText
              as="span"
              sectionKey="themeOverrides.fashion-boutique"
              fieldKey="instagramEyebrow"
              value={headerData?.themeOverrides?.["fashion-boutique"]?.instagramEyebrow}
              fallback="Maison Journal"
            />
          </p>
          <p className="font-serif text-base sm:text-xl text-stone-900 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-stone-900 text-white font-serif text-xs uppercase tracking-widest hover:bg-rose-950 transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.fashion-boutique"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["fashion-boutique"]?.instagramCtaText}
                fallback="Open Instagram Journal"
              />
            </a>
          )}
        </section>
      )}

      {/* 7. LOOKBOOK GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="fashion-boutique"
              sectionPrefix="photos"
              headerData={headerData}
              title="Editorial Lookbook"
              titleClass="font-serif text-xs uppercase tracking-[0.25em] text-center mb-10 text-stone-600"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url}
                    alt={photo.alt || `Lookbook photo ${i + 1}`}
                    className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. YOUTUBE SHOWCASE */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-stone-200 bg-stone-50">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="fashion-boutique"
              sectionPrefix="videos"
              headerData={headerData}
              title="Runway Highlights"
              titleClass="font-serif text-xs uppercase tracking-[0.25em] text-center mb-10 text-stone-600"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-1.5">
                    {vidId ? (
                      <div className="aspect-video overflow-hidden border border-stone-300 bg-black shadow-xs w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Runway video"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="font-serif text-xs text-stone-700">{video.title}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. Atelier Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-stone-200 bg-[#FAF9F6] px-4 py-20 sm:py-28 text-center text-stone-900 relative"
          aria-label="Atelier Reviews Call to Action"
        >
          <div className="relative z-10 mx-auto max-w-3xl border-y border-stone-900/15 py-12 sm:py-16 px-6 sm:px-12 bg-white/70 shadow-2xs">
            <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-stone-400 mb-4" aria-hidden="true">
              CATALOGUE DIALOGUE — ATELIER
            </div>
            <div>
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-[#881337] inline-block mb-3">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Atelier & Client Voice"
                />
              </span>
            </div>
            <h2 className="font-serif italic text-2xl sm:text-4xl lg:text-5xl font-light text-stone-900 tracking-wide max-w-2xl mx-auto mb-4 leading-tight">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Share Your Atelier Experience"}
              />
            </h2>
            <p className="text-xs sm:text-sm font-light leading-relaxed text-stone-600 tracking-wide max-w-md mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Every garment and consultation is curated for distinction. We welcome your thoughts on Google."}
                multiline={true}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-none border border-stone-950 bg-stone-950 px-9 sm:px-12 py-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.28em] text-stone-50 shadow-sm transition-all duration-300 hover:bg-transparent hover:text-stone-950 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={15} className="shrink-0 fill-[#C5A880] text-[#C5A880]" aria-hidden="true" />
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
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-none border border-stone-950 bg-stone-950 px-9 sm:px-12 py-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.28em] text-stone-50 opacity-50 cursor-not-allowed"
                  >
                    <Star size={15} className="shrink-0 fill-[#C5A880] text-[#C5A880]" aria-hidden="true" />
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

      {/* 10. CONTACT */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="fashion-boutique"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-stone-950 text-stone-300 text-center space-y-4">
        <p className="font-serif text-base tracking-[0.25em] text-white uppercase">{bizName}</p>
        <InlineText
          as="p"
          sectionKey="footerData"
          fieldKey="description"
          value={footerData.description}
          fallback={footerData.description}
          placeholder="Add boutique description..."
          multiline={true}
          className="text-stone-400 text-xs max-w-md mx-auto font-light"
        />
        <div className="text-xs text-stone-400 space-y-1 font-light pt-2">
          {footerData.phone && <p>📞 Atelier Line: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Flagship Boutique: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-stone-600 pt-6 border-t border-stone-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}.{" "}
          <InlineText
            as="span"
            sectionKey="themeOverrides.fashion-boutique"
            fieldKey="footerTagline"
            value={headerData?.themeOverrides?.["fashion-boutique"]?.footerTagline}
            fallback="Haute Couture & Timeless Prêt-à-Porter."
          />
        </p>
      </footer>
    </div>
  );
}
