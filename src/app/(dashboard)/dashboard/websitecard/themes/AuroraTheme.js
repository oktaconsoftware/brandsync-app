import { useState } from "react";
import { Instagram, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function AuroraTheme({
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

  const auroraHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-xl shadow-2xs shrink-0 bg-indigo-50/80 p-0.5 border border-indigo-100/70",
    bizNameClass: "font-medium text-xs sm:text-sm tracking-tight text-slate-900 truncate",
    navLinkClass: "hover:text-indigo-600 transition text-[11px] font-medium text-slate-600",
    ctaClass: "hidden sm:inline-block px-3.5 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[11px] sm:text-xs font-medium rounded-xl shadow-2xs hover:shadow-indigo-200 transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-xl bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100/70 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-white/90 backdrop-blur-md border border-indigo-100/90 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full text-[11px] font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/70 transition",
  };

  const auroraHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 max-w-6xl mx-auto",
    titleClass: "text-3xl sm:text-5xl font-medium text-slate-900 leading-tight mb-4 tracking-tight",
    subtitleClass: "text-indigo-600 font-medium text-xs sm:text-sm uppercase tracking-wider mb-4 bg-indigo-50/80 px-3.5 py-1 rounded-full inline-block border border-indigo-100/80",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl",
    buttonClass: "inline-block px-6 sm:px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-medium rounded-2xl shadow-sm hover:shadow-indigo-200 hover:-translate-y-0.5 transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-indigo-100/80 shadow-md shadow-indigo-100/30 max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-white/90 backdrop-blur-sm border border-indigo-100/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3",
    badgeClass: "bg-indigo-600 text-white text-[10px] font-medium uppercase tracking-widest px-3 py-1 rounded-full inline-block",
    overlayBg: "bg-slate-950/80 backdrop-blur-[2px]",
    overlayTitleClass: "text-3xl sm:text-5xl font-medium text-white leading-tight mb-4",
    overlaySubtitleClass: "text-indigo-200 font-medium text-xs sm:text-sm uppercase tracking-wider mb-4",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto",
  };

  const auroraAboutTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 border-t border-indigo-100/80 bg-white/80",
    titleClass: "text-2xl sm:text-4xl font-medium text-slate-900 leading-tight mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-indigo-600 font-medium text-[10px] uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 inline-block mb-2",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-indigo-100/80 shadow-sm aspect-square max-h-80 w-full group",
    cardClass: "bg-gradient-to-br from-indigo-50/50 to-purple-50/30 border border-indigo-100 rounded-3xl p-6 sm:p-10 shadow-2xs space-y-4",
    bannerOverlayBg: "bg-slate-950/80 backdrop-blur-[2px]",
    bannerTitleClass: "text-2xl sm:text-4xl font-medium text-white leading-tight mb-3",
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
    <div className="bg-gradient-to-b from-indigo-50/20 via-white to-purple-50/15 text-slate-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-indigo-100 sm:rounded-2xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b border-indigo-100/80 bg-white/90 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 sm:py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={auroraHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-white/98 backdrop-blur-md border-b border-indigo-100 z-40 p-5 shadow-2xl space-y-3 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-indigo-50">
              <span className="text-[10px] uppercase font-medium tracking-wider text-indigo-600">Aurora Navigation</span>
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
                  className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50/50 text-xs transition"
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
                  className="block text-center w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-xs rounded-xl shadow-2xs hover:opacity-95 transition"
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
        themeStyle={auroraHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={auroraAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-indigo-100/80 bg-indigo-50/20">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-indigo-600 font-medium text-xs uppercase tracking-wider bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100 inline-block">
                Curated Offerings
              </span>
              <h2 className="text-xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                Featured Products
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="aurora"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-indigo-100/80 bg-white">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-indigo-600 font-medium text-xs uppercase tracking-wider bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100 inline-block">
                Professional Expertise
              </span>
              <h2 className="text-xl sm:text-3xl font-medium text-slate-900 tracking-tight">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="aurora"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-t border-indigo-100/80 text-center bg-gradient-to-r from-indigo-50/60 via-purple-50/60 to-pink-50/60">
          <p className="text-[10px] uppercase tracking-wider font-medium text-indigo-600 mb-1">Follow Our Journey</p>
          <p className="text-base sm:text-lg font-medium text-slate-900 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium text-xs shadow-2xs hover:opacity-95 transition"
            >
              <Instagram size={14} /> Open Instagram Profile
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-indigo-100/80 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-wider font-medium text-indigo-600 text-center mb-6 sm:mb-8">
            Visual Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-2xl overflow-hidden border border-indigo-100 shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-indigo-100/80 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-wider font-medium text-indigo-600 text-center mb-6 sm:mb-8">
            Featured Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border border-indigo-100 bg-slate-950 shadow-2xs w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[11px] sm:text-xs font-medium text-slate-700 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-indigo-100/80 text-center bg-indigo-50/30">
          <h2 className="text-xs uppercase tracking-wider font-medium text-slate-800 mb-2">Customer Feedback</h2>
          <p className="text-slate-500 text-xs mb-4">See what clients say about us on Google</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-indigo-200 text-slate-900 font-medium text-xs shadow-2xs hover:bg-indigo-50/50 transition"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="aurora"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 bg-slate-900 text-white text-center space-y-3">
        <p className="font-medium text-sm text-indigo-400">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] sm:text-xs text-slate-300 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[9px] sm:text-[10px] text-slate-500 pt-4 border-t border-slate-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
