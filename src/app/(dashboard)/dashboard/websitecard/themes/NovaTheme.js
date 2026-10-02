import { useState } from "react";
import { Instagram, Star, X, Cpu } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function NovaTheme({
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

  const novaHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-lg border border-cyan-500/30 shrink-0 bg-cyan-950/40 p-0.5 shadow-2xs",
    bizNameClass: "font-mono font-medium text-xs sm:text-sm tracking-wider uppercase text-cyan-400 truncate",
    navLinkClass: "hover:text-cyan-400 transition font-mono text-[11px] font-medium text-slate-300 uppercase tracking-wider",
    ctaClass: "hidden sm:inline-block px-4 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider rounded-lg shadow-2xs hover:shadow-cyan-500/20 transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-lg border border-cyan-500/30 bg-cyan-950/40 text-cyan-400 hover:bg-cyan-900/40 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-[#0d1424] border border-cyan-500/30 p-1.5 rounded-xl shadow-md",
    pillLinkClass: "px-3.5 py-1 rounded-lg font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-slate-300 hover:text-cyan-400 hover:bg-cyan-950/50 transition",
  };

  const novaHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 text-slate-100 max-w-6xl mx-auto border-b border-cyan-500/15",
    titleClass: "text-3xl sm:text-5xl font-medium text-white uppercase tracking-tight leading-tight mb-4",
    subtitleClass: "text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4 bg-cyan-950/50 px-3.5 py-1 rounded border border-cyan-500/30 inline-block",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl",
    buttonClass: "inline-block px-7 sm:px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-medium text-xs uppercase tracking-wider rounded-xl shadow-sm hover:shadow-cyan-500/25 transition",
    imageContainerClass: "rounded-2xl overflow-hidden border border-cyan-500/30 shadow-xl shadow-cyan-950/30 max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-[#0d1424] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-xl space-y-3",
    badgeClass: "bg-cyan-500 text-slate-950 font-mono font-medium text-[10px] uppercase tracking-widest px-3 py-1 rounded inline-block",
    overlayBg: "bg-[#090d16]/90 backdrop-blur-[2px]",
    overlayTitleClass: "text-3xl sm:text-5xl font-medium text-white uppercase tracking-tight leading-tight mb-4",
    overlaySubtitleClass: "text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4",
    overlayDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto",
  };

  const novaAboutTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 border-b border-cyan-500/15 bg-[#0d1424]/60 max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-medium text-white uppercase tracking-tight leading-tight mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-cyan-400 font-mono text-[10px] uppercase tracking-widest bg-cyan-950/80 px-3 py-1 rounded border border-cyan-500/30 inline-block mb-2",
    imageContainerClass: "rounded-2xl overflow-hidden border border-cyan-500/30 shadow-sm max-h-80 w-full",
    cardClass: "bg-[#090d16] border border-cyan-500/20 rounded-2xl p-6 sm:p-10 shadow-xl space-y-4",
    bannerOverlayBg: "bg-[#090d16]/90 backdrop-blur-[2px]",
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
    <div className="bg-[#090d16] text-slate-100 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-cyan-500/20 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-cyan-500/20 bg-[#090d16]/90 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={novaHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER OVERLAY (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#0d1424]/98 backdrop-blur-md border-b-2 border-cyan-400 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">System Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-2.5 font-mono">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-wider text-slate-200 hover:text-cyan-400 py-1 transition font-medium"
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
        themeStyle={novaHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={novaAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-cyan-500/15 bg-[#070a12]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-cyan-400 font-mono text-xs uppercase tracking-widest bg-cyan-950/60 px-3.5 py-1 rounded border border-cyan-500/30 inline-block">
                Product Catalog
              </span>
              <h2 className="text-xl sm:text-3xl font-medium text-white tracking-tight uppercase">
                Featured Tech Products
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="nova"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-cyan-500/15 bg-[#090d16]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-cyan-400 font-mono text-xs uppercase tracking-widest bg-cyan-950/60 px-3.5 py-1 rounded border border-cyan-500/30 inline-block">
                Solutions & Services
              </span>
              <h2 className="text-xl sm:text-3xl font-medium text-white tracking-tight uppercase">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="nova"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-b border-cyan-500/15 text-center bg-[#0d1424] max-w-4xl mx-auto">
          <p className="text-cyan-400 font-mono text-xs uppercase mb-1 font-medium">Tech Social Feed</p>
          <p className="text-base sm:text-lg font-medium text-white mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium text-xs uppercase tracking-wider shadow-2xs hover:opacity-95 transition"
            >
              <Instagram size={14} /> Connect On Instagram
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-cyan-500/15 max-w-6xl mx-auto">
          <h2 className="text-xs font-mono uppercase tracking-widest font-medium text-cyan-400 text-center mb-6 sm:mb-10">
            System & Media Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-xl overflow-hidden border border-cyan-500/20 bg-[#0d1424] group shadow-2xs">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-cyan-500/15 max-w-6xl mx-auto">
          <h2 className="text-xs font-mono uppercase tracking-widest font-medium text-cyan-400 text-center mb-6 sm:mb-10">
            Tech Demos & Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden border border-cyan-500/30 bg-[#070a12] w-full shadow-md">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="font-mono text-xs font-medium text-slate-300 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-cyan-500/15 text-center max-w-4xl mx-auto">
          <h2 className="text-xs font-mono uppercase font-medium text-cyan-400 mb-2">Validated Client Reviews</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-xs uppercase font-medium shadow-2xs hover:bg-cyan-900/60 transition"
          >
            <Star size={14} className="text-amber-400 fill-amber-400" /> View Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="nova"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 bg-[#06080e] border-t border-cyan-500/20 text-center space-y-3">
        <p className="font-mono font-medium text-cyan-400 text-sm">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="font-mono text-xs text-slate-400 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="font-mono text-[10px] text-slate-600 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. System Core Online.
        </p>
      </footer>
    </div>
  );
}
