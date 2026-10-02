import { useState } from "react";
import { Instagram, Star, X } from "lucide-react";
import { formatPrice, getNavigationItems, getYouTubeVideoId } from "./helpers";
import HeroSectionRenderer from "./HeroSectionRenderer";
import AboutSectionRenderer from "./AboutSectionRenderer";
import HeaderSectionRenderer from "./HeaderSectionRenderer";
import OfferingCardRenderer from "./OfferingCardRenderer";
import ContactSectionRenderer from "./ContactSectionRenderer";

export default function EditorialTheme({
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

  const editorialHeaderTheme = {
    logoClass: "w-8 h-8 object-contain rounded-none border border-zinc-900 shrink-0 bg-white p-0.5 shadow-2xs",
    bizNameClass: "font-serif font-medium text-sm sm:text-base tracking-tight text-zinc-900 truncate uppercase",
    navLinkClass: "hover:underline transition font-mono text-[11px] font-medium text-zinc-700 uppercase tracking-wider",
    ctaClass: "hidden sm:inline-block px-4 py-1.5 bg-zinc-900 text-white font-mono text-[10px] uppercase font-medium tracking-widest hover:bg-zinc-800 transition shrink-0 ml-2 shadow-[2px_2px_0px_0px_rgba(24,24,27,1)]",
    mobileButtonClass: "md:hidden p-2 rounded-none border border-zinc-900 bg-white text-zinc-900 hover:bg-zinc-100 transition focus:outline-none shadow-2xs",
    pillNavClass: "hidden md:flex items-center gap-2 bg-zinc-100 border border-zinc-900 p-1 rounded-none shadow-[2px_2px_0px_0px_rgba(24,24,27,1)]",
    pillLinkClass: "px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-800 hover:bg-zinc-900 hover:text-white transition",
  };

  const editorialHeroTheme = {
    containerClass: "px-4 sm:px-8 py-12 sm:py-20 max-w-6xl mx-auto border-b-2 border-zinc-900",
    titleClass: "font-serif text-3xl sm:text-5xl font-medium text-zinc-950 leading-tight mb-4 tracking-tight",
    subtitleClass: "font-mono text-zinc-600 font-medium text-xs uppercase tracking-widest mb-3 border-b border-zinc-900 pb-1 inline-block",
    descClass: "text-zinc-700 text-xs sm:text-sm leading-relaxed mb-8 font-sans max-w-xl",
    buttonClass: "inline-block px-7 sm:px-8 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-widest font-medium shadow-[3px_3px_0px_0px_rgba(24,24,27,0.8)] transition",
    imageContainerClass: "rounded-none overflow-hidden border-2 border-zinc-900 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] max-h-80 sm:max-h-96 w-full",
    cardClass: "bg-white border-2 border-zinc-900 rounded-none p-6 sm:p-10 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] space-y-4",
    badgeClass: "bg-zinc-900 text-white font-mono text-[9px] uppercase tracking-widest px-3 py-1 inline-block",
    overlayBg: "bg-zinc-950/85 backdrop-blur-[2px]",
    overlayTitleClass: "font-serif text-3xl sm:text-5xl font-medium text-white leading-tight mb-4",
    overlaySubtitleClass: "font-mono text-zinc-300 font-medium text-xs uppercase tracking-widest mb-3",
    overlayDescClass: "text-zinc-200 text-xs sm:text-sm leading-relaxed mb-8 max-w-xl mx-auto font-sans",
  };

  const editorialAboutTheme = {
    containerClass: "px-4 sm:px-8 py-14 sm:py-20 border-b-2 border-zinc-900 bg-[#f4f3ee] max-w-6xl mx-auto",
    titleClass: "font-serif text-2xl sm:text-4xl font-medium text-zinc-900 leading-tight mb-4",
    descClass: "text-zinc-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans",
    badgeClass: "font-mono text-zinc-900 font-medium text-[10px] uppercase tracking-widest border border-zinc-900 px-3 py-1 inline-block mb-3 bg-white",
    imageContainerClass: "relative rounded-none overflow-hidden border-2 border-zinc-900 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] aspect-square max-h-80 w-full",
    cardClass: "bg-white border-2 border-zinc-900 rounded-none p-6 sm:p-10 shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] space-y-4",
    bannerOverlayBg: "bg-zinc-950/85 backdrop-blur-[2px]",
    bannerTitleClass: "font-serif text-2xl sm:text-4xl font-medium text-white leading-tight mb-4",
    bannerDescClass: "text-zinc-200 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto whitespace-pre-line font-sans",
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
    <div className="bg-[#faf9f5] text-zinc-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border-2 border-zinc-900 shadow-xl relative">
      {/* 1. HEADER */}
      <header className="border-b-2 border-zinc-900 bg-[#faf9f5] sticky top-0 z-30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          <HeaderSectionRenderer
            style={headerData.style}
            headerData={headerData}
            business={business}
            navItems={navItems}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            themeStyle={editorialHeaderTheme}
            showLogo={showLogo}
          />
        </div>

        {/* MOBILE HAMBURGER DRAWER (CONTAINED INSIDE PREVIEW) */}
        {headerData.showNavigation !== false && isMobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 bg-[#faf9f5] border-b-2 border-zinc-900 z-40 p-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-900">Index & Directory</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-zinc-500 hover:text-zinc-900">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col space-y-3 font-mono">
              {navItems.map((item) => (
                <a
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs uppercase tracking-wider text-zinc-800 hover:underline py-1 font-medium"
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
        themeStyle={editorialHeroTheme}
      />

      {/* 3. ABOUT US */}
      <AboutSectionRenderer
        style={aboutData.style}
        aboutData={aboutData}
        aboutImg={aboutImg}
        bizName={bizName}
        themeStyle={editorialAboutTheme}
      />

      {/* 4. PRODUCTS SECTION */}
      {activeProducts.length > 0 && (
        <section id="products" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b-2 border-zinc-900 max-w-6xl mx-auto space-y-8">
          <div className="border-b-2 border-zinc-900 pb-3 flex items-center justify-between">
            <h2 className="font-serif text-xl sm:text-3xl font-medium text-zinc-900">
              The Product Archive
            </h2>
            <span className="font-mono text-xs text-zinc-500 font-medium uppercase tracking-widest">
              [ {activeProducts.length} Items ]
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {activeProducts.map((item) => (
              <OfferingCardRenderer
                key={item.id || item.title}
                item={item}
                type="product"
                theme="editorial"
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. SERVICES SECTION */}
      {activeServices.length > 0 && (
        <section id="services" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b-2 border-zinc-900 max-w-6xl mx-auto space-y-8">
          <div className="border-b-2 border-zinc-900 pb-3 flex items-center justify-between">
            <h2 className="font-serif text-xl sm:text-3xl font-medium text-zinc-900">
              Services & Editorial Work
            </h2>
            <span className="font-mono text-xs text-zinc-500 font-medium uppercase tracking-widest">
              [ {activeServices.length} Services ]
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {activeServices.map((item) => (
              <OfferingCardRenderer
                key={item.id || item.title}
                item={item}
                type="service"
                theme="editorial"
              />
            ))}
          </div>
        </section>
      )}

      {/* 6. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b-2 border-zinc-900 text-center bg-white max-w-4xl mx-auto my-8 border-2 shadow-[3px_3px_0px_0px_rgba(24,24,27,1)]">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 font-medium mb-1">Social Wire</p>
          <p className="font-serif text-lg sm:text-xl font-medium text-zinc-900 mb-4">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs uppercase tracking-wider font-medium shadow-[2px_2px_0px_0px_rgba(0,0,0,0.4)] transition"
            >
              <Instagram size={14} /> View On Instagram
            </a>
          )}
        </section>
      )}

      {/* 7. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="photos" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b-2 border-zinc-900 max-w-6xl mx-auto">
          <h2 className="font-serif text-xl sm:text-2xl font-medium text-zinc-900 text-center mb-8">
            Visual Press Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square border-2 border-zinc-900 overflow-hidden shadow-[2px_2px_0px_0px_rgba(24,24,27,1)] group">
                <img src={photo.url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="youtube" className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-20 border-b-2 border-zinc-900 max-w-6xl mx-auto">
          <h2 className="font-serif text-xl sm:text-2xl font-medium text-zinc-900 text-center mb-8">
            Featured Broadcasts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-2">
                  {vidId ? (
                    <div className="aspect-video border-2 border-zinc-900 bg-zinc-950 shadow-[3px_3px_0px_0px_rgba(24,24,27,1)] w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="font-mono text-xs font-medium text-zinc-800 truncate uppercase">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="scroll-mt-20 px-4 sm:px-6 py-10 sm:py-14 border-b-2 border-zinc-900 text-center bg-[#f4f3ee]">
          <h2 className="font-serif text-xl font-medium text-zinc-900 mb-2">Editorial Endorsements</h2>
          <p className="text-zinc-600 text-xs mb-4 font-sans">Verified impressions and client remarks on Google</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-zinc-900 bg-white text-zinc-900 font-mono text-xs uppercase font-medium shadow-[2px_2px_0px_0px_rgba(24,24,27,1)] hover:bg-zinc-100 transition"
          >
            <Star size={14} className="text-amber-500 fill-amber-500" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 10. CONTACT US */}
      <ContactSectionRenderer
        business={business}
        footerData={footerData}
        theme="editorial"
      />

      {/* 11. FOOTER */}
      <footer className="scroll-mt-20 px-4 sm:px-8 py-12 sm:py-16 bg-zinc-950 text-white text-center space-y-4">
        <p className="font-serif font-medium text-base tracking-wider uppercase text-zinc-100">{bizName}</p>
        {footerData.description && <p className="text-zinc-400 text-xs max-w-md mx-auto font-sans">{footerData.description}</p>}
        <div className="font-mono text-[11px] text-zinc-300 space-y-1">
          {footerData.phone && <p>Tel: {footerData.phone}</p>}
          {footerData.email && <p>Email: {footerData.email}</p>}
          {footerData.address && <p>Office: {footerData.address}</p>}
        </div>
        <p className="font-mono text-[10px] text-zinc-600 pt-4 border-t border-zinc-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. Publication Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
