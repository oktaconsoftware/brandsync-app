
"use client";

import React from "react";
import Image from "next/image";
import { Check, Eye, ArrowUpRight } from "lucide-react";

let activeTouchedThumbnailId = null;
const touchListeners = new Set();

function setActiveTouchedThumbnail(id) {
  if (activeTouchedThumbnailId === id) return;
  activeTouchedThumbnailId = id;
  touchListeners.forEach((listener) => listener(id));
}

let isGlobalTouchSetup = false;
function ensureGlobalTouchEnd() {
  if (isGlobalTouchSetup || typeof window === "undefined") return;
  isGlobalTouchSetup = true;
  window.addEventListener("touchend", () => setActiveTouchedThumbnail(null), { passive: true });
  window.addEventListener("touchcancel", () => setActiveTouchedThumbnail(null), { passive: true });
}

const ThemeCard = React.memo(function ThemeCard({
  theme,
  isSelected = false,
  instanceKey = "",
  onSelect,
  onConfirm,
  onOpenPreview,
  hasDragged = false,
  priority = false,
}) {
  const [imgLoaded, setImgLoaded] = React.useState(false);
  const [imgFailed, setImgFailed] = React.useState(false);
  const [isTouchActive, setIsTouchActive] = React.useState(false);

  React.useEffect(() => {
    ensureGlobalTouchEnd();
    const onTouchChange = (currentId) => {
      setIsTouchActive(currentId === theme?.id);
    };
    touchListeners.add(onTouchChange);
    return () => {
      touchListeners.delete(onTouchChange);
    };
  }, [theme?.id]);

  const updateTouchTarget = (event) => {
    if (!event.touches || !event.touches[0]) return;
    const touch = event.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    const thumbnail = target?.closest?.("[data-theme-thumbnail-id]");
    const id = thumbnail?.getAttribute("data-theme-thumbnail-id") || null;
    setActiveTouchedThumbnail(id);
  };

  const handleTouchStart = (event) => {
    updateTouchTarget(event);
  };

  const handleTouchMove = (event) => {
    updateTouchTarget(event);
  };

  const handleTouchEnd = () => {
    setActiveTouchedThumbnail(null);
  };

  const handleTouchCancel = () => {
    setActiveTouchedThumbnail(null);
  };

  const previewImage = React.useMemo(() => {
    let img =
      theme?.previewImage ||
      theme?.screenshot ||
      theme?.thumbnail ||
      theme?.image ||
      "";
    if (!img) return "";
    if (img.startsWith("/theme/theme-thumbnails/")) {
      img = img.replace("/theme/theme-thumbnails/", "/theme-thumbnails/");
    }
    if (img.includes("theme-thumbnails") && img.endsWith(".png")) {
      img = img.replace(/\.png$/, ".jpeg");
    }
    return img;
  }, [theme?.previewImage, theme?.screenshot, theme?.thumbnail, theme?.image]);

  React.useEffect(() => {
    setImgLoaded(false);
    setImgFailed(false);
  }, [previewImage]);

  if (!theme) return null;

  const category =
    theme.category ||
    theme.type ||
    theme.businessType ||
    "Website theme";

  const colors = (
    theme.palette || [
      theme.primaryColor || "#3956BC",
      "#E8EAF0",
      "#1E293B",
    ]
  )
    .filter(Boolean)
    .slice(0, 3);

  const handleCardClick = () => {
    if (hasDragged) return;
    onSelect?.(theme.id, instanceKey);
  };

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  };

  const stopAndRun = (event, callback) => {
    event.stopPropagation();
    event.preventDefault();
    callback?.(theme.id, event);
  };



  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      aria-label={`Select ${theme.name || theme.id} theme`}
      aria-pressed={isSelected}
      className={`group min-w-0 cursor-pointer overflow-hidden rounded-md border bg-white text-left transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3956BC] ${isSelected
        ? "border-[#3956BC] ring-1 ring-[#3956BC]/25"
        : "border-slate-200 hover:border-slate-400 hover:shadow-md"
        }`}
    >
      {/* Website thumbnail */}
      <div
        data-theme-thumbnail-id={theme.id}
        className="relative aspect-[2/3] w-full overflow-hidden bg-slate-100"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        {!imgLoaded && !imgFailed && (
          <div className="absolute inset-0 bg-slate-100 animate-pulse" />
        )}

        {previewImage && !imgFailed ? (
          <Image
            src={previewImage}
            alt={`${theme.name || "Website theme"} preview`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 320px"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            quality={75}
            className={`object-contain transition duration-200 sm:group-hover:blur-[2px] ${isTouchActive ? "blur-[2px]" : ""} ${imgLoaded ? "opacity-100" : "opacity-0"
              }`}
            onLoad={() => {
              setImgLoaded(true);
            }}
            onError={() => {
              setImgFailed(true);
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400 text-xs">
            <span>No preview</span>
          </div>
        )}

        {isSelected && (
          <span className="pointer-events-none absolute left-1.5 top-1.5 z-20 inline-flex items-center gap-1 rounded-sm bg-[#3956BC] px-1.5 py-1 text-[9px] font-semibold text-white shadow-sm">
            <Check size={10} />
            Selected
          </span>
        )}

        {/* Mobile eye preview button: permanently in top-right corner */}
        <button
          type="button"
          onClick={(event) => stopAndRun(event, onOpenPreview)}
          className="sm:hidden absolute right-1.5 top-1.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/60 bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition-colors active:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3956BC]"
          title="Preview theme"
          aria-label="Preview theme"
        >
          <Eye size={14} aria-hidden="true" />
        </button>

        {/* Desktop eye preview button: centered on hover with subtle blur on image */}
        <div
          onClick={(event) => stopAndRun(event, onOpenPreview)}
          className="hidden sm:flex absolute inset-0 z-10 items-center justify-center cursor-pointer pointer-events-none sm:group-hover:pointer-events-auto"
        >
          <button
            type="button"
            onClick={(event) => stopAndRun(event, onOpenPreview)}
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-slate-900/80 text-white shadow-lg backdrop-blur-sm transition-all duration-200 opacity-0 scale-90 sm:group-hover:opacity-100 sm:group-hover:scale-100 focus-visible:opacity-100 focus-visible:scale-100 focus-visible:ring-2 focus-visible:ring-[#3956BC] focus:outline-none hover:bg-slate-900 hover:scale-105 active:scale-95"
            title="Preview theme"
            aria-label="Preview theme"
          >
            <Eye size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compact details */}
      <div className="space-y-1.5 p-1.5 sm:p-2">
        <div className="flex min-w-0 items-center justify-between gap-1">
          <h3 className="truncate text-[10px] font-semibold text-slate-900 sm:text-xs">
            {theme.name || theme.id}
          </h3>

          <div className="flex shrink-0 items-center gap-0.5">
            {colors.map((color, index) => (
              <span
                key={`${color}-${index}`}
                className="h-2 w-2 rounded-full border border-black/10"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <p className="truncate text-[9px] text-slate-500 sm:text-[10px]">
          {category}
        </p>

        <div className="flex items-center justify-between gap-1 border-t border-slate-100 pt-1.5">
          <span className="truncate text-[9px] font-medium text-slate-500 sm:text-[10px]">
            {theme.priceLabel ||
              theme.price ||
              (isSelected ? "Selected" : "Free")}
          </span>

          <button
            type="button"
            onClick={(event) => stopAndRun(event, onConfirm)}
            className={`inline-flex shrink-0 items-center gap-0.5 rounded px-1.5 py-1 text-[9px] font-semibold transition sm:px-2 sm:text-[10px] ${isSelected
              ? "bg-[#3956BC] text-white hover:bg-blue-700"
              : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              }`}
          >
            {isSelected ? "Continue" : "Select"}
            <ArrowUpRight size={10} />
          </button>
        </div>
      </div>
    </article>
  );
});

export default ThemeCard;
