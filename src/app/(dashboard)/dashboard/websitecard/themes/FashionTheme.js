import { useState } from "react";
import { Instagram, Menu, Star, X } from "lucide-react";
import { formatPrice, getYouTubeVideoId } from "./helpers";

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
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const logo = headerData.logo || business?.logoUrl;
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
    <div className="bg-stone-50 text-stone-900 font-sans text-xs min-h-screen w-full overflow-x-hidden border border-stone-200 sm:rounded-xl shadow-sm relative">
      {/* 1. HEADER */}
      <header className="border-b border-stone-200 px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between bg-stone-100 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          {logo && <img src={logo} alt="" className="w-8 h-8 object-contain rounded-full shrink-0" />}
          <span className="font-serif italic font-bold text-sm sm:text-base tracking-wide text-stone-900 truncate">{bizName}</span>
        </div>

        {headerData.showNavigation !== false && (
          <>
            {/* DESKTOP NAV */}
            <nav className="hidden md:flex gap-6 font-serif italic text-xs text-stone-600">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-rose-950 transition">
                  {item.label}
                </a>
              ))}
            </nav>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-white border border-stone-200 text-stone-800 hover:bg-stone-200 transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </>
        )}

        {headerData.ctaText && (
          <a
            href={headerData.ctaLink || "#"}
            className="hidden sm:inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-stone-900 text-stone-100 text-[10px] uppercase font-bold tracking-widest rounded-full hover:bg-stone-800 transition shrink-0 ml-2"
          >
            {headerData.ctaText}
          </a>
        )}
      </header>

      {/* MOBILE HAMBURGER NAV OVERLAY (FASHION THEME) */}
      {headerData.showNavigation !== false && isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-stone-100/95 backdrop-blur-md border-b border-rose-200 z-40 p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-stone-200 font-serif italic">
            <span className="text-xs text-stone-500 font-bold">The Directory</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-stone-400 hover:text-stone-900">
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col space-y-3 font-serif italic text-sm">
            {navItems.map((item) => (
              <a
                key={item.href}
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

      {/* 2. HERO */}
      <section id="home" className="px-4 sm:px-6 py-12 sm:py-16 text-center max-w-3xl mx-auto">
        {heroData.title && (
          <h1 className="font-serif italic text-2xl sm:text-4xl text-stone-900 leading-tight mb-3">
            {heroData.title}
          </h1>
        )}
        {heroData.subtitle && (
          <p className="text-stone-500 uppercase tracking-widest text-[10px] sm:text-xs font-bold mb-4">
            {heroData.subtitle}
          </p>
        )}
        {heroData.description && (
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-6">
            {heroData.description}
          </p>
        )}
        {heroImg && (
          <div className="mb-6 rounded-2xl overflow-hidden max-h-72 sm:max-h-96 w-full shadow-md">
            <img src={heroImg} alt="" className="w-full h-full object-cover" />
          </div>
        )}
        {heroData.buttonText && (
          <a
            href={heroData.buttonLink || "#"}
            className="inline-block px-6 sm:px-7 py-2.5 sm:py-3 bg-rose-950 text-rose-50 text-[10px] uppercase tracking-widest font-bold rounded-full shadow"
          >
            {heroData.buttonText}
          </a>
        )}
      </section>

      {/* 3. ABOUT US (FASHION EDITORIAL DESIGN) */}
      {(aboutData.title || aboutData.description || aboutImg) && (
        <section id="about" className="px-4 sm:px-8 py-12 sm:py-20 border-t border-stone-200 bg-stone-100/60 max-w-5xl mx-auto">
          <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {aboutImg && (
              <div className="md:col-span-5">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-md max-h-80 w-full">
                  <img src={aboutImg} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                </div>
              </div>
            )}
            <div className={aboutImg ? "md:col-span-7 space-y-4" : "md:col-span-12 space-y-4 text-center max-w-3xl mx-auto"}>
              <span className="font-serif italic text-rose-900 text-xs uppercase tracking-widest">
                — Brand Journal & Philosophy
              </span>
              <h2 className="font-serif italic text-xl sm:text-3xl text-stone-900 leading-snug">
                {aboutData.title || `About ${bizName}`}
              </h2>
              {aboutData.description && (
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans">
                  {aboutData.description}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. SERVICES / PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-t border-stone-200 bg-white">
          <div className="max-w-6xl mx-auto space-y-10">
            <h2 className="font-serif italic text-sm sm:text-base text-stone-800 text-center mb-8 sm:mb-12">
              Curated Lookbook
            </h2>
            {activeServices.length > 0 && (
              <div id="services">
                <h3 className="font-serif italic text-xs sm:text-sm text-stone-800 mb-4 pb-2 border-b border-stone-200">
                  Services
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {activeServices.map((item) => (
                    <div key={item.id || item.title} className="group border border-stone-200 rounded-2xl p-4 bg-stone-50 space-y-2">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded-xl" />}
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-stone-900 text-xs sm:text-sm">{item.title}</span>
                        {item.price && <span className="font-serif italic text-rose-900 font-bold">{formatPrice(item.price)}</span>}
                      </div>
                      {item.description && <p className="text-stone-500 text-[11px] sm:text-xs">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeProducts.length > 0 && (
              <div id="products">
                <h3 className="font-serif italic text-xs sm:text-sm text-stone-800 mb-4 pb-2 border-b border-stone-200">
                  Products
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {activeProducts.map((item) => (
                    <div key={item.id || item.title} className="group border border-stone-200 rounded-2xl p-4 bg-stone-50 space-y-2">
                      {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded-xl" />}
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-stone-900 text-xs sm:text-sm">{item.title}</span>
                        {item.price && <span className="font-serif italic text-rose-900 font-bold">{formatPrice(item.price)}</span>}
                      </div>
                      {item.description && <p className="text-stone-500 text-[11px] sm:text-xs">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section id="instagram" className="px-4 sm:px-6 py-8 sm:py-12 border-t border-stone-200 text-center bg-rose-50/50 max-w-4xl mx-auto">
          <p className="font-serif italic text-base text-stone-900 mb-1">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-stone-700 hover:text-stone-950"
            >
              <Instagram size={13} /> View Journal on Instagram
            </a>
          )}
        </section>
      )}

      {/* 6. PHOTOS */}
      {activePhotos.length > 0 && (
        <section id="gallery" className="px-4 sm:px-8 py-10 sm:py-16 border-t border-stone-200 max-w-6xl mx-auto">
          <h2 className="font-serif italic text-sm sm:text-base text-stone-800 text-center mb-6 sm:mb-10">
            Editorial Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-[3/4] rounded-xl overflow-hidden">
                <img src={photo.url} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section id="videos" className="px-4 sm:px-8 py-10 sm:py-16 border-t border-stone-200 max-w-6xl mx-auto">
          <h2 className="font-serif italic text-sm sm:text-base text-stone-800 text-center mb-6 sm:mb-10">
            Runway & Behind The Scenes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video rounded-xl overflow-hidden bg-black w-full">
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
        <section id="reviews" className="px-4 sm:px-6 py-8 sm:py-12 border-t border-stone-200 text-center max-w-4xl mx-auto">
          <h2 className="font-serif italic text-sm sm:text-base text-stone-800 mb-3">Customer Stories</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 text-stone-800 text-[10px] uppercase font-bold tracking-widest hover:bg-stone-100"
          >
            <Star size={12} className="text-amber-500 fill-amber-500" /> Read Reviews
          </a>
        </section>
      )}

      {/* 9. FOOTER */}
      <footer id="contact" className="px-4 sm:px-8 py-10 sm:py-16 bg-stone-900 text-stone-100 text-center space-y-3">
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
