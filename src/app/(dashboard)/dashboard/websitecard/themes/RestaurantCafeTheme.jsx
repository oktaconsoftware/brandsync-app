
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Instagram,
  Star,
  X,
  UtensilsCrossed,
} from "lucide-react";

import { getNavigationItems, getYouTubeVideoId } from "./helpers";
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

const THEME = {
  background: "#F7F6F2",
  surface: "#FFFFFF",
  text: "#20231F",
  muted: "#73766D",
  accent: "#D45D3F",
  accentHover: "#B94A30",
  accentSoft: "#F6E6DF",
  border: "#E6E3DA",
  dark: "#20231F",
  sage: "#66715A",
};

export default function RestaurantCafeTheme({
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
    "Modern Table";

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

  // Modern, clean header design.
  const headerTheme = {
    logoClass:
      "h-8 w-8 shrink-0 rounded-xl border border-[#E6E3DA] bg-white object-contain p-0.5 sm:h-9 sm:w-9",

    bizNameClass:
      "min-w-0 truncate text-sm font-extrabold tracking-[-0.04em] text-[#20231F] sm:text-base lg:text-lg",

    navLinkClass:
      "whitespace-nowrap text-xs font-semibold text-[#73766D] transition-colors duration-200 hover:text-[#D45D3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D45D3F]",

    ctaClass:
      "hidden min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#D45D3F] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition duration-200 hover:bg-[#B94A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D45D3F] focus-visible:ring-offset-2 sm:inline-flex",

    mobileButtonClass:
      "inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl text-[#20231F] transition-colors hover:bg-[#F6E6DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D45D3F] md:hidden",

    pillNavClass:
      "hidden items-center gap-1 rounded-full border border-[#E6E3DA] bg-[#F7F6F2] p-1.5 md:flex lg:gap-2",

    pillLinkClass:
      "whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-semibold text-[#73766D] transition-colors hover:bg-white hover:text-[#D45D3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D45D3F] lg:px-3.5 lg:text-xs",
  };

  // Premium, editorial-style hero.
  const heroTheme = {
    containerClass:
      "mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 md:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24 xl:gap-16 xl:py-28",

    titleClass:
      "mb-4 text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.055em] text-[#20231F] [overflow-wrap:anywhere] sm:mb-5 sm:text-5xl lg:text-6xl xl:text-7xl",

    subtitleClass:
      "mb-4 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D45D3F] sm:text-xs sm:tracking-[0.28em]",

    descClass:
      "mb-6 max-w-xl text-sm leading-7 text-[#73766D] sm:mb-8 sm:text-base sm:leading-8",

    buttonClass:
      "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D45D3F] px-6 py-3.5 text-center text-xs font-bold text-white shadow-[0_8px_25px_rgba(212,93,63,0.20)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#B94A30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D45D3F] focus-visible:ring-offset-2 sm:w-auto sm:px-7 motion-reduce:transform-none motion-reduce:transition-none",

    imageContainerClass:
      "relative aspect-[5/4] w-full overflow-hidden rounded-[1.5rem] border border-[#E6E3DA] bg-[#EEEAE1] shadow-[0_25px_65px_rgba(32,35,31,0.12)] sm:aspect-[16/11] sm:rounded-[2rem] lg:max-h-[38rem]",

    cardClass:
      "w-full min-w-0 space-y-4 rounded-2xl border border-[#E6E3DA] bg-white p-5 shadow-sm sm:space-y-5 sm:rounded-3xl sm:p-8 lg:p-10",

    badgeClass:
      "mb-3 inline-flex max-w-full items-center rounded-full border border-[#E8C3B5] bg-[#F6E6DF] px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#B94A30] sm:text-[10px] sm:tracking-[0.22em]",

    overlayBg: "bg-[#20231F]/75 backdrop-blur-sm",

    overlayTitleClass:
      "mb-4 text-3xl font-extrabold leading-[1.02] tracking-tight text-white [overflow-wrap:anywhere] sm:text-5xl lg:text-6xl",

    overlaySubtitleClass:
      "mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC7B3] sm:text-xs sm:tracking-[0.25em]",

    overlayDescClass:
      "mx-auto mb-6 max-w-2xl text-sm leading-7 text-white/90 sm:mb-8 sm:text-base sm:leading-8",
  };

  const aboutTheme = {
    containerClass:
      "w-full border-t border-[#E6E3DA] bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24",

    titleClass:
      "mb-4 text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-[#20231F] [overflow-wrap:anywhere] sm:mb-5 sm:text-4xl lg:text-5xl",

    descClass:
      "whitespace-pre-line text-sm leading-7 text-[#73766D] sm:text-base sm:leading-8",

    badgeClass:
      "mb-3 inline-flex max-w-full rounded-full border border-[#E6E3DA] bg-[#F7F6F2] px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#D45D3F] sm:text-[10px] sm:tracking-[0.2em]",

    imageContainerClass:
      "group relative aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E6E3DA] bg-[#EEEAE1] shadow-lg sm:aspect-square sm:max-h-[34rem] sm:rounded-3xl",

    cardClass:
      "w-full min-w-0 space-y-4 rounded-2xl border border-[#E6E3DA] bg-[#F7F6F2] p-5 shadow-sm sm:space-y-5 sm:rounded-3xl sm:p-8 lg:p-12",

    bannerOverlayBg: "bg-[#20231F]/70",

    bannerTitleClass:
      "mb-4 text-2xl font-extrabold leading-tight tracking-tight text-white [overflow-wrap:anywhere] sm:text-4xl lg:text-5xl",

    bannerDescClass:
      "mx-auto max-w-2xl whitespace-pre-line text-sm leading-7 text-white/90 sm:text-base sm:leading-8",
  };

  const activeProducts = useMemo(
    () =>
      (Array.isArray(products) ? products : []).filter(
        (item) => item && item.isActive !== false
      ),
    [products]
  );

  const activeServices = useMemo(
    () =>
      (Array.isArray(services) ? services : []).filter(
        (item) => item && item.isActive !== false
      ),
    [services]
  );

  const activePhotos = useMemo(() => {
    const input = Array.isArray(photosData) ? photosData : [];

    return input
      .map((photo) => {
        if (typeof photo === "string") {
          return { url: photo };
        }

        if (photo?.url) {
          return photo;
        }

        if (photo?.image) {
          return { ...photo, url: photo.image };
        }

        return null;
      })
      .filter((photo) => photo?.url)
      .slice(0, 6);
  }, [photosData]);

  const activeVideos = useMemo(
    () =>
      (Array.isArray(videosData) ? videosData : []).filter(
        (video) =>
          video &&
          (video.youtubeUrl || video.url || video.videoId)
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
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const showInstagram =
    instagramData?.enabled !== false &&
    Boolean(instagramData?.username);

  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  return (
    <div
      className="
        relative isolate min-h-screen w-full min-w-0 max-w-full
        overflow-x-clip bg-[#F7F6F2] font-sans text-[#20231F]
        [overflow-wrap:break-word]
        [&_*]:box-border [&_img]:max-w-full
        sm:rounded-2xl sm:border sm:border-[#E6E3DA]
      "
    >
      {/* 1. Sticky responsive header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E6E3DA] bg-white/95 shadow-sm backdrop-blur-xl">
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

        {/* Mobile navigation */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <>
            <button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-40 cursor-default bg-[#20231F]/40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <div
              id="modern-restaurant-navigation"
              className="
                absolute inset-x-0 top-full z-50 border-b
                border-[#E6E3DA] bg-white px-4 pb-5 pt-4
                shadow-[0_22px_50px_rgba(32,35,31,0.15)]
                sm:px-6 md:hidden
              "
            >
              <div className="mb-4 border-b border-[#E6E3DA] pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6E6DF] text-[#D45D3F]">
                    <UtensilsCrossed size={17} aria-hidden="true" />
                  </span>

                  <span className="min-w-0 truncate text-xs font-extrabold text-[#20231F]">
                    {bizName}
                  </span>
                </div>
              </div>

              <nav
                aria-label="Restaurant navigation"
                className="grid grid-cols-1 gap-1.5"
              >
                {navItems.map((item) => (
                  <a
                    key={item.key || item.href || item.label}
                    href={item.href || "#top"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="
                      flex min-h-11 items-center rounded-xl
                      px-3.5 py-3 text-sm font-semibold
                      text-[#464941] transition-colors
                      hover:bg-[#F7F6F2] hover:text-[#D45D3F]
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-[#D45D3F]
                    "
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {headerData.ctaText && (
                <a
                  href={headerData.ctaLink || "#products"}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="
                    mt-4 inline-flex min-h-12 w-full items-center
                    justify-center gap-2 rounded-full bg-[#D45D3F]
                    px-5 py-3 text-center text-sm font-bold
                    text-white shadow-sm transition hover:bg-[#B94A30]
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-[#D45D3F] focus-visible:ring-offset-2
                  "
                >
                  {headerData.ctaText}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </>
        )}
      </header>

      <main id="top" className="w-full min-w-0">
        {/* 2. Hero */}
        <section className="w-full min-w-0 bg-[#F7F6F2]">
          <HeroSectionRenderer
            style={heroData.style}
            heroData={heroData}
            heroImg={heroImg}
            themeStyle={heroTheme}
          />
        </section>

        {/* 3. Story */}
        <section className="w-full min-w-0">
          <AboutSectionRenderer
            style={aboutData.style}
            aboutData={aboutData}
            aboutImg={aboutImg}
            bizName={bizName}
            themeStyle={aboutTheme}
          />
        </section>

        {/* 4. Menu / food products */}
        {activeProducts.length > 0 && (
          <section
            id="products"
            className="
              scroll-mt-24 w-full min-w-0 border-t
              border-[#E6E3DA] bg-[#F7F6F2]
              px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24
            "
          >
            <div className="mx-auto w-full max-w-7xl">
              <SectionHeading
                sectionPrefix="products"
                headerData={headerData}
                eyebrow="Made Fresh, Served With Care"
                title="A Menu Worth Exploring"
                description="Seasonal ingredients, thoughtful preparation, and signature flavors made for sharing."
              />

              <div
                className="
                  mt-8 grid min-w-0 grid-cols-1 items-stretch
                  gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5
                  lg:grid-cols-3 lg:gap-7 xl:gap-8
                "
              >
                {activeProducts.map((item, index) => (
                  <div
                    key={item.id || item.title || index}
                    className="min-w-0"
                  >
                    <OfferingCardRenderer
                      item={item}
                      type="product"
                      theme="restaurant-cafe"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Services / catering */}
        {activeServices.length > 0 && (
          <section
            id="services"
            className="
              scroll-mt-24 w-full min-w-0 border-t
              border-[#E6E3DA] bg-white
              px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24
            "
          >
            <div className="mx-auto w-full max-w-7xl">
              <SectionHeading
                sectionPrefix="services"
                headerData={headerData}
                eyebrow="Beyond The Dining Table"
                title="Made For Your Moments"
                description="From intimate dinners to large celebrations, bring your people together around great food."
              />

              <div
                className="
                  mt-8 grid min-w-0 grid-cols-1 items-stretch
                  gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5
                  lg:grid-cols-3 lg:gap-7
                "
              >
                {activeServices.map((item, index) => (
                  <div
                    key={item.id || item.title || index}
                    className="min-w-0"
                  >
                    <OfferingCardRenderer
                      item={item}
                      type="service"
                      theme="restaurant-cafe"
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
            className="
              scroll-mt-24 w-full min-w-0 border-t
              border-[#E6E3DA] bg-[#EEEFE7]
              px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8
            "
          >
            <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
              <span className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#D45D3F] sm:text-xs">
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.restaurant-cafe"
                  fieldKey="instagramEyebrow"
                  value={headerData?.themeOverrides?.["restaurant-cafe"]?.instagramEyebrow}
                  fallback="From Our Kitchen"
                />
              </span>

              <h2 className="mb-5 max-w-full break-words text-2xl font-extrabold tracking-[-0.04em] text-[#20231F] sm:text-3xl md:text-4xl">
                @{instagramData.username}
              </h2>

              {instagramData.profileUrl && (
                <a
                  href={instagramData.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex min-h-12 max-w-full items-center
                    justify-center gap-2 rounded-full
                    border border-[#D8DCCF] bg-white
                    px-5 py-3 text-center text-sm font-bold
                    text-[#20231F] transition-colors
                    hover:border-[#D45D3F] hover:text-[#D45D3F]
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-[#D45D3F]
                  "
                >
                  <Instagram size={17} aria-hidden="true" />
                  <InlineText
                    as="span"
                    sectionKey="themeOverrides.restaurant-cafe"
                    fieldKey="instagramCtaText"
                    value={headerData?.themeOverrides?.["restaurant-cafe"]?.instagramCtaText}
                    fallback="Follow Our Story"
                  />
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </section>
        )}

        {/* 7. Food and interior photography */}
        {activePhotos.length > 0 && (
          <section
            id="photos"
            className="
              scroll-mt-24 w-full min-w-0 border-t
              border-[#E6E3DA] bg-white
              px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24
            "
          >
            <div className="mx-auto w-full max-w-7xl">
              <SectionHeading
                sectionPrefix="photos"
                headerData={headerData}
                eyebrow="A Visual Taste"
                title="The Details Matter"
                description="A look at our dishes, the atmosphere, and the moments around the table."
              />

              <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
                {activePhotos.map((photo, index) => (
                  <div key={photo.id || photo.url || index} className="w-full flex items-center justify-center">
                    <img
                      src={photo.url}
                      alt={
                        photo.alt ||
                        photo.title ||
                        photo.caption ||
                        `${bizName} photo ${index + 1}`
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

        {/* 8. Kitchen videos */}
        {activeVideos.length > 0 && (
          <section
            id="youtube"
            className="
              scroll-mt-24 w-full min-w-0 border-t
              border-[#E6E3DA] bg-[#F7F6F2]
              px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24
            "
          >
            <div className="mx-auto w-full max-w-7xl">
              <SectionHeading
                sectionPrefix="videos"
                headerData={headerData}
                eyebrow="Behind The Scenes"
                title="Our Kitchen In Motion"
                description="Get to know the craft and creativity that go into every plate."
              />

              <div
                className="
                  mt-8 grid min-w-0 grid-cols-1 gap-5
                  sm:mt-10 sm:gap-6 lg:grid-cols-2 lg:gap-8
                "
              >
                {activeVideos.map((video, index) => {
                  const videoId =
                    video.videoId ||
                    getYouTubeVideoId(
                      video.youtubeUrl || video.url
                    );

                  if (!videoId) return null;

                  return (
                    <figure
                      key={video.id || video.videoId || index}
                      className="min-w-0 space-y-3"
                    >
                      <div
                        className="
                          aspect-video w-full overflow-hidden
                          rounded-xl border border-[#E6E3DA]
                          bg-[#20231F] shadow-sm sm:rounded-2xl
                        "
                      >
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
                          title={
                            video.title ||
                            `${bizName} video ${index + 1}`
                          }
                          className="h-full w-full border-0"
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>

                      {video.title && (
                        <figcaption className="break-words text-sm font-bold text-[#464941] sm:text-base">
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

        {/* 9. Artisan Review CTA Section */}
        {reviewCta.shouldRender && (
          <section
            id="reviews"
            className="scroll-mt-24 w-full min-w-0 border-t border-[#E7E2D6] bg-[#FAF8F5] px-4 py-20 sm:py-26 text-center text-[#1C1917] relative overflow-hidden"
            aria-label="Guest Reviews Call to Action"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(194,65,12,0.06),transparent_75%)]"
              aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-3xl rounded-3xl border border-[#E7E2D6] bg-white/95 p-8 sm:p-14 shadow-[0_16px_50px_rgba(194,65,12,0.07)] backdrop-blur-xs">
              <div>
                <span className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-[#C2410C]/20 bg-[#C2410C]/8 text-[#C2410C] text-xs font-bold uppercase tracking-wider">
                  <InlineText
                    as="span"
                    sectionKey="reviewsData"
                    fieldKey="eyebrow"
                    value={reviewsData?.eyebrow}
                    fallback="Artisan Kitchen & Dining"
                  />
                </span>
              </div>
              <h2 className="font-extrabold text-2xl sm:text-4xl md:text-5xl text-[#1C1917] tracking-tight leading-tight mb-4 max-w-2xl mx-auto">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="heading"
                  value={reviewsData?.heading}
                  fallback={reviewCta.heading || "Loved Your Meal with Us?"}
                />
              </h2>
              <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[#78716C] max-w-lg mx-auto mb-9 font-normal">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="subheading"
                  value={reviewsData?.subheading}
                  fallback={reviewCta.subheading || "Every dish is crafted with heart. Help other food lovers discover our kitchen by rating us on Google."}
                  multiline={true}
                />
              </p>
              <div className="flex flex-col items-center justify-center">
                {reviewCta.hasValidLink ? (
                  <a
                    href={reviewCta.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#C2410C] via-[#D94F04] to-[#EA580C] px-8 sm:px-11 py-4 text-xs sm:text-sm font-bold text-white shadow-[0_10px_25px_rgba(194,65,12,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_14px_32px_rgba(194,65,12,0.4)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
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
                      className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#C2410C] via-[#D94F04] to-[#EA580C] px-8 sm:px-11 py-4 text-xs sm:text-sm font-bold text-white opacity-50 cursor-not-allowed"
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

        {/* 10. Contact */}
        <section
          id="contact"
          className="scroll-mt-24 w-full min-w-0 border-t border-[#E6E3DA]"
        >
          <ContactSectionRenderer
            business={business}
            footerData={footerData}
            theme="restaurant-cafe"
          />
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="w-full min-w-0 bg-[#20231F] px-4 py-10 text-[#F7F6F2] sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-7xl">
          <div
            className="
              grid grid-cols-1 gap-8 text-center
              sm:grid-cols-2 sm:gap-10 sm:text-left
              lg:grid-cols-[1.3fr_1fr] lg:items-start
            "
          >
            <div className="min-w-0">
              <div className="mb-3 flex items-center justify-center gap-2 sm:justify-start">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F2A187]">
                  <UtensilsCrossed size={19} aria-hidden="true" />
                </span>

                <p className="break-words text-base font-extrabold tracking-tight sm:text-lg">
                  {bizName}
                </p>
              </div>

              <InlineText
                as="p"
                sectionKey="footerData"
                fieldKey="description"
                value={footerData.description}
                fallback={footerData.description}
                placeholder="Add restaurant story or footer description..."
                multiline={true}
                className="mx-auto max-w-lg text-sm leading-7 text-white/65 sm:mx-0"
              />

              <p className="mt-4 text-xs font-semibold text-[#F2A187]">
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.restaurant-cafe"
                  fieldKey="footerSlogan"
                  value={headerData?.themeOverrides?.["restaurant-cafe"]?.footerSlogan}
                  fallback="Thoughtful food. Good people. Memorable moments."
                />
              </p>
            </div>

            <address className="min-w-0 space-y-3 not-italic text-sm leading-6 text-white/75">
              {footerData.phone && (
                <p className="break-words">
                  <span className="font-bold text-white">Phone: </span>
                  {footerData.phone}
                </p>
              )}

              {footerData.email && (
                <p className="break-words">
                  <span className="font-bold text-white">Email: </span>
                  {footerData.email}
                </p>
              )}

              {footerData.address && (
                <p className="break-words">
                  <span className="font-bold text-white">Address: </span>
                  {footerData.address}
                </p>
              )}
            </address>
          </div>

          <div
            className="
              mt-8 border-t border-white/10 pt-5
              text-center text-[10px] leading-5 text-white/50
              sm:mt-10 sm:flex sm:items-center sm:justify-between
              sm:gap-4 sm:text-left sm:text-xs
            "
          >
            <p>
              © {new Date().getFullYear()} {bizName}. All rights reserved.
            </p>

            <p className="mt-1 sm:mt-0">
              <InlineText
                as="span"
                sectionKey="themeOverrides.restaurant-cafe"
                fieldKey="footerSignoff"
                value={headerData?.themeOverrides?.["restaurant-cafe"]?.footerSignoff}
                fallback="Made with care, served with love."
              />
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
      themeKey="restaurant-cafe"
      sectionPrefix={sectionPrefix}
      headerData={headerData}
      eyebrow={eyebrow}
      title={title}
      description={description}
      containerClass="mx-auto w-full max-w-3xl text-center"
      eyebrowWrapperClass="inline-block"
      eyebrowClass="inline-flex max-w-full items-center justify-center rounded-full border border-[#E6E3DA] bg-white px-3.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#D45D3F] sm:px-4 sm:text-[10px] sm:tracking-[0.2em]"
      titleClass="mt-4 break-words text-[1.9rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#20231F] sm:mt-5 sm:text-3xl md:text-4xl xl:text-5xl"
      descClass="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#73766D] sm:mt-4 sm:text-base sm:leading-7"
    />
  );
}
