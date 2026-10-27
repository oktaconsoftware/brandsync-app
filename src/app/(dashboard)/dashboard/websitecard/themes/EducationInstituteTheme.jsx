import { useState } from "react";
import { GraduationCap, Instagram, Menu, Phone, ShoppingBag, Star, X, BookOpen, Award, CheckCircle, ShieldCheck, ArrowUpRight } from "lucide-react";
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
 * Theme 9: Education & Institutes
 * Suitable for: Schools, academies, test prep centers, universities, vocational institutes.
 * Aesthetic: Collegiate navy, authoritative typography, structured course curriculum cards, enrollment flow.
 */
export default function EducationInstituteTheme({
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

  const bizName = headerData.businessName || business?.businessName || "St. Jude Academy & Institute";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;
  const reviewCta = useReviewCta({ reviewsData, business, isEditor });

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-blue-900/20",
    bizNameClass: "min-w-0 font-serif text-sm sm:text-base tracking-tight text-blue-950 font-bold truncate",
    navLinkClass: "whitespace-nowrap hover:text-blue-900 transition-colors text-xs font-bold text-slate-700",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl transition shrink-0 shadow-xs whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-700 hover:bg-blue-50 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-blue-50/80 border border-blue-200/80 p-1.5 rounded-xl",
    pillLinkClass: "whitespace-nowrap px-3.5 py-1 rounded-lg text-xs font-bold text-slate-700 hover:text-white hover:bg-blue-900 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "font-serif text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.12] mb-5 font-normal",
    subtitleClass: "text-blue-900 font-sans font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-normal",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-md transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-slate-200 shadow-xl aspect-[16/10] max-h-96 w-full",
    cardClass: "bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-lg space-y-4",
    badgeClass: "bg-blue-50 text-blue-900 border border-blue-200 text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-3",
    overlayBg: "bg-blue-950/80 backdrop-blur-xs",
    overlayTitleClass: "font-serif text-3xl sm:text-5xl text-white tracking-tight leading-[1.12] mb-5 font-normal",
    overlaySubtitleClass: "text-amber-400 font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-normal",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-200 bg-white",
    titleClass: "font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight leading-snug mb-4 font-normal",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "text-blue-900 text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-md border border-blue-200 inline-block mb-3 font-bold",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-slate-200 shadow-md aspect-square max-h-88 w-full group",
    cardClass: "bg-[#F8FAFC] border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xs space-y-4",
    bannerOverlayBg: "bg-blue-950/80",
    bannerTitleClass: "font-serif text-2xl sm:text-4xl text-white leading-tight mb-4 tracking-tight font-normal",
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
              <span className="text-[10px] uppercase font-bold tracking-widest text-blue-900">Academic Portal</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-700 hover:text-blue-900 hover:bg-blue-50 text-xs transition"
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
                  className="block text-center w-full py-2.5 bg-blue-900 text-white font-bold text-xs rounded-xl shadow-xs"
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

      {/* 3. ABOUT INSTITUTE */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. COURSES & CERTIFICATIONS (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-200 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="education-institute"
              sectionPrefix="products"
              headerData={headerData}
              eyebrow="Academic Programs"
              title="Courses & Certification Modules"
              description="Standardized curriculum designed by subject matter experts with certified diplomas."
              containerClass="text-center space-y-2"
              eyebrowClass="text-blue-900 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-md border border-blue-200 inline-block"
              titleClass="font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight font-normal"
              descClass="text-slate-600 text-xs sm:text-sm max-w-lg mx-auto font-normal"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="education-institute"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. MENTORSHIP & ACADEMIC SERVICES (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto space-y-10">
            <ThemeSectionHeading
              themeKey="education-institute"
              sectionPrefix="services"
              headerData={headerData}
              eyebrow="Faculty Support"
              title="Tutoring, Counseling & Career Mentorship"
              description="1-on-1 exam strategy, university admissions guidance, and scholarship reviews."
              containerClass="text-center space-y-2"
              eyebrowClass="text-blue-900 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-md border border-blue-200 inline-block"
              titleClass="font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight font-normal"
              descClass="text-slate-600 text-xs sm:text-sm max-w-lg mx-auto font-normal"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="education-institute"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-14 border-t border-slate-200 text-center bg-blue-50/50">
          <InlineText
            as="p"
            sectionKey="themeOverrides.education-institute"
            fieldKey="instagramEyebrow"
            value={headerData?.themeOverrides?.["education-institute"]?.instagramEyebrow}
            fallback="Campus Life & Updates"
            className="text-[10px] uppercase tracking-widest font-bold text-blue-900 mb-1"
          />
          <p className="text-base sm:text-lg font-bold text-slate-900 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs shadow-xs transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.education-institute"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["education-institute"]?.instagramCtaText}
                fallback="View Campus Journal"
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
              themeKey="education-institute"
              sectionPrefix="photos"
              headerData={headerData}
              title="Classroom & Campus Facilities"
              titleClass="font-serif text-xs uppercase tracking-widest font-bold text-blue-900 text-center mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url}
                    alt={photo.alt || `Campus photo ${i + 1}`}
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
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 px-4 sm:px-8 py-14 sm:py-20 border-t border-slate-200 bg-slate-50/60">
          <div className="max-w-7xl mx-auto">
            <ThemeSectionHeading
              themeKey="education-institute"
              sectionPrefix="videos"
              headerData={headerData}
              title="Lectures, Webinars & Masterclasses"
              titleClass="font-serif text-xs uppercase tracking-widest font-bold text-blue-900 text-center mb-8"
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
                          title={video.title || "Lecture video"}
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

      {/* 9. Education Institute Review CTA Section */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-slate-200 bg-[#F8FAFC] px-4 py-20 sm:py-26 text-center text-slate-900 relative"
          aria-label="Student & Parent Reviews Call to Action"
        >
          <div className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-14 shadow-[0_12px_36px_rgba(30,58,138,0.06)] relative">
            <div className="flex items-center justify-center gap-2 mb-4 text-[#1E3A8A]/70" aria-hidden="true">
              <ShieldCheck size={18} />
            </div>
            <div>
              <span className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full border border-blue-900/15 bg-blue-900/5 text-blue-900 font-serif font-bold text-xs uppercase tracking-wider">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Academic Excellence"
                />
              </span>
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight text-slate-900 mb-4 leading-tight max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Student & Parent Feedback"}
              />
            </h2>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-slate-600 max-w-lg mx-auto mb-9">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "Your educational journey matters. Share your learning and mentoring experience on Google."}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg border border-blue-950 bg-[#1E3A8A] hover:bg-[#162C69] text-white font-medium text-xs sm:text-sm tracking-wide px-8 sm:px-11 py-4 shadow-md transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={15} className="shrink-0 fill-amber-400 text-amber-400" aria-hidden="true" />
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
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg border border-blue-950 bg-[#1E3A8A] text-white font-medium text-xs sm:text-sm tracking-wide px-8 sm:px-11 py-4 opacity-50 cursor-not-allowed"
                  >
                    <Star size={15} className="shrink-0 fill-amber-400 text-amber-400" aria-hidden="true" />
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

      {/* 10. CONTACT / ADMISSIONS */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="education-institute"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-18 bg-[#0B1736] text-slate-200 text-center space-y-3">
        <p className="font-serif text-base font-bold tracking-wider text-white">{bizName}</p>
        <InlineText
          as="p"
          sectionKey="footerData"
          fieldKey="description"
          value={footerData.description}
          fallback="Comprehensive academic courses and vocational training programs."
          className="text-slate-300 text-xs max-w-md mx-auto"
        />
        <div className="text-xs text-slate-300 space-y-1 pt-1 font-normal">
          {footerData.phone && <p>📞 Admissions Office: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Campus Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-400 pt-4 border-t border-slate-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}.{" "}
          <InlineText
            as="span"
            sectionKey="themeOverrides.education-institute"
            fieldKey="footerTagline"
            value={headerData?.themeOverrides?.["education-institute"]?.footerTagline}
            fallback="Educational Authority & Registered Learning Society."
          />
        </p>
      </footer>
    </div>
  );
}
