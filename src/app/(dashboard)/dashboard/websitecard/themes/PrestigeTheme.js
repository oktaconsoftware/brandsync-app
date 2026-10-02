import { useState } from "react";
import { Instagram, Star, X, Gem } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function PrestigeTheme({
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

  const prestigeHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-full border border-amber-400/40 shrink-0 bg-[#0a1124] p-0.5 shadow-2xs",
    bizNameClass: "font-serif text-xs sm:text-sm tracking-[0.2em] uppercase text-amber-300 truncate font-normal",
    navLinkClass: "hover:text-amber-300 transition font-sans text-[10px] uppercase tracking-[0.2em] text-slate-300 font-medium",
    ctaClass: "hidden sm:inline-block px-4 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-sans text-[10px] uppercase tracking-[0.15em] font-medium rounded-lg shadow-2xs transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-lg border border-amber-400/30 text-amber-300 hover:bg-amber-950/40 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-2 bg-[#0a1124]/90 border border-amber-400/30 p-1.5 rounded-full shadow-inner",
    pillLinkClass: "px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-sans text-slate-300 hover:text-amber-300 hover:bg-amber-950/40 transition font-medium",
  };

  const prestigeHeroTheme = {
    containerClass: "px-4 sm:px-6 py-14 sm:py-24 text-slate-100 max-w-6xl mx-auto border-b border-amber-400/15",
    titleClass: "font-serif text-3xl sm:text-5xl font-light text-slate-100 tracking-wide leading-relaxed mb-4",
    subtitleClass: "text-amber-400 font-sans uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-4 border-b border-amber-400/30 pb-1 inline-block font-medium",
    descClass: "text-slate-300 font-sans text-xs sm:text-sm leading-relaxed mb-8 max-w-lg mx-auto font-light",
    buttonClass: "inline-block px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-sans text-[10px] uppercase tracking-[0.2em] font-medium rounded-lg shadow-2xs hover:shadow-amber-950/40 transition",
    imageContainerClass: "rounded-xl overflow-hidden border border-amber-400/30 shadow-xl max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-[#0a1124] border border-amber-400/30 rounded-xl p-6 sm:p-8 space-y-4 shadow-xl",
    badgeClass: "text-amber-300 font-sans text-[9px] uppercase tracking-[0.25em] border border-amber-400/40 px-3.5 py-1 rounded inline-block bg-amber-950/40 font-medium",
    overlayBg: "bg-[#060a14]/85 backdrop-blur-[2px]",
    overlayTitleClass: "font-serif text-3xl sm:text-5xl font-light text-slate-100 tracking-wide leading-relaxed mb-4",
    overlaySubtitleClass: "text-amber-300 font-sans uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-4 font-medium",
    overlayDescClass: "text-slate-200 font-sans text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto font-light",
  };

  const prestigeAboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-amber-400/15 bg-[#080d1a] max-w-6xl mx-auto",
    titleClass: "font-serif text-2xl sm:text-4xl font-light text-slate-100 tracking-wide leading-relaxed mb-4",
    descClass: "text-slate-300 font-sans text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-amber-400 font-sans text-[10px] uppercase tracking-[0.3em] inline-block mb-3 border-b border-amber-400/40 pb-0.5 font-medium",
    imageContainerClass: "rounded-xl border border-amber-400/30 p-2 bg-[#0a1124] max-h-80 w-full shadow-md",
    cardClass: "bg-[#0a1124] border border-amber-400/30 rounded-xl p-6 sm:p-10 space-y-4 shadow-xl",
    bannerOverlayBg: "bg-[#060a14]/85 backdrop-blur-[2px]",
    bannerTitleClass: "font-serif text-2xl sm:text-4xl font-light text-slate-100 tracking-wide leading-relaxed mb-4",
    bannerDescClass: "text-slate-200 font-sans text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    <div className="bg-[#060a14] text-[#e2e8f0] font-serif text-xs min-h-screen w-full overflow-x-hidden border border-amber-400/20 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-amber-400/15 bg-[#060a14]/90 sticky top-0 z-30 backdrop-blur relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={prestigeHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#060a14]/98 backdrop-blur-lg border-b border-amber-400/30 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-amber-400/20 font-sans">
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300 font-medium">Prestige Concierge</span>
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
                  className="text-xs uppercase tracking-[0.2em] text-slate-200 hover:text-amber-300 transition font-medium"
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
        themeStyle={prestigeHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={prestigeAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-400/15 bg-[#080d1a]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-amber-400 text-[10px] uppercase tracking-[0.3em] bg-amber-950/60 px-3.5 py-1 rounded border border-amber-400/30 inline-block font-sans font-medium">
                Signature Collection
              </span>
              <h2 className="text-xl sm:text-3xl font-serif text-slate-100 tracking-wide font-normal">
                Exclusive Acquisitions
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="prestige"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-400/15 bg-[#060a14]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-amber-400 text-[10px] uppercase tracking-[0.3em] bg-amber-950/60 px-3.5 py-1 rounded border border-amber-400/30 inline-block font-sans font-medium">
                Elite Offerings
              </span>
              <h2 className="text-xl sm:text-3xl font-serif text-slate-100 tracking-wide font-normal">
                Bespoke Services
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="prestige"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-amber-400/15 text-center font-sans max-w-4xl mx-auto">
          <p className="text-amber-400 text-[10px] uppercase tracking-[0.25em] mb-1 font-medium">Prestige Social</p>
          <p className="text-base sm:text-lg text-slate-200 mb-4 font-serif font-medium">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 border border-amber-400/40 text-amber-300 text-[10px] uppercase tracking-[0.2em] font-medium rounded hover:bg-amber-950/50 transition shadow-2xs"
            >
              <Instagram size={13} /> View Instagram Feed
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-400/15 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber-400 text-center font-sans mb-8 font-medium">
            Private Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-lg overflow-hidden border border-amber-400/25 bg-[#0a1124] shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-400/15 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber-400 text-center font-sans mb-8 font-medium">
            Cinematic Presentation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-lg overflow-hidden border border-amber-400/30 bg-[#080d1a] w-full shadow-md">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="font-serif text-xs text-slate-300 truncate font-normal">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-amber-400/15 text-center font-sans max-w-4xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-amber-300 mb-3 font-medium">Distinguished Patrons</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-amber-400/40 text-amber-300 text-[10px] uppercase tracking-[0.2em] font-medium rounded hover:bg-amber-950/50 transition shadow-2xs"
          >
            <Star size={12} className="text-amber-400 fill-amber-400" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="prestige"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 bg-[#04060d] border-t border-amber-400/20 text-center font-sans space-y-3">
        <p className="font-serif text-sm tracking-widest text-amber-300 uppercase font-normal">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto font-light leading-relaxed">{footerData.description}</p>}
        <div className="text-[11px] text-slate-400 space-y-1 font-light">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[9px] text-slate-600 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Sovereign Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
