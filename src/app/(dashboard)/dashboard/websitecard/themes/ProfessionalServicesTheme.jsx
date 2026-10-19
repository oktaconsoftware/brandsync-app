import { useState } from "react";
import { Briefcase, ShieldCheck, Instagram, Menu, Phone, ShoppingBag, Star, X, Building2, CheckCircle2, TrendingUp, Award } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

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
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bizName = headerData.businessName || business?.businessName || "Vanguard Advisory Partners";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-slate-700/60 shadow-xs",
    bizNameClass: "font-serif font-bold text-sm sm:text-base tracking-tight text-slate-100 truncate",
    navLinkClass: "hover:text-blue-400 transition text-xs font-semibold text-slate-300",
    ctaClass: "hidden sm:inline-block px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition shrink-0 ml-3 shadow-xs",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-300 hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/80 p-1.5 rounded-lg shadow-inner",
    pillLinkClass: "px-3.5 py-1 rounded-md text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-700 transition",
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
    .filter(Boolean);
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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-900 selection:text-white">
      {/* Top Advisory Bar */}
      <div className="bg-slate-950 text-slate-300 text-[11px] py-2 px-4 sm:px-8 border-b border-slate-800 flex justify-between items-center tracking-wide">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
          Fiduciary Governance & Strategic Advisory Practice
        </span>
        <span className="hidden sm:inline font-mono text-[10px] text-slate-400">Strict Client Confidentiality</span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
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
        heroData={heroData}
        business={business}
        themeConfig={heroTheme}
        defaultSubtitle="Strategic Advisory • Institutional Execution"
        defaultTitle={`High-Stakes Advisory for ${bizName}`}
        defaultDescription="We partner with enterprise leaders, family offices, and emerging growth organizations to resolve complex commercial, legal, and operational challenges."
        defaultButtonText="Engage Our Practice"
      />

      {/* Trust & Practice Stats Bar */}
      <section className="bg-white border-y border-slate-200 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">$2.4B+</p>
            <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1">Transaction Value Advised</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">99.4%</p>
            <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1">Retainer Renewal Rate</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">28+ Yrs</p>
            <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1">Senior Advisory Leadership</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">Global</p>
            <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider mt-1">Cross-Border Reach</p>
          </div>
        </div>
      </section>

      {/* Practice Areas / Services */}
      {services && services.length > 0 && (
        <section id="services" className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-2">Practice Disciplines</span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">Structured Advisory Engagements</h2>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm max-w-md">
              Rigorous, partner-led counsel tailored to regulatory demands and strategic value creation.
            </p>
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
        </section>
      )}

      {/* Retainer Packages / Products */}
      {products && products.length > 0 && (
        <section id="products" className="py-16 sm:py-24 px-4 sm:px-8 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="text-blue-400 font-bold text-xs uppercase tracking-widest block mb-2">Advisory Solutions</span>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">Fixed Retainers & Engagements</h2>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm max-w-md">
                Transparent scope definitions, deliverables, and commercial frameworks.
              </p>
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

      {/* About Section */}
      <AboutSectionRenderer
        aboutData={aboutData}
        business={business}
        themeConfig={aboutTheme}
        defaultBadge="Institutional Pedigree"
        defaultTitle="Uncompromising Rigor & Strategic Clarity"
        defaultDescription="Our partners combine decades of tier-one professional experience across law, finance, and corporate strategy. We provide the disciplined insights required to safeguard enterprise assets and capitalize on strategic opportunities."
      />

      {/* Photos / Engagements Gallery */}
      {photosData && photosData.length > 0 && (
        <section id="photos" className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <span className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-2">Practice Insights</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">Executive Briefings & Summits</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {photosData.map((photo, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200">
                <img
                  src={photo.url || photo}
                  alt={`Briefing ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Client Reviews / Endorsements */}
      {reviewsData && reviewsData.items && reviewsData.items.length > 0 && (
        <section id="reviews" className="py-16 sm:py-24 px-4 sm:px-8 bg-slate-100 border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-blue-700 font-bold text-xs uppercase tracking-widest block mb-2">Institutional Trust</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">What Board Members & Executives Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviewsData.items.map((rev, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed mb-6 font-serif">
                    "{rev.reviewText || rev.text || rev.comment}"
                  </p>
                  <div className="border-t border-slate-100 pt-4">
                    <p className="font-bold text-xs text-slate-900">{rev.reviewerName || rev.name || "Enterprise Client"}</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">Verified Corporate Retainer</p>
                  </div>
                </div>
              ))}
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
      <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            {showLogo && logo && (
              <img src={logo} alt={bizName} className="w-8 h-8 object-contain rounded-md border border-slate-700" />
            )}
            <span className="font-serif font-bold text-slate-200 text-sm">{bizName}</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">
            © {new Date().getFullYear()} {bizName}. All rights reserved. Confidential & Privileged.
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
