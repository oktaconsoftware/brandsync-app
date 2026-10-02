import { useState } from "react";
import { Instagram, Star, X, Sparkles } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function CraftTheme({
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

  const craftHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-xl border-2 border-orange-200 shrink-0 bg-white p-0.5 shadow-2xs",
    bizNameClass: "font-medium text-xs sm:text-sm tracking-tight text-stone-900 truncate",
    navLinkClass: "hover:text-orange-700 transition font-medium text-[11px] text-stone-700",
    ctaClass: "hidden sm:inline-block px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-[11px] sm:text-xs font-medium rounded-xl shadow-2xs transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-xl bg-orange-100/70 text-orange-800 hover:bg-orange-200/70 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-white border-2 border-orange-200 p-1.5 rounded-2xl shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-xl text-[11px] font-medium text-stone-700 hover:text-orange-700 hover:bg-orange-50 transition",
  };

  const craftHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 max-w-6xl mx-auto",
    titleClass: "text-3xl sm:text-5xl font-medium text-stone-900 leading-tight mb-4 tracking-tight",
    subtitleClass: "text-orange-700 font-medium text-xs sm:text-sm uppercase tracking-wider mb-4 bg-orange-100/80 px-3.5 py-1 rounded-xl border border-orange-200 inline-block",
    descClass: "text-stone-700 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl",
    buttonClass: "inline-block px-7 sm:px-8 py-3.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium uppercase tracking-wider rounded-2xl shadow-2xs hover:shadow-orange-200 transition",
    imageContainerClass: "rounded-3xl overflow-hidden border-2 border-orange-200 shadow-md max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-white border-2 border-orange-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3",
    badgeClass: "bg-orange-600 text-white text-[10px] font-medium uppercase tracking-widest px-3 py-1 rounded-lg inline-block",
    overlayBg: "bg-stone-950/80 backdrop-blur-[2px]",
    overlayTitleClass: "text-3xl sm:text-5xl font-medium text-white leading-tight mb-4",
    overlaySubtitleClass: "text-orange-200 font-medium text-xs sm:text-sm uppercase tracking-wider mb-4",
    overlayDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto",
  };

  const craftAboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-t-2 border-orange-200/80 bg-[#fff5f0] max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-medium text-stone-900 leading-tight mb-3",
    descClass: "text-stone-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-orange-700 font-medium text-[10px] uppercase tracking-widest bg-orange-100 px-3.5 py-1 rounded-lg border border-orange-200 inline-block mb-2",
    imageContainerClass: "relative rounded-3xl overflow-hidden border-2 border-orange-200 shadow-2xs aspect-square max-h-80 w-full group",
    cardClass: "bg-white border-2 border-orange-200 rounded-3xl p-6 sm:p-10 shadow-2xs space-y-4",
    bannerOverlayBg: "bg-stone-950/80 backdrop-blur-[2px]",
    bannerTitleClass: "text-2xl sm:text-4xl font-medium text-white leading-tight mb-3",
    bannerDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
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
    <div className="bg-[#fff8f5] text-stone-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border-2 border-orange-200 sm:rounded-2xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b-2 border-orange-200 bg-[#fff8f5]/95 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={craftHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-white border-b-2 border-orange-300 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-orange-100">
              <span className="text-[10px] font-medium uppercase tracking-wider text-orange-700">Artisan Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-stone-400 hover:text-stone-900">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs font-medium text-stone-800 hover:text-orange-700 py-1 transition"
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
        themeStyle={craftHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={craftAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t-2 border-orange-200/80 bg-[#fff1eb]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-orange-800 font-medium text-xs uppercase tracking-wider bg-orange-100 px-3.5 py-1 rounded-full border border-orange-200 inline-block">
                Handmade & Local
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight">
                Featured Creations
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="craft"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t-2 border-orange-200/80 bg-white">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-orange-800 font-medium text-xs uppercase tracking-wider bg-orange-100 px-3.5 py-1 rounded-full border border-orange-200 inline-block">
                Artisan Skills
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight">
                Craft Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="craft"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t-2 border-orange-200/80 text-center bg-orange-100/50 max-w-4xl mx-auto">
          <p className="text-orange-800 font-medium text-xs uppercase mb-1">Our Workshop Journal</p>
          <p className="text-base sm:text-lg font-medium text-stone-900 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-medium text-xs shadow-2xs transition"
            >
              <Instagram size={14} /> Follow on Instagram
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t-2 border-orange-200/80 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-wider font-medium text-orange-700 text-center mb-8">
            Handcrafted Photo Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-2xl overflow-hidden border-2 border-orange-200 shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t-2 border-orange-200/80 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-wider font-medium text-orange-700 text-center mb-8">
            Behind the Scenes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border-2 border-orange-200 bg-stone-900 shadow-2xs w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-xs font-medium text-stone-800 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t-2 border-orange-200/80 text-center bg-[#fff1eb]">
          <h2 className="text-xs uppercase tracking-wider font-medium text-stone-800 mb-2">Community Reviews</h2>
          <p className="text-stone-600 text-xs mb-4">See what neighbors & patrons say on Google</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border-2 border-orange-200 text-stone-900 font-medium text-xs shadow-2xs hover:bg-orange-50/50 transition"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="craft"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 bg-stone-950 text-stone-100 text-center space-y-3">
        <p className="font-medium text-base text-orange-400">{bizName}</p>
        {footerData.description && <p className="text-stone-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] sm:text-xs text-stone-300 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[9px] sm:text-[10px] text-stone-500 pt-4 border-t border-stone-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Crafted with Care.
        </p>
      </footer>
    </div>
  );
}
