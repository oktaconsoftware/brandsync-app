import { useState } from "react";
import { Sparkles, Palette, Instagram, Menu, Phone, ShoppingBag, Star, X, ArrowUpRight, Layers, Eye } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";
import useReviewCta from "./useReviewCta";
import ReviewCtaEditorNotice from "./ReviewCtaEditorNotice";

/**
 * Theme 12: Creative Agency
 * Suitable for: Design studios, branding agencies, creative collectives, digital product shops.
 * Aesthetic: Dark avant-garde studio, electric violet accents, editorial grid structure, high-concept showcase.
 */
export default function CreativeAgencyTheme({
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

  const bizName = headerData.businessName || business?.businessName || "KINETIC Studio";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-xl shrink-0 border border-violet-500/30 shadow-md",
    bizNameClass: "min-w-0 font-black tracking-tighter text-sm sm:text-base uppercase text-white truncate",
    navLinkClass: "whitespace-nowrap hover:text-violet-400 transition text-xs font-mono uppercase tracking-widest text-zinc-400",
    ctaClass: "hidden md:inline-flex min-h-10 items-center justify-center px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-full transition shrink-0 shadow-lg shadow-violet-900/40 whitespace-nowrap",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-zinc-300 hover:bg-zinc-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-800 p-1.5 rounded-full shadow-2xl backdrop-blur-md",
    pillLinkClass: "whitespace-nowrap px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-zinc-800 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-28 max-w-7xl mx-auto",
    titleClass: "text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[0.98] mb-6",
    subtitleClass: "text-violet-400 font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2",
    descClass: "text-zinc-400 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white text-xs font-mono uppercase tracking-widest rounded-full shadow-xl shadow-violet-900/50 transition group",
    imageContainerClass: "rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl aspect-[16/10] max-h-110 w-full relative",
    cardClass: "bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4",
    badgeClass: "bg-violet-950/80 text-violet-300 border border-violet-800/60 text-[10px] sm:text-xs font-mono uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-3",
    overlayBg: "bg-zinc-950/85 backdrop-blur-xs",
    overlayTitleClass: "text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[0.98] mb-6",
    overlaySubtitleClass: "text-violet-400 font-mono text-xs uppercase tracking-widest mb-3",
    overlayDescClass: "text-zinc-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-28 border-t border-zinc-800/80 bg-zinc-900/50",
    titleClass: "text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase leading-tight mb-4",
    descClass: "text-zinc-400 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-violet-400 font-mono text-[10px] sm:text-xs uppercase tracking-widest bg-violet-950/60 px-3.5 py-1.5 rounded-full border border-violet-800/50 inline-block mb-3",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl aspect-square max-h-96 w-full group",
    cardClass: "bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sm:p-12 shadow-xl space-y-4",
    bannerOverlayBg: "bg-zinc-950/85",
    bannerTitleClass: "text-3xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tighter uppercase",
    bannerDescClass: "text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    business,
  });

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 font-sans selection:bg-violet-600 selection:text-white">
      {/* Avant-Garde Status Bar */}
      <div className="bg-zinc-950 text-zinc-400 text-[10px] font-mono py-2 px-4 sm:px-8 border-b border-zinc-800/80 flex justify-between items-center tracking-widest">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          STUDIO STATUS: ACCEPTING SELECT COMMISSIONS
        </span>
        <span className="hidden sm:inline text-zinc-500">DISCIPLINE: STRATEGY × IDENTITY × DIGITAL</span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#090A0F]/90 backdrop-blur-xl border-b border-zinc-800/80">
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
          <div className="md:hidden bg-zinc-950 border-b border-zinc-800 px-4 py-5 space-y-2 font-mono text-xs">
            <div className="pb-2 border-b border-zinc-800">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Navigation</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href || item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-zinc-300 hover:text-violet-400 uppercase tracking-wider transition"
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
                  className="block w-full text-center px-4 py-3 bg-violet-600 hover:bg-violet-500 text-white font-mono uppercase tracking-widest text-xs rounded-full shadow-lg shadow-violet-900/40 transition"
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
        defaultSubtitle="Creative Direction • Digital Archetypes"
        defaultTitle={`Iconic Brand Architecture by ${bizName}`}
        defaultDescription="We construct radical visual identities, high-converting digital storefronts, and tactile brand experiences for category-defining pioneers."
        defaultButtonText="Explore Studio Work"
      />

      {/* Agency Marquee / Credibility Strip */}
      <section className="w-full min-w-0 border-y border-zinc-800 bg-zinc-950 py-5 overflow-hidden">
        <div className="flex gap-8 whitespace-nowrap text-xs font-mono uppercase tracking-widest text-zinc-500 justify-around">
          <span>// BRAND SYSTEMS</span>
          <span>•</span>
          <span>DIGITAL COMMERCE</span>
          <span>•</span>
          <span>3D & MOTION DIRECTION</span>
          <span>•</span>
          <span>EDITORIAL DESIGN</span>
          <span>•</span>
          <span>PHYSICAL ARTIFACTS</span>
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
        defaultBadge="Studio Philosophy"
        defaultTitle="Form Follows Emotion. Precision Governs Execution."
        defaultDescription="We reject homogenized digital aesthetics. Our collective combines deep typography obsession with cutting-edge engineering to create brands that command disproportionate cultural and commercial gravity."
      />

      {/* Creative Services Grid */}
      {services && services.length > 0 && (
        <section id="services" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-800 bg-[#090A0F] py-20 sm:py-28 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6 border-b border-zinc-800 pb-8">
              <div>
                <span className="text-violet-400 font-mono text-xs uppercase tracking-widest block mb-2">// CAPABILITIES</span>
                <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter">Strategic Creative Services</h2>
              </div>
              <p className="text-zinc-400 text-xs sm:text-sm max-w-md font-light">
                From genesis brand systems to full-stack e-commerce deployment, executed with uncompromising craft.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <OfferingCardRenderer
                  key={service.id || index}
                  item={service}
                  index={index}
                  theme="creative-agency"
                  type="service"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Digital Kits / Creative Products */}
      {products && products.length > 0 && (
        <section id="products" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-800 bg-zinc-950/80 py-20 sm:py-28 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6 border-b border-zinc-800 pb-8">
              <div>
                <span className="text-violet-400 font-mono text-xs uppercase tracking-widest block mb-2">// ARTIFACTS & TOOLKITS</span>
                <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter">Design Systems & Studio Assets</h2>
              </div>
              <p className="text-zinc-400 text-xs sm:text-sm max-w-md font-light">
                Production-ready design tokens, asset bundles, and sprint packages engineered for high-growth brands.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <OfferingCardRenderer
                  key={product.id || index}
                  item={product}
                  index={index}
                  theme="creative-agency"
                  type="product"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram Transmission Section */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-800 bg-zinc-950/90 px-4 sm:px-8 py-14 text-center">
          <p className="text-[10px] font-mono uppercase tracking-widest text-violet-400 mb-1">// TRANSMISSION</p>
          <p className="font-mono text-base sm:text-lg font-bold text-white mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-violet-500/40 text-violet-300 hover:bg-violet-600 hover:text-white font-mono uppercase text-xs tracking-widest transition"
            >
              <Instagram size={14} /> Open Instagram Feed
            </a>
          )}
        </section>
      )}

      {/* Gallery / Visual Index */}
      {photosData && photosData.length > 0 && (
        <section id="photos" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-800 bg-[#090A0F] py-20 sm:py-28 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 flex items-center justify-between border-b border-zinc-800 pb-6">
              <div>
                <span className="text-violet-400 font-mono text-xs uppercase tracking-widest block mb-1">// EXHIBIT</span>
                <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tighter">Selected Visual Index</h2>
              </div>
              <span className="font-mono text-xs text-zinc-500 hidden sm:inline">{photosData.length} WORKS ARCHIVED</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {photosData.map((photo, i) => (
                <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-900 border border-zinc-800">
                  <img
                    src={photo.url || photo}
                    alt={`Exhibit ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
                    <span className="font-mono text-[10px] text-violet-300 uppercase tracking-widest">Plate #{i + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Motion & Video Showcase */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 w-full min-w-0 border-t border-zinc-800 bg-zinc-900/40 px-4 sm:px-8 py-20 sm:py-28">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 flex items-center justify-between border-b border-zinc-800 pb-6">
              <div>
                <span className="text-violet-400 font-mono text-xs uppercase tracking-widest block mb-1">// MOTION</span>
                <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tighter">Selected Motion Reels</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {activeVideos.map((video, idx) => {
                const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
                return (
                  <div key={video.id || idx} className="space-y-3">
                    {vidId ? (
                      <div className="aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-black shadow-2xl w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${vidId}`}
                          title={video.title || "Studio motion work"}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                    {video.title && <p className="font-mono text-xs text-zinc-400 tracking-wide">{video.title}</p>}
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
          className="scroll-mt-24 w-full min-w-0 border-t border-zinc-800 bg-[#0B0C12] px-4 py-20 sm:py-28 text-center text-white relative overflow-hidden"
          aria-label="Client Endorsement & Review"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.18),transparent_65%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-zinc-900/60 p-8 sm:p-14 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-violet-400 inline-block mb-3 border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 rounded-full">
                // CLIENT ENDORSEMENT
              </span>
            </div>
            <h2 className="font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter text-white mb-4 leading-tight max-w-2xl mx-auto">
              {reviewCta.heading || "COLLABORATE & RATE US"}
            </h2>
            <p className="font-light text-xs sm:text-sm md:text-base leading-relaxed text-zinc-400 max-w-lg mx-auto mb-9">
              {reviewCta.subheading || "We push boundary-breaking work for bold brands. Tell the creative world about our collaboration."}
            </p>
            <div className="flex flex-col items-center justify-center">
              {reviewCta.hasValidLink ? (
                <a
                  href={reviewCta.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm uppercase tracking-widest px-9 sm:px-12 py-4 shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_45px_rgba(124,58,237,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C12]"
                  aria-label={`${reviewCta.buttonText} for ${bizName}`}
                >
                  <Star size={15} className="shrink-0 fill-white text-white" aria-hidden="true" />
                  <span>{reviewCta.buttonText}</span>
                  <ArrowUpRight size={14} className="shrink-0 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white font-bold text-xs sm:text-sm uppercase tracking-widest px-9 sm:px-12 py-4 opacity-50 cursor-not-allowed"
                  >
                    <Star size={15} className="shrink-0 fill-white text-white" aria-hidden="true" />
                    <span>{reviewCta.buttonText}</span>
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
        theme="creative-agency"
      />

      {/* Footer */}
      <footer className="w-full min-w-0 bg-black text-zinc-500 text-xs border-t border-zinc-800 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-4">
              {showLogo && logo && (
                <img src={logo} alt={bizName} className="w-8 h-8 object-contain rounded-lg border border-zinc-800" />
              )}
              <span className="font-black text-white text-base uppercase tracking-wider">{bizName}</span>
            </div>
            {footerData?.description && (
              <p className="text-[11px] font-mono text-zinc-400 max-w-sm">{footerData.description}</p>
            )}
          </div>
          <p className="text-[10px] font-mono text-zinc-600">
            © {new Date().getFullYear()} {bizName}. ALL RIGHTS RESERVED. FORGED WITH INTENT.
          </p>
          <div className="flex gap-8 text-[11px] font-mono uppercase tracking-wider">
            <a href="#services" className="hover:text-violet-400 transition">Services</a>
            <a href="#products" className="hover:text-violet-400 transition">Assets</a>
            <a href="#contact" className="hover:text-violet-400 transition">Initiate</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
