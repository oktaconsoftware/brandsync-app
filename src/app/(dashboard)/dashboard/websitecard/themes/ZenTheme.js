import { useState } from "react";
import { Instagram, Star, X, Wind } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function ZenTheme({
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

  const zenHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-full border border-teal-200/80 shrink-0 bg-white p-0.5 shadow-2xs",
    bizNameClass: "font-normal text-xs sm:text-sm tracking-widest uppercase text-teal-950 truncate font-sans",
    navLinkClass: "hover:text-teal-700 transition font-sans text-[11px] font-medium text-slate-600 tracking-wider",
    ctaClass: "hidden sm:inline-block px-4 py-1.5 bg-teal-700 hover:bg-teal-800 text-white font-sans text-[10px] uppercase tracking-widest font-medium rounded-full shadow-2xs transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-full bg-teal-50 text-teal-800 hover:bg-teal-100 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-white/80 backdrop-blur border border-teal-100 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full font-sans text-[11px] font-medium tracking-wide text-slate-600 hover:text-teal-800 hover:bg-teal-50 transition",
  };

  const zenHeroTheme = {
    containerClass: "px-4 sm:px-6 py-14 sm:py-24 max-w-5xl mx-auto text-center space-y-6",
    titleClass: "text-3xl sm:text-5xl font-light text-slate-800 tracking-wide leading-relaxed mb-4",
    subtitleClass: "text-teal-700 font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs font-medium mb-4 border-b border-teal-600/30 pb-0.5 inline-block",
    descClass: "text-slate-600 text-xs sm:text-sm font-light leading-relaxed mb-8 max-w-lg mx-auto",
    buttonClass: "inline-block px-8 py-3 bg-teal-700 hover:bg-teal-800 text-white font-sans text-xs uppercase tracking-[0.2em] font-medium rounded-full shadow-2xs hover:shadow-xs transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-teal-100/90 shadow-md max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-white/90 backdrop-blur border border-teal-100 rounded-3xl p-6 sm:p-10 shadow-2xs space-y-4",
    badgeClass: "text-teal-700 font-sans text-[9px] uppercase tracking-[0.25em] border border-teal-200 px-3.5 py-1 rounded-full inline-block bg-teal-50/50",
    overlayBg: "bg-slate-950/75 backdrop-blur-[2px]",
    overlayTitleClass: "text-3xl sm:text-5xl font-light text-white tracking-wide leading-relaxed mb-4",
    overlaySubtitleClass: "text-teal-200 font-sans text-xs uppercase tracking-widest mb-4",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm font-light leading-relaxed mb-8 max-w-lg mx-auto",
  };

  const zenAboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-teal-100 bg-[#eef3ee]/60 max-w-6xl mx-auto",
    titleClass: "text-2xl sm:text-4xl font-light text-slate-800 tracking-wide leading-relaxed mb-4",
    descClass: "text-slate-600 text-xs sm:text-sm font-light leading-relaxed whitespace-pre-line",
    badgeClass: "text-teal-700 font-sans text-[10px] uppercase tracking-[0.25em] inline-block mb-3 border-b border-teal-500/40 pb-0.5",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-teal-100 shadow-2xs aspect-square max-h-80 w-full group",
    cardClass: "bg-white/80 border border-teal-100 rounded-3xl p-6 sm:p-10 space-y-4 shadow-2xs",
    bannerOverlayBg: "bg-slate-950/75 backdrop-blur-[2px]",
    bannerTitleClass: "text-2xl sm:text-4xl font-light text-white tracking-wide leading-relaxed mb-4",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm font-light leading-relaxed max-w-2xl mx-auto whitespace-pre-line",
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
    <div className="bg-[#f4f7f4] text-slate-800 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-teal-100 sm:rounded-2xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b border-teal-100/70 bg-[#f4f7f4]/90 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={zenHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#f4f7f4]/98 backdrop-blur-md border-b border-teal-200 z-40 p-6 shadow-xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-teal-100">
              <span className="text-[10px] uppercase tracking-widest text-teal-700 font-medium">Calm Navigation</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-slate-800">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-3 font-sans">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-wider text-slate-700 hover:text-teal-800 py-1 transition"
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
        themeStyle={zenHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={zenAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-teal-100 bg-[#eef3ee]/40">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-teal-700 text-[10px] uppercase tracking-[0.25em] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200/60 inline-block font-medium">
                Mindful Products
              </span>
              <h2 className="text-xl sm:text-3xl font-light text-slate-800 tracking-wide">
                Holistic Collections
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="zen"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-teal-100 bg-white">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-teal-700 text-[10px] uppercase tracking-[0.25em] bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200/60 inline-block font-medium">
                Wellness & Care
              </span>
              <h2 className="text-xl sm:text-3xl font-light text-slate-800 tracking-wide">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="zen"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-teal-100 text-center bg-teal-50/50 max-w-4xl mx-auto">
          <p className="text-teal-700 text-[10px] uppercase tracking-[0.2em] mb-1 font-medium">Calm Living</p>
          <p className="text-base sm:text-lg font-light text-slate-800 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 border border-teal-300 text-teal-800 text-[10px] uppercase tracking-[0.15em] font-medium rounded-full hover:bg-teal-100/60 transition shadow-2xs"
            >
              <Instagram size={13} /> Follow Instagram
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-teal-100 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium text-teal-800 text-center mb-8">
            Atmospheric Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-2xl overflow-hidden border border-teal-100 shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-teal-100 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium text-teal-800 text-center mb-8">
            Guided Recordings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border border-teal-100 bg-slate-950 shadow-2xs w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[11px] font-medium text-slate-600 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-teal-100 text-center bg-teal-50/40">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium text-teal-800 mb-3">Client Tranquility</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-teal-200 bg-white text-slate-800 text-[10px] uppercase tracking-[0.2em] font-medium shadow-2xs hover:bg-teal-50/60 transition"
          >
            <Star size={12} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="zen"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 bg-slate-900 text-slate-200 text-center space-y-4">
        <p className="font-light text-sm tracking-widest uppercase text-teal-300">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto font-light leading-relaxed">{footerData.description}</p>}
        <div className="text-[11px] text-slate-400 space-y-1 font-light">
          {footerData.phone && <p>Phone: {footerData.phone}</p>}
          {footerData.email && <p>Email: {footerData.email}</p>}
          {footerData.address && <p>Location: {footerData.address}</p>}
        </div>
        <p className="text-[9px] text-slate-600 pt-4 border-t border-slate-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Peace & Balance Preserved.
        </p>
      </footer>
    </div>
  );
}
