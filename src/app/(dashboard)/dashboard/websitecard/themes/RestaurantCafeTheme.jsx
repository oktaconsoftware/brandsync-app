import { useState } from "react";
import { UtensilsCrossed, Instagram, Menu, Phone, ShoppingBag, Star, X, Clock, Flame } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * Theme 2: Restaurant & Cafe
 * Suitable for: Restaurants, cafes, bakeries, bistros, culinary brands.
 * Aesthetic: Warm culinary editorial, roasted terracotta accents, appetizing food cards, online ordering.
 */
export default function RestaurantCafeTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Artisan Kitchen & Cafe";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-cover rounded-xl shrink-0 border border-amber-200 shadow-xs",
    bizNameClass: "font-bold text-sm sm:text-base tracking-tight text-stone-900 truncate",
    navLinkClass: "hover:text-amber-700 transition-colors text-xs font-bold text-stone-700",
    ctaClass: "hidden sm:inline-block px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition shrink-0 ml-3 shadow-xs",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-stone-700 hover:bg-amber-50 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-amber-50/80 border border-amber-200/80 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full text-xs font-bold text-stone-700 hover:text-white hover:bg-amber-600 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.12] mb-4",
    subtitleClass: "text-amber-700 font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl font-normal",
    buttonClass: "inline-flex items-center justify-center px-7 py-3.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-md transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-amber-200 shadow-xl aspect-[4/3] max-h-96 w-full",
    cardClass: "bg-white border border-amber-200 rounded-3xl p-8 sm:p-10 shadow-lg space-y-4",
    badgeClass: "bg-amber-100 text-amber-800 text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-3 border border-amber-200",
    overlayBg: "bg-stone-950/75 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12] mb-4",
    overlaySubtitleClass: "text-amber-400 font-bold text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl mx-auto font-normal",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-200/70 bg-white",
    titleClass: "text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-snug mb-3",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-normal",
    badgeClass: "text-amber-800 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200 inline-block mb-3",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-amber-200 shadow-md aspect-square max-h-88 w-full group",
    cardClass: "bg-[#FDFBF7] border border-amber-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-4",
    bannerOverlayBg: "bg-stone-950/75",
    bannerTitleClass: "text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-3 tracking-tight",
    bannerDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-normal",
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
    <div className="bg-[#FDFBF7] text-stone-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-amber-200/80 sm:rounded-2xl shadow-xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-amber-200/70 bg-white/95 backdrop-blur-md sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 sm:py-4">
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
          <div className="md:hidden absolute top-full inset-x-0 bg-white/95 backdrop-blur-md border-b border-amber-200 z-40 p-5 shadow-xl space-y-3 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-amber-100">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-700">Kitchen Menu</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-900"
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
                  className="px-4 py-2.5 rounded-xl font-bold text-stone-700 hover:text-amber-700 hover:bg-amber-50 text-xs transition"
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
                  className="block text-center w-full py-2.5 bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs"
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

      {/* 3. ABOUT US / OUR KITCHEN STORY */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={aboutTheme}
      />

      {/* 4. DISHES & MENU (PRODUCTS) */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-200/80 bg-[#FDFBF7]">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-amber-800 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200 inline-block">
                Our Kitchen Menu
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                Featured Dishes & Specials
              </h2>
              <p className="text-stone-500 text-xs sm:text-sm max-w-lg mx-auto font-normal">
                Crafted with fresh seasonal ingredients, rich spices, and authentic culinary heritage.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="restaurant-cafe"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. CATERING & PRIVATE DINING (SERVICES) */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-200/80 bg-white">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-amber-800 font-bold text-[10px] sm:text-xs uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200 inline-block">
                Culinary Services
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                Catering & Private Banquets
              </h2>
              <p className="text-stone-500 text-xs sm:text-sm max-w-lg mx-auto font-normal">
                Live chef counters, wedding catering, corporate box meals, and celebration menus.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="restaurant-cafe"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-12 border-t border-amber-200/80 text-center bg-amber-50/50">
          <p className="text-[10px] uppercase tracking-widest font-bold text-amber-700 mb-1">From Our Tables</p>
          <p className="text-base sm:text-lg font-bold text-stone-900 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition"
            >
              <Instagram size={14} /> View On Instagram
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTO GALLERY */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-200/80 max-w-7xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-bold text-amber-800 text-center mb-8">
            Food & Dining Atmosphere
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-2xl overflow-hidden border border-amber-200 shadow-2xs">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-20 border-t border-amber-200/80 max-w-7xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-bold text-amber-800 text-center mb-8">
            Behind the Recipe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-2xl overflow-hidden border border-amber-200 bg-stone-900 shadow-xs w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "Kitchen video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-xs font-bold text-stone-700 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-12 border-t border-amber-200/80 text-center bg-white">
          <h2 className="text-xs uppercase tracking-widest font-bold text-amber-800 mb-2">Customer Ratings</h2>
          <p className="text-stone-500 text-xs mb-4">Loved by foodies and families alike</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs shadow-2xs hover:bg-amber-100 transition"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT / ORDER ENQUIRY */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="restaurant-cafe"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-14 sm:py-18 bg-[#1C1917] text-stone-200 text-center space-y-3">
        <p className="font-bold text-base text-amber-500">{bizName}</p>
        {footerData.description && <p className="text-stone-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-xs text-stone-300 space-y-1 pt-1 font-normal">
          {footerData.phone && <p>📞 Ordering Hotline: {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 Restaurant Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-stone-500 pt-4 border-t border-stone-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Fresh Food & Hearty Flavors.
        </p>
      </footer>
    </div>
  );
}
