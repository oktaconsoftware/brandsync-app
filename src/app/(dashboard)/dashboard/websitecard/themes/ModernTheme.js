import { useState } from "react";
import { Instagram, Menu, ShoppingBag, Star, X, Zap } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";

export default function ModernTheme({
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

  const modernHeaderTheme = {
    logoClass: "w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-lg shadow-sm shrink-0",
    bizNameClass: "font-black text-xs sm:text-sm tracking-tight text-slate-900 truncate",
    navLinkClass: "hover:text-[#3956BC] transition text-[11px] font-bold text-slate-600",
    ctaClass: "hidden sm:inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-[#3956BC] text-white text-[11px] sm:text-xs font-bold rounded-xl shadow-sm hover:bg-blue-700 transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-100/90 border border-slate-200/80 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full text-[11px] font-bold text-slate-600 hover:text-[#3956BC] hover:bg-white transition shadow-2xs",
  };

  const modernHeroTheme = {
    containerClass: "px-4 sm:px-6 py-10 sm:py-16 max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-black text-slate-900 leading-tight mb-3",
    subtitleClass: "text-[#3956BC] font-bold text-xs sm:text-sm uppercase tracking-wider mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed mb-6",
    buttonClass: "inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-slate-900 text-white text-xs font-black rounded-xl shadow hover:bg-slate-800 transition",
    imageContainerClass: "rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-video sm:aspect-auto max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl space-y-3",
    badgeClass: "bg-[#3956BC] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full inline-block",
    overlayBg: "bg-slate-950/75",
    overlayTitleClass: "text-2xl sm:text-4xl font-black text-white leading-tight mb-3",
    overlaySubtitleClass: "text-blue-400 font-bold text-xs sm:text-sm uppercase tracking-wider mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto",
  };

  const modernAboutTheme = {
    containerClass: "px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 bg-white",
    titleClass: "text-xl sm:text-3xl font-black text-slate-900 leading-tight mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-[#3956BC] font-black text-[10px] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100 inline-block mb-2",
    imageContainerClass: "relative rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-square max-h-80 w-full group",
    cardClass: "bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg space-y-4",
    bannerOverlayBg: "bg-slate-950/75",
    bannerTitleClass: "text-2xl sm:text-4xl font-black text-white leading-tight mb-3",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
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
    <div className="bg-slate-50 text-slate-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-200 sm:rounded-2xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 sm:py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={modernHeaderTheme}
          />
        </div>
      </header>

      {/* MOBILE HAMBURGER NAV DRAWER */}
      {headerData.showNavigation !== false && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[57px] bg-white/95 backdrop-blur-md border-b border-slate-200 z-40 p-5 shadow-2xl space-y-3 animate-in slide-in-from-top-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-[10px] uppercase font-black tracking-wider text-[#3956BC]">Menu</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.key || item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-bold text-slate-700 hover:text-[#3956BC] hover:bg-blue-50/50 text-xs transition"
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
                className="block text-center w-full py-2.5 bg-[#3956BC] text-white font-bold text-xs rounded-xl shadow hover:bg-blue-700 transition"
              >
                {headerData.ctaText}
              </a>
            </div>
          )}
        </div>
      )}

      {/* 2. HERO */}
      <HeroSectionRenderer
        style={heroData.style}
        heroData={heroData}
        heroImg={heroImg}
        themeStyle={modernHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={modernAboutTheme}
      />

      {/* 4. SERVICES & PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 bg-slate-50">
          <div className="max-w-6xl mx-auto space-y-10">
            <h2 className="text-xs uppercase font-black tracking-wider text-[#3956BC] text-center">
              Services & Products
            </h2>
            {activeServices.length > 0 && (
              <div id="services" className="scroll-mt-20">
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
                  <Zap size={15} className="text-[#3956BC]" /> Services
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {activeServices.map((item) => (
                    <div key={item.id || item.title} className="p-4 rounded-2xl border border-slate-200/80 bg-white space-y-2 hover:shadow-sm transition">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-36 sm:h-44 object-cover rounded-xl" />}
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</span>
                        {item.price && <span className="font-black text-[#3956BC] text-xs">{formatPrice(item.price)}</span>}
                      </div>
                      {item.description && <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeProducts.length > 0 && (
              <div id="products" className="scroll-mt-20">
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
                  <ShoppingBag size={15} className="text-[#3956BC]" /> Products
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {activeProducts.map((item) => (
                    <div key={item.id || item.title} className="p-4 rounded-2xl border border-slate-200/80 bg-white space-y-2 hover:shadow-sm transition">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded-xl" />}
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.title}</span>
                        {item.price && <span className="font-black text-[#3956BC] text-xs">{formatPrice(item.price)}</span>}
                      </div>
                      {item.description && <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-t border-slate-200 text-center bg-gradient-to-br from-indigo-50 to-purple-50">
          <p className="text-[10px] uppercase tracking-wider font-black text-indigo-600 mb-1">Follow Us</p>
          <p className="text-base sm:text-lg font-black text-slate-900 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xs shadow-sm hover:opacity-95"
            >
              <Instagram size={14} /> Open Instagram Profile
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-wider font-black text-[#3956BC] text-center mb-6 sm:mb-8">
            Photo Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-slate-200 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-wider font-black text-[#3956BC] text-center mb-6 sm:mb-8">
            Featured Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-black shadow-sm w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[11px] sm:text-xs font-bold text-slate-700 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-t border-slate-200 text-center bg-amber-50/50">
          <h2 className="text-xs uppercase tracking-wider font-black text-slate-800 mb-2">Google Reviews</h2>
          <p className="text-slate-500 text-xs mb-4">Check our customer ratings on Google</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-amber-300 text-slate-900 font-bold text-xs shadow-sm hover:bg-amber-100/50"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 9. FOOTER */}
      <footer id="contact" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 bg-slate-950 text-white text-center space-y-3">
        <p className="font-black text-sm text-[#3956BC]">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] sm:text-xs text-slate-300 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[9px] sm:text-[10px] text-slate-500 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
