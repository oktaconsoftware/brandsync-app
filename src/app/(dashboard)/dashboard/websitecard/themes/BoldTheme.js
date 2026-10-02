import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * BoldTheme
 * High-impact contrast layout with deep dark slate canvas and vibrant electric amber accents.
 * Impact achieved through color contrast and geometry, NOT through heavy/bold fonts.
 *
 * Typography Rule: NO bold/heavy weights, NO pure black.
 */
export default function BoldTheme({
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

  const boldHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-lg bg-amber-400/20 border border-amber-400/40 p-0.5 shrink-0",
    bizNameClass: "font-medium text-xs sm:text-sm uppercase tracking-widest text-amber-300 truncate",
    navLinkClass: "hover:text-amber-300 transition text-[11px] font-medium uppercase tracking-wider text-slate-300",
    ctaClass: "hidden sm:inline-block px-3.5 sm:px-4 py-1.5 sm:py-2 bg-amber-400 text-slate-950 font-medium text-[11px] sm:text-xs uppercase tracking-wider rounded-lg hover:bg-amber-300 transition shrink-0 ml-2 shadow-2xs",
    mobileButtonClass: "md:hidden p-2 rounded-lg bg-slate-800 text-amber-300 border border-slate-700 hover:bg-slate-700 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/80 p-1.5 rounded-xl shadow-lg",
    pillLinkClass: "px-3.5 py-1 rounded-lg text-[11px] font-medium uppercase tracking-wider text-slate-300 hover:text-amber-300 hover:bg-slate-700 transition",
  };

  const boldHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 text-slate-100 max-w-6xl mx-auto border-b border-slate-800",
    titleClass: "text-3xl sm:text-5xl font-medium text-white uppercase tracking-tight leading-[1.15] mb-4",
    subtitleClass: "text-amber-300 font-medium uppercase tracking-widest text-xs mb-3",
    descClass: "text-slate-300 mb-6 text-xs sm:text-sm leading-relaxed font-normal",
    buttonClass: "inline-flex items-center justify-center px-7 sm:px-8 py-3 bg-amber-400 text-slate-950 font-medium text-xs uppercase tracking-widest rounded-xl shadow-md hover:bg-amber-300 transition",
    imageContainerClass: "rounded-2xl overflow-hidden border border-amber-400/30 shadow-xl max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-slate-900 border border-amber-400/25 rounded-2xl p-6 sm:p-8 shadow-xl space-y-3",
    badgeClass: "bg-amber-400/15 text-amber-300 border border-amber-400/30 font-medium text-[10px] uppercase tracking-widest px-3.5 py-1 rounded-full inline-block mb-3",
    overlayBg: "bg-slate-950/85",
    overlayTitleClass: "text-3xl sm:text-5xl font-medium text-white uppercase tracking-tight leading-[1.15] mb-4",
    overlaySubtitleClass: "text-amber-300 font-medium uppercase tracking-widest text-xs mb-3",
    overlayDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto font-normal",
  };

  const boldAboutTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-slate-900/40 max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-medium text-white uppercase tracking-tight leading-snug mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "px-3.5 py-1 bg-amber-400/15 text-amber-300 border border-amber-400/30 font-medium text-[10px] uppercase tracking-widest rounded-full inline-block mb-3",
    imageContainerClass: "rounded-xl overflow-hidden border border-amber-400/30 shadow-lg max-h-80 w-full",
    cardClass: "bg-slate-900 border border-amber-400/25 rounded-2xl p-6 sm:p-10 shadow-xl space-y-4",
    bannerOverlayBg: "bg-slate-950/85",
    bannerTitleClass: "text-2xl sm:text-4xl font-medium text-white uppercase tracking-tight leading-tight mb-3",
    bannerDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto font-normal whitespace-pre-line",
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
    <div className="bg-slate-950 text-white font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-800 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={boldHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER NAV OVERLAY (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-slate-900/95 backdrop-blur-md border-b border-amber-400/40 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-[10px] font-medium uppercase tracking-widest text-amber-300">Navigation Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-2.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs font-medium uppercase tracking-widest text-white hover:text-amber-300 py-1 transition"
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
        themeStyle={boldHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={boldAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-slate-950/40">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1">
              <span className="text-amber-300 font-medium text-xs uppercase tracking-widest bg-amber-400/10 px-3.5 py-1 rounded-full border border-amber-400/20 inline-block">
                Featured Products
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                Our Products
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="bold"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1">
              <span className="text-amber-300 font-medium text-xs uppercase tracking-widest bg-amber-400/10 px-3.5 py-1 rounded-full border border-amber-400/20 inline-block">
                Professional Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="bold"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-slate-800 text-center bg-gradient-to-r from-purple-900/20 to-pink-900/20 max-w-4xl mx-auto">
          <p className="text-amber-300 font-medium text-xs uppercase tracking-widest mb-1">Instagram Feed</p>
          <p className="text-base sm:text-lg font-medium text-white mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 text-white font-medium text-xs shadow-2xs hover:bg-pink-500 transition"
            >
              <Instagram size={14} /> Visit Instagram Profile
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-medium text-amber-300 text-center mb-6 sm:mb-10">
            Visual Showcase
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-xl overflow-hidden border border-slate-800 shadow-2xs">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-medium text-amber-300 text-center mb-6 sm:mb-10">
            Featured Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xs w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[10px] sm:text-xs font-medium text-slate-300 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-slate-800 text-center max-w-4xl mx-auto">
          <h2 className="text-xs uppercase font-medium tracking-widest text-amber-300 mb-2">Verified Reviews</h2>
          <p className="text-slate-400 text-xs mb-4 font-normal">Check our authentic customer ratings</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-medium text-xs uppercase tracking-wider shadow-2xs hover:bg-amber-300 transition"
          >
            <Star size={14} className="fill-slate-950" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="bold"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 bg-slate-900 text-center space-y-3">
        <p className="font-medium text-amber-300 text-sm">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto font-normal">{footerData.description}</p>}
        <div className="text-xs text-slate-300 space-y-1 font-normal">
          {footerData.phone && <p>Phone: {footerData.phone}</p>}
          {footerData.email && <p>Email: {footerData.email}</p>}
          {footerData.address && <p>Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-500 pt-4 border-t border-slate-800 max-w-xl mx-auto font-normal">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
