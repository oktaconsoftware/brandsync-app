import { useState } from "react";
import { Instagram, Star, X, Award } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function HeritageTheme({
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

  const heritageHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-lg border border-amber-900/20 shrink-0 bg-[#f7f3eb] p-0.5 shadow-2xs",
    bizNameClass: "font-serif font-medium text-xs sm:text-sm tracking-wide text-amber-950 truncate",
    navLinkClass: "hover:text-amber-800 transition font-serif text-[11px] font-medium text-amber-900/80",
    ctaClass: "hidden sm:inline-block px-3.5 sm:px-4 py-1.5 sm:py-2 bg-amber-900 hover:bg-amber-950 text-amber-50 font-serif text-[11px] sm:text-xs font-medium rounded-xl shadow-2xs transition shrink-0 ml-2",
    mobileButtonClass: "md:hidden p-2 rounded-xl bg-amber-100/60 border border-amber-900/20 text-amber-900 hover:bg-amber-200/50 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-1.5 bg-[#f7f3eb] border border-amber-900/20 p-1.5 rounded-full shadow-2xs",
    pillLinkClass: "px-3.5 py-1 rounded-full font-serif text-[11px] font-medium text-amber-900/80 hover:text-amber-950 hover:bg-white transition",
  };

  const heritageHeroTheme = {
    containerClass: "px-4 sm:px-6 py-12 sm:py-20 max-w-6xl mx-auto border-b border-amber-900/15",
    titleClass: "font-serif text-3xl sm:text-5xl font-medium text-amber-950 leading-tight mb-4 tracking-tight",
    subtitleClass: "text-amber-900 font-serif text-xs uppercase tracking-widest mb-4 bg-amber-100/80 px-3.5 py-1 rounded-md border border-amber-300/60 inline-block font-medium",
    descClass: "text-amber-900/75 text-xs sm:text-sm leading-relaxed mb-8 font-sans max-w-xl",
    buttonClass: "inline-block px-7 sm:px-8 py-3 bg-amber-900 hover:bg-amber-950 text-amber-50 font-serif text-xs uppercase tracking-wider font-medium rounded-xl shadow-2xs hover:shadow-xs transition",
    imageContainerClass: "rounded-2xl overflow-hidden border-2 border-amber-900/20 shadow-md max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-[#fdfbf7] border-2 border-amber-900/20 rounded-2xl p-6 sm:p-8 shadow-sm space-y-3",
    badgeClass: "bg-amber-900 text-amber-50 font-serif text-[10px] uppercase tracking-widest px-3 py-1 rounded inline-block font-medium",
    overlayBg: "bg-amber-950/85 backdrop-blur-[2px]",
    overlayTitleClass: "font-serif text-3xl sm:text-5xl font-medium text-amber-50 leading-tight mb-4",
    overlaySubtitleClass: "text-amber-300 font-serif text-xs uppercase tracking-widest mb-4 font-medium",
    overlayDescClass: "text-amber-100 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto font-sans",
  };

  const heritageAboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-b border-amber-900/15 bg-[#f7f3eb] max-w-6xl mx-auto",
    titleClass: "font-serif text-2xl sm:text-4xl font-medium text-amber-950 leading-tight mb-3",
    descClass: "text-amber-900/80 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans",
    badgeClass: "text-amber-900 font-serif font-medium text-[10px] uppercase tracking-widest bg-amber-200/50 px-3 py-1 rounded border border-amber-300 inline-block mb-2",
    imageContainerClass: "relative rounded-2xl overflow-hidden border-2 border-amber-900/20 shadow-sm aspect-square max-h-80 w-full group",
    cardClass: "bg-[#fdfbf7] border border-amber-900/20 rounded-2xl p-6 sm:p-10 shadow-2xs space-y-4",
    bannerOverlayBg: "bg-amber-950/85 backdrop-blur-[2px]",
    bannerTitleClass: "font-serif text-2xl sm:text-4xl font-medium text-amber-50 leading-tight mb-3",
    bannerDescClass: "text-amber-100 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-sans",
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
    <div className="bg-[#fdfbf7] text-amber-950 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-amber-900/20 sm:rounded-xl shadow-md relative">
      {/* 1. HEADER */}
      <header className="border-b border-amber-900/15 bg-[#fdfbf7]/95 backdrop-blur sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={heritageHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#fdfbf7] border-b-2 border-amber-900/30 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-amber-900/15">
              <span className="font-serif text-xs font-medium uppercase tracking-widest text-amber-900">Directory</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-amber-800 hover:text-amber-950">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-3 font-serif">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs uppercase font-medium tracking-wider text-amber-900 hover:text-amber-950 py-1 transition"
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
        themeStyle={heritageHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={heritageAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-amber-900/15 bg-[#f7f3eb]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="font-serif text-amber-900 font-medium text-xs uppercase tracking-widest bg-amber-200/50 px-3.5 py-1 rounded border border-amber-300 inline-block">
                Artisanal Products
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-amber-950 tracking-tight">
                Heritage Collections
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeProducts.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="product"
                  theme="heritage"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-amber-900/15 bg-[#fdfbf7]">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-1.5">
              <span className="font-serif text-amber-900 font-medium text-xs uppercase tracking-widest bg-amber-200/50 px-3.5 py-1 rounded border border-amber-300 inline-block">
                Master Services
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-amber-950 tracking-tight">
                Services Offered
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((item) => (
                <OfferingCardRenderer
                  key={item.id || item.title}
                  item={item}
                  type="service"
                  theme="heritage"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-amber-900/15 text-center bg-[#f7f3eb] max-w-4xl mx-auto">
          <p className="font-serif text-xs font-medium uppercase tracking-widest text-amber-800 mb-1">Our Journal</p>
          <p className="font-serif text-lg sm:text-xl font-medium text-amber-950 mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-900 text-amber-50 font-serif text-xs uppercase tracking-wider font-medium hover:bg-amber-950 transition shadow-2xs"
            >
              <Instagram size={14} /> Visit Instagram Profile
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-amber-900/15 max-w-6xl mx-auto">
          <h2 className="font-serif text-xs uppercase tracking-widest font-medium text-amber-900 text-center mb-8">
            Heritage Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-xl overflow-hidden border border-amber-900/20 shadow-2xs group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b border-amber-900/15 max-w-6xl mx-auto">
          <h2 className="font-serif text-xs uppercase tracking-widest font-medium text-amber-900 text-center mb-8">
            Featured Archives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1.5">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden border border-amber-900/20 bg-amber-950 shadow-sm w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="font-serif text-xs font-medium text-amber-950 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b border-amber-900/15 text-center bg-[#f7f3eb]">
          <h2 className="font-serif text-base font-medium text-amber-950 mb-2">Honorable Client Reviews</h2>
          <p className="text-amber-900/70 text-xs mb-4">Read authentic reflections on Google</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#fdfbf7] border border-amber-900/20 text-amber-950 font-serif font-medium text-xs shadow-2xs hover:bg-amber-100/50 transition"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="heritage"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 bg-amber-950 text-amber-100 text-center space-y-3">
        <p className="font-serif font-medium text-sm text-amber-300">{bizName}</p>
        {footerData.description && <p className="text-amber-200/80 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] sm:text-xs text-amber-300 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[9px] sm:text-[10px] text-amber-400/60 pt-4 border-t border-amber-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Heritage Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
