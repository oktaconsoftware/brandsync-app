import { useState } from "react";
import { Briefcase, ShieldCheck, Instagram, Menu, Phone, ShoppingBag, Star, X, Building2, CheckCircle2, TrendingUp, Award, ArrowUpRight } from "lucide-react";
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
 * Theme 11: Professional Services
 * Suitable for: Consultants, legal practices, accounting firms, executive advisory, corporate agencies.
 * Aesthetic: Classic corporate boardroom elegance, deep navy & platinum slate, authoritative typography.
 */
export default function ProfessionalServicesTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Vanguard Advisory Partners";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-slate-700/60 shadow-xs",
    bizNameClass: "min-w-0 font-serif font-bold text-sm sm:text-base tracking-tight text-slate-100 truncate",
    navLinkClass: "whitespace-nowrap hover:text-blue-400 transition text-xs font-semibold text-slate-300",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition shrink-0 shadow-xs whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-300 hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/80 p-1.5 rounded-lg shadow-inner",
    pillLinkClass: "whitespace-nowrap px-3.5 py-1 rounded-md text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-700 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-slate-900 tracking-tight leading-[1.12] mb-4",
    subtitleClass: "text-blue-700 font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl font-normal",
    buttonClass: "inline-flex items-center justify-center px-7 py-3.5 bg-slate-900 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-md transition",
    imageContainerClass: "rounded-2xl overflow-hidden border border-slate-300 shadow-xl aspect-[4/3] max-h-96 w-full",
    cardClass: "bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-lg space-y-4",
    badgeClass: "bg-slate-100 text-slate-800 text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-md inline-block mb-3 border border-slate-200",
    overlayBg: "bg-slate-950/80 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12] mb-4",
    overlaySubtitleClass: "text-blue-400 font-bold text-xs uppercase tracking-widest mb-3",
    overlayDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl mx-auto font-normal",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-200 bg-slate-50",
    titleClass: "text-2xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight leading-snug mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "text-blue-800 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-blue-50 px-3.5 py-1.5 rounded-md border border-blue-200 inline-block mb-3",
    imageContainerClass: "relative rounded-2xl overflow-hidden border border-slate-300 shadow-md aspect-square max-h-88 w-full group",
    cardClass: "bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-xs space-y-4",
    bannerOverlayBg: "bg-slate-950/80",
    bannerTitleClass: "text-2xl sm:text-4xl font-serif font-bold text-white leading-tight mb-3 tracking-tight",
    bannerDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-normal",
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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-900 selection:text-white">
      {/* Top Advisory Bar */}
      <div className="bg-slate-950 text-slate-300 text-[11px] py-2 px-4 sm:px-8 border-b border-slate-800 flex justify-between items-center tracking-wide">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          <InlineText
            as="span"
            sectionKey="themeOverrides.professional-services"
            fieldKey="topBarTitle"
            value={headerData?.themeOverrides?.["professional-services"]?.topBarTitle}
            fallback="Fiduciary Governance & Strategic Advisory Practice"
          />
        </span>
        <InlineText
          as="span"
          sectionKey="themeOverrides.professional-services"
          fieldKey="topBarSubtitle"
          value={headerData?.themeOverrides?.["professional-services"]?.topBarSubtitle}
          fallback="Strict Client Confidentiality"
          className="hidden sm:inline font-mono text-[10px] text-slate-400"
        />
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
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
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-2">
            <div className="pb-2 border-b border-slate-800">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Navigation</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href || item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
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
                  className="block w-full text-center px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg shadow-xs transition"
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
        defaultSubtitle="Strategic Advisory • Institutional Execution"
        defaultTitle={`High-Stakes Advisory for ${bizName}`}
        defaultDescription="We partner with enterprise leaders, family offices, and emerging growth organizations to resolve complex commercial, legal, and operational challenges."
        defaultButtonText="Engage Our Practice"
      />

      {/* Trust & Practice Stats Bar */}
      <section className="w-full min-w-0 bg-white border-y border-slate-200 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat1Number"
              value={headerData?.themeOverrides?.["professional-services"]?.stat1Number}
              fallback="$2.4B+"
              className="text-2xl sm:text-3xl font-serif font-bold text-slate-900"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat1Label"
              value={headerData?.themeOverrides?.["professional-services"]?.stat1Label}
              fallback="Transaction Value Advised"
              className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1"
            />
          </div>
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat2Number"
              value={headerData?.themeOverrides?.["professional-services"]?.stat2Number}
              fallback="99.4%"
              className="text-2xl sm:text-3xl font-serif font-bold text-slate-900"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat2Label"
              value={headerData?.themeOverrides?.["professional-services"]?.stat2Label}
              fallback="Retainer Renewal Rate"
              className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1"
            />
          </div>
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat3Number"
              value={headerData?.themeOverrides?.["professional-services"]?.stat3Number}
              fallback="28+ Yrs"
              className="text-2xl sm:text-3xl font-serif font-bold text-slate-900"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat3Label"
              value={headerData?.themeOverrides?.["professional-services"]?.stat3Label}
              fallback="Senior Advisory Leadership"
              className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1"
            />
          </div>
          <div>
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat4Number"
              value={headerData?.themeOverrides?.["professional-services"]?.stat4Number}
              fallback="Global"
              className="text-2xl sm:text-3xl font-serif font-bold text-slate-900"
            />
            <InlineText
              as="p"
              sectionKey="themeOverrides.professional-services"
              fieldKey="stat4Label"
              value={headerData?.themeOverrides?.["professional-services"]?.stat4Label}
              fallback="Cross-Border Reach"
              className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1"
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
        defaultBadge="Institutional Pedigree"
        defaultTitle="Uncompromising Rigor & Strategic Clarity"
        defaultDescription="Our partners combine decades of tier-one professional experience across law, finance, and corporate strategy. We provide the disciplined insights required to safeguard enterprise assets and capitalize on strategic opportunities."
      />

      {/* Practice Areas / Services */}
      {services && services.length > 0 && (
        <section id="services" className="scroll-mt-20 w-full min-w-0 border-t border-slate-200 bg-white py-16 sm:py-24 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 border-b border-slate-200 pb-6">
              <div>
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.professional-services"
                  fieldKey="servicesEyebrow"
                  value={headerData?.themeOverrides?.["professional-services"]?.servicesEyebrow}
                  fallback="Practice Disciplines"
                  className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-2"
                />
                <InlineText
                  as="h2"
                  sectionKey="themeOverrides.professional-services"
                  fieldKey="servicesTitle"
                  value={headerData?.themeOverrides?.["professional-services"]?.servicesTitle}
                  fallback="Structured Advisory Engagements"
                  className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight"
                />
              </div>
              <InlineText
                as="p"
                sectionKey="themeOverrides.professional-services"
                fieldKey="servicesDescription"
                value={headerData?.themeOverrides?.["professional-services"]?.servicesDescription}
                fallback="Rigorous, partner-led counsel tailored to regulatory demands and strategic value creation."
                className="text-slate-500 text-xs sm:text-sm max-w-md"
                multiline={true}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {services.map((service, index) => (
                <OfferingCardRenderer
                  key={service.id || index}
                  item={service}
                  index={index}
                  theme="professional-services"
                  type="service"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Retainer Packages / Products */}
      {products && products.length > 0 && (
        <section id="products" className="scroll-mt-20 w-full min-w-0 border-t border-slate-800 py-16 sm:py-24 px-4 sm:px-8 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 border-b border-slate-800 pb-6">
              <div>
                <InlineText
                  as="span"
                  sectionKey="themeOverrides.professional-services"
                  fieldKey="productsEyebrow"
                  value={headerData?.themeOverrides?.["professional-services"]?.productsEyebrow}
                  fallback="Advisory Solutions"
                  className="text-blue-400 font-bold text-xs uppercase tracking-widest block mb-2"
                />
                <InlineText
                  as="h2"
                  sectionKey="themeOverrides.professional-services"
                  fieldKey="productsTitle"
                  value={headerData?.themeOverrides?.["professional-services"]?.productsTitle}
                  fallback="Fixed Retainers & Engagements"
                  className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight"
                />
              </div>
              <InlineText
                as="p"
                sectionKey="themeOverrides.professional-services"
                fieldKey="productsDescription"
                value={headerData?.themeOverrides?.["professional-services"]?.productsDescription}
                fallback="Transparent scope definitions, deliverables, and commercial frameworks."
                className="text-slate-400 text-xs sm:text-sm max-w-md"
                multiline={true}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product, index) => (
                <OfferingCardRenderer
                  key={product.id || index}
                  item={product}
                  index={index}
                  theme="professional-services"
                  type="product"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Section */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 w-full min-w-0 border-t border-slate-200 bg-slate-100/70 px-4 sm:px-8 py-14 text-center">
          <InlineText
            as="p"
            sectionKey="themeOverrides.professional-services"
            fieldKey="instagramEyebrow"
            value={headerData?.themeOverrides?.["professional-services"]?.instagramEyebrow}
            fallback="Corporate Insights"
            className="text-[10px] uppercase tracking-widest font-bold text-blue-700 mb-1"
          />
          <p className="font-serif text-base sm:text-lg font-bold text-slate-900 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-700 text-white font-semibold text-xs tracking-wider transition"
            >
              <Instagram size={14} />
              <InlineText
                as="span"
                sectionKey="themeOverrides.professional-services"
                fieldKey="instagramCtaText"
                value={headerData?.themeOverrides?.["professional-services"]?.instagramCtaText}
                fallback="View Corporate Journal"
              />
            </a>
          )}
        </section>
      )}

      {/* Photos / Engagements Gallery */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 border-t border-slate-200 bg-white py-16 sm:py-24 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 text-center">
              <InlineText
                as="span"
                sectionKey="themeOverrides.professional-services"
                fieldKey="photosEyebrow"
                value={headerData?.themeOverrides?.["professional-services"]?.photosEyebrow}
                fallback="Practice Insights"
                className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-2"
              />
              <InlineText
                as="h2"
                sectionKey="themeOverrides.professional-services"
                fieldKey="photosTitle"
                value={headerData?.themeOverrides?.["professional-services"]?.photosTitle}
                fallback="Executive Briefings & Summits"
                className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 items-center justify-items-center">
              {activePhotos.map((photo, i) => (
                <div key={photo.id || photo.url || i} className="w-full flex items-center justify-center">
                  <img
                    src={photo.url || photo}
                    alt={photo.alt || `Briefing ${i + 1}`}
                    className="w-full h-auto max-h-[320px] sm:max-h-[380px] object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* YouTube / Media Showcase */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 border-t border-slate-200 bg-slate-50 px-4 sm:px-8 py-16 sm:py-24">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 text-center">
              <InlineText
                as="span"
                sectionKey="themeOverrides.professional-services"
                fieldKey="videosEyebrow"
                value={headerData?.themeOverrides?.["professional-services"]?.videosEyebrow}
                fallback="Executive Media"
                className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-2"
              />
              <InlineText
                as="h2"
                sectionKey="themeOverrides.professional-services"
                fieldKey="videosTitle"
                value={headerData?.themeOverrides?.["professional-services"]?.videosTitle}
                fallback="Keynotes & Briefings"
                className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-2">
                    {vidId ? (
                      <div className="aspect-video rounded-xl overflow-hidden border border-slate-300 bg-black shadow-md w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Advisory video"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="text-xs font-semibold text-slate-700 font-serif">{video.title}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Client Review CTA */}
      {reviewCta.shouldRender && (
        <section
          id="reviews"
          className="scroll-mt-24 w-full min-w-0 border-t border-slate-200 bg-[#F8FAFC] px-4 py-20 sm:py-26 text-center text-slate-900 relative"
          aria-label="Client Advisory Reviews Call to Action"
        >
          <div className="relative z-10 mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 sm:p-14 shadow-sm relative">
            <div className="w-16 h-0.5 bg-slate-200 mx-auto mb-6" aria-hidden="true" />
            <div>
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 inline-block mb-3">
                <InlineText
                  as="span"
                  sectionKey="reviewsData"
                  fieldKey="eyebrow"
                  value={reviewsData?.eyebrow}
                  fallback="Client Advisory & Credibility"
                />
              </span>
            </div>
            <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl tracking-tight text-slate-900 mb-4 leading-tight max-w-2xl mx-auto">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="heading"
                value={reviewsData?.heading}
                fallback={reviewCta.heading || "Rate Our Advisory Services"}
              />
            </h2>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-slate-600 max-w-lg mx-auto mb-9 font-normal">
              <InlineText
                as="span"
                sectionKey="reviewsData"
                fieldKey="subheading"
                value={reviewsData?.subheading}
                fallback={reviewCta.subheading || "We value long-term partnerships built on integrity. Help other organizations discover our firm."}
              />
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg bg-[#1E3A5F] hover:bg-[#14263F] text-white text-xs font-bold uppercase tracking-wider px-8 sm:px-11 py-4 shadow-sm transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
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
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-lg bg-[#1E3A5F] text-white text-xs font-bold uppercase tracking-wider px-8 sm:px-11 py-4 opacity-50 cursor-not-allowed"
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

      {/* Contact Section */}
      <ContactSectionRenderer
        footerData={footerData}
        business={business}
        theme="professional-services"
      />

      {/* Footer */}
      <footer className="w-full min-w-0 bg-slate-950 text-slate-400 text-xs border-t border-slate-800 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-1.5 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3">
              {showLogo && logo && (
                <img src={logo} alt={bizName} className="w-8 h-8 object-contain rounded-md border border-slate-700" />
              )}
              <span className="font-serif font-bold text-slate-200 text-sm">{bizName}</span>
            </div>
            <InlineText
              as="p"
              sectionKey="footerData"
              fieldKey="description"
              value={footerData?.description}
              fallback="High-stakes strategic advisory, fiduciary governance, and corporate counsel."
              className="text-[11px] text-slate-400 max-w-sm"
            />
          </div>
          <p className="text-[11px] text-slate-500 font-mono">
            © {new Date().getFullYear()} {bizName}.{" "}
            <InlineText
              as="span"
              sectionKey="themeOverrides.professional-services"
              fieldKey="footerTagline"
              value={headerData?.themeOverrides?.["professional-services"]?.footerTagline}
              fallback="All rights reserved. Confidential & Privileged."
            />
          </p>
          <div className="flex gap-6 text-[11px]">
            <a href="#services" className="hover:text-slate-200 transition">Practice Areas</a>
            <a href="#products" className="hover:text-slate-200 transition">Retainers</a>
            <a href="#contact" className="hover:text-slate-200 transition">Inquiries</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
