import { Instagram, Star } from "lucide-react";
import { formatPrice, getYouTubeVideoId } from "./helpers";

export default function LuxuryTheme({
  headerData = {},
  heroData = {},
  services = [],
  products = [],
  instagramData = {},
  photosData = [],
  videosData = [],
  reviewsData = {},
  footerData = {},
  business = {},
}) {
  const bizName = headerData.businessName || business?.businessName || "Business Name";
  const logo = headerData.logo || business?.logoUrl;
  const activeServices = (services || []).filter((s) => s && s.isActive !== false);
  const activeProducts = (products || []).filter((p) => p && p.isActive !== false);
  const activePhotos = (photosData || [])
    .map((p) => (typeof p === "string" ? { url: p } : p?.url ? p : p?.image ? { ...p, url: p.image } : null))
    .filter(Boolean);
  const activeVideos = (videosData || []).filter((v) => v && (v.youtubeUrl || v.url || v.videoId));

  return (
    <div className="bg-[#0b0f19] text-[#e2e8f0] font-serif text-xs min-h-screen w-full overflow-x-hidden border border-emerald-950/50 sm:rounded-xl shadow-2xl">
      {/* 1. HEADER */}
      <header className="border-b border-emerald-900/20 px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between bg-[#0b0f19]/90 sticky top-0 z-20 backdrop-blur">
        <div className="flex items-center gap-3 min-w-0">
          {logo && <img src={logo} alt="" className="w-8 h-8 object-contain rounded-full border border-emerald-500/30 shrink-0" />}
          <span className="font-normal text-xs sm:text-sm tracking-[0.2em] uppercase text-emerald-400 truncate">{bizName}</span>
        </div>
        {headerData.ctaText && (
          <a
            href={headerData.ctaLink || "#"}
            className="px-3 sm:px-4 py-1.5 sm:py-2 border border-emerald-500/40 text-emerald-300 font-sans text-[10px] uppercase tracking-[0.15em] rounded hover:bg-emerald-500/10 transition shrink-0 ml-2"
          >
            {headerData.ctaText}
          </a>
        )}
      </header>

      {/* 2. HERO */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 text-center max-w-3xl mx-auto">
        {heroData.title && (
          <h1 className="text-2xl sm:text-4xl font-light text-slate-100 tracking-wider leading-relaxed mb-4">
            {heroData.title}
          </h1>
        )}
        {heroData.subtitle && (
          <p className="text-emerald-400/80 font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs mb-4">
            {heroData.subtitle}
          </p>
        )}
        {heroData.description && (
          <p className="text-slate-400 font-sans text-xs sm:text-sm leading-relaxed max-w-lg mx-auto mb-6">
            {heroData.description}
          </p>
        )}
        {heroData.image && (
          <div className="mb-6 rounded overflow-hidden border border-emerald-900/30 max-h-72 sm:max-h-96 w-full shadow-lg">
            <img src={heroData.image} alt="" className="w-full h-full object-cover" />
          </div>
        )}
        {heroData.buttonText && (
          <a
            href={heroData.buttonLink || "#"}
            className="inline-block px-7 sm:px-8 py-2.5 sm:py-3 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-sans text-[10px] uppercase tracking-[0.2em] rounded hover:bg-emerald-500/30 transition"
          >
            {heroData.buttonText}
          </a>
        )}
      </section>

      {/* 3. SERVICES / PRODUCTS */}
      {(activeServices.length > 0 || activeProducts.length > 0) && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/20 bg-[#0e1422]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 text-center font-sans mb-8 sm:mb-12">
              Exclusive Portfolio
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {activeServices.map((item) => (
                <div key={item.id || item.title} className="p-4 sm:p-5 border border-emerald-900/20 rounded bg-[#0b0f19] space-y-3">
                  {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded" />}
                  <div className="flex justify-between items-baseline font-sans">
                    <span className="font-semibold text-slate-200 text-xs sm:text-sm">{item.title}</span>
                    {item.price && <span className="text-emerald-400 text-xs">{formatPrice(item.price)}</span>}
                  </div>
                  {item.description && <p className="text-slate-400 font-sans text-[11px] sm:text-xs leading-relaxed">{item.description}</p>}
                </div>
              ))}
              {activeProducts.map((item) => (
                <div key={item.id || item.title} className="p-4 sm:p-5 border border-emerald-900/20 rounded bg-[#0b0f19] space-y-3">
                  {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-40 sm:h-48 object-cover rounded" />}
                  <div className="flex justify-between items-baseline font-sans">
                    <span className="font-semibold text-slate-200 text-xs sm:text-sm">{item.title}</span>
                    {item.price && <span className="text-emerald-400 text-xs">{formatPrice(item.price)}</span>}
                  </div>
                  {item.description && <p className="text-slate-400 font-sans text-[11px] sm:text-xs leading-relaxed">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. INSTAGRAM */}
      {instagramData.enabled !== false && instagramData.username && (
        <section className="px-4 sm:px-6 py-8 sm:py-12 border-t border-emerald-900/20 text-center font-sans max-w-4xl mx-auto">
          <p className="text-emerald-400 text-[10px] uppercase tracking-[0.2em] mb-1">Social</p>
          <p className="text-base sm:text-lg text-slate-200 mb-4 font-serif">@{instagramData.username}</p>
          {instagramData.profileUrl && (
            <a
              href={instagramData.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 border border-emerald-500/30 text-emerald-300 text-[10px] uppercase tracking-[0.15em] rounded hover:bg-emerald-500/10"
            >
              <Instagram size={13} /> View Instagram
            </a>
          )}
        </section>
      )}

      {/* 5. PHOTOS */}
      {activePhotos.length > 0 && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/20 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 text-center font-sans mb-6 sm:mb-10">
            Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {activePhotos.map((photo, i) => (
              <div key={photo.id || i} className="aspect-square rounded overflow-hidden border border-emerald-900/20">
                <img src={photo.url} alt="" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. YOUTUBE VIDEOS */}
      {activeVideos.length > 0 && (
        <section className="px-4 sm:px-8 py-10 sm:py-16 border-t border-emerald-900/20 max-w-6xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 text-center font-sans mb-6 sm:mb-10">
            Cinematic Cinema
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {activeVideos.map((video, idx) => {
              const vidId = video.videoId || getYouTubeVideoId(video.youtubeUrl || video.url);
              return (
                <div key={video.id || idx} className="space-y-1">
                  {vidId ? (
                    <div className="aspect-video rounded overflow-hidden border border-emerald-900/30 bg-black w-full">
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

      {/* 7. GOOGLE REVIEWS */}
      {reviewsData.enabled !== false && (reviewsData.googleReviewUrl || reviewsData.googleMapsUrl) && (
        <section className="px-4 sm:px-6 py-8 sm:py-12 border-t border-emerald-900/20 text-center font-sans max-w-4xl mx-auto">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-emerald-400 mb-3">Client Endorsements</h2>
          <a
            href={reviewsData.googleReviewUrl || reviewsData.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-emerald-500/40 text-emerald-300 text-[10px] uppercase tracking-[0.2em] rounded"
          >
            <Star size={12} className="text-emerald-400 fill-emerald-400" /> Google Reviews
          </a>
        </section>
      )}

      {/* 8. FOOTER */}
      <footer className="px-4 sm:px-8 py-10 sm:py-16 bg-[#06080e] border-t border-emerald-900/30 text-center font-sans space-y-3">
        <p className="font-serif text-sm tracking-widest text-emerald-400">{bizName}</p>
        {footerData.description && <p className="text-slate-400 text-xs max-w-md mx-auto">{footerData.description}</p>}
        <div className="text-[11px] text-slate-400 space-y-1">
          {footerData.phone && <p>{footerData.phone}</p>}
          {footerData.email && <p>{footerData.email}</p>}
          {footerData.address && <p>{footerData.address}</p>}
        </div>
        <p className="text-[9px] text-slate-600 pt-4 border-t border-slate-900 max-w-xl mx-auto">
          © {new Date().getFullYear()} {bizName}. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
