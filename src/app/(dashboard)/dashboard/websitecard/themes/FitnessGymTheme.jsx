import { useState } from "react";
import { Dumbbell, Instagram, Menu, Phone, ShoppingBag, Star, X, Zap, Trophy, Timer, ArrowUpRight } from "lucide-react";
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
 * Theme 8: Fitness & Athletic Club
 * Suitable for: Gyms, crossfit boxes, personal trainers, fitness studios, martial arts centers.
 * Aesthetic: High-energy athletic club, obsidian backdrops, crimson/cobalt accents, bold typography.
 */
export default function FitnessGymTheme({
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

  const bizName = headerData.businessName || business?.businessName || "IronPeak Athletic Club";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-xl shrink-0 border border-slate-800",
    bizNameClass: "min-w-0 font-black text-sm sm:text-base tracking-wider text-white uppercase truncate",
    navLinkClass: "whitespace-nowrap hover:text-rose-500 transition-colors text-xs uppercase font-black tracking-wider text-slate-300",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-black uppercase tracking-wider rounded-xl transition shrink-0 shadow-md whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-[#11131A] border border-slate-800 px-3.5 py-1.5 rounded-xl shadow-md",
    pillLinkClass: "whitespace-nowrap px-3 py-1 text-xs uppercase tracking-wider font-black text-slate-300 hover:text-rose-400 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-5 uppercase",
    subtitleClass: "text-rose-500 font-bold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-slate-800 shadow-2xl aspect-[16/10] max-h-96 w-full",
    cardClass: "bg-[#11131A] border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4",
    badgeClass: "bg-rose-600/15 text-rose-400 border border-rose-500/30 text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-3 font-black",
    overlayBg: "bg-[#090A0F]/85 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-6xl font-black text-white tracking-tight leading-[1.05] mb-5 uppercase",
    overlaySubtitleClass: "text-rose-400 font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#11131A]",
    titleClass: "text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug mb-4 uppercase",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-rose-400 text-[10px] uppercase tracking-widest bg-rose-500/10 px-3.5 py-1 rounded-md border border-rose-500/30 inline-block mb-3 font-black",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-slate-800 shadow-xl aspect-square max-h-96 w-full group",
    cardClass: "bg-[#090A0F] border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-xl space-y-5",
    bannerOverlayBg: "bg-[#090A0F]/85",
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
    <div className="bg-[#090A0F] text-slate-100 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-800 sm:rounded-2xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-800 bg-[#090A0F]/95 backdrop-blur-md sticky top-0 z-30 relative">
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
          <div className="md:hidden absolute top-full inset-x-0 bg-[#11131A] border-b border-slate-800 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="pb-3 border-b border-slate-800">
              <span className="text-[10px] uppercase font-black tracking-widest text-rose-500">Club Schedule</span>
            </div>
            <nav className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-black text-slate-300 hover:text-rose-400 hover:bg-slate-800 text-xs uppercase tracking-wider transition"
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
                  className="block text-center w-full py-3 bg-rose-600 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md"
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

      {/* 3. ABOUT CLUB */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. MEMBERSHIPS & GEAR (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#090A0F]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="fitness-gym"
              sectionPrefix="products"
              headerData={headerData}
              eyebrow="Memberships & Gear"
              title="Club Memberships & Performance Gear"
              description="All-access facilities, olympic weightlifting platforms, cardio zones, and recovery suites."
              containerClass="text-center space-y-2"
              eyebrowClass="text-rose-500 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-rose-600/10 px-4 py-1.5 rounded-full border border-rose-500/30 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase"
              descClass="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="fitness-gym"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. TRAINING PROGRAMS & CLASSES (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#11131A]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="fitness-gym"
              sectionPrefix="services"
              headerData={headerData}
              eyebrow="Coaching & Classes"
              title="Personal Training & Group HIIT"
              description="Custom periodized programming, body composition tracking, and nutrition coaching."
              containerClass="text-center space-y-2"
              eyebrowClass="text-rose-500 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-rose-600/10 px-4 py-1.5 rounded-full border border-rose-500/30 inline-block"
              titleClass="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase"
              descClass="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="fitness-gym"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-8 py-14 border-t border-slate-800 text-center bg-[#151924]">
          <InlineText
            as="p"
            sectionKey="themeOverrides.fitness-gym"
            fieldKey="instagramEyebrow"
            value={headerData?.themeOverrides?.["fitness-gym"]?.instagramEyebrow}
            fallback="#TeamIronPeak"
            className="text-[10px] uppercase tracking-widest font-black text-rose-500 mb-1"
          />
          <p className="text-base sm:text-lg font-bold text-white mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.fitness-gym"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["fitness-gym"]?.instagramCtaText}
                fallback="Open Instagram Feed"
              />
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#0C0F17]">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="fitness-gym"
              sectionPrefix="photos"
              headerData={headerData}
              title="Facility & Athletic Training Gallery"
              titleClass="text-xs uppercase tracking-widest font-black text-rose-500 text-center mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url}
                    alt={photo.alt || `Facility photo ${i + 1}`}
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
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#151924]">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="fitness-gym"
              sectionPrefix="videos"
              headerData={headerData}
              title="Workouts, Form Guides & Masterclasses"
              titleClass="text-xs uppercase tracking-widest font-black text-rose-500 text-center mb-10"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-2">
                    {vidId ? (
                      <div className="aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-black shadow-xl w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Workout video"}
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

      {/* 9. Fitness Gym Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-slate-800 bg-[#08090C] px-4 py-20 sm:py-28 text-center text-white relative overflow-hidden"
          aria-label="Athlete Reviews Call to Action"
        >
          <div className="relative z-10 mx-auto max-w-3xl rounded-2xl border-l-4 border-l-rose-600 border border-slate-800/90 bg-gradient-to-b from-[#151722] to-[#0D0E15] p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            <div>
              <span className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-md border border-rose-500/30 bg-rose-500/15 text-rose-400 font-black text-xs uppercase tracking-widest">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="ATHLETE FEEDBACK"
                />
              </span>
            </div>
            <h2 className="font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter text-white mb-4 leading-none max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "CRUSHED YOUR WORKOUT?"}
              />
            </h2>
            <p className="font-medium text-xs sm:text-sm md:text-base leading-relaxed text-slate-400 max-w-lg mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Fuel our fitness community. Let others know what it feels like to train with us by rating on Google."}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider px-8 sm:px-11 py-4 shadow-[0_10px_30px_rgba(225,29,72,0.4)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090C]"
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
                  <ArrowUpRight size={14} className="shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white font-black text-xs sm:text-sm uppercase tracking-wider px-8 sm:px-11 py-4 opacity-50 cursor-not-allowed"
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

      {/* 10. CONTACT / TRIAL ENROLLMENT */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="fitness-gym"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-[#05060A] border-t border-slate-800 text-slate-300 text-center space-y-4">
        <p className="font-black text-base tracking-wider text-rose-500 uppercase">{bizName}</p>
        <InlineText
          as="p"
          sectionKey="footerData"
          fieldKey="description"
          value={footerData.description}
          fallback="State-of-the-art athletic conditioning and fitness performance club."
          className="text-slate-400 text-xs max-w-md mx-auto"
        />
        <div className="text-xs text-slate-400 space-y-1 pt-1">
          {footerData.phone && <p>📞 Front Desk: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Facility Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-6 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}.{" "}
          <InlineText
            as="span"
            sectionKey="themeOverrides.fitness-gym"
            fieldKey="footerTagline"
            value={headerData?.themeOverrides?.["fitness-gym"]?.footerTagline}
            fallback="Train Hard. Stay Consistent."
          />
        </p>
      </footer>
    </div>
  );
}
