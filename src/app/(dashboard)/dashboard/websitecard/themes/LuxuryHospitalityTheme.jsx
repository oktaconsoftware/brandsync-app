
"use client";

import { useEffect, useMemo, useState } from "react";
import { Instagram, Star, X, ArrowUpRight } from "lucide-react";

import { getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";
import useReviewCta from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";
import InlineText from "../components/InlineText";
import ThemeSectionHeading from "./ThemeSectionHeading";

export default function LuxuryHospitalityTheme({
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

  const bizName =
    headerData.businessName ||
    business?.businessName ||
    "Grand Sanctuary Resort";

  const heroImg =
    heroData.image ||
    heroData.imageUrl ||
    business?.coverImage ||
    business?.bannerUrl ||
    business?.logoUrl;

  const aboutImg =
    aboutData.imageUrl ||
    aboutData.image ||
    business?.coverImage ||
    business?.logoUrl;

  const headerTheme = {
    logoClass:
      "h-8 w-8 shrink-0 rounded-md border border-[#C5A880]/30 object-contain sm:h-9 sm:w-9 lg:h-10 lg:w-10",
    bizNameClass:
      "min-w-0 truncate font-serif text-xs uppercase tracking-[0.12em] text-[#FDFBF7] sm:text-sm sm:tracking-[0.16em] lg:text-base",
    navLinkClass:
      "whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] text-slate-300 transition-colors duration-200 hover:text-[#C5A880] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] sm:text-[11px] sm:tracking-[0.14em]",
    ctaClass:
      "hidden md:inline-flex min-h-10 shrink-0 items-center justify-center truncate whitespace-nowrap rounded-lg bg-gradient-to-r from-[#C5A880] to-[#b39369] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-950 shadow-md transition duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121318] lg:px-5 lg:text-xs motion-reduce:transition-none",
    mobileButtonClass:
      "inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl p-2 text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] md:hidden sm:min-h-11 sm:min-w-11 motion-reduce:transition-none",
    pillNavClass:
      "hidden items-center gap-1 rounded-full border border-[#C5A880]/25 bg-[#141418]/90 px-2 py-1.5 shadow-lg md:flex lg:gap-2 lg:px-3",
    pillLinkClass:
      "whitespace-nowrap rounded-full px-2.5 py-2 text-[9px] font-medium uppercase tracking-[0.1em] text-slate-300 transition-colors hover:bg-[#C5A880] hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] lg:px-3 lg:text-[10px]",
  };

  const heroTheme = {
    containerClass:
      "mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 md:py-20 lg:px-8 lg:py-24 xl:py-28",
    titleClass:
      "mb-4 font-serif text-[2.15rem] font-normal leading-[1.08] sm:leading-[1.04] tracking-[-0.035em] text-[#FDFBF7] break-words sm:mb-5 sm:text-4xl md:text-5xl xl:text-6xl",
    subtitleClass:
      "mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A880] sm:text-xs sm:tracking-[0.28em] lg:text-sm",
    descClass:
      "mb-6 max-w-xl text-[13px] font-light leading-6 text-slate-300 sm:mb-8 sm:text-base sm:leading-8",
    buttonClass:
      "inline-flex min-h-12 w-full max-w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#D7BD91] via-[#C5A880] to-[#AD8A5E] px-5 py-3.5 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17130e] shadow-[0_10px_35px_rgba(197,168,128,0.14)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0d10] sm:w-auto sm:px-7 sm:text-xs sm:tracking-[0.16em] motion-reduce:transform-none motion-reduce:transition-none",
    imageContainerClass:
      "relative aspect-[5/4] w-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#141418] shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:aspect-[16/10] sm:rounded-[1.75rem] lg:max-h-[36rem]",
    cardClass:
      "w-full min-w-0 space-y-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#19191c] to-[#111114] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.2)] sm:space-y-5 sm:rounded-3xl sm:p-7 lg:p-9",
    badgeClass:
      "mb-3 inline-flex max-w-full items-center rounded-full border border-[#C5A880]/30 bg-[#C5A880]/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-[#C5A880] sm:px-4 sm:text-[10px] sm:tracking-[0.22em]",
    overlayBg: "bg-[#0c0d10]/85 backdrop-blur-sm",
    overlayTitleClass:
      "mb-4 font-serif text-3xl font-normal leading-tight tracking-tight text-white break-words sm:text-4xl md:text-5xl xl:text-6xl",
    overlaySubtitleClass:
      "mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A880] sm:text-xs sm:tracking-[0.28em]",
    overlayDescClass:
      "mx-auto mb-6 max-w-2xl text-sm font-light leading-7 text-slate-200 sm:mb-8 sm:text-base sm:leading-8",
  };

  const aboutTheme = {
    containerClass:
      "w-full border-t border-[#C5A880]/20 bg-[#101014] px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24",
    
    titleClass:
      "mb-4 font-serif text-[1.8rem] font-normal leading-[1.08] tracking-[-0.025em] text-[#FDFBF7] break-words sm:mb-5 sm:text-3xl md:text-4xl xl:text-5xl",
    descClass:
      "whitespace-pre-line text-sm font-light leading-7 text-slate-300 sm:text-base sm:leading-8",
    badgeClass:
      "mb-3 inline-flex max-w-full rounded-full border border-[#C5A880]/30 bg-[#C5A880]/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-[#C5A880] sm:px-3.5 sm:text-[10px] sm:tracking-[0.22em]",
    imageContainerClass:
      "group relative aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C5A880]/25 bg-[#141418] shadow-xl sm:aspect-square sm:max-h-[34rem]",
    cardClass:
      "w-full min-w-0 space-y-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#19191c] to-[#111114] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.2)] sm:space-y-5 sm:rounded-3xl sm:p-8 lg:p-12",
    bannerOverlayBg: "bg-[#0c0d10]/80",
    bannerTitleClass:
      "mb-4 font-serif text-2xl font-normal leading-tight tracking-tight text-[#FDFBF7] break-words sm:text-3xl md:text-4xl xl:text-5xl",
    bannerDescClass:
      "mx-auto max-w-2xl whitespace-pre-line text-sm font-light leading-7 text-slate-300 sm:text-base sm:leading-8",
  };

  const activeServices = useMemo(
    () =>
      (Array.isArray(services) ? services : []).filter(
        (item) => item && item.isActive !== false
      ),
    [services]
  );

  const activeProducts = useMemo(
    () =>
      (Array.isArray(products) ? products : []).filter(
        (item) => item && item.isActive !== false
      ),
    [products]
  );

  const activePhotos = useMemo(() => {
    const input = Array.isArray(photosData) ? photosData : [];

    return input
      .map((photo) => {
        if (typeof photo === "string") return { url: photo };
        if (photo?.url) return photo;
        if (photo?.image) return { ...photo, url: photo.image };
        return null;
      })
      .filter((photo) => photo?.url)
      .slice(0, 6);
  }, [photosData]);

  const activeVideos = useMemo(
    () =>
      (Array.isArray(videosData) ? videosData : []).filter(
        (video) =>
          video && (video.youtubeUrl || video.url || video.videoId)
      ),
    [videosData]
  );

  const navItems = useMemo(
    () =>
      getNavigationItems({
        headerData,
        activeServices,
        activeProducts,
        instagramData,
        activePhotos,
        activeVideos,
        reviewsData,
      }) || [],
    [
      headerData,
      activeServices,
      activeProducts,
      instagramData,
      activePhotos,
      activeVideos,
      reviewsData,
    ]
  );

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const showInstagram =
    instagramData?.enabled !== false &&
    Boolean(instagramData?.username);

  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  return (
    <div
      className="relative isolate min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-[#0c0d10] font-sans text-sm text-[#FDFBF7] shadow-2xl [overflow-wrap:break-word] sm:border sm:border-[#C5A880]/20 sm:rounded-2xl [&_*]:box-border [&_img]:max-w-full"
      style={{ colorScheme: "dark" }}
    >
      {/* 1. Responsive sticky header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#C5A880]/20 bg-[#121318]/95 shadow-lg shadow-black/10 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-7xl px-3.5 sm:px-6 lg:px-8 relative z-50">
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

        {/* Mobile navigation drawer */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-40 cursor-default bg-black/60 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <div
              id="luxury-mobile-navigation"
              className="absolute inset-x-0 top-full z-50 border-b border-[#C5A880]/30 bg-[#141418]/[0.98] px-4 pb-5 pt-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6 md:hidden"
            >
              <div className="mb-3 border-b border-[#C5A880]/20 pb-3">
                <span className="min-w-0 truncate pr-3 font-serif text-[10px] uppercase tracking-[0.2em] text-[#C5A880] sm:text-xs">
                  {bizName}
                </span>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="grid grid-cols-1 gap-1.5"
              >
                {navItems.map((item) => (
                  <a
                    key={item.key || item.href || item.label}
                    href={item.href || "#top"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-lg px-3 py-2.5 font-serif text-xs uppercase tracking-[0.12em] text-slate-200 transition-colors hover:bg-[#C5A880]/10 hover:text-[#C5A880] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] sm:text-sm"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {headerData.ctaText && (
                <div className="mt-4 border-t border-[#C5A880]/20 pt-3">
                  <a
                    href={headerData.ctaLink || "#contact"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#C5A880] to-[#b39369] px-4 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.12em] text-slate-950 shadow-md transition duration-200 hover:brightness-110"
                  >
                    {headerData.ctaText}
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </header>

      <main id="top" className="w-full min-w-0">
        {/* 2. Hero */}
        <section className="w-full min-w-0 bg-[#0c0d10]">
          <HeroSectionRenderer
            style={heroData.style}
            heroData={heroData}
            heroImg={heroImg}
            business={business}
            themeStyle={heroTheme}
            themeConfig={heroTheme}
            defaultSubtitle="Sanctuary of Refinement"
            defaultTitle={`Welcome to ${bizName}`}
            defaultDescription="Experience timeless grandeur, bespoke hospitality, and serene architectural elegance in an unforgettable sanctuary."
            defaultButtonText="Reserve Your Stay"
          />
        </section>

        {/* 3. About */}
        <section className="w-full min-w-0">
          <AboutSectionRenderer
            style={aboutData.style}
            aboutData={aboutData}
            aboutImg={aboutImg}
            bizName={bizName}
            themeStyle={aboutTheme}
          />
        </section>

        {/* 4. Suites, rooms, packages, or products */}
        {activeProducts.length > 0 && (
          <section
            id="products"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20 bg-[#0c0d10] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
          >
            <div className="mx-auto w-full max-w-7xl space-y-8 sm:space-y-10 lg:space-y-12">
              <SectionHeading
                sectionPrefix="products"
                headerData={headerData}
                eyebrow="Exclusive Accommodations"
                title="Suites & Private Villas"
                description="Discover thoughtfully designed stays, private retreats, and memorable experiences tailored to you."
              />

              <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
                {activeProducts.map((item, index) => (
                  <div
                    key={item.id || item.title || index}
                    className="min-w-0"
                  >
                    <OfferingCardRenderer
                      item={item}
                      type="product"
                      theme="hospitality-luxury"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Services and experiences */}
        {activeServices.length > 0 && (
          <section
            id="services"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20 bg-[#101014] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
          >
            <div className="mx-auto w-full max-w-7xl space-y-8 sm:space-y-10 lg:space-y-12">
              <SectionHeading
                sectionPrefix="services"
                headerData={headerData}
                eyebrow="Curated Amenities"
                title="Experiences & Concierge"
                description="Explore the thoughtful details, signature amenities, and personalized services that make every stay exceptional."
              />

              <div className="grid min-w-0 grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7">
                {activeServices.map((item, index) => (
                  <div
                    key={item.id || item.title || index}
                    className="min-w-0"
                  >
                    <OfferingCardRenderer
                      item={item}
                      type="service"
                      theme="hospitality-luxury"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. Instagram */}
        {showInstagram && (
          <section
            id="instagram"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20 bg-[#0e0f13] px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8"
          >
            <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
              <span className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#C5A880] sm:text-xs sm:tracking-[0.25em]">
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.hospitality-luxury"
                  fieldKey="instagramEyebrow"
                  value={headerData?.themeOverrides?.["hospitality-luxury"]?.instagramEyebrow}
                  fallback="Moments of Tranquility"
                />
              </span>

              <h2 className="mb-5 max-w-full break-words font-serif text-xl font-normal text-slate-100 sm:text-2xl md:text-3xl">
                @{instagramData.username}
              </h2>

              {instagramData.profileUrl && (
                <a
                  href={instagramData.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-lg border border-[#C5A880]/40 px-5 py-3 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-[#C5A880] transition-colors hover:bg-[#C5A880] hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] sm:px-6 sm:text-xs sm:tracking-[0.16em]"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <InlineText
                    as="span"
                    sectionKey="themeOverrides.hospitality-luxury"
                    fieldKey="instagramCtaText"
                    value={headerData?.themeOverrides?.["hospitality-luxury"]?.instagramCtaText}
                    fallback="View Instagram Profile"
                  />
                </a>
              )}
            </div>
          </section>
        )}

        {/* 7. Property photo gallery */}
        {activePhotos.length > 0 && (
          <section
            id="photos"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20 bg-[#0c0d10] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
          >
            <div className="mx-auto w-full max-w-7xl">
              <div className="mb-7 sm:mb-10">
                <SectionHeading
                  sectionPrefix="photos"
                  headerData={headerData}
                  eyebrow="A Visual Narrative"
                  title="Property Gallery"
                  description="A closer look at the spaces, details, and moments that define your stay."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
                {activePhotos.map((photo, index) => (
                  <div
                    key={photo.id || photo.url || index}
                    className="w-full flex items-center justify-center"
                  >
                    <img
                      src={photo.url}
                      alt={
                        photo.alt ||
                        photo.title ||
                        photo.caption ||
                        `${bizName} property photo ${index + 1}`
                      }
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 8. Resort videos */}
        {activeVideos.length > 0 && (
          <section
            id="youtube"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20 bg-[#101014] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
          >
            <div className="mx-auto w-full max-w-7xl">
              <div className="mb-7 sm:mb-10">
                <SectionHeading
                  sectionPrefix="videos"
                  headerData={headerData}
                  eyebrow="Cinematic Glimpse"
                  title="See the Experience"
                  description="Explore the destination through moving images and stories."
                />
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
                {activeVideos.map((video, index) => {
                  const videoId =
                    video.videoId ||
                    getYouTubeVideoId(video.youtubeUrl || video.url);

                  if (!videoId) return null;

                  return (
                    <figure
                      key={video.id || video.videoId || index}
                      className="min-w-0 space-y-3"
                    >
                      <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#C5A880]/25 bg-black shadow-xl sm:rounded-2xl">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
                          title={video.title || `${bizName} video ${index + 1}`}
                          className="h-full w-full border-0"
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>

                      {video.title && (
                        <figcaption className="break-words font-serif text-sm text-slate-200 sm:text-base">
                          {video.title}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 9. Guest Review CTA Section */}
        {reviewCta.shouldRender && (
          <section
            id="reviews"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20 bg-[#0c0d10] px-4 py-20 sm:py-28 text-center text-[#FDFBF7] relative overflow-hidden"
            aria-label="Guest Reviews Call to Action"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(197,168,128,0.14),transparent_75%)]"
              aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-[#C5A880]/30 bg-gradient-to-b from-[#14151C]/90 via-[#101117]/95 to-[#0b0c10]/98 p-8 sm:p-14 lg:p-16 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
              <div className="flex items-center justify-center gap-3 mb-6" aria-hidden="true">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A880]/50" />
                <span className="w-1.5 h-1.5 rotate-45 border border-[#C5A880] bg-[#C5A880]/30" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A880]/50" />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full border border-[#C5A880]/30 bg-[#C5A880]/10 text-[#C5A880] font-serif text-[10px] sm:text-xs uppercase tracking-[0.28em]">
                  <InlineText
                    as="span"
                    sectionKey="reviewsData"
                    fieldKey="eyebrow"
                    value={reviewsData?.eyebrow}
                    fallback="Guest Recognition"
                  />
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#FDFBF7] tracking-tight mb-4 max-w-2xl mx-auto">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="heading"
                  value={reviewsData?.heading}
                  fallback={reviewCta.heading || "Share Your Grand Experience"}
                />
              </h2>
              <p className="font-serif font-light text-xs sm:text-sm md:text-base leading-relaxed text-slate-300/85 max-w-xl mx-auto mb-9">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="subheading"
                  value={reviewsData?.subheading}
                  fallback={reviewCta.subheading || "Your impressions enrich our heritage of hospitality. We invite you to rate your stay on Google."}
                  multiline={true}
                />
              </p>
              <div className="flex flex-col items-center justify-center">
                {reviewCta.hasValidLink ? (
                  <a
                    href={reviewCta.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg border border-[#F0DCB6]/40 bg-gradient-to-r from-[#DFCA9F] via-[#C5A880] to-[#AD895C] px-8 sm:px-10 py-4 text-xs font-serif font-bold uppercase tracking-[0.2em] text-slate-950 shadow-[0_12px_35px_rgba(197,168,128,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(197,168,128,0.42)] hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0d10]"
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
                      className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg border border-[#F0DCB6]/40 bg-gradient-to-r from-[#DFCA9F] via-[#C5A880] to-[#AD895C] px-8 sm:px-10 py-4 text-xs font-serif font-bold uppercase tracking-[0.2em] text-slate-950 opacity-50 cursor-not-allowed"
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

        {/* 10. Contact and concierge */}
        <section
          className="scroll-mt-24 w-full min-w-0 border-t border-[#C5A880]/20"
        >
          <ContactSectionRenderer
            business={business}
            footerData={footerData}
            theme="hospitality-luxury"
          />
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="w-full min-w-0 border-t border-[#C5A880]/20 bg-[#090a0d] px-4 py-10 text-center text-slate-300 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-4xl space-y-4 sm:space-y-5">
          <p className="break-words font-serif text-base uppercase tracking-[0.16em] text-[#C5A880] sm:text-lg sm:tracking-[0.22em]">
            {bizName}
          </p>

          <InlineText
            as="p"
            sectionKey="footerData"
            fieldKey="description"
            value={footerData.description}
            fallback={footerData.description}
            placeholder="Add footer description..."
            multiline={true}
            className="mx-auto max-w-2xl text-sm font-light leading-6 text-slate-400 sm:text-base sm:leading-7"
          />

          {(footerData.phone || footerData.email || footerData.address) && (
            <address className="space-y-2 not-italic text-sm font-light leading-6 text-slate-400 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2 sm:space-y-0">
              {footerData.phone && (
                <p className="break-words">Concierge: {footerData.phone}</p>
              )}

              {footerData.email && (
                <p className="break-words">Reservations: {footerData.email}</p>
              )}

              {footerData.address && (
                <p className="break-words">{footerData.address}</p>
              )}
            </address>
          )}

          <div className="border-t border-white/10 pt-5 sm:pt-6">
            <p className="text-[10px] leading-5 text-slate-500 sm:text-xs">
              © {new Date().getFullYear()} {bizName}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, sectionPrefix = "section", headerData = {} }) {
  return (
    <ThemeSectionHeading
      themeKey="hospitality-luxury"
      sectionPrefix={sectionPrefix}
      headerData={headerData}
      eyebrow={eyebrow}
      title={title}
      description={description}
      containerClass="mx-auto w-full max-w-3xl text-center"
      eyebrowWrapperClass="inline-block"
      eyebrowClass="inline-flex max-w-full items-center justify-center rounded-full border border-[#C5A880]/30 bg-[#C5A880]/[0.08] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[#D8BD91] shadow-sm sm:px-4 sm:text-[10px] sm:tracking-[0.22em]"
      titleClass="mt-4 break-words font-serif text-[1.8rem] font-normal leading-[1.08] tracking-[-0.025em] text-[#FDFBF7] sm:mt-5 sm:text-3xl md:text-4xl xl:text-5xl"
      descClass="mx-auto mt-3 max-w-2xl text-sm font-light leading-6 text-slate-400 sm:mt-4 sm:text-base sm:leading-7"
    />
  );
}
