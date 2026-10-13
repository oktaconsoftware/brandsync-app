
"use client";

import React from "react";
import { Check, Eye, ArrowUpRight } from "lucide-react";

export default function ThemeCard({
  theme,
  isSelected = false,
  instanceKey = "",
  onSelect,
  onConfirm,
  onOpenPreview,
  hasDragged = false,
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  const previewImage =
    theme?.previewImage ||
    theme?.screenshot ||
    theme?.thumbnail ||
    theme?.image ||
    "";

  React.useEffect(() => {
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

  const renderMockPreview = () => {
    const id = String(theme.id || "").toLowerCase();

    const dark =
      /luxury|real-estate|prestige|fitness|gym|creative|aurora|nova|bold/.test(
        id
      );

    const accent = theme.primaryColor || (dark ? "#D6A75D" : "#3956BC");
    const title = theme.name || "Your Brand";

    return (
      <div
        className={`flex h-full w-full flex-col overflow-hidden ${
          dark
            ? "bg-slate-950 text-white"
            : "bg-stone-50 text-slate-900"
        }`}
      >
        {/* Website navigation */}
        <div
          className={`flex h-[9%] shrink-0 items-center justify-between border-b px-[6%] ${
            dark ? "border-white/10" : "border-slate-200"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accent }}
            />
            <span
              className={`h-1.5 w-10 rounded-sm ${
                dark ? "bg-white/80" : "bg-slate-800"
              }`}
            />
          </div>

          <div className="flex gap-1">
            <span
              className={`h-1 w-3 rounded ${
                dark ? "bg-white/30" : "bg-slate-300"
              }`}
            />
            <span
              className={`h-1 w-3 rounded ${
                dark ? "bg-white/30" : "bg-slate-300"
              }`}
            />
            <span
              className="h-1 w-5 rounded"
              style={{ backgroundColor: accent }}
            />
          </div>
        </div>

        {/* Hero preview */}
        <div
          className="relative flex h-[52%] shrink-0 items-center px-[8%]"
          style={{
            background: dark
              ? `linear-gradient(120deg, #101827, ${accent}55)`
              : `linear-gradient(120deg, #ffffff, ${accent}22)`,
          }}
        >
          <div className="relative z-10 w-[68%] space-y-2">
            <div
              className="h-1 w-1/2 rounded"
              style={{ backgroundColor: accent }}
            />

            <div className="break-words text-[clamp(8px,1.3vw,18px)] font-black leading-tight">
              {title}
            </div>

            <div
              className={`h-1 w-[88%] rounded ${
                dark ? "bg-white/40" : "bg-slate-300"
              }`}
            />

            <div
              className={`h-1 w-[65%] rounded ${
                dark ? "bg-white/25" : "bg-slate-200"
              }`}
            />

            <div
              className="mt-1 inline-flex rounded-sm px-3 py-1"
              style={{ backgroundColor: accent }}
            >
              <span className="h-1 w-7 rounded bg-white/90" />
            </div>
          </div>

          <div
            className="absolute bottom-[10%] right-[8%] h-[68%] w-[25%] rounded-t-full opacity-70"
            style={{
              background: `linear-gradient(160deg, ${accent}, ${
                dark ? "#111827" : "#E7E5E4"
              })`,
            }}
          />
        </div>

        {/* Website content preview */}
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-[3%] px-[5%] py-[4%]">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className={`overflow-hidden rounded-sm border ${
                dark
                  ? "border-white/10 bg-white/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div
                className="h-[58%]"
                style={{
                  background: `linear-gradient(135deg, ${
                    accent + (item === 1 ? "66" : "33")
                  }, ${dark ? "#1E293B" : "#E7E5E4"})`,
                }}
              />

              <div
                className={`mx-[12%] mt-[10%] h-1 w-3/4 rounded ${
                  dark ? "bg-white/50" : "bg-slate-400"
                }`}
              />

              <div
                className={`mx-[12%] mt-[6%] h-1 w-1/2 rounded ${
                  dark ? "bg-white/20" : "bg-slate-200"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      aria-label={`Select ${theme.name || theme.id} theme`}
      aria-pressed={isSelected}
      className={`group min-w-0 cursor-pointer overflow-hidden rounded-md border bg-white text-left transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3956BC] ${
        isSelected
          ? "border-[#3956BC] ring-1 ring-[#3956BC]/25"
          : "border-slate-200 hover:border-slate-400 hover:shadow-md"
      }`}
    >
      {/* Website thumbnail */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
        {previewImage && !imgFailed ? (
          <img
            src={previewImage}
            alt={`${theme.name || "Website theme"} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
            onError={(e) => {
              if (!e.currentTarget.dataset.fallback && previewImage.endsWith(".png")) {
                e.currentTarget.dataset.fallback = "true";
                e.currentTarget.src = `${previewImage}.png`;
              } else {
                setImgFailed(true);
              }
            }}
          />
        ) : (
          renderMockPreview()
        )}

        {isSelected && (
          <span className="absolute left-1.5 top-1.5 z-10 inline-flex items-center gap-1 rounded-sm bg-[#3956BC] px-1.5 py-1 text-[9px] font-semibold text-white shadow-sm">
            <Check size={10} />
            Selected
          </span>
        )}

        <button
          type="button"
          onClick={(event) => stopAndRun(event, onOpenPreview)}
          className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/70 bg-white/95 text-slate-700 shadow-sm transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
          title={`Preview ${theme.name || theme.id}`}
          aria-label={`Preview ${theme.name || theme.id}`}
        >
          <Eye size={14} />
        </button>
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
            className={`inline-flex shrink-0 items-center gap-0.5 rounded px-1.5 py-1 text-[9px] font-semibold transition sm:px-2 sm:text-[10px] ${
              isSelected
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
}
