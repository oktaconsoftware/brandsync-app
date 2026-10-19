import { useState } from "react";
import { Camera, Instagram, Menu, Phone, ShoppingBag, Star, X, ArrowUpRight, Aperture, Sliders } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * Theme 13: Portfolio & Personal Brand
 * Suitable for: Photographers, creative directors, artists, visual storytellers, independent authors.
 * Aesthetic: Museum archival minimalism, stark monochromatic contrast, generous whitespace, image-led.
 */
export default function PortfolioCreatorTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Julian Vance";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0",
    bizNameClass: "font-serif text-sm sm:text-lg tracking-wider sm:tracking-widest uppercase text-zinc-900 truncate",
    navLinkClass: "hover:text-black transition text-xs font-mono uppercase tracking-widest text-zinc-500",
    ctaClass: "hidden sm:inline-block px-4 py-2 border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white text-xs font-mono uppercase tracking-widest transition shrink-0 ml-3",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-zinc-800 hover:bg-zinc-100 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 border border-zinc-200 px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs",
    pillLinkClass: "px-3 py-0.5 text-xs font-mono uppercase tracking-wider text-zinc-600 hover:text-black transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-20 sm:py-32 max-w-7xl mx-auto",
    titleClass: "text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-zinc-950 tracking-tight leading-[1.08] mb-6",
    subtitleClass: "text-zinc-500 font-mono text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2",
    descClass: "text-zinc-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl font-normal",
    buttonClass: "inline-flex items-center justify-center px-8 py-4 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-mono uppercase tracking-widest transition",
    imageContainerClass: "border border-zinc-200 aspect-[16/10] max-h-120 w-full bg-zinc-100 overflow-hidden shadow-xs",
    cardClass: "bg-white border border-zinc-200 p-8 sm:p-12 shadow-xs space-y-4",
    badgeClass: "bg-zinc-100 text-zinc-800 text-[10px] sm:text-xs font-mono uppercase tracking-widest px-3 py-1 inline-block mb-3 border border-zinc-200",
    overlayBg: "bg-black/75 backdrop-blur-xs",
    overlayTitleClass: "text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-white tracking-tight leading-[1.08] mb-6",
    overlaySubtitleClass: "text-zinc-400 font-mono text-[11px] uppercase tracking-widest mb-4",
    overlayDescClass: "text-zinc-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto font-normal",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-20 sm:py-32 border-t border-zinc-200 bg-white",
    titleClass: "text-3xl sm:text-5xl font-serif font-light text-zinc-950 tracking-tight leading-tight mb-4",
    descClass: "text-zinc-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "text-zinc-700 font-mono text-[10px] sm:text-xs uppercase tracking-widest bg-zinc-100 px-3 py-1 border border-zinc-200 inline-block mb-3",
    imageContainerClass: "relative border border-zinc-200 aspect-[3/4] max-h-100 w-full group overflow-hidden bg-zinc-50",
    cardClass: "bg-zinc-50 border border-zinc-200 p-8 sm:p-12 space-y-4",
    bannerOverlayBg: "bg-zinc-950/80",
    bannerTitleClass: "text-3xl sm:text-5xl font-serif font-light text-white leading-tight mb-4 tracking-tight",
    bannerDescClass: "text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-normal",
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
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-black selection:text-white">
      {/* Top Gallery Bar */}
      <div className="bg-white text-zinc-500 text-[10px] font-mono py-2.5 px-4 sm:px-8 border-b border-zinc-200 flex justify-between items-center tracking-widest">
        <span>ARCHIVE & MONOGRAPH EDITION // 2026</span>
        <span className="hidden sm:inline">GLOBAL COMMISSIONS & LICENSING</span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-zinc-200">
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
          <div className="md:hidden bg-white border-b border-zinc-200 px-4 py-5 space-y-3 font-mono text-xs uppercase tracking-wider">
            <div className="pb-2 border-b border-zinc-100">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Navigation</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href || item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-2 py-1 text-zinc-600 hover:text-black transition"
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
                  className="block w-full text-center px-4 py-3 bg-black hover:bg-zinc-800 text-white text-xs font-mono uppercase tracking-widest transition"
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
        defaultSubtitle="Visual Arts • Editorial Narrative"
        defaultTitle={`The Visual Monographs of ${bizName}`}
        defaultDescription="Capturing elusive stillness and nuanced humanity across fine art monographs, commercial editorials, and architectural commissions worldwide."
        defaultButtonText="View Selected Works"
      />

      {/* Portfolio Works / Photo Exhibition */}
      {photosData && photosData.length > 0 && (
        <section id="photos" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-t border-zinc-200">
          <div className="mb-14 flex items-end justify-between border-b border-zinc-300 pb-6">
            <div>
              <span className="text-zinc-400 font-mono text-[11px] uppercase tracking-widest block mb-2">CATALOGUE</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light text-zinc-950">Exhibited Plates</h2>
            </div>
            <span className="font-mono text-xs text-zinc-400 hidden sm:inline">{photosData.length} ARCHIVAL WORKS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {photosData.map((photo, i) => (
              <div key={i} className="group space-y-3">
                <div className="border border-zinc-200 bg-white p-3 sm:p-4 shadow-xs">
                  <div className="overflow-hidden aspect-[4/5] bg-zinc-100">
                    <img
                      src={photo.url || photo}
                      alt={`Archival Plate ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="flex justify-between items-baseline px-1 font-mono text-[11px] text-zinc-500 uppercase">
                  <span>Plate № {String(i + 1).padStart(2, "0")}</span>
                  <span className="text-zinc-400">Archival Pigment</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Creative Commissions & Services */}
      {services && services.length > 0 && (
        <section id="services" className="py-20 sm:py-32 px-4 sm:px-8 bg-zinc-100 border-y border-zinc-200">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6 border-b border-zinc-300 pb-6">
              <div>
                <span className="text-zinc-500 font-mono text-[11px] uppercase tracking-widest block mb-2">COMMISSIONS</span>
                <h2 className="text-3xl sm:text-5xl font-serif font-light text-zinc-950">Bespoke Engagements</h2>
              </div>
              <p className="text-zinc-600 text-xs sm:text-sm max-w-md font-normal">
                Available for select editorial spreads, commercial campaigns, and private collectors globally.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <OfferingCardRenderer
                  key={service.id || index}
                  item={service}
                  index={index}
                  theme="portfolio-creator"
                  type="service"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Limited Edition Prints / Products */}
      {products && products.length > 0 && (
        <section id="products" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6 border-b border-zinc-300 pb-6">
            <div>
              <span className="text-zinc-500 font-mono text-[11px] uppercase tracking-widest block mb-2">ACQUISITIONS</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light text-zinc-950">Fine Art Prints & Editions</h2>
            </div>
            <p className="text-zinc-600 text-xs sm:text-sm max-w-md font-normal">
              Museum-grade Hahnemühle rag prints, individually numbered and signed in archival pigment ink.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {products.map((product, index) => (
              <OfferingCardRenderer
                key={product.id || index}
                item={product}
                index={index}
                theme="portfolio-creator"
                type="product"
              />
            ))}
          </div>
        </section>
      )}

      {/* About Section */}
      <AboutSectionRenderer
        aboutData={aboutData}
        business={business}
        themeConfig={aboutTheme}
        defaultBadge="Artist Monograph"
        defaultTitle="Purity of Medium. Restraint in Form."
        defaultDescription="Working between Paris, Kyoto, and New York, Julian Vance investigates memory, spatial silence, and architectural geometry. His monographs have been featured in international biennials and permanent gallery archives."
      />

      {/* Curatorial Reviews / Critical Acclaim */}
      {reviewsData && reviewsData.items && reviewsData.items.length > 0 && (
        <section id="reviews" className="py-20 sm:py-32 px-4 sm:px-8 bg-zinc-950 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-zinc-400 font-mono text-[11px] uppercase tracking-widest block mb-2">CRITICAL DIALOGUE</span>
              <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight">Curatorial Endorsements</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviewsData.items.map((rev, idx) => (
                <div key={idx} className="border border-zinc-800 p-8 flex flex-col justify-between bg-zinc-900/40">
                  <p className="text-zinc-300 text-sm font-serif italic leading-relaxed mb-8">
                    "{rev.reviewText || rev.text || rev.comment}"
                  </p>
                  <div className="border-t border-zinc-800 pt-4">
                    <p className="font-mono text-xs text-white uppercase tracking-wider">{rev.reviewerName || rev.name || "Gallery Curator"}</p>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Contemporary Arts Review</p>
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
        theme="portfolio-creator"
      />

      {/* Minimal Footer */}
      <footer className="bg-white text-zinc-500 text-xs border-t border-zinc-200 py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            {showLogo && logo && (
              <img src={logo} alt={bizName} className="w-8 h-8 object-contain filter grayscale" />
            )}
            <span className="font-serif uppercase tracking-widest text-zinc-900 font-normal">{bizName}</span>
          </div>
          <p className="text-[10px] font-mono text-zinc-400">
            © {new Date().getFullYear()} {bizName}. ALL MONOGRAPHS PROTECTED UNDER INTERNATIONAL COPYRIGHT.
          </p>
          <div className="flex gap-8 text-[11px] font-mono uppercase tracking-widest">
            <a href="#photos" className="hover:text-black transition">Catalogue</a>
            <a href="#products" className="hover:text-black transition">Acquisitions</a>
            <a href="#contact" className="hover:text-black transition">Studio</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
