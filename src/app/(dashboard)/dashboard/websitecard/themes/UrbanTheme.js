import { useState } from "react";
import { Instagram, Star, X, ShoppingCart } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function UrbanTheme({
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

  const urbanHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-lg border border-slate-700 shrink-0 bg-blue-600 p-0.5 shadow-2xs",
    bizNameClass: "font-medium text-xs sm:text-sm uppercase tracking-wider text-white truncate",
    navLinkClass: "hover:text-blue-400 transition text-[11px] font-medium uppercase tracking-wider text-slate-300",
    ctaClass: "hidden sm:inline-block px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-[11px] sm:text-xs uppercase tracking-wider rounded-lg shadow-2xs transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-lg bg-slate-800 text-blue-400 border border-slate-700 hover:bg-slate-700 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-slate-900 border border-slate-700 p-1.5 rounded-xl shadow-md",
    pillLinkClass: "px-3.5 py-1 rounded-lg text-[11px] font-medium uppercase tracking-wider text-slate-300 hover:text-blue-400 hover:bg-slate-800 transition",
  };

  const urbanHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 text-slate-100 max-w-6xl mx-auto border-b border-slate-800",
    titleClass: "text-3xl sm:text-5xl font-medium text-white uppercase tracking-tight leading-tight mb-4",
    subtitleClass: "text-blue-400 font-medium uppercase tracking-widest text-xs mb-4 bg-blue-950/80 px-3.5 py-1 rounded-md border border-blue-500/30 inline-block",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl",
    buttonClass: "inline-block px-7 sm:px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs uppercase tracking-wider rounded-xl shadow-sm transition",
    imageContainerClass: "rounded-2xl overflow-hidden border border-slate-700 shadow-xl max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-[#11131a] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-3",
    badgeClass: "bg-blue-600 text-white font-medium text-[10px] uppercase tracking-widest px-3 py-1 rounded-md inline-block",
    overlayBg: "bg-[#090a0f]/85 backdrop-blur-[2px]",
    overlayTitleClass: "text-3xl sm:text-5xl font-medium text-white uppercase tracking-tight leading-tight mb-4",
    overlaySubtitleClass: "text-blue-400 font-medium uppercase tracking-wider text-xs mb-4",
    overlayDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto",
  };

  const urbanAboutTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-[#11131a]/60 max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-medium text-white uppercase tracking-tight leading-tight mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "px-3.5 py-1 bg-blue-600 text-white font-medium text-[10px] uppercase tracking-widest rounded-md inline-block mb-2",
    imageContainerClass: "rounded-2xl overflow-hidden border border-slate-700 shadow-sm max-h-80 w-full",
    cardClass: "bg-[#11131a] border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl space-y-4",
    bannerOverlayBg: "bg-[#090a0f]/85 backdrop-blur-[2px]",
    bannerTitleClass: "text-2xl sm:text-4xl font-medium text-white uppercase tracking-tight leading-tight mb-3",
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
    <div className="bg-[#090a0f] text-white font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-800 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-800 bg-[#090a0f]/90 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={urbanHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#11131a]/98 backdrop-blur-md border-b-2 border-blue-500 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-[10px] font-medium uppercase tracking-widest text-blue-400">Urban Navigation</span>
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
                  className="text-xs font-medium uppercase tracking-widest text-white hover:text-blue-400 py-1 transition"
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
        themeStyle={urbanHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={urbanAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-[#0c0e15]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-blue-400 font-medium text-xs uppercase tracking-widest bg-blue-950/80 px-3.5 py-1 rounded-md border border-blue-500/30 inline-block">
                Hot Drops & Products
              </span>
              <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight uppercase">
                Featured Catalog
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="urban"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-[#090a0f]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-blue-400 font-medium text-xs uppercase tracking-widest bg-blue-950/80 px-3.5 py-1 rounded-md border border-blue-500/30 inline-block">
                Commercial Services
              </span>
              <h2 className="text-2xl sm:text-4xl font-medium text-white tracking-tight uppercase">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="urban"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-slate-800 text-center bg-[#11131a] max-w-4xl mx-auto">
          <p className="text-blue-400 font-medium text-xs uppercase mb-1">Street Social</p>
          <p className="text-base sm:text-lg font-medium text-white mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs uppercase tracking-wider shadow-2xs transition"
            >
              <Instagram size={14} /> Open Instagram Feed
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-medium text-blue-400 text-center mb-8">
            Visual Lookbook
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-xl overflow-hidden border border-slate-800 bg-[#11131a] shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-medium text-blue-400 text-center mb-8">
            Featured Broadcasts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden border border-slate-800 bg-[#0c0e15] shadow-md w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-xs font-medium text-slate-300 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-slate-800 text-center max-w-4xl mx-auto">
          <h2 className="text-xs uppercase font-medium text-blue-400 mb-2">Customer Endorsements</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium text-xs uppercase tracking-wider shadow-2xs hover:bg-blue-500 transition"
          >
            <Star size={14} className="fill-white" /> View Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="urban"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 bg-[#040508] border-t border-slate-800 text-center space-y-3">
        <p className="font-medium text-blue-400 text-base uppercase tracking-wider">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-xs text-slate-400 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Urban Street Edition.
        </p>
      </footer>
    </div>
  );
}
