import { useState } from "react";
import { Building, Calendar, Instagram, Menu, Phone, ShoppingBag, Star, X, MapPin, Compass } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * Theme 6: Real Estate & Estates
 * Suitable for: Builders, property developers, luxury realtors, brokerage firms.
 * Aesthetic: Architectural grandeur, deep navy backdrops, burnished gold accents, property spec cards.
 */
export default function RealEstateTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Metropolitan Estates";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-[#C8963E]/40",
    bizNameClass: "font-bold text-sm sm:text-base tracking-[0.15em] text-white uppercase truncate",
    navLinkClass: "hover:text-[#C8963E] transition-colors text-[11px] uppercase tracking-wider font-bold text-slate-300",
    ctaClass: "hidden sm:inline-block px-4 py-2 bg-[#C8963E] hover:bg-[#b88632] text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition shrink-0 ml-3 shadow-md",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-[#1C2541]/90 border border-slate-700/80 px-3.5 py-1.5 rounded-xl shadow-lg",
    pillLinkClass: "px-3 py-1 text-[11px] uppercase tracking-wider font-bold text-slate-300 hover:text-[#C8963E] transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase",
    subtitleClass: "text-[#C8963E] font-bold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-[#C8963E] hover:bg-[#b88632] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-slate-700 shadow-2xl aspect-[16/10] max-h-96 w-full",
    cardClass: "bg-[#101935] border border-slate-700 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4",
    badgeClass: "bg-[#C8963E]/15 text-[#C8963E] border border-[#C8963E]/30 text-[10px] uppercase tracking-[0.25em] px-4 py-1.5 rounded-full inline-block mb-3 font-bold",
    overlayBg: "bg-[#0B132B]/85 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase",
    overlaySubtitleClass: "text-[#C8963E] font-bold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#101935]",
    titleClass: "text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug mb-4 uppercase",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-[#C8963E] text-[10px] uppercase tracking-[0.25em] bg-[#C8963E]/10 px-3.5 py-1 rounded-md border border-[#C8963E]/30 inline-block mb-3 font-bold",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-slate-700 shadow-xl aspect-square max-h-96 w-full group",
    cardClass: "bg-[#0B132B] border border-slate-700 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-5",
    bannerOverlayBg: "bg-[#0B132B]/85",
    bannerTitleClass: "text-2xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight uppercase",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    <div className="bg-[#0B132B] text-slate-100 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-800 sm:rounded-2xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-800 bg-[#0B132B]/95 backdrop-blur-md sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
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
          <div className="md:hidden absolute top-full inset-x-0 bg-[#101935] border-b border-slate-700 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-700">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C8963E]">Estate Portfolio</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-300 hover:text-[#C8963E] hover:bg-slate-800 text-xs uppercase tracking-wider transition"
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
                  className="block text-center w-full py-3 bg-[#C8963E] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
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

      {/* 3. ABOUT DEVELOPER */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. PROPERTIES & ESTATES (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#0B132B]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[#C8963E] font-bold text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#C8963E]/10 px-4 py-1.5 rounded-md border border-[#C8963E]/30 inline-block">
                Exclusive Listings
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
                Featured Properties & Penthouses
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto">
                Prime commercial hubs, luxury residential villas, and architectural developments.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="real-estate"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES & BROKERAGE (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 bg-[#101935]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[#C8963E] font-bold text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#C8963E]/10 px-4 py-1.5 rounded-md border border-[#C8963E]/30 inline-block">
                Advisory & Development
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
                Real Estate Advisory Services
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto">
                Comprehensive asset management, architectural feasibility, and private brokerage.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="real-estate"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-8 py-14 border-t border-slate-800 text-center bg-[#0d152f]">
          <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C8963E] mb-1">Architectural Highlights</p>
          <p className="text-base sm:text-lg font-bold text-white mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#C8963E] text-[#C8963E] hover:bg-[#C8963E] hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition"
            >
              <Instagram size={14} /> Open Instagram Portfolio
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 max-w-7xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.25em] font-bold text-[#C8963E] text-center mb-10">
            Property Photography
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-700 shadow-md">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-slate-800 max-w-7xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.25em] font-bold text-[#C8963E] text-center mb-10">
            Architectural Walkthroughs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-2">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border border-slate-700 bg-black shadow-xl w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "Property video"}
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
        </section>
      )}

      {/* 9. REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-12 border-t border-slate-800 text-center bg-[#101935]">
          <h2 className="text-xs uppercase tracking-widest font-bold text-[#C8963E] mb-2">Investor & Client Reviews</h2>
          <p className="text-slate-400 text-xs mb-4">Trusted across residential and commercial acquisitions</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#C8963E] text-[#C8963E] hover:bg-[#C8963E] hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition"
          >
            <Star size={14} className="text-[#C8963E] fill-[#C8963E]" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT / INQUIRY */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="real-estate"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-[#070b1a] border-t border-slate-800 text-slate-300 text-center space-y-4">
        <p className="font-bold text-base tracking-[0.2em] text-[#C8963E] uppercase">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto font-light">{footerData.description}</p>}
        <div className="text-xs text-slate-400 space-y-1 font-light pt-1">
          {footerData.phone && <p>📞 Brokerage Desk: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Corporate Office: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-6 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Licensed Real Estate & Architectural Holdings.
        </p>
      </footer>
    </div>
  );
}
