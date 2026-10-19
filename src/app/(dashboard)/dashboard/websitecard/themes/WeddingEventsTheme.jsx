import { useState } from "react";
import { Heart, Sparkles, Instagram, Menu, Phone, ShoppingBag, Star, X, Calendar, Wine, Music } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

/**
 * Theme 14: Wedding & Events
 * Suitable for: Wedding planners, bridal styling, luxury celebrations, event designers.
 * Aesthetic: Timeless romance, champagne & blush rose, graceful serif typography, delicate accents.
 */
export default function WeddingEventsTheme({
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

  const bizName = headerData.businessName || business?.businessName || "Élégance Wedding & Events";
  const logo = headerData.logo || headerData.logoUrl || business?.logoUrl;
  const heroImg = heroData.image || heroData.imageUrl || business?.logoUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image || business?.logoUrl;

  const headerTheme = {
    logoClass: "w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg shrink-0 border border-rose-200 shadow-2xs",
    bizNameClass: "font-serif italic text-base sm:text-lg tracking-normal sm:tracking-wide text-stone-900 truncate",
    navLinkClass: "hover:text-rose-600 transition text-xs font-serif italic tracking-wide text-stone-700",
    ctaClass: "hidden sm:inline-block px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-full transition shrink-0 ml-3 shadow-xs",
    mobileButtonClass: "md:hidden p-2 rounded-xl text-stone-700 hover:bg-rose-50 transition focus:outline-none",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-rose-50/70 border border-rose-200/80 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full text-xs font-medium text-stone-700 hover:text-white hover:bg-rose-600 transition",
  };

  const heroTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto",
    titleClass: "text-3xl sm:text-5xl lg:text-6xl font-serif text-stone-900 tracking-tight leading-[1.12] mb-4 italic font-normal",
    subtitleClass: "text-rose-700 font-medium text-xs sm:text-sm uppercase tracking-widest mb-3 flex items-center gap-2",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl font-light",
    buttonClass: "inline-flex items-center justify-center px-8 py-3.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium tracking-wider uppercase rounded-full shadow-md transition",
    imageContainerClass: "rounded-3xl overflow-hidden border border-rose-200 shadow-xl aspect-[4/3] max-h-96 w-full",
    cardClass: "bg-white/95 border border-rose-200 rounded-3xl p-8 sm:p-10 shadow-lg space-y-4 backdrop-blur-xs",
    badgeClass: "bg-rose-50 text-rose-800 text-[10px] sm:text-xs font-medium uppercase tracking-widest px-3.5 py-1.5 rounded-full inline-block mb-3 border border-rose-200",
    overlayBg: "bg-stone-950/70 backdrop-blur-xs",
    overlayTitleClass: "text-3xl sm:text-5xl font-serif text-white tracking-tight leading-[1.12] mb-4 italic font-normal",
    overlaySubtitleClass: "text-rose-200 font-medium text-xs sm:text-sm uppercase tracking-widest mb-3",
    overlayDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed mb-6 max-w-2xl mx-auto font-light",
  };

  const aboutTheme = {
    containerClass: "px-4 sm:px-8 py-16 sm:py-24 border-t border-rose-100 bg-[#FFFBFB]",
    titleClass: "text-2xl sm:text-4xl font-serif italic text-stone-900 tracking-tight leading-snug mb-3 font-normal",
    descClass: "text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light",
    badgeClass: "text-rose-700 font-medium text-[10px] sm:text-xs uppercase tracking-widest bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200 inline-block mb-3",
    imageContainerClass: "relative rounded-3xl overflow-hidden border border-rose-200 shadow-md aspect-square max-h-88 w-full group",
    cardClass: "bg-white border border-rose-200 rounded-3xl p-8 sm:p-10 shadow-xs space-y-4",
    bannerOverlayBg: "bg-stone-950/70",
    bannerTitleClass: "text-2xl sm:text-4xl font-serif italic text-white leading-tight mb-3 tracking-tight font-normal",
    bannerDescClass: "text-stone-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-light",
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
    <div className="min-h-screen bg-[#FFFDFD] text-stone-900 font-sans selection:bg-rose-600 selection:text-white">
      {/* Top Banner */}
      <div className="bg-[#FFF1F2] text-rose-900 text-[11px] py-2 px-4 sm:px-8 border-b border-rose-200 flex justify-between items-center tracking-wide font-serif italic">
        <span className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
          Bespoke Celebrations, Destination Weddings & Romantic Experiences
        </span>
        <span className="hidden sm:inline text-rose-700 font-sans text-[10px] uppercase tracking-widest not-italic">Accepting 2026 & 2027 Inquiries</span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex min-h-[56px] items-center py-2 sm:min-h-[72px] sm:py-3.5">
            <div className="min-w-0 flex-1">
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
          </div>
        </div>

        {/* Mobile Dropdown */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-rose-200 px-4 py-4 space-y-2">
            <div className="pb-2 border-b border-rose-100">
              <span className="text-[10px] uppercase font-serif tracking-widest text-rose-600">Celebration Menu</span>
            </div>
            <nav className="grid grid-cols-1 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href || item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-stone-700 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {headerData.ctaText && (
              <div className="pt-2">
                <a
                  href={headerData.ctaLink || "#contact"}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-full transition shadow-xs"
                >
                  {headerData.ctaText}
                </a>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <HeroSectionRenderer
        heroData={heroData}
        business={business}
        themeConfig={heroTheme}
        defaultSubtitle="Timeless Romance • Flawless Artistry"
        defaultTitle={`Unforgettable Celebrations by ${bizName}`}
        defaultDescription="We curate transcendent wedding experiences, intimate destination soirees, and bespoke celebrations where every exquisite detail is executed with grace."
        defaultButtonText="Explore Celebrations"
      />

      {/* Romantic Highlight Bar */}
      <section className="bg-white border-y border-rose-100 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-serif italic text-rose-700">350+</p>
            <p className="text-stone-500 text-[11px] uppercase tracking-wider mt-1">Weddings Curated</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-serif italic text-rose-700">12+</p>
            <p className="text-stone-500 text-[11px] uppercase tracking-wider mt-1">Global Destinations</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-serif italic text-rose-700">100%</p>
            <p className="text-stone-500 text-[11px] uppercase tracking-wider mt-1">Bespoke Design</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-serif italic text-rose-700">Top Rated</p>
            <p className="text-stone-500 text-[11px] uppercase tracking-wider mt-1">Bridal Excellence</p>
          </div>
        </div>
      </section>

      {/* Wedding Services & Coordination */}
      {services && services.length > 0 && (
        <section id="services" className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2">Our Artistry</span>
            <h2 className="text-2xl sm:text-4xl font-serif italic text-stone-900 tracking-tight">Curated Planning & Design Services</h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-3 font-light">
              From full destination coordination to bespoke floral styling, we transform your dream into reality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <OfferingCardRenderer
                key={service.id || index}
                item={service}
                index={index}
                theme="wedding-events"
                type="service"
              />
            ))}
          </div>
        </section>
      )}

      {/* Wedding Packages / Products */}
      {products && products.length > 0 && (
        <section id="products" className="py-16 sm:py-24 px-4 sm:px-8 bg-[#FFF7F7] border-t border-rose-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <span className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2">Celebration Collections</span>
              <h2 className="text-2xl sm:text-4xl font-serif italic text-stone-900 tracking-tight">Curated Packages & Bridal Touches</h2>
              <p className="text-stone-500 text-xs sm:text-sm mt-3 font-light">
                Carefully composed offerings tailored to your guest count, venue vision, and aesthetic desires.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product, index) => (
                <OfferingCardRenderer
                  key={product.id || index}
                  item={product}
                  index={index}
                  theme="wedding-events"
                  type="product"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <AboutSectionRenderer
        aboutData={aboutData}
        business={business}
        themeConfig={aboutTheme}
        defaultBadge="Our Story"
        defaultTitle="We Turn Love Stories Into Lifelong Memories"
        defaultDescription="Founded on the belief that wedding celebrations should be as effortless as they are breathtaking, our studio merges refined editorial aesthetics with seamless event production."
      />

      {/* Real Weddings Gallery */}
      {photosData && photosData.length > 0 && (
        <section id="photos" className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2">Gallery of Moments</span>
            <h2 className="text-2xl sm:text-3xl font-serif italic text-stone-900 tracking-tight">Real Celebrations & Vignettes</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {photosData.map((photo, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-rose-50 border border-rose-200">
                <img
                  src={photo.url || photo}
                  alt={`Wedding Moment ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bride & Groom Testimonials */}
      {reviewsData && reviewsData.items && reviewsData.items.length > 0 && (
        <section id="reviews" className="py-16 sm:py-24 px-4 sm:px-8 bg-white border-t border-rose-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-rose-700 font-medium text-xs uppercase tracking-widest block mb-2">Couples' Words</span>
              <h2 className="text-2xl sm:text-3xl font-serif italic text-stone-900 tracking-tight">Love Notes From Our Couples</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviewsData.items.map((rev, idx) => (
                <div key={idx} className="bg-[#FFFDFD] border border-rose-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
                  <div className="flex gap-1 text-rose-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-rose-500" />
                    ))}
                  </div>
                  <p className="text-stone-700 text-xs sm:text-sm font-serif italic leading-relaxed mb-6 font-light">
                    "{rev.reviewText || rev.text || rev.comment}"
                  </p>
                  <div className="border-t border-rose-100 pt-4">
                    <p className="font-medium text-xs text-stone-900">{rev.reviewerName || rev.name || "Newlyweds"}</p>
                    <p className="text-[10px] text-stone-500 mt-0.5">Verified Celebration</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <ContactSectionRenderer
        footerData={footerData}
        business={business}
        theme="wedding-events"
      />

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 text-xs border-t border-stone-800 py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            {showLogo && logo && (
              <img src={logo} alt={bizName} className="w-8 h-8 object-contain rounded-full border border-stone-700" />
            )}
            <span className="font-serif italic text-stone-200 text-base">{bizName}</span>
          </div>
          <p className="text-[11px] text-stone-500 font-serif italic">
            © {new Date().getFullYear()} {bizName}. Celebrating Love Across Continents.
          </p>
          <div className="flex gap-6 text-[11px]">
            <a href="#services" className="hover:text-stone-200 transition">Services</a>
            <a href="#products" className="hover:text-stone-200 transition">Packages</a>
            <a href="#contact" className="hover:text-stone-200 transition">Consultations</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
