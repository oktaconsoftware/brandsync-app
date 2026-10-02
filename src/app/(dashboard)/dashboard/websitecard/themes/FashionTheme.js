import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function FashionTheme({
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

  const fashionHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-full shrink-0 border border-stone-200 shadow-2xs",
    bizNameClass: "font-serif italic font-medium text-sm sm:text-base tracking-wide text-stone-900 truncate",
    navLinkClass: "hover:text-rose-950 transition font-serif italic text-xs text-stone-600",
    ctaClass: "hidden sm:inline-block px-3.5 sm:px-4 py-1.5 sm:py-2 bg-stone-900 text-stone-100 text-[10px] uppercase font-medium tracking-widest rounded-full hover:bg-stone-800 transition shrink-0 ml-2 shadow-2xs",
    mobileButtonClass: "md:hidden p-2 rounded-full bg-white border border-stone-200 text-stone-800 hover:bg-stone-100 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-2 bg-stone-200/70 border border-stone-300/60 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full font-serif italic text-xs text-stone-700 hover:text-rose-950 hover:bg-white transition",
  };

  const fashionHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 text-center max-w-6xl mx-auto border-b border-stone-200/80",
    titleClass: "font-serif italic text-3xl sm:text-5xl text-stone-900 leading-tight mb-4 tracking-normal",
    subtitleClass: "text-stone-500 uppercase tracking-widest text-[10px] sm:text-xs font-medium mb-4",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-md mx-auto",
    buttonClass: "inline-block px-6 sm:px-7 py-2.5 sm:py-3 bg-rose-950 text-rose-50 text-[10px] uppercase tracking-widest font-medium rounded-full shadow-sm hover:bg-rose-900 transition",
    imageContainerClass: "rounded-2xl overflow-hidden shadow-sm border border-stone-200/80 max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3",
    badgeClass: "font-serif italic text-rose-900 text-xs uppercase tracking-widest px-3 py-1 bg-rose-50 rounded-full border border-rose-100 inline-block",
    overlayBg: "bg-stone-950/75 backdrop-blur-[2px]",
    overlayTitleClass: "font-serif italic text-3xl sm:text-5xl text-white leading-tight mb-4",
    overlaySubtitleClass: "text-rose-200 uppercase tracking-widest text-[10px] sm:text-xs font-medium mb-4",
    overlayDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto",
  };

  const fashionAboutTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 bg-stone-100/60 max-w-6xl mx-auto",
    titleClass: "font-serif italic text-2xl sm:text-4xl text-stone-900 leading-snug mb-3",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans",
    badgeClass: "font-serif italic text-rose-900 text-xs uppercase tracking-widest inline-block mb-2",
    imageContainerClass: "rounded-2xl overflow-hidden aspect-[4/5] shadow-sm border border-stone-200 max-h-80 w-full",
    cardClass: "bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-4",
    bannerOverlayBg: "bg-stone-950/75 backdrop-blur-[2px]",
    bannerTitleClass: "font-serif italic text-2xl sm:text-4xl text-white leading-snug mb-3",
    bannerDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-sans",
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
    <div className="bg-stone-50 text-stone-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-stone-200 sm:rounded-xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b border-stone-200 bg-stone-100 sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={fashionHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER NAV OVERLAY (FASHION THEME - CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-stone-100/98 backdrop-blur-md border-b border-rose-200 z-40 p-6 shadow-xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 font-serif italic">
              <span className="text-xs text-stone-500 font-medium">The Directory</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-stone-400 hover:text-stone-900">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-3 font-serif italic text-sm">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-stone-800 hover:text-rose-900 transition"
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
        themeStyle={fashionHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={fashionAboutTheme}
      />

      {/* 4. PRODUCTS SECTION (Independent Section) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 bg-stone-50/50">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="font-serif italic text-xs uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-100 text-rose-900 inline-block">
                The Collection
              </span>
              <h2 className="text-xl sm:text-3xl font-serif text-stone-900 tracking-tight font-normal">
                Featured Products
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="fashion"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION (Independent Section) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 bg-white">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="font-serif italic text-xs uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-100 text-rose-900 inline-block">
                Tailoring & Services
              </span>
              <h2 className="text-xl sm:text-3xl font-serif text-stone-900 tracking-tight font-normal">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="fashion"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-8 sm:py-12 border-t border-stone-200 text-center bg-rose-50/40 max-w-4xl mx-auto">
          <p className="font-serif italic text-base text-stone-900 mb-1">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase font-medium tracking-widest text-stone-700 hover:text-stone-950 transition"
            >
              <Instagram size={13} /> View Journal on Instagram
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 max-w-6xl mx-auto">
          <h2 className="font-serif italic text-base sm:text-lg text-stone-800 text-center mb-6 sm:mb-10">
            Editorial Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-[3/4] rounded-xl overflow-hidden border border-stone-200/80 shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 max-w-6xl mx-auto">
          <h2 className="font-serif italic text-base sm:text-lg text-stone-800 text-center mb-6 sm:mb-10">
            Runway & Behind The Scenes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden bg-stone-900 border border-stone-200 w-full shadow-2xs">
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
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-t border-stone-200 text-center max-w-4xl mx-auto">
          <h2 className="font-serif italic text-base sm:text-lg text-stone-800 mb-3">Customer Stories</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 text-stone-800 text-[10px] uppercase font-medium tracking-widest hover:bg-stone-100 transition shadow-2xs"
          >
            <Star size={12} className="text-amber-500 fill-amber-500" /> Read Reviews
          </a>
        </section>
      )}

      {/* 9. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="fashion"
      />

      {/* 10. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-10 sm:py-16 bg-stone-900 text-stone-100 text-center space-y-3">
        <p className="font-serif italic text-base">{bizName}</p>
        {footerData.description && <p className="text-stone-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] text-stone-300 space-y-1">
          {footerData.phone && <p>{footerData.phone}</p>}
          {footerData.email && <p>{footerData.email}</p>}
          {footerData.address && <p>{footerData.address}</p>}
        </div>
        <p className="text-[9px] text-stone-500 pt-4 border-t border-stone-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

