import { useState } from "react";
import { Heart, Instagram, Menu, Phone, ShoppingBag, Star, X, Calendar, Sparkles } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * Theme 5: Salon & Spa
 * Suitable for: Beauty salons, luxury spas, wellness clinics, skincare studios.
 * Aesthetic: Botanical calm, sage undertones, organic treatment cards, tranquil appointment flow.
 */
export default function SalonSpaTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Lotus Sanctuary Spa";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-full shrink-0 border border-[#2D5A46]/30",
    bizNameClass: "font-serif text-sm sm:text-base tracking-[0.15em] text-slate-800 truncate font-normal",
    navLinkClass: "hover:text-[#2D5A46] transition text-[11px] uppercase tracking-widest font-medium text-slate-600",
    ctaClass: "hidden sm:inline-block px-4 py-2 bg-[#2D5A46] hover:bg-[#234737] text-white text-[11px] uppercase tracking-wider font-medium rounded-full transition shrink-0 ml-3 shadow-xs",
    mobileButtonClass: "md:hidden p-2 rounded-full text-slate-700 hover:bg-[#2D5A46]/10 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-[#F0F4F0] border border-[#2D5A46]/15 p-1.5 rounded-full",
    pillLinkClass: "px-3.5 py-1 rounded-full text-[11px] font-medium text-slate-700 hover:text-white hover:bg-[#2D5A46] transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "font-serif text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.12] mb-5 font-normal",
    subtitleClass: "text-[#2D5A46] font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-[#2D5A46] hover:bg-[#234737] text-white text-xs uppercase tracking-widest font-medium rounded-full shadow-md transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-[#2D5A46]/20 shadow-xl aspect-[4/3] max-h-96 w-full",
    cardClass: "bg-white border border-[#2D5A46]/15 rounded-3xl p-8 sm:p-12 shadow-lg space-y-4",
    badgeClass: "bg-[#2D5A46]/10 text-[#2D5A46] text-[10px] uppercase tracking-[0.2em] px-4 py-1.5 rounded-full inline-block mb-3 border border-[#2D5A46]/20 font-medium",
    overlayBg: "bg-slate-950/70",
    overlayTitleClass: "font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight leading-[1.12] mb-5",
    overlaySubtitleClass: "text-emerald-300 font-medium text-xs sm:text-sm uppercase tracking-[0.25em] mb-3",
    overlayDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-[#2D5A46]/15 bg-white",
    titleClass: "font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight leading-snug mb-4 font-normal",
    descClass: "text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-[#2D5A46] text-[10px] uppercase tracking-[0.2em] bg-[#F0F4F0] px-3.5 py-1.5 rounded-full border border-[#2D5A46]/20 inline-block mb-3",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-[#2D5A46]/20 shadow-sm aspect-square max-h-88 w-full group",
    cardClass: "bg-[#F6F8F6] border border-[#2D5A46]/15 rounded-3xl p-8 sm:p-12 shadow-xs space-y-5",
    bannerOverlayBg: "bg-slate-950/70",
    bannerTitleClass: "font-serif text-2xl sm:text-4xl font-normal text-white leading-tight mb-4 tracking-tight",
    bannerDescClass: "text-slate-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    <div className="bg-[#F6F8F6] text-slate-800 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-[#2D5A46]/20 sm:rounded-2xl shadow-xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-[#2D5A46]/15 bg-white/95 backdrop-blur-md sticky top-0 z-30 relative">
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

        {/* MOBILE MENU */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-white border-b border-[#2D5A46]/20 z-40 p-6 shadow-xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-[10px] uppercase font-serif tracking-widest text-[#2D5A46]">Spa Menu</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900"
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
                  className="px-4 py-2 rounded-xl text-slate-700 hover:text-[#2D5A46] hover:bg-[#F0F4F0] text-xs uppercase tracking-wider font-medium transition"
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
                  className="block text-center w-full py-3 bg-[#2D5A46] text-white font-medium text-xs rounded-full uppercase tracking-wider"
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

      {/* 4. SPA PRODUCTS / ORGANIC ESSENTIALS */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#2D5A46]/15 bg-[#F6F8F6]">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[#2D5A46] text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-white px-4 py-1.5 rounded-full border border-[#2D5A46]/20 inline-block">
                Botanical Wellness
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight font-normal">
                Beauty & Organic Skincare
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm font-light max-w-md mx-auto">
                Holistic oils, botanical elixirs, and salon-grade formulas for radiant skin.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="salon-spa"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. TREATMENTS & THERAPIES (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#2D5A46]/15 bg-white">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <span className="text-[#2D5A46] text-[10px] sm:text-xs uppercase tracking-[0.25em] bg-[#F6F8F6] px-4 py-1.5 rounded-full border border-[#2D5A46]/20 inline-block">
                Holistic Treatments
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-slate-900 tracking-tight font-normal">
                Spa Therapies & Rituals
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm font-light max-w-md mx-auto">
                Custom massages, detox facials, body wraps, and bespoke bridal hair styling.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="salon-spa"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-14 border-t border-[#2D5A46]/15 text-center bg-[#EBF2EB]">
          <p className="text-[10px] uppercase tracking-widest text-[#2D5A46] font-medium mb-1">Our Wellness Community</p>
          <p className="font-serif text-base sm:text-lg text-slate-800 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2D5A46] hover:bg-[#234737] text-white text-xs font-medium uppercase tracking-wider transition"
            >
              <Instagram size={14} /> Open Instagram Journal
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#2D5A46]/15 max-w-7xl mx-auto">
          <h2 className="font-serif text-xs uppercase tracking-widest text-[#2D5A46] text-center mb-8">
            Sanctuary Atmosphere
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-3xl overflow-hidden border border-[#2D5A46]/20 shadow-2xs">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-24 border-t border-[#2D5A46]/15 max-w-7xl mx-auto">
          <h2 className="font-serif text-xs uppercase tracking-widest text-[#2D5A46] text-center mb-8">
            Treatment Guides & Self-Care
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-2">
                  {vidId ? (
                    <div className="aspect-video rounded-3xl overflow-hidden border border-[#2D5A46]/20 bg-slate-900 shadow-xs w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "Spa video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="font-serif text-xs text-slate-700">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-12 border-t border-[#2D5A46]/15 text-center bg-white">
          <h2 className="font-serif text-xs uppercase tracking-widest text-[#2D5A46] mb-2">Guest Testimonials</h2>
          <p className="text-slate-500 text-xs mb-4">Rejuvenation and glow shared by our patrons</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F6F8F6] border border-[#2D5A46]/20 text-slate-800 font-medium text-xs hover:bg-[#2D5A46] hover:text-white transition"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT / BOOKING INQUIRY */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="salon-spa"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-16 sm:py-20 bg-[#16251E] text-slate-200 text-center space-y-4">
        <p className="font-serif text-base tracking-[0.2em] text-[#C2D8C6]">{bizName}</p>
        {footerData.description && <p className="text-slate-300 text-xs max-w-md mx-auto font-light">{footerData.description}</p>}
        <div className="text-xs text-slate-300 space-y-1 font-light pt-1">
          {footerData.phone && <p>📞 Sanctuary Appointment Desk: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Spa Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-400 pt-6 border-t border-slate-700 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Mindful Wellness & Holistic Beauty.
        </p>
      </footer>
    </div>
  );
}
