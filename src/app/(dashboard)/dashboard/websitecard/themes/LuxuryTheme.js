import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * LuxuryTheme
 * Haute elegance with deep obsidian canvas, champagne gold hairline accents, and refined serif typography.
 *
 * Typography Rule: NO bold/heavy weights, NO pure black.
 */
export default function LuxuryTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const luxuryHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-full border border-amber-500/30 shrink-0",
    bizNameClass: "font-normal text-xs sm:text-sm tracking-[0.2em] uppercase text-amber-300 truncate",
    navLinkClass: "hover:text-amber-300 transition font-sans text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium",
    ctaClass: "hidden sm:inline-block px-3.5 sm:px-4 py-1.5 sm:py-2 border border-amber-500/40 text-amber-300 font-sans text-[10px] uppercase tracking-[0.15em] rounded hover:bg-amber-500/10 transition shrink-0 ml-2 shadow-2xs font-medium",
    mobileButtonClass: "md:hidden p-2 rounded border border-amber-900/40 text-amber-300 hover:bg-amber-950/40 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-amber-950/40 border border-amber-900/40 p-1.5 rounded-full shadow-inner",
    pillLinkClass: "px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-sans text-slate-300 hover:text-amber-300 hover:bg-amber-900/30 transition font-medium",
  };

  const luxuryHeroTheme = {
    containerClass: "px-4 sm:px-6 py-14 sm:py-24 text-slate-100 max-w-6xl mx-auto border-b border-amber-500/20",
    titleClass: "text-3xl sm:text-5xl font-normal font-serif text-slate-100 tracking-wide leading-tight mb-4",
    subtitleClass: "text-amber-300/90 font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-4 font-medium",
    descClass: "text-slate-400 font-sans text-xs sm:text-sm leading-relaxed mb-6 max-w-lg mx-auto font-light",
    buttonClass: "inline-flex items-center justify-center px-7 sm:px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-sans text-[10px] uppercase tracking-[0.2em] rounded-lg shadow-2xs transition font-medium",
    imageContainerClass: "rounded overflow-hidden border border-amber-500/30 max-h-80 sm:max-h-96 w-full shadow-xl",
    cardClass: "bg-[#0c101c] border border-amber-500/30 rounded p-6 sm:p-8 space-y-3 shadow-2xl",
    badgeClass: "text-amber-300 font-sans text-[9px] uppercase tracking-[0.25em] border border-amber-500/30 px-3 py-1 rounded inline-block font-medium mb-3",
    overlayBg: "bg-slate-950/85",
    overlayTitleClass: "text-3xl sm:text-5xl font-normal font-serif text-slate-100 tracking-wide leading-tight mb-4",
    overlaySubtitleClass: "text-amber-300/90 font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-4 font-medium",
    overlayDescClass: "text-slate-300 font-sans text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto font-light",
  };

  const luxuryAboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-500/20 bg-[#0c101c] max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-normal font-serif text-slate-100 tracking-wide leading-snug mb-3",
    descClass: "text-slate-400 font-sans text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-amber-300 font-sans text-[10px] uppercase tracking-[0.3em] inline-block mb-3 font-medium",
    imageContainerClass: "rounded border border-amber-500/30 p-2 bg-[#070a12] max-h-80 w-full",
    cardClass: "bg-[#070a12] border border-amber-500/30 rounded p-6 sm:p-10 space-y-4 shadow-2xl",
    bannerOverlayBg: "bg-slate-950/85",
    bannerTitleClass: "text-2xl sm:text-4xl font-normal font-serif text-slate-100 tracking-wide leading-tight mb-3",
    bannerDescClass: "text-slate-300 font-sans text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-light whitespace-pre-line",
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
    <div className="bg-[#070a12] text-[#e2e8f0] font-serif text-xs min-h-screen w-full overflow-x-hidden border border-amber-950/50 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-amber-500/20 bg-[#070a12]/90 sticky top-0 z-30 backdrop-blur relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={luxuryHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER NAV OVERLAY (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#070a12]/98 backdrop-blur-lg border-b border-amber-500/30 z-40 p-6 shadow-2xl space-y-4 font-sans animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300 font-medium">Navigation</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-amber-300">
                <X size={16} />
              </button>
            </div>
            <nav className="flex flex-col space-y-3 font-sans">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-[0.2em] text-slate-300 hover:text-amber-300 transition font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* 2. HERO */}
      <HeroSectionRenderer
        style={heroData.style}
        heroData={heroData}
        heroImg={heroImg}
        themeStyle={luxuryHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={luxuryAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-500/20 bg-[#0c101c]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1">
              <span className="text-amber-300 text-[10px] uppercase tracking-[0.25em] bg-amber-950/60 px-3.5 py-1 rounded border border-amber-400/30 inline-block font-sans font-medium">
                Curated Products
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-100 tracking-tight font-normal">
                Featured Selection
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="luxury"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-500/20 bg-[#070a12]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1">
              <span className="text-amber-300 text-[10px] uppercase tracking-[0.25em] bg-amber-950/60 px-3.5 py-1 rounded border border-amber-400/30 inline-block font-sans font-medium">
                Bespoke Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-slate-100 tracking-tight font-normal">
                Exclusive Offerings
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="luxury"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-amber-500/20 text-center bg-[#0c101c]/80 max-w-4xl mx-auto font-sans">
          <p className="text-amber-300 text-[10px] uppercase tracking-[0.25em] mb-1 font-medium">Social Presence</p>
          <p className="text-base sm:text-lg text-slate-100 mb-3 font-normal">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-amber-400/40 text-amber-300 text-[10px] uppercase tracking-[0.2em] hover:bg-amber-950/50 transition font-medium"
            >
              <Instagram size={14} /> View Instagram
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-500/20 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.25em] font-sans font-medium text-amber-300 text-center mb-6 sm:mb-10">
            Atelier Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded overflow-hidden border border-amber-500/25 shadow-md bg-[#070a12]">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-amber-500/20 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-[0.25em] font-sans font-medium text-amber-300 text-center mb-6 sm:mb-10">
            Cinema &amp; Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5 font-sans">
                  {vidId ? (
                    <div className="aspect-video rounded overflow-hidden border border-amber-500/25 bg-slate-950 shadow-lg w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[11px] sm:text-xs text-slate-300 font-light truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-amber-500/20 text-center max-w-4xl mx-auto font-sans">
          <h2 className="text-xs uppercase tracking-[0.25em] text-amber-300 mb-2 font-medium">Guest Impressions</h2>
          <p className="text-slate-400 text-xs mb-4 font-light">Verified ratings from our distinguished clientele</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-amber-400/40 text-amber-300 text-[10px] uppercase tracking-[0.2em] hover:bg-amber-950/50 transition font-medium"
          >
            <Star size={12} className="text-amber-400 fill-amber-400" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="luxury"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 bg-[#04060c] text-center space-y-3 font-sans">
        <p className="font-serif font-normal text-amber-300 text-sm tracking-widest uppercase">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto font-light">{footerData.description}</p>}
        <div className="text-xs text-slate-400 space-y-1 font-light">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-4 border-t border-amber-950/40 max-w-xl mx-auto font-light">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
