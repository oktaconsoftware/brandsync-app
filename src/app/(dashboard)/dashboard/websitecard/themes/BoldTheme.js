import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getYouTubeVideoId } from "./helpers";

export default function BoldTheme({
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
    <div className="bg-slate-950 text-white font-sans text-xs min-h-screen w-full overflow-x-hidden border border-slate-800 sm:rounded-xl shadow-2xl relative">
      {/* 1. HEADER */}
      <header className="border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between bg-slate-900/90 backdrop-blur sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          {logo && <img src={logo} alt="" className="w-8 h-8 object-contain rounded-lg bg-amber-400 p-0.5 shrink-0" />}
          <span className="font-black text-xs sm:text-sm uppercase tracking-widest text-amber-400 truncate">{bizName}</span>
        </div>

        {headerData.showNavigation !== false && (
          <>
            {/* DESKTOP NAV */}
            <nav className="hidden md:flex gap-5 text-[11px] font-black uppercase tracking-wider text-slate-300">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-amber-400 transition">
                  {item.label}
                </a>
              ))}
            </nav>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-800 text-amber-400 border border-slate-700 hover:bg-slate-700 transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </>
        )}

        {headerData.ctaText && (
          <a
            href={headerData.ctaLink || "#"}
            className="hidden sm:inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-400 text-slate-950 font-black text-[11px] sm:text-xs uppercase tracking-wider rounded-lg hover:bg-amber-300 transition shrink-0 ml-2"
          >
            {headerData.ctaText}
          </a>
        )}
      </header>

      {/* MOBILE HAMBURGER NAV OVERLAY (BOLD THEME) */}
      {headerData.showNavigation !== false && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-slate-900/95 backdrop-blur-md border-b-2 border-amber-400 z-40 p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">Navigation Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col space-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs font-black uppercase tracking-widest text-white hover:text-amber-400 py-1 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* 2. HERO */}
      <section id="home" className="px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-b from-slate-900 to-slate-950 text-center max-w-4xl mx-auto">
        {heroData.title && (
          <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-3">
            {heroData.title}
          </h1>
        )}
        {heroData.subtitle && (
          <p className="text-amber-400 font-bold uppercase tracking-wider text-xs mb-4">
            {heroData.subtitle}
          </p>
        )}
        {heroData.description && (
          <p className="text-slate-300 max-w-xl mx-auto mb-6 text-xs sm:text-sm leading-relaxed">
            {heroData.description}
          </p>
        )}
        {heroImg && (
          <div className="mb-6 rounded-2xl overflow-hidden border-2 border-amber-400/30 max-h-72 sm:max-h-96 w-full max-w-3xl mx-auto shadow-2xl">
            <img src={heroImg} alt="" className="w-full h-full object-cover" />
          </div>
        )}
        {heroData.buttonText && (
          <a
            href={heroData.buttonLink || "#"}
            className="inline-block px-7 sm:px-8 py-3 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow-lg hover:scale-105 transition"
          >
            {heroData.buttonText}
          </a>
        )}
      </section>

      {/* 3. ABOUT US (BOLD DESIGN) */}
      {(aboutData.title || aboutData.description || aboutImg) && (
        <section id="about" className="px-4 sm:px-8 py-12 sm:py-20 border-b border-slate-800 bg-slate-900/60 max-w-5xl mx-auto">
          <div className="bg-slate-900 border-2 border-amber-400/30 rounded-2xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {aboutImg && (
              <div className="md:col-span-5">
                <div className="rounded-xl overflow-hidden border-2 border-amber-400 shadow-xl max-h-80 w-full">
                  <img src={aboutImg} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-300" />
                </div>
              </div>
            )}
            <div className={aboutImg ? "md:col-span-7 space-y-4" : "md:col-span-12 space-y-4 text-center max-w-3xl mx-auto"}>
              <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-md inline-block">
                ABOUT OUR BRAND
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tight leading-tight">
                {aboutData.title || `About ${bizName}`}
              </h2>
              {aboutData.description && (
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                  {aboutData.description}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. SERVICES / PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-800 bg-slate-900/50 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase font-black tracking-widest text-amber-400 text-center mb-8 sm:mb-12">
            Services & Products
          </h2>
          {activeServices.length > 0 && (
            <div id="services" className="mb-10 sm:mb-12">
              <h3 className="text-xs uppercase font-black tracking-wider text-slate-300 mb-4 pb-2 border-b border-slate-800">
                Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {activeServices.map((item) => (
                  <div key={item.id || item.title} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-36 sm:h-44 object-cover rounded-lg" />}
                    <div className="flex justify-between items-center">
                      <span className="font-black text-white text-xs sm:text-sm">{item.title}</span>
                      {item.price && <span className="px-2 py-1 bg-amber-400/10 text-amber-400 font-bold rounded">{formatPrice(item.price)}</span>}
                    </div>
                    {item.description && <p className="text-slate-400 text-[11px] sm:text-xs">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeProducts.length > 0 && (
            <div id="products">
              <h3 className="text-xs uppercase font-black tracking-wider text-slate-300 mb-4 pb-2 border-b border-slate-800">
                Products
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {activeProducts.map((item) => (
                  <div key={item.id || item.title} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded-lg" />}
                    <div className="flex justify-between items-center">
                      <span className="font-black text-white text-xs sm:text-sm">{item.title}</span>
                      {item.price && <span className="px-2 py-1 bg-amber-400/10 text-amber-400 font-bold rounded">{formatPrice(item.price)}</span>}
                    </div>
                    {item.description && <p className="text-slate-400 text-[11px] sm:text-xs">{item.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="px-4 sm:px-6 py-8 sm:py-12 border-b border-slate-800 text-center bg-gradient-to-r from-purple-900/30 to-pink-900/30 max-w-4xl mx-auto">
          <p className="text-amber-400 font-black text-xs uppercase mb-1">Instagram Feed</p>
          <p className="text-base sm:text-lg font-black text-white mb-3">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 text-white font-bold text-xs"
            >
              <Instagram size={14} /> Visit Instagram Profile
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="gallery" className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-black text-amber-400 text-center mb-6 sm:mb-10">
            Visual Showcase
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded-xl overflow-hidden border border-slate-800">
                <img src={photo.url} alt="" className="w-full h-full object-cover hover:scale-110 transition duration-300" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="videos" className="px-4 sm:px-8 py-10 sm:py-16 border-b border-slate-800 max-w-6xl mx-auto">
          <h2 className="text-xs uppercase tracking-widest font-black text-amber-400 text-center mb-6 sm:mb-10">
            Featured Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden border border-slate-800 bg-black w-full">
                      <iframe
                        src={`https://www.youtube.com/embed/${vidId}`}
                        title={video.title || "YouTube video"}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : null}
                  {video.title && <p className="text-[10px] sm:text-xs font-bold text-slate-300">{video.title}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 8. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section id="reviews" className="px-4 sm:px-6 py-8 sm:py-12 border-b border-slate-800 text-center max-w-4xl mx-auto">
          <h2 className="text-xs uppercase font-black text-amber-400 mb-2">Verified Reviews</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-black text-xs uppercase"
          >
            <Star size={14} className="fill-slate-950" /> Read Google Reviews
          </a>
        </section>
      )}

      {/* 9. FOOTER */}
      <footer id="contact" className="px-4 sm:px-8 py-10 sm:py-16 bg-slate-900 text-center space-y-3">
        <p className="font-black text-amber-400 text-sm">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-xs text-slate-300 space-y-1">
          {footerData.phone && <p>Phone: {footerData.phone}</p>}
          {footerData.email && <p>Email: {footerData.email}</p>}
          {footerData.address && <p>Address: {footerData.address}</p>}
        </div>
        <p className="text-[10px] text-slate-600 pt-4 border-t border-slate-800 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
