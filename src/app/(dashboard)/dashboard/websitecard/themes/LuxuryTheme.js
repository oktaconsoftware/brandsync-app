import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";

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
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const luxuryHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-full border border-emerald-500/30 shrink-0",
    bizNameClass: "font-normal text-xs sm:text-sm tracking-[0.2em] uppercase text-emerald-400 truncate",
    navLinkClass: "hover:text-emerald-400 transition font-sans text-[10px] uppercase tracking-[0.2em] text-slate-400",
    ctaClass: "hidden sm:inline-block px-3 sm:px-4 py-1.5 sm:py-2 border border-emerald-500/40 text-emerald-300 font-sans text-[10px] uppercase tracking-[0.15em] rounded hover:bg-emerald-500/10 transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded border border-emerald-900/40 text-emerald-400 hover:bg-emerald-950/40 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-emerald-950/40 border border-emerald-900/40 p-1.5 rounded-full shadow-inner",
    pillLinkClass: "px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-sans text-slate-300 hover:text-emerald-400 hover:bg-emerald-900/30 transition",
  };

  const luxuryHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 text-slate-100 max-w-6xl mx-auto border-b border-emerald-900/20",
    titleClass: "text-2xl sm:text-4xl font-light text-slate-100 tracking-wider leading-relaxed mb-3",
    subtitleClass: "text-emerald-400/80 font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-4",
    descClass: "text-slate-400 font-sans text-xs sm:text-sm leading-relaxed mb-6 max-w-lg mx-auto",
    buttonClass: "inline-block px-7 sm:px-8 py-2.5 sm:py-3 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-sans text-[10px] uppercase tracking-[0.2em] rounded hover:bg-emerald-500/30 transition",
    imageContainerClass: "rounded overflow-hidden border border-emerald-900/30 max-h-80 sm:max-h-96 w-full shadow-lg",
    cardClass: "bg-[#0b0f19] border border-emerald-500/30 rounded p-6 sm:p-8 space-y-3 shadow-2xl",
    badgeClass: "text-emerald-400 font-sans text-[9px] uppercase tracking-[0.25em] border border-emerald-500/30 px-3 py-1 rounded inline-block",
    overlayBg: "bg-black/85",
    overlayTitleClass: "text-2xl sm:text-4xl font-light text-slate-100 tracking-wider leading-relaxed mb-3",
    overlaySubtitleClass: "text-emerald-400/80 font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-4",
    overlayDescClass: "text-slate-300 font-sans text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto",
  };

  const luxuryAboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-t border-emerald-900/20 bg-[#0e1422] max-w-6xl mx-auto",
    titleClass: "text-xl sm:text-3xl font-light text-slate-100 tracking-wider leading-relaxed mb-3",
    descClass: "text-slate-400 font-sans text-xs sm:text-sm leading-relaxed whitespace-pre-line",
    badgeClass: "text-emerald-400 font-sans text-[10px] uppercase tracking-[0.3em] inline-block mb-2",
    imageContainerClass: "rounded border border-emerald-500/30 p-2 bg-[#0b0f19] max-h-80 w-full",
    cardClass: "bg-[#0b0f19] border border-emerald-500/30 rounded p-6 sm:p-10 space-y-4 shadow-2xl",
    bannerOverlayBg: "bg-black/85",
    bannerTitleClass: "text-2xl sm:text-4xl font-light text-slate-100 tracking-wider leading-relaxed mb-3",
    bannerDescClass: "text-slate-300 font-sans text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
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
    <div className="bg-[#0b0f19] text-[#e2e8f0] font-serif text-xs min-h-screen w-full overflow-x-hidden border border-emerald-950/50 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-emerald-900/20 bg-[#0b0f19]/90 sticky top-0 z-30 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={luxuryHeaderTheme}
          />
        </div>
      </header>

      {/* MOBILE HAMBURGER NAV OVERLAY (LUXURY THEME) */}
      {headerData.showNavigation !== false && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#0b0f19]/95 backdrop-blur-lg border-b border-emerald-900/40 z-40 p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-emerald-900/30 font-sans">
            <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-semibold">Navigation</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-emerald-300">
              <X size={16} />
            </button>
          </div>
          <nav className="flex flex-col space-y-3 font-sans">
            {navItems.map((item) => (
              <a
                key={item.key || item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-slate-300 hover:text-emerald-400 transition"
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

      {/* 4. SERVICES / PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/20 bg-[#0b0f19]">
          <div className="max-w-6xl mx-auto space-y-10">
            <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 text-center font-sans mb-8 sm:mb-12">
              Exclusive Portfolio
            </h2>
            {activeServices.length > 0 && (
              <div id="services" className="scroll-mt-20">
                <h3 className="text-xs uppercase tracking-[0.2em] text-slate-300 font-sans mb-4 pb-2 border-b border-emerald-900/30">
                  Services
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {activeServices.map((item) => (
                    <div key={item.id || item.title} className="p-4 sm:p-5 border border-emerald-900/20 rounded bg-[#0b0f19] space-y-3">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded" />}
                      <div className="flex justify-between items-baseline font-sans">
                        <span className="font-semibold text-slate-200 text-xs sm:text-sm">{item.title}</span>
                        {item.price && <span className="text-emerald-400 text-xs">{formatPrice(item.price)}</span>}
                      </div>
                      {item.description && <p className="text-slate-400 font-sans text-[11px] sm:text-xs leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeProducts.length > 0 && (
              <div id="products" className="scroll-mt-20">
                <h3 className="text-xs uppercase tracking-[0.2em] text-slate-300 font-sans mb-4 pb-2 border-b border-emerald-900/30">
                  Products
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {activeProducts.map((item) => (
                    <div key={item.id || item.title} className="p-4 sm:p-5 border border-emerald-900/20 rounded bg-[#0b0f19] space-y-3">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded" />}
                      <div className="flex justify-between items-baseline font-sans">
                        <span className="font-semibold text-slate-200 text-xs sm:text-sm">{item.title}</span>
                        {item.price && <span className="text-emerald-400 text-xs">{formatPrice(item.price)}</span>}
                      </div>
                      {item.description && <p className="text-slate-400 font-sans text-[11px] sm:text-xs leading-relaxed">{item.description}</p>}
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
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-t border-emerald-900/20 text-center font-sans max-w-4xl mx-auto">
          <p className="text-emerald-400 text-[10px] uppercase tracking-[0.2em] mb-1">Social</p>
          <p className="text-base sm:text-lg text-slate-200 mb-4 font-serif">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 border border-emerald-500/30 text-emerald-300 text-[10px] uppercase tracking-[0.15em] rounded hover:bg-emerald-500/10"
            >
              <Instagram size={13} /> View Instagram
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/20 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 text-center font-sans mb-6 sm:mb-10">
            Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded overflow-hidden border border-emerald-900/20">
                <img src={photo.url} alt="" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/20 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 text-center font-sans mb-6 sm:mb-10">
            Cinematic Cinema
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video rounded overflow-hidden border border-emerald-900/30 bg-black w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-t border-emerald-900/20 text-center font-sans max-w-4xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 mb-3">Client Endorsements</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-emerald-500/40 text-emerald-300 text-[10px] uppercase tracking-[0.2em] rounded"
          >
            <Star size={12} className="text-emerald-400 fill-emerald-400" /> Google Reviews
          </a>
        </section>
      )}

      {/* 9. FOOTER */}
      <footer id="contact" className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 bg-[#06080e] border-t border-emerald-900/30 text-center font-sans space-y-3">
        <p className="font-serif text-sm tracking-widest text-emerald-400">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] text-slate-400 space-y-1">
          {footerData.phone && <p>{footerData.phone}</p>}
          {footerData.email && <p>{footerData.email}</p>}
          {footerData.address && <p>{footerData.address}</p>}
        </div>
        <p className="text-[9px] text-slate-600 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
