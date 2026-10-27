import { useState } from "react";
import { ShoppingBag, Star, X, Package, ShieldCheck, Truck, Headphones, Search, ArrowUpRight } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";
import useReviewCta from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";
import GoogleGIcon from "./GoogleGIcon";
import InlineText from "../components/InlineText";
import ThemeSectionHeading from "./ThemeSectionHeading";

/**
 * Theme 4: Modern Retail & E-Commerce
 * Suitable for: General retail, electronics, consumer goods, lifestyle merchandise.
 * Aesthetic: Clean Shopify-style commerce flagship, royal blue accents, product-first conversion grid.
 */
export default function ModernRetailTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Storefront Retail";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-xl shrink-0 border border-slate-200 shadow-2xs",
    bizNameClass: "min-w-0 font-black text-sm sm:text-base tracking-tight text-slate-900 truncate",
    navLinkClass: "whitespace-nowrap hover:text-blue-600 transition text-xs font-bold text-slate-700",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition shrink-0 whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-100 border border-slate-200 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "whitespace-nowrap px-3.5 py-1 rounded-full text-xs font-bold text-slate-700 hover:text-blue-600 hover:bg-white transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] mb-4",
    subtitleClass: "text-blue-600 font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl font-normal",
    buttonClass: "inline-flex items-center justify-center px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-slate-200 shadow-xl aspect-[4/3] max-h-96 w-full bg-slate-50",
    cardClass: "bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-lg space-y-4",
    badgeClass: "bg-blue-50 text-blue-700 text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-3 border border-blue-100",
    overlayBg: "bg-slate-950/75 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.12] mb-4",
    overlaySubtitleClass: "text-blue-400 font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl mx-auto font-normal",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-t border-slate-200 bg-white",
    titleClass: "text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "text-blue-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 inline-block mb-3",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-slate-200 shadow-md aspect-square max-h-88 w-full group",
    cardClass: "bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-4",
    bannerOverlayBg: "bg-slate-950/75",
    bannerTitleClass: "text-2xl sm:text-4xl font-black text-white leading-tight mb-3 tracking-tight",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-normal",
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
    <div className="bg-[#F8FAFC] text-slate-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-200 sm:rounded-2xl shadow-xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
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
          <div className="md:hidden absolute top-full inset-x-0 bg-white border-b border-slate-200 z-40 p-5 shadow-xl space-y-3 animate-in slide-in-from-top-2 duration-150">
            <div className="pb-2 border-b border-slate-100">
              <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600">Store Navigation</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-700 hover:text-blue-600 hover:bg-blue-50 text-xs transition"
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
                  className="block text-center w-full py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-xs"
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

      {/* VALUE HIGHLIGHTS BAR */}
      <div className="border-y border-slate-200 bg-white py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <Truck className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-[11px] font-bold text-slate-700">
              <InlineText
                as="span"
                sectionKey="themeOverrides.modern-retail"
                fieldKey="highlight1"
                value={headerData?.themeOverrides?.["modern-retail"]?.highlight1}
                fallback="Fast Doorstep Delivery"
              />
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-[11px] font-bold text-slate-700">
              <InlineText
                as="span"
                sectionKey="themeOverrides.modern-retail"
                fieldKey="highlight2"
                value={headerData?.themeOverrides?.["modern-retail"]?.highlight2}
                fallback="100% Genuine Quality"
              />
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Package className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-[11px] font-bold text-slate-700">
              <InlineText
                as="span"
                sectionKey="themeOverrides.modern-retail"
                fieldKey="highlight3"
                value={headerData?.themeOverrides?.["modern-retail"]?.highlight3}
                fallback="Easy Returns & Exchanges"
              />
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Headphones className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-[11px] font-bold text-slate-700">
              <InlineText
                as="span"
                sectionKey="themeOverrides.modern-retail"
                fieldKey="highlight4"
                value={headerData?.themeOverrides?.["modern-retail"]?.highlight4}
                fallback="Instant WhatsApp Support"
              />
            </span>
          </div>
        </div>
      </div>

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-slate-200 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-8">
            <ThemeSectionHeading
              themeKey="modern-retail"
              sectionPrefix="products"
              headerData={headerData}
              eyebrow="Top Products"
              title="Featured Store Collection"
              description="Carefully selected products with direct ordering and instant checkout."
              containerClass="text-center space-y-1.5"
              eyebrowClass="text-blue-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight"
              descClass="text-slate-500 text-xs sm:text-sm max-w-lg mx-auto font-normal"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="modern-retail"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto space-y-8">
            <ThemeSectionHeading
              themeKey="modern-retail"
              sectionPrefix="services"
              headerData={headerData}
              eyebrow="Customer Services"
              title="Services & Support"
              description="Installation assistance, extended warranty, and dedicated support services."
              containerClass="text-center space-y-1.5"
              eyebrowClass="text-blue-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight"
              descClass="text-slate-500 text-xs sm:text-sm max-w-lg mx-auto font-normal"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="modern-retail"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-12 border-t border-slate-200 text-center bg-blue-50/40">
          <p className="text-[10px] uppercase tracking-widest font-bold text-blue-600 mb-1">
            <InlineText
              as="span"
              sectionKey="themeOverrides.modern-retail"
              fieldKey="instagramEyebrow"
              value={headerData?.themeOverrides?.["modern-retail"]?.instagramEyebrow}
              fallback="Follow Our Store"
            />
          </p>
          <p className="text-base sm:text-lg font-bold text-slate-900 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition"
            >
              <InlineText
                as="span"
                sectionKey="themeOverrides.modern-retail"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["modern-retail"]?.instagramCtaText}
                fallback="Check Out Instagram"
              />
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-14 sm:py-20 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="modern-retail"
              sectionPrefix="photos"
              headerData={headerData}
              title="Product Showcase Gallery"
              titleClass="text-xs uppercase tracking-widest font-bold text-blue-600 text-center mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url}
                    alt={photo.alt || `Product photo ${i + 1}`}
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
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-14 sm:py-20 border-t border-slate-200 bg-slate-50/70">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="modern-retail"
              sectionPrefix="videos"
              headerData={headerData}
              title="Product Unboxings & Demos"
              titleClass="text-xs uppercase tracking-widest font-bold text-blue-600 text-center mb-8"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-1.5">
                    {vidId ? (
                      <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xs w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Product video"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="text-xs font-bold text-slate-700 truncate">{video.title}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. Modern Retail Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-slate-200 bg-[#F8FAFC] px-4 py-20 sm:py-26 text-center text-slate-900 relative"
          aria-label="Customer Reviews Call to Action"
        >
          <div className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-14 shadow-[0_12px_40px_rgba(37,99,235,0.06)] relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600" aria-hidden="true" />
            <div>
              <span className="inline-flex items-center gap-2 mb-4 px-3.5 py-1.5 rounded-full border border-blue-200/80 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Customer Experience"
                />
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight mb-4 max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "How Was Your Shopping Experience?"}
              />
            </h2>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-slate-600 max-w-lg mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Your feedback helps us deliver faster, curate better products, and serve you better every day."}
                multiline={true}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 sm:px-11 py-4 text-xs sm:text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all duration-200 hover:bg-blue-700 hover:shadow-[0_12px_30px_rgba(37,99,235,0.38)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <GoogleGIcon className="w-4 h-4 shrink-0" variant="monochrome" />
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
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 sm:px-11 py-4 text-xs sm:text-sm font-bold text-white opacity-50 cursor-not-allowed"
                  >
                    <GoogleGIcon className="w-4 h-4 shrink-0" variant="monochrome" />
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
        theme="modern-retail"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-18 bg-slate-950 text-slate-200 text-center space-y-3">
        <p className="font-black text-base text-blue-400">{bizName}</p>
        <InlineText
          as="p"
          sectionKey="footerData"
          fieldKey="description"
          value={footerData.description}
          fallback={footerData.description}
          placeholder="Add store description..."
          multiline={true}
          className="text-slate-400 text-xs max-w-md mx-auto"
        />
        <div className="text-xs text-slate-300 space-y-1 pt-1 font-normal">
          {footerData.phone && <p>📞 Support Phone: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Store Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-500 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}.{" "}
          <InlineText
            as="span"
            sectionKey="themeOverrides.modern-retail"
            fieldKey="footerTagline"
            value={headerData?.themeOverrides?.["modern-retail"]?.footerTagline}
            fallback="Quality Products & Guaranteed Satisfaction."
          />
        </p>
      </footer>
    </div>
  );
}
