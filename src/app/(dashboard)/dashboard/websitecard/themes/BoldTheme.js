import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";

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
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const boldHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-lg bg-amber-400 p-0.5 shrink-0",
    bizNameClass: "font-black text-xs sm:text-sm uppercase tracking-widest text-amber-400 truncate",
    navLinkClass: "hover:text-amber-400 transition text-[11px] font-black uppercase tracking-wider text-slate-300",
    ctaClass: "hidden sm:inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-400 text-slate-950 font-black text-[11px] sm:text-xs uppercase tracking-wider rounded-lg hover:bg-amber-300 transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-lg bg-slate-800 text-amber-400 border border-slate-700 hover:bg-slate-700 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-800/90 border border-slate-700/80 p-1.5 rounded-xl shadow-lg",
    pillLinkClass: "px-3.5 py-1 rounded-lg text-[11px] font-black uppercase tracking-wider text-slate-300 hover:text-amber-400 hover:bg-slate-700 transition",
  };

  const boldHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 text-slate-100 max-w-6xl mx-auto border-b border-slate-800",
    titleClass: "text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-3",
    subtitleClass: "text-amber-400 font-bold uppercase tracking-wider text-xs mb-4",
    descClass: "text-slate-300 mb-6 text-xs sm:text-sm leading-relaxed",
    buttonClass: "inline-block px-7 sm:px-8 py-3 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow-lg hover:scale-105 transition",
    imageContainerClass: "rounded-2xl overflow-hidden border-2 border-amber-400/30 shadow-2xl max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-slate-900 border-2 border-amber-400/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-3",
    badgeClass: "bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-md inline-block",
    overlayBg: "bg-black/80",
    overlayTitleClass: "text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-3",
    overlaySubtitleClass: "text-amber-400 font-bold uppercase tracking-wider text-xs mb-4",
    overlayDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto",
  };

  const boldAboutTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-slate-900/60 max-w-6xl mx-auto",
    titleClass: "text-xl sm:text-3xl font-black text-white uppercase tracking-tight leading-tight mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "px-3 py-1 bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-md inline-block mb-2",
    imageContainerClass: "rounded-xl overflow-hidden border-2 border-amber-400 shadow-xl max-h-80 w-full",
    cardClass: "bg-slate-900 border-2 border-amber-400/30 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-4",
    bannerOverlayBg: "bg-black/85",
    bannerTitleClass: "text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-3",
    bannerDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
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
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={boldHeaderTheme}
          />
        </div>
      </header>

      {/* MOBILE HAMBURGER NAV OVERLAY (BOLD THEME) */}
      {headerData.showNavigation !== false && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-slate-900/95 backdrop-blur-md border-b-2 border-amber-400 z-40 p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">Navigation Menu</span>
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
                className="text-xs font-black uppercase tracking-widest text-white hover:text-amber-400 py-1 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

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

      {/* 4. SERVICES / PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-800 bg-slate-900/50 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase font-black tracking-widest text-amber-400 text-center mb-8 sm:mb-12">
            Services & Products
          </h2>
          {activeServices.length > 0 && (
            <div id="services" className="scroll-mt-20 mb-10 sm:mb-12">
              <h3 className="text-xs uppercase font-black tracking-wider text-slate-300 mb-4 pb-2 border-b border-slate-800">
                Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {activeServices.map((item) => (
                  <div key={item.id || item.title} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-36 sm:h-44 object-cover rounded-lg" />}
                    <div className="flex justify-between items-center">
                      <span className="font-black text-white text-xs sm:text-sm">{item.title}</span>
                      {item.price && <span className="px-2 py-1 bg-amber-400/10 text-amber-400 font-bold rounded">{formatPrice(item.price)}</span>}
                    </div>
                    {item.description && <p className="text-slate-400 text-[11px] sm:text-xs">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeProducts.length > 0 && (
            <div id="products" className="scroll-mt-20">
              <h3 className="text-xs uppercase font-black tracking-wider text-slate-300 mb-4 pb-2 border-b border-slate-800">
                Products
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {activeProducts.map((item) => (
                  <div key={item.id || item.title} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded-lg" />}
                    <div className="flex justify-between items-center">
                      <span className="font-black text-white text-xs sm:text-sm">{item.title}</span>
                      {item.price && <span className="px-2 py-1 bg-amber-400/10 text-amber-400 font-bold rounded">{formatPrice(item.price)}</span>}
                    </div>
                    {item.description && <p className="text-slate-400 text-[11px] sm:text-xs">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-b border-slate-800 text-center bg-gradient-to-r from-purple-900/30 to-pink-900/30 max-w-4xl mx-auto">
          <p className="text-amber-400 font-black text-xs uppercase mb-1">Instagram Feed</p>
          <p className="text-base sm:text-lg font-black text-white mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 text-white font-bold text-xs"
            >
              <Instagram size={14} /> Visit Instagram Profile
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-black text-amber-400 text-center mb-6 sm:mb-10">
            Visual Showcase
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-xl overflow-hidden border border-slate-800">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-110 transition duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-black text-amber-400 text-center mb-6 sm:mb-10">
            Featured Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden border border-slate-800 bg-black w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[10px] sm:text-xs font-bold text-slate-300">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-b border-slate-800 text-center max-w-4xl mx-auto">
          <h2 className="text-xs uppercase font-black text-amber-400 mb-2">Verified Reviews</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-black text-xs uppercase"
          >
            <Star size={14} className="fill-slate-950" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 9. FOOTER */}
      <footer id="contact" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 bg-slate-900 text-center space-y-3">
        <p className="font-black text-amber-400 text-sm">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-xs text-slate-300 space-y-1">
          {footerData.phone && <p>Phone: {footerData.phone}</p>}
          {footerData.email && <p>Email: {footerData.email}</p>}
          {footerData.address && <p>Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-4 border-t border-slate-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
