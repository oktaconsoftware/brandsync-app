import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getYouTubeVideoId } from "./helpers";

export default function MinimalTheme({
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
  const heroImg = heroData.image || heroData.imageUrl;
  const aboutImg = aboutData.imageUrl || aboutData.image;

  const activeServices = (services || []).filter((s) => s && s.isActive !== false);
  const activeProducts = (products || []).filter((p) => p && p.isActive !== false);
  const activePhotos = (photosData || [])
    .map((p) => (typeof p === "string" ? { url: p } : p?.url ? p : p?.image ? { ...p, url: p.image } : null))
    .filter(Boolean);
  const activeVideos = (videosData || []).filter((v) => v && (v.youtubeUrl || v.url || v.videoId));

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Products", href: "#products" },
    { label: "Instagram", href: "#instagram" },
    { label: "Gallery", href: "#gallery" },
    { label: "Videos", href: "#videos" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-200 sm:rounded-xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-100 px-4 sm:px-8 py-4 flex items-center justify-between bg-white max-w-6xl mx-auto sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          {logo && <img src={logo} alt="" className="w-7 h-7 object-contain rounded shrink-0" />}
          <span className="font-bold uppercase tracking-wider text-slate-900 truncate">{bizName}</span>
        </div>

        {headerData.showNavigation !== false && (
          <>
            {/* DESKTOP NAV */}
            <nav className="hidden md:flex gap-5 text-[10px] text-slate-500 uppercase tracking-widest">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-slate-900 transition">
                  {item.label}
                </a>
              ))}
            </nav>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 text-slate-900 hover:bg-slate-50 border border-slate-200 transition"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </>
        )}

        {headerData.ctaText && (
          <a
            href={headerData.ctaLink || "#"}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block px-3 py-1.5 border border-slate-900 text-slate-900 text-[10px] uppercase font-bold tracking-widest hover:bg-slate-900 hover:text-white transition shrink-0 ml-2"
          >
            {headerData.ctaText}
          </a>
        )}
      </header>

      {/* MOBILE HAMBURGER NAV OVERLAY (MINIMAL STYLING) */}
      {headerData.showNavigation !== false && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[57px] bg-white border-b border-slate-200 z-40 p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Navigation</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-500 hover:text-slate-900">
              <X size={16} />
            </button>
          </div>
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs uppercase font-medium tracking-widest text-slate-700 hover:text-slate-950 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* 2. HERO */}
      <section id="home" className="px-4 sm:px-6 py-12 sm:py-20 border-b border-slate-100 max-w-4xl mx-auto text-center">
        {heroData.title && (
          <h1 className="text-2xl sm:text-4xl font-light text-slate-900 uppercase tracking-wide leading-tight mb-3">
            {heroData.title}
          </h1>
        )}
        {heroData.subtitle && (
          <p className="text-slate-500 text-xs tracking-wider uppercase mb-3 font-medium">
            {heroData.subtitle}
          </p>
        )}
        {heroData.description && (
          <p className="text-slate-600 leading-relaxed mb-6 max-w-xl mx-auto text-xs sm:text-sm">
            {heroData.description}
          </p>
        )}
        {heroImg && (
          <div className="mb-6 overflow-hidden border border-slate-100 rounded-sm max-h-72 sm:max-h-96 w-full max-w-3xl mx-auto shadow-sm">
            <img src={heroImg} alt="" className="w-full h-full object-cover" />
          </div>
        )}
        {heroData.buttonText && (
          <a
            href={heroData.buttonLink || "#"}
            className="inline-block px-6 py-2.5 bg-slate-900 text-white text-[10px] uppercase tracking-widest font-bold"
          >
            {heroData.buttonText}
          </a>
        )}
      </section>

      {/* 3. ABOUT US (MINIMAL DESIGN) */}
      {(aboutData.title || aboutData.description || aboutImg) && (
        <section id="about" className="px-4 sm:px-8 py-14 sm:py-20 border-b border-slate-100 max-w-4xl mx-auto">
          <div className="text-center space-y-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em]">
              About Us
            </p>
            <h2 className="text-xl sm:text-3xl font-light text-slate-900 uppercase tracking-wider">
              {aboutData.title || `About ${bizName}`}
            </h2>
            {aboutImg && (
              <div className="my-6 max-w-2xl mx-auto overflow-hidden border border-slate-100">
                <img src={aboutImg} alt="" className="w-full max-h-80 object-cover" />
              </div>
            )}
            {aboutData.description && (
              <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto text-xs sm:text-sm font-light whitespace-pre-line">
                {aboutData.description}
              </p>
            )}
          </div>
        </section>
      )}

      {/* 4. SERVICES & PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-100 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold text-center mb-8 sm:mb-12">
            Offerings
          </h2>
          {activeServices.length > 0 && (
            <div id="services" className="mb-10 sm:mb-12">
              <h3 className="text-xs uppercase tracking-wider font-bold mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {activeServices.map((item) => (
                  <div key={item.id || item.title} className="p-4 border border-slate-100 space-y-2">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt="" className="w-full h-36 sm:h-44 object-cover mb-2" />
                    )}
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-slate-900">{item.title}</span>
                      {item.price && <span className="font-medium text-slate-600">{formatPrice(item.price)}</span>}
                    </div>
                    {item.description && <p className="text-slate-500 text-[11px] leading-snug">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeProducts.length > 0 && (
            <div id="products">
              <h3 className="text-xs uppercase tracking-wider font-bold mb-4 sm:mb-6 border-b border-slate-100 pb-2">
                Products
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {activeProducts.map((item) => (
                  <div key={item.id || item.title} className="p-4 border border-slate-100 space-y-2">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover mb-2" />
                    )}
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-slate-900">{item.title}</span>
                      {item.price && <span className="font-medium text-slate-600">{formatPrice(item.price)}</span>}
                    </div>
                    {item.description && <p className="text-slate-500 text-[11px] leading-snug">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="px-4 sm:px-6 py-8 sm:py-12 border-b border-slate-100 text-center max-w-4xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">
            Instagram
          </h2>
          <p className="text-slate-800 font-medium mb-3 text-sm">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider border-b border-slate-900 pb-0.5"
            >
              <Instagram size={12} /> Follow on Instagram
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="gallery" className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-100 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold text-center mb-6 sm:mb-10">
            Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square bg-slate-50 overflow-hidden">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="videos" className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-100 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold text-center mb-6 sm:mb-10">
            Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video w-full rounded overflow-hidden bg-black shadow-sm">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[10px] font-bold text-slate-700 truncate">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="px-4 sm:px-6 py-8 sm:py-12 border-b border-slate-100 text-center max-w-4xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3">
            Customer Reviews
          </h2>
          <p className="text-slate-600 text-xs mb-4">See what our clients say on Google</p>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 text-slate-800 text-[10px] uppercase font-bold tracking-wider hover:bg-slate-50 transition"
          >
            <Star size={12} className="text-amber-500 fill-amber-500" />
            View Google Reviews
          </a>
        </section>
      )}

      {/* 9. FOOTER */}
      <footer id="contact" className="px-4 sm:px-8 py-10 sm:py-16 bg-slate-900 text-white text-center space-y-4">
        <p className="font-bold text-xs tracking-wider uppercase">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-[11px] sm:text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] sm:text-xs text-slate-300 space-y-1">
          {footerData.phone && <p>📞 {footerData.phone}</p>}
          {footerData.email && <p>✉️ {footerData.email}</p>}
          {footerData.address && <p>📍 {footerData.address}</p>}
        </div>
        <p className="text-[9px] sm:text-[10px] text-slate-500 pt-4 border-t border-slate-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
