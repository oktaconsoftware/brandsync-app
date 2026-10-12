import { useState } from "react";
import { Compass, Instagram, Menu, Phone, ShoppingBag, Star, X, Calendar, Sparkles } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * Theme 1: Luxury Hospitality
 * Suitable for: Hotels, resorts, luxury stays, boutique properties.
 * Aesthetic: Editorial luxury grandeur, champagne gold accents, obsidian charcoal, refined serif headlines.
 */
export default function LuxuryHospitalityTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Grand Sanctuary Resort";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-md shrink-0 border border-[#C5A880]/30",
    bizNameClass: "font-serif text-sm sm:text-base tracking-[0.2em] text-[#FDFBF7] uppercase truncate",
    navLinkClass: "hover:text-[#C5A880] transition-colors text-[11px] uppercase tracking-[0.15em] font-medium text-slate-300",
    ctaClass: "hidden sm:inline-block px-4 py-2 bg-gradient-to-r from-[#C5A880] to-[#b39369] text-slate-950 text-xs font-serif uppercase tracking-widest font-medium rounded-lg hover:brightness-110 transition shrink-0 ml-3 shadow-md",
    mobileButtonClass: "md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-2 bg-[#141418]/90 border border-[#C5A880]/30 px-3 py-1.5 rounded-full shadow-lg",
    pillLinkClass: "px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium text-slate-300 hover:text-slate-950 hover:bg-[#C5A880] transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "font-serif text-3xl sm:text-5xl lg:text-6xl text-[#FDFBF7] tracking-tight leading-[1.1] mb-5 font-normal",
    subtitleClass: "text-[#C5A880] font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.3em] mb-3",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-light font-sans",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-[#C5A880] to-[#b39369] text-slate-950 text-xs font-serif uppercase tracking-widest font-medium rounded-lg shadow-lg hover:brightness-110 transition",
    imageContainerClass: "rounded-2xl overflow-hidden border border-[#C5A880]/30 shadow-2xl aspect-[16/10] max-h-96 w-full",
    cardClass: "bg-[#141418] border border-[#C5A880]/25 rounded-2xl p-8 sm:p-10 shadow-2xl space-y-4",
    badgeClass: "text-[#C5A880] border border-[#C5A880]/30 bg-[#C5A880]/10 text-[10px] uppercase tracking-[0.25em] px-4 py-1.5 rounded-full inline-block mb-3",
    overlayBg: "bg-[#0c0d10]/80 backdrop-blur-xs",
    overlayTitleClass: "font-serif text-3xl sm:text-6xl text-white tracking-tight leading-[1.1] mb-5 font-normal",
    overlaySubtitleClass: "text-[#C5A880] font-medium text-xs sm:text-sm uppercase tracking-[0.3em] mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-light font-sans",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-[#C5A880]/20 bg-[#101014]",
    titleClass: "font-serif text-2xl sm:text-4xl text-[#FDFBF7] tracking-tight leading-snug mb-4 font-normal",
    descClass: "text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light font-sans",
    badgeClass: "text-[#C5A880] uppercase tracking-[0.25em] text-[10px] border border-[#C5A880]/30 bg-[#C5A880]/10 px-3.5 py-1 rounded-full inline-block mb-3",
    imageContainerClass: "relative rounded-2xl overflow-hidden border border-[#C5A880]/25 shadow-xl aspect-square max-h-96 w-full group",
    cardClass: "bg-[#141418] border border-[#C5A880]/20 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-5",
    bannerOverlayBg: "bg-[#0c0d10]/80",
    bannerTitleClass: "font-serif text-2xl sm:text-5xl text-[#FDFBF7] leading-tight mb-4 tracking-tight font-normal",
    bannerDescClass: "text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light font-sans",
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
    <div className="bg-[#0c0d10] text-[#FDFBF7] font-sans text-xs min-h-screen w-full overflow-x-hidden border border-[#C5A880]/20 sm:rounded-2xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-[#C5A880]/20 bg-[#121318]/95 backdrop-blur-md sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={headerTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER MENU DRAWER */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#141418]/95 backdrop-blur-lg border-b border-[#C5A880]/30 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[#C5A880]/20">
              <span className="text-[10px] uppercase font-serif tracking-[0.25em] text-[#C5A880]">Sanctuary Directory</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-serif text-slate-200 hover:text-[#C5A880] hover:bg-[#C5A880]/10 text-xs uppercase tracking-wider transition"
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
                  className="block text-center w-full py-3 bg-gradient-to-r from-[#C5A880] to-[#b39369] text-slate-950 font-serif uppercase tracking-widest text-xs font-medium rounded-xl shadow-md"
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
        themeStyle={heroTheme}
      />

      {/* 3. ABOUT SANCTUARY */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. LUXURY SUITES & PACKAGES (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#C5A880]/20 bg-[#0c0d10]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[#C5A880] font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#C5A880]/10 px-4 py-1.5 rounded-full border border-[#C5A880]/30 inline-block">
                Exclusive Accommodations
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#FDFBF7] font-normal tracking-tight">
                Suites & Private Villas
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto font-sans">
                Curated sanctuaries designed with understated luxury, private terraces, and bespoke concierge care.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="hospitality-luxury"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. EXPERIENCES & AMENITIES (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#C5A880]/20 bg-[#101014]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[#C5A880] font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#C5A880]/10 px-4 py-1.5 rounded-full border border-[#C5A880]/30 inline-block">
                Curated Amenities
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#FDFBF7] font-normal tracking-tight">
                Resort Experiences & Concierge
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm font-light max-w-xl mx-auto font-sans">
                From cliffside private dining to bespoke holistic spa rituals and yacht excursions.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="hospitality-luxury"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM SHOWCASE */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 border-t border-[#C5A880]/20 text-center bg-[#0e0f13]">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] mb-1 font-serif">Moments of Tranquility</p>
          <p className="font-serif text-lg sm:text-xl text-slate-100 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-[#C5A880]/40 text-[#C5A880] hover:bg-[#C5A880] hover:text-slate-950 font-serif text-xs uppercase tracking-widest transition"
            >
              <Instagram size={14} /> View Instagram Feed
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#C5A880]/20 max-w-7xl mx-auto">
          <div className="text-center space-y-2 mb-10">
            <span className="text-[#C5A880] text-[10px] uppercase tracking-[0.25em] font-serif">Visual Narrative</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-slate-100 font-normal">Property Gallery</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-[4/5] rounded-xl overflow-hidden border border-[#C5A880]/25 shadow-md">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE FILMS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#C5A880]/20 max-w-7xl mx-auto">
          <div className="text-center space-y-2 mb-10">
            <span className="text-[#C5A880] text-[10px] uppercase tracking-[0.25em] font-serif">Cinematic Glimpse</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-slate-100 font-normal">Resort Cinematics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-2">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border border-[#C5A880]/30 bg-black shadow-xl w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "Resort Video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="font-serif text-xs text-slate-300 tracking-wide">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GUEST REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-18 border-t border-[#C5A880]/20 text-center bg-[#101014]">
          <span className="text-[#C5A880] text-[10px] uppercase tracking-[0.25em] font-serif block mb-2">Guest Testimonials</span>
          <h2 className="font-serif text-2xl text-slate-100 mb-3 font-normal">Exceptional Experiences</h2>
          <p className="text-slate-400 text-xs mb-6 max-w-md mx-auto font-light">Rated 5 Stars by world travelers and discerning guests</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#C5A880]/15 border border-[#C5A880]/40 text-[#C5A880] hover:bg-[#C5A880] hover:text-slate-950 font-serif text-xs uppercase tracking-widest transition"
          >
            <Star size={14} className="text-[#C5A880] fill-[#C5A880]" /> Read Verified Reviews
          </a>
        </section>
      )}

      {/* 10. CONCIERGE CONTACT */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="hospitality-luxury"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-[#090a0d] border-t border-[#C5A880]/20 text-slate-300 text-center space-y-4">
        <p className="font-serif text-lg tracking-[0.25em] text-[#C5A880] uppercase">{bizName}</p>
        {footerData.description && (
          <p className="text-slate-400 text-xs max-w-md mx-auto font-light font-sans">{footerData.description}</p>
        )}
        <div className="text-xs text-slate-400 space-y-1 font-light font-sans pt-2">
          {footerData.phone && <p>Concierge Desk: {footerData.phone}</p>}
          {footerData.email && <p>Reservations: {footerData.email}</p>}
          {footerData.address && <p>Estate Coordinates: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-6 border-t border-slate-900 max-w-xl mx-auto font-sans">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved. Designed for Exceptional Stays.
        </p>
      </footer>
    </div>
  );
}
