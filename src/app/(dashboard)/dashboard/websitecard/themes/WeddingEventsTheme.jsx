import { useState } from "react";
import { Heart, Sparkles, Instagram, Menu, Phone, ShoppingBag, Star, X, Calendar, Wine, Music, ArrowUpRight } from "lucide-react";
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
 * Theme 14: Wedding & Events
 * Suitable for: Wedding planners, bridal styling, luxury celebrations, event designers.
 * Aesthetic: Timeless romance, champagne & blush rose, graceful serif typography, delicate accents.
 */
export default function WeddingEventsTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Élégance Wedding & Events";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-rose-200 shadow-2xs",
    bizNameClass: "min-w-0 font-serif italic text-base sm:text-lg tracking-normal sm:tracking-wide text-stone-900 truncate",
    navLinkClass: "whitespace-nowrap hover:text-rose-600 transition text-xs font-serif italic tracking-wide text-stone-700",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-full transition shrink-0 shadow-xs whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-stone-700 hover:bg-rose-50 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-rose-50/70 border border-rose-200/80 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "whitespace-nowrap px-3.5 py-1 rounded-full text-xs font-medium text-stone-700 hover:text-white hover:bg-rose-600 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-serif text-stone-900 tracking-tight leading-[1.12] mb-4 italic font-normal",
    subtitleClass: "text-rose-700 font-medium text-xs sm:text-sm uppercase tracking-widest mb-3 flex items-center gap-2",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium tracking-wider uppercase rounded-full shadow-md transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-rose-200 shadow-xl aspect-[4/3] max-h-96 w-full",
    cardClass: "bg-white/95 border border-rose-200 rounded-3xl p-8 sm:p-10 shadow-lg space-y-4 backdrop-blur-xs",
    badgeClass: "bg-rose-50 text-rose-800 text-[10px] sm:text-xs font-medium uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rose-200",
    overlayBg: "bg-stone-950/70 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-5xl font-serif text-white tracking-tight leading-[1.12] mb-4 italic font-normal",
    overlaySubtitleClass: "text-rose-200 font-medium text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-rose-100 bg-[#FFFBFB]",
    titleClass: "text-2xl sm:text-4xl font-serif italic text-stone-900 tracking-tight leading-snug mb-3 font-normal",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-rose-700 font-medium text-[10px] sm:text-xs uppercase tracking-widest bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200 inline-block mb-3",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-rose-200 shadow-md aspect-square max-h-88 w-full group",
    cardClass: "bg-white border border-rose-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-4",
    bannerOverlayBg: "bg-stone-950/70",
    bannerTitleClass: "text-2xl sm:text-4xl font-serif italic text-white leading-tight mb-3 tracking-tight font-normal",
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
    business,
  });

  return (
    <div className="min-h-screen bg-[#FFFDFD] text-stone-900 font-sans selection:bg-rose-600 selection:text-white">
      {/* Top Banner */}
      <div className="bg-[#FFF1F2] text-rose-900 text-[11px] py-2 px-4 sm:px-8 border-b border-rose-200 flex justify-between items-center tracking-wide font-serif italic">
        <span className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
          <InlineText
            as="span"
            sectionKey="themeOverrides.wedding-events"
            fieldKey="topBarTitle"
            value={headerData?.themeOverrides?.["wedding-events"]?.topBarTitle}
            fallback="Bespoke Celebrations, Destination Weddings & Romantic Experiences"
          />
        </span>
        <InlineText
          as="span"
          sectionKey="themeOverrides.wedding-events"
          fieldKey="topBarSubtitle"
          value={headerData?.themeOverrides?.["wedding-events"]?.topBarSubtitle}
          fallback="Accepting 2026 & 2027 Inquiries"
          className="hidden sm:inline text-rose-700 font-sans text-[10px] uppercase tracking-widest not-italic"
        />
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100">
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
          <div className="md:hidden bg-white border-b border-rose-200 px-4 py-4 space-y-2">
            <div className="pb-2 border-b border-rose-100">
              <span className="text-[10px] uppercase font-serif tracking-widest text-rose-600">Celebration Menu</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href || item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-stone-700 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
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
                  className="block w-full text-center px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-full transition shadow-xs"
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
        defaultSubtitle="Timeless Romance • Flawless Artistry"
        defaultTitle={`Unforgettable Celebrations by ${bizName}`}
        defaultDescription="We curate transcendent wedding experiences, intimate destination soirees, and bespoke celebrations where every exquisite detail is executed with grace."
        defaultButtonText="Explore Celebrations"
      />

      {/* Romantic Highlight Bar */}
      <section className="w-full min-w-0 bg-white border-y border-rose-100 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat1Number"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat1Number}
              fallback="350+"
              className="text-2xl sm:text-3xl font-serif italic text-rose-700"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat1Label"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat1Label}
              fallback="Weddings Curated"
              className="text-stone-500 text-[11px] uppercase tracking-wider mt-1"
            />
          </div>
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat2Number"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat2Number}
              fallback="12+"
              className="text-2xl sm:text-3xl font-serif italic text-rose-700"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat2Label"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat2Label}
              fallback="Global Destinations"
              className="text-stone-500 text-[11px] uppercase tracking-wider mt-1"
            />
          </div>
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat3Number"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat3Number}
              fallback="100%"
              className="text-2xl sm:text-3xl font-serif italic text-rose-700"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat3Label"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat3Label}
              fallback="Bespoke Design"
              className="text-stone-500 text-[11px] uppercase tracking-wider mt-1"
            />
          </div>
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat4Number"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat4Number}
              fallback="Top Rated"
              className="text-2xl sm:text-3xl font-serif italic text-rose-700"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="stat4Label"
              value={headerData?.themeOverrides?.["wedding-events"]?.stat4Label}
              fallback="Bridal Excellence"
              className="text-stone-500 text-[11px] uppercase tracking-wider mt-1"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        business={business}
        themeStyle={aboutTheme}
        themeConfig={aboutTheme}
        defaultBadge="Our Story"
        defaultTitle="We Turn Love Stories Into Lifelong Memories"
        defaultDescription="Founded on the belief that wedding celebrations should be as effortless as they are breathtaking, our studio merges refined editorial aesthetics with seamless event production."
      />

      {/* Wedding Services & Coordination */}
      {services && services.length > 0 && (
        <section id="services" className="scroll-mt-20 w-full min-w-0 border-t border-rose-100 bg-[#FFFDFD] py-16 sm:py-24 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="servicesEyebrow"
                value={headerData?.themeOverrides?.["wedding-events"]?.servicesEyebrow}
                fallback="Our Artistry"
                className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2"
              />
              <InlineText
                as="h2"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="servicesTitle"
                value={headerData?.themeOverrides?.["wedding-events"]?.servicesTitle}
                fallback="Curated Planning & Design Services"
                className="text-2xl sm:text-4xl font-serif italic text-stone-900 tracking-tight"
              />
              <InlineText
                as="p"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="servicesDescription"
                value={headerData?.themeOverrides?.["wedding-events"]?.servicesDescription}
                fallback="From full destination coordination to bespoke floral styling, we transform your dream into reality."
                className="text-stone-500 text-xs sm:text-sm mt-3 font-light"
                multiline={true}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {services.map((service, index) => (
                <OfferingCardRenderer
                  key={service.id || index}
                  item={service}
                  index={index}
                  theme="wedding-events"
                  type="service"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Wedding Packages / Products */}
      {products && products.length > 0 && (
        <section id="products" className="scroll-mt-20 w-full min-w-0 border-t border-rose-100 bg-[#FFF7F7] py-16 sm:py-24 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="productsEyebrow"
                value={headerData?.themeOverrides?.["wedding-events"]?.productsEyebrow}
                fallback="Celebration Collections"
                className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2"
              />
              <InlineText
                as="h2"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="productsTitle"
                value={headerData?.themeOverrides?.["wedding-events"]?.productsTitle}
                fallback="Curated Packages & Bridal Touches"
                className="text-2xl sm:text-4xl font-serif italic text-stone-900 tracking-tight"
              />
              <InlineText
                as="p"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="productsDescription"
                value={headerData?.themeOverrides?.["wedding-events"]?.productsDescription}
                fallback="Carefully composed offerings tailored to your guest count, venue vision, and aesthetic desires."
                className="text-stone-500 text-xs sm:text-sm mt-3 font-light"
                multiline={true}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product, index) => (
                <OfferingCardRenderer
                  key={product.id || index}
                  item={product}
                  index={index}
                  theme="wedding-events"
                  type="product"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Romance Journal Section */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 w-full min-w-0 border-t border-rose-100 bg-[#FFF5F5] px-4 sm:px-8 py-14 text-center">
          <InlineText
            as="p"
            sectionKey="themeOverrides.wedding-events"
            fieldKey="instagramEyebrow"
            value={headerData?.themeOverrides?.["wedding-events"]?.instagramEyebrow}
            fallback="Our Romance Journal"
            className="font-serif italic text-xs uppercase tracking-widest text-rose-600 mb-1"
          />
          <p className="font-serif italic text-base sm:text-xl text-stone-900 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-serif italic text-xs tracking-wider transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["wedding-events"]?.instagramCtaText}
                fallback="View Bridal Instagram Journal"
              />
            </a>
          )}
        </section>
      )}

      {/* Real Weddings Gallery */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 border-t border-rose-100 bg-[#FFFDFD] py-16 sm:py-24 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <InlineText
                as="span"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="photosEyebrow"
                value={headerData?.themeOverrides?.["wedding-events"]?.photosEyebrow}
                fallback="Gallery of Moments"
                className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2"
              />
              <InlineText
                as="h2"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="photosTitle"
                value={headerData?.themeOverrides?.["wedding-events"]?.photosTitle}
                fallback="Real Celebrations & Vignettes"
                className="text-2xl sm:text-3xl font-serif italic text-stone-900 tracking-tight"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url || photo}
                    alt={photo.alt || `Wedding Moment ${i + 1}`}
                    className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cinematic Films / YouTube Showcase */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 border-t border-rose-100 bg-[#FFF9F9] px-4 sm:px-8 py-16 sm:py-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <InlineText
                as="span"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="videosEyebrow"
                value={headerData?.themeOverrides?.["wedding-events"]?.videosEyebrow}
                fallback="Cinematic Love Stories"
                className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2"
              />
              <InlineText
                as="h2"
                sectionKey="themeOverrides.wedding-events"
                fieldKey="videosTitle"
                value={headerData?.themeOverrides?.["wedding-events"]?.videosTitle}
                fallback="Wedding Films & Teasers"
                className="text-2xl sm:text-3xl font-serif italic text-stone-900 tracking-tight"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-2">
                    {vidId ? (
                      <div className="aspect-video rounded-3xl overflow-hidden border border-rose-200 bg-black shadow-md w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Wedding film"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="font-serif italic text-xs text-stone-700 text-center">{video.title}</p>}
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
          className="scroll-mt-24 w-full min-w-0 border-t border-rose-100 bg-[#FFFDFB] px-4 py-20 sm:py-28 text-center text-stone-900 relative overflow-hidden"
          aria-label="Celebrations & Love Notes Review Call to Action"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(244,63,94,0.05),transparent_75%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-3xl rounded-3xl border border-rose-200/90 bg-white/95 p-8 sm:p-14 shadow-[0_16px_50px_rgba(244,63,94,0.06)] backdrop-blur-xs relative">
            <div className="flex items-center justify-center gap-3 mb-4 text-rose-300" aria-hidden="true">
              <span className="w-8 h-px bg-rose-200" />
              <Sparkles size={14} className="text-rose-400" />
              <span className="w-8 h-px bg-rose-200" />
            </div>
            <div>
              <span className="font-serif italic text-xs uppercase tracking-[0.26em] text-rose-700 inline-block mb-3">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Celebrations & Love Notes"
                />
              </span>
            </div>
            <h2 className="font-serif italic text-2xl sm:text-4xl lg:text-5xl font-light text-stone-900 tracking-tight max-w-2xl mx-auto mb-4 leading-tight">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Rate Your Celebration with Us"}
              />
            </h2>
            <p className="font-serif italic text-xs sm:text-sm md:text-base font-light leading-relaxed text-stone-600 max-w-lg mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Crafting unforgettable celebrations is our life's joy. We would be honored by your review on Google."}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-serif italic text-xs sm:text-sm tracking-wide px-9 sm:px-12 py-4 shadow-[0_10px_30px_rgba(244,63,94,0.25)] hover:shadow-[0_14px_36px_rgba(244,63,94,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={15} className="shrink-0 fill-white text-white" aria-hidden="true" />
                  <InlineText
                    as="span"
                    sectionKey="reviewsData"
                    fieldKey="buttonText"
                    value={reviewsData?.buttonText}
                    fallback={reviewCta.buttonText}
                  />
                  <ArrowUpRight size={14} className="shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 text-white font-serif italic text-xs sm:text-sm tracking-wide px-9 sm:px-12 py-4 opacity-50 cursor-not-allowed"
                  >
                    <Star size={15} className="shrink-0 fill-white text-white" aria-hidden="true" />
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

      {/* Contact Section */}
      <ContactSectionRenderer
        footerData={footerData}
        business={business}
        theme="wedding-events"
      />

      {/* Footer */}
      <footer className="w-full min-w-0 bg-stone-950 text-stone-400 text-xs border-t border-stone-800 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-1.5 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3">
              {showLogo && logo && (
                <img src={logo} alt={bizName} className="w-8 h-8 object-contain rounded-full border border-stone-700" />
              )}
              <span className="font-serif italic text-stone-200 text-base">{bizName}</span>
            </div>
            <InlineText
              as="p"
              sectionKey="footerData"
              fieldKey="description"
              value={footerData?.description}
              fallback="Bespoke luxury wedding planning, destination celebrations, and floral artistry."
              className="text-[11px] font-serif italic text-stone-400 max-w-sm"
            />
          </div>
          <p className="text-[11px] text-stone-500 font-serif italic">
            © {new Date().getFullYear()} {bizName}.{" "}
            <InlineText
              as="span"
              sectionKey="themeOverrides.wedding-events"
              fieldKey="footerTagline"
              value={headerData?.themeOverrides?.["wedding-events"]?.footerTagline}
              fallback="Celebrating Love Across Continents."
            />
          </p>
          <div className="flex gap-6 text-[11px]">
            <a href="#services" className="hover:text-stone-200 transition">Services</a>
            <a href="#products" className="hover:text-stone-200 transition">Packages</a>
            <a href="#contact" className="hover:text-stone-200 transition">Consultations</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
