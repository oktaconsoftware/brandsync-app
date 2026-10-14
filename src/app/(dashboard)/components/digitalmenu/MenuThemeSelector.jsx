"use client";

import React from "react";

import {
  Check,
  Coffee,
  Crown,
  Sparkles,
  Waves,
  Zap,
} from "lucide-react";

import {
  getNormalizedThemeId,
  getAllThemes,
} from "./themes/themeConfig";

/* ============================================================
   MAIN COMPONENT
============================================================ */

const THEME_VARIANTS = {
  theme1: "lookies-pop",
  theme2: "horangi-doodle",
  theme3: "brewhaus-cobalt",
  theme4: "little-joy-artisan",
  theme5: "calmo-bistro",
  theme6: "glass-studio",
  theme7: "editorial",
  theme8: "obsidian-gold",
  theme9: "nordic-minimal",
  theme10: "modern-gradient",
  theme11: "executive",
  theme12: "neon-food",
};

export default function MenuThemeSelector({
  selectedTheme,
  onSelectTheme,
}) {
  const normalizedSelected = getNormalizedThemeId(
    selectedTheme,
  );

  const themeList = getAllThemes();
  const galleryRef = React.useRef(null);
  const isInteractingRef = React.useRef(false);
  const resumeTimeoutRef = React.useRef(null);

  React.useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;

    let animationFrameId;
    let lastTime = performance.now();
    let currentScroll = el.scrollLeft;
    const speed = 0.6;

    const step = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isInteractingRef.current && window.innerWidth < 640) {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          currentScroll += speed * (delta / 16.67);
          if (currentScroll >= maxScroll) {
            currentScroll = 0;
          }
          el.scrollLeft = currentScroll;
        }
      } else {
        currentScroll = el.scrollLeft;
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    const pause = () => {
      isInteractingRef.current = true;
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };

    const resume = () => {
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
      resumeTimeoutRef.current = setTimeout(() => {
        isInteractingRef.current = false;
        lastTime = performance.now();
        if (el) {
          currentScroll = el.scrollLeft;
        }
      }, 1500);
    };

    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume, { passive: true });
    el.addEventListener("pointerdown", pause, { passive: true });
    el.addEventListener("pointerup", resume, { passive: true });
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("pointerup", resume);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section className="w-full min-w-0">
      {/* HEADER */}
      <div className="mb-2.5 flex min-w-0 items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-1.5">
            <h2 className="truncate text-xs font-extrabold tracking-tight text-slate-950 sm:text-sm">
              Theme Style
            </h2>

            <span className="shrink-0 rounded-full bg-slate-100 px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-wide text-slate-500 sm:text-[7px]">
              Live
            </span>
          </div>

          <p className="mt-0.5 truncate text-[7px] leading-tight text-slate-500 sm:text-[8px]">
            Choose your menu design
          </p>
        </div>

        <span className="shrink-0 text-[6px] font-bold uppercase tracking-wide text-slate-400 sm:text-[7px]">
          {themeList.length} Themes
        </span>
      </div>

      {/* THEME GALLERY: HORIZONTAL ROW ON MOBILE, GRID ON TABLET/DESKTOP */}
      <div
        ref={galleryRef}
        className="flex w-full min-w-0 flex-nowrap gap-2 overflow-x-auto pb-1.5 pt-0.5 touch-pan-x overscroll-x-contain [-webkit-overflow-scrolling:touch] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:gap-2 sm:overflow-visible sm:pb-0 sm:pt-0 sm:touch-auto md:grid-cols-4 lg:grid-cols-5 lg:gap-2 xl:grid-cols-6"
      >
        {themeList.map((theme) => {
          const themeId = getNormalizedThemeId(theme?.id);
          const isSelected = normalizedSelected === themeId;

          return (
            <ThemeOption
              key={theme.id}
              theme={theme}
              isSelected={isSelected}
              onSelect={onSelectTheme}
            />
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================
   COMPACT THEME OPTION
============================================================ */

function ThemeOption({
  theme,
  isSelected,
  onSelect,
}) {
  const preview = theme?.preview || {};
  const background = preview.background || "#ffffff";

  return (
    <button
      type="button"
      onClick={() => onSelect(theme.id)}
      aria-pressed={isSelected}
      title={theme.name}
      className={`
        group
        relative
        w-[140px]
        min-w-[140px]
        shrink-0
        overflow-hidden
        rounded-lg
        bg-white
        text-left
        transition-all
        duration-150
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-slate-900
        focus-visible:ring-offset-1
        sm:w-full
        sm:min-w-0
        sm:shrink
        ${
          isSelected
            ? "border border-slate-950 shadow-md ring-1 ring-slate-950/10"
            : "border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md"
        }
      `}
    >
      {/* PREVIEW */}
      <div
        className="relative h-[68px] w-full overflow-hidden sm:h-[72px] md:h-[76px] lg:h-[80px]"
        style={{ backgroundColor: background }}
      >
        <div
          className="absolute inset-0 origin-top-left scale-[0.70]"
          style={{
            width: "142.857%",
            height: "142.857%",
          }}
        >
          <ThemeMiniPreview theme={theme} />
        </div>

        {/* SELECTED CHECK */}
        {isSelected && (
          <div className="absolute right-1 top-1 z-[60] flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-white shadow sm:h-5 sm:w-5">
            <Check
              size={9}
              strokeWidth={3.2}
              className="sm:hidden"
            />

            <Check
              size={10}
              strokeWidth={3.2}
              className="hidden sm:block"
            />
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div
        className={`
          border-t px-1.5 py-1
          sm:px-2 sm:py-1.5
          ${
            isSelected
              ? "border-slate-200 bg-slate-50"
              : "border-slate-100 bg-white"
          }
        `}
      >
        <div className="flex min-w-0 items-center justify-between gap-1">
          <h3
            className={`
              min-w-0
              truncate
              text-[7.5px]
              leading-tight
              sm:text-[8px]
              md:text-[9px]
              ${
                isSelected
                  ? "font-extrabold text-slate-950"
                  : "font-bold text-slate-800"
              }
            `}
          >
            {theme.name}
          </h3>

          <div className="flex shrink-0 items-center gap-0.5">
            <ColorDot color={preview.background} />
            <ColorDot color={preview.primary} />
            <ColorDot color={preview.secondary} />
          </div>
        </div>

        <p className="mt-0.5 truncate text-[6.5px] leading-tight text-slate-400 sm:text-[7px]">
          {theme.category}
        </p>
      </div>
    </button>
  );
}

/* ============================================================
   MINI PREVIEW DISPATCHER
============================================================ */

function ThemeMiniPreview({
  theme,
}) {
  const themeId = getNormalizedThemeId(theme?.id);

  const variant =
    theme?.styleVariant ||
    THEME_VARIANTS[themeId] ||
    "executive";

  switch (variant) {
    case "lookies-pop":
      return (
        <LookiesPreview
          theme={theme}
        />
      );

    case "horangi-doodle":
      return (
        <HorangiPreview
          theme={theme}
        />
      );

    case "brewhaus-cobalt":
      return (
        <BrewhausPreview
          theme={theme}
        />
      );

    case "little-joy-artisan":
      return (
        <LittleJoyPreview
          theme={theme}
        />
      );

    case "calmo-bistro":
      return (
        <CalmoPreview
          theme={theme}
        />
      );

    case "glass-studio":
      return (
        <GlassPreview
          theme={theme}
        />
      );

    case "editorial":
      return (
        <EditorialPreview
          theme={theme}
        />
      );

    case "obsidian-gold":
      return (
        <ObsidianPreview
          theme={theme}
        />
      );

    case "nordic-minimal":
      return (
        <NordicPreview
          theme={theme}
        />
      );

    case "modern-gradient":
      return (
        <GradientPreview
          theme={theme}
        />
      );

    case "executive":
      return (
        <ExecutivePreview
          theme={theme}
        />
      );

    case "neon-food":
      return (
        <NeonPreview
          theme={theme}
        />
      );

    default:
      return (
        <GenericPreview
          theme={theme}
        />
      );
  }
}

/* ============================================================
   1. LOOKIES POP
============================================================ */

function LookiesPreview({
  theme,
}) {
  const colors =
    theme.colors ||
    {};

  const primary =
    colors.heading ||
    "#3643BA";

  const teal =
    colors.secondary ||
    "#67BDB0";

  const orange =
    colors.accent ||
    "#F28C38";

  return (
    <div className="relative h-full overflow-hidden bg-[#FFFBF2]">
      {/* CHECKER TOP */}
      <div className="absolute left-0 right-0 top-0 h-5 grid grid-cols-8">
        {Array.from({
          length: 8,
        }).map(
          (
            _,
            index,
          ) => (
            <div
              key={index}
              className={
                index % 2 === 0
                  ? "bg-[#67BDB0]"
                  : "bg-white"
              }
            />
          ),
        )}
      </div>

      {/* TITLE */}
      <div className="absolute left-4 right-4 top-8 text-center">
        <div
          className="text-[17px] font-black tracking-tight"
          style={{
            color: primary,
            fontFamily: "sans-serif",
          }}
        >
          LOOKIES
        </div>

        <div className="mt-0.5 text-[5px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Coffee & Bakery
        </div>
      </div>

      {/* STICKER */}
      <div
        className="absolute right-3 top-10 rotate-6 rounded-full px-2 py-1 text-[5px] font-black text-white"
        style={{
          backgroundColor: orange,
        }}
      >
        Our Menu
      </div>

      {/* MENU */}
      <div className="absolute left-3 right-3 top-[72px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-1.5"
            >
              <div
                className="h-8 rounded-md"
                style={{
                  backgroundColor:
                    item % 2 === 0
                      ? "#E8F3EF"
                      : "#F5E8D3",
                }}
              />

              <div className="mt-1 flex justify-between">
                <span className="h-1.5 w-9 rounded-full bg-slate-700/80" />

                <span
                  className="h-1.5 w-4 rounded-full"
                  style={{
                    backgroundColor: primary,
                  }}
                />
              </div>

              <div className="mt-1 h-1 w-12 rounded-full bg-slate-200" />
            </div>
          ),
        )}
      </div>

      {/* DECORATION */}
      <div
        className="absolute bottom-2 left-3 h-4 w-14 rounded-full"
        style={{
          backgroundColor: teal,
          opacity: 0.35,
        }}
      />

      <div
        className="absolute bottom-3 right-4 h-5 w-5 rounded-full border-2"
        style={{
          borderColor: orange,
        }}
      />
    </div>
  );
}

/* ============================================================
   2. HORANGI
============================================================ */

function HorangiPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#EFECE4]">
      <div className="absolute left-2 top-3">
        <MiniSwirl />
      </div>

      <div className="absolute right-3 top-2">
        <Sparkles
          size={13}
          color="#1153C2"
        />
      </div>

      <div className="absolute left-0 right-0 top-7 text-center">
        <div className="text-[7px] font-bold tracking-[0.25em] text-[#1153C2]">
          HORANGI
        </div>

        <div className="mt-1 text-[20px] font-black tracking-tight text-[#1153C2]">
          MENÚ
        </div>

        <div className="mx-auto mt-1 h-0.5 w-10 bg-[#1153C2]" />
      </div>

      <div className="absolute left-3 right-3 top-[72px] grid grid-cols-2 gap-x-4">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="border-b border-[#D1D9E2] py-2"
            >
              <div className="flex items-start justify-between gap-1">
                <div>
                  <div className="h-1.5 w-12 rounded-full bg-[#1D3B62]/80" />

                  <div className="mt-1 h-1 w-9 rounded-full bg-[#5E7594]/40" />
                </div>

                <div className="h-1.5 w-5 rounded-full bg-[#1153C2]" />
              </div>
            </div>
          ),
        )}
      </div>

      {/* DOODLE MASCOT */}
      <div className="absolute bottom-2 right-3 opacity-70">
        <MiniTiger />
      </div>

      <div className="absolute bottom-2 left-3 text-[5px] font-bold tracking-[0.18em] text-[#1153C2]">
        CAFETERÍA
      </div>
    </div>
  );
}

/* ============================================================
   3. BREWHAUS
============================================================ */

function BrewhausPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#1E3B8A]">
      <div className="absolute left-4 top-4">
        <div className="text-[7px] italic text-pink-300">
          brewhaus
        </div>

        <div className="text-[4px] tracking-[0.35em] text-white/60">
          COFFEE
        </div>
      </div>

      <div className="absolute right-3 top-3">
        <Coffee
          size={16}
          color="#F9A8D4"
        />
      </div>

      {/* GIANT MENU */}
      <div className="absolute left-4 top-[37px]">
        <div className="text-[34px] font-black leading-[0.7] tracking-tighter text-white">
          ME
        </div>

        <div className="text-[34px] font-black leading-[0.7] tracking-tighter text-white">
          NU
        </div>
      </div>

      {/* VERTICAL LABEL */}
      <div className="absolute right-2 top-[62px]">
        <span className="text-[5px] font-black tracking-[0.25em] text-pink-300">
          BEST
        </span>
      </div>

      {/* MENU */}
      <div className="absolute left-4 right-4 top-[98px] space-y-2">
        {[1, 2, 3].map(
          (item) => (
            <div
              key={item}
              className="flex items-center gap-2 border-b border-pink-300/20 pb-1.5"
            >
              <div className="h-8 w-8 rounded-full border border-pink-300/50 bg-indigo-900" />

              <div className="flex-1">
                <div className="h-1.5 w-14 rounded-full bg-white/80" />

                <div className="mt-1 h-1 w-20 rounded-full bg-indigo-200/40" />
              </div>

              <div className="h-1.5 w-5 rounded-full bg-pink-300" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   4. LITTLE JOY
============================================================ */

function LittleJoyPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#FBF7F0]">
      {/* CLOUD */}
      <div className="absolute left-2 top-2">
        <MiniCloud />
      </div>

      {/* HEADER */}
      <div className="absolute left-4 top-7">
        <div className="text-[15px] font-black text-[#0E4E73]">
          little joy
        </div>

        <div className="mt-1 text-[5px] uppercase tracking-[0.2em] text-[#59788A]">
          open daily
        </div>
      </div>

      {/* MENU */}
      <div className="absolute left-3 right-3 top-[58px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="rounded-lg border border-[#DCE5EA] bg-white p-1.5"
            >
              <div className="flex gap-1.5">
                <div className="h-7 w-7 rounded-md bg-[#E4F1F6]" />

                <div className="flex-1">
                  <div className="h-1.5 w-full rounded-full bg-[#0E4E73]/70" />

                  <div className="mt-1 h-1 w-8 rounded-full bg-[#59788A]/30" />
                </div>
              </div>

              <div className="mt-1 h-1 w-10 rounded-full bg-[#59788A]/20" />
            </div>
          ),
        )}
      </div>

      {/* WATERMARK */}
      <div className="absolute bottom-2 right-2 opacity-10">
        <Waves
          size={34}
          color="#0E4E73"
        />
      </div>

      {/* FOOTER */}
      <div className="absolute bottom-2 left-3 text-[5px] uppercase tracking-[0.2em] text-[#0E4E73]">
        made with a little joy
      </div>
    </div>
  );
}

/* ============================================================
   5. CALMO
============================================================ */

function CalmoPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-white">
      {/* CHECKER SIDE */}
      <div className="absolute bottom-0 left-0 top-0 w-2">
        <MiniChecker />
      </div>

      <div className="absolute bottom-0 right-0 top-0 w-2">
        <MiniChecker />
      </div>

      {/* HEADER */}
      <div className="absolute left-5 right-5 top-4">
        <div className="text-[20px] font-black tracking-tight text-[#0841B5]">
          MENU
        </div>

        <div className="text-[9px] italic text-[#0841B5]">
          Coffee
        </div>

        <div className="mt-2 border-y border-[#0841B5] py-1 text-[4px] font-bold tracking-[0.25em] text-[#0841B5]">
          SUSTAINABLE PACKAGING
        </div>
      </div>

      {/* MENU */}
      <div className="absolute left-5 right-5 top-[65px] grid grid-cols-2 gap-x-5">
        {[1, 2, 3, 4, 5, 6].map(
          (item) => (
            <div
              key={item}
              className="border-b border-[#0841B5]/20 py-2"
            >
              <div className="flex justify-between">
                <div className="h-1.5 w-10 rounded-full bg-[#1A2E4C]/80" />

                <div className="h-1.5 w-4 rounded-full bg-[#0841B5]" />
              </div>

              <div className="mt-1 h-1 w-12 rounded-full bg-[#556A88]/25" />
            </div>
          ),
        )}
      </div>

      {/* BOTTOM ILLUSTRATION */}
      <div className="absolute bottom-2 left-5 flex items-center gap-2 opacity-70">
        <Coffee
          size={18}
          color="#0841B5"
        />

        <div className="h-1.5 w-12 rounded-full bg-[#0841B5]" />
      </div>
    </div>
  );
}

/* ============================================================
   6. GLASS STUDIO
============================================================ */

function GlassPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-gradient-to-br from-indigo-100 via-white to-violet-100">
      <div className="absolute -left-5 -top-5 h-20 w-20 rounded-full bg-indigo-300/30 blur-xl" />

      <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-violet-300/30 blur-xl" />

      <div className="absolute left-0 right-0 top-4 text-center">
        <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl border border-white bg-white/70 shadow-sm">
          <Sparkles
            size={13}
            className="text-indigo-600"
          />
        </div>

        <div className="mt-2 text-[12px] font-black text-indigo-950">
          Modern Menu
        </div>

        <div className="mt-1 text-[5px] uppercase tracking-[0.25em] text-indigo-400">
          Digital Dining
        </div>
      </div>

      <div className="absolute left-3 right-3 top-[62px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="rounded-xl border border-white bg-white/70 p-1.5 shadow-sm backdrop-blur"
            >
              <div className="h-9 rounded-lg bg-indigo-50" />

              <div className="mt-1 flex justify-between">
                <div className="h-1.5 w-10 rounded-full bg-slate-800/70" />

                <div className="h-1.5 w-4 rounded-full bg-indigo-500" />
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   7. EDITORIAL
============================================================ */

function EditorialPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#F5F1EA]">
      <div className="absolute left-4 right-4 top-5">
        <div className="text-[5px] uppercase tracking-[0.35em] text-stone-400">
          RESTAURANT
        </div>

        <div
          className="mt-1 text-[17px] font-bold text-stone-950"
          style={{
            fontFamily:
              "Georgia, serif",
          }}
        >
          Editorial
        </div>

        <div className="mt-3 h-px bg-stone-300" />
      </div>

      <div className="absolute left-4 right-4 top-[67px]">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="flex items-center gap-2 border-b border-stone-300 py-2"
            >
              <div className="h-10 w-10 bg-stone-100" />

              <div className="flex-1">
                <div className="h-1.5 w-16 rounded-full bg-stone-800/80" />

                <div className="mt-1.5 h-1 w-24 rounded-full bg-stone-400/40" />
              </div>

              <div className="h-1.5 w-5 rounded-full bg-stone-900" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   8. OBSIDIAN GOLD
============================================================ */

function ObsidianPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#111111]">
      <div className="absolute left-0 right-0 top-5 text-center">
        <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/50">
          <Crown
            size={11}
            color="#D4AF37"
          />
        </div>

        <div className="mt-2 text-[5px] uppercase tracking-[0.45em] text-amber-400">
          PREMIUM DINING
        </div>

        <div className="mt-1 text-[14px] font-bold text-amber-400">
          OBSIDIAN
        </div>

        <div className="mx-auto mt-2 h-px w-10 bg-amber-500/50" />
      </div>

      <div className="absolute left-3 right-3 top-[77px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="border border-amber-500/20 bg-white/[0.02] p-1.5"
            >
              <div className="h-8 bg-[#1b1b1b]" />

              <div className="mt-1 flex justify-between">
                <div className="h-1.5 w-9 rounded-full bg-white/70" />

                <div className="h-1.5 w-4 rounded-full bg-amber-400" />
              </div>

              <div className="mt-1 h-1 w-12 rounded-full bg-white/20" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   9. NORDIC
============================================================ */

function NordicPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#F4F4F1]">
      <div className="absolute left-4 right-4 top-5 flex items-start justify-between">
        <div>
          <div className="text-[4px] uppercase tracking-[0.35em] text-slate-400">
            MENU
          </div>

          <div className="mt-1 text-[15px] font-bold text-slate-900">
            Nordic
          </div>
        </div>

        <div className="h-6 w-6 rounded-lg border border-slate-200 bg-white" />
      </div>

      <div className="absolute left-4 right-4 top-[62px] space-y-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="flex gap-2 rounded-lg border border-slate-200 bg-white p-1.5"
            >
              <div className="h-8 w-8 rounded-md bg-slate-100" />

              <div className="flex-1">
                <div className="flex justify-between">
                  <div className="h-1.5 w-12 rounded-full bg-slate-800/70" />

                  <div className="h-1.5 w-4 rounded-full bg-slate-900" />
                </div>

                <div className="mt-1 h-1 w-16 rounded-full bg-slate-300" />
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   10. MODERN GRADIENT
============================================================ */

function GradientPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-gradient-to-br from-violet-100 via-white to-pink-100">
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-pink-300/30 blur-xl" />

      <div className="absolute -left-4 bottom-0 h-20 w-20 rounded-full bg-violet-300/30 blur-xl" />

      <div className="absolute left-0 right-0 top-4 text-center">
        <div className="mx-auto h-7 w-7 rounded-xl bg-gradient-to-r from-violet-600 to-pink-500" />

        <div className="mt-2 text-[14px] font-black text-slate-950">
          Good Food
        </div>

        <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-gradient-to-r from-violet-600 to-pink-500" />
      </div>

      <div className="absolute left-3 right-3 top-[64px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="rounded-2xl border border-violet-100 bg-white p-1.5 shadow-sm"
            >
              <div className="h-8 rounded-xl bg-gradient-to-br from-violet-50 to-pink-50" />

              <div className="mt-1 flex justify-between">
                <div className="h-1.5 w-10 rounded-full bg-slate-800/70" />

                <div className="h-1.5 w-4 rounded-full bg-violet-600" />
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   11. EXECUTIVE
============================================================ */

function ExecutivePreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#F8FAFC]">
      <div className="absolute left-4 right-4 top-5 flex items-start justify-between">
        <div>
          <div className="text-[5px] uppercase tracking-[0.45em] text-slate-400">
            DIGITAL MENU
          </div>

          <div className="mt-1 text-[15px] font-extrabold text-slate-950">
            Executive
          </div>
        </div>

        <div className="h-7 w-7 rounded-lg border border-slate-200 bg-white" />
      </div>

      <div className="absolute left-4 right-4 top-[67px]">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="flex items-center justify-between gap-4 border-b border-slate-200 py-2.5"
            >
              <div className="flex flex-1 items-center gap-2">
                <div className="h-7 w-7 rounded-md bg-slate-100" />

                <div className="flex-1">
                  <div className="h-1.5 w-14 rounded-full bg-slate-800/80" />

                  <div className="mt-1 h-1 w-20 rounded-full bg-slate-300" />
                </div>
              </div>

              <div className="h-1.5 w-5 rounded-full bg-slate-900" />
            </div>
          ),
        )}
      </div>

      <div className="absolute bottom-3 left-4 right-4 h-px bg-slate-200" />
    </div>
  );
}

/* ============================================================
   12. NEON
============================================================ */

function NeonPreview({
  theme,
}) {
  return (
    <div className="relative h-full overflow-hidden bg-[#090909]">
      <div className="absolute left-0 right-0 top-0 h-1 bg-lime-400" />

      <div className="absolute left-0 right-0 top-5 text-center">
        <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-lg bg-lime-500">
          <Zap
            size={12}
            color="#000"
            fill="#000"
          />
        </div>

        <div className="mt-2 text-[4px] uppercase tracking-[0.5em] text-zinc-500">
          DIGITAL MENU
        </div>

        <div className="mt-1 text-[15px] font-black text-white">
          FOOD
        </div>
      </div>

      <div className="absolute left-3 right-3 top-[65px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="rounded-xl border border-zinc-800 bg-[#151515] p-1.5"
            >
              <div className="h-8 rounded-lg bg-zinc-800" />

              <div className="mt-1 flex justify-between">
                <div className="h-1.5 w-9 rounded-full bg-white/70" />

                <div className="h-1.5 w-4 rounded-full bg-lime-400" />
              </div>

              <div className="mt-1 h-1 w-10 rounded-full bg-zinc-700" />
            </div>
          ),
        )}
      </div>

      <div className="absolute bottom-3 right-4 h-5 w-5 rounded-full border border-lime-400/40 shadow-[0_0_14px_rgba(163,230,53,0.25)]" />
    </div>
  );
}

/* ============================================================
   GENERIC FALLBACK
============================================================ */

function GenericPreview({
  theme,
}) {
  const preview =
    theme.preview ||
    {};

  return (
    <div
      className="relative h-full overflow-hidden"
      style={{
        backgroundColor:
          preview.background ||
          "#ffffff",
      }}
    >
      <div className="absolute left-4 right-4 top-5 text-center">
        <div
          className="mx-auto h-7 w-7 rounded-xl"
          style={{
            backgroundColor:
              preview.primary ||
              "#111827",
          }}
        />

        <div
          className="mt-2 text-[14px] font-black"
          style={{
            color:
              preview.text ||
              "#111827",
          }}
        >
          {theme.name}
        </div>
      </div>

      <div className="absolute left-3 right-3 top-[66px] grid grid-cols-2 gap-2">
        {[1, 2, 3, 4].map(
          (item) => (
            <div
              key={item}
              className="rounded-xl border bg-white p-1.5"
              style={{
                borderColor:
                  preview.border ||
                  "#e5e7eb",
              }}
            >
              <div
                className="h-8 rounded-lg"
                style={{
                  backgroundColor:
                    preview.surface ||
                    "#ffffff",
                }}
              />

              <div className="mt-1 flex justify-between">
                <div
                  className="h-1.5 w-10 rounded-full"
                  style={{
                    backgroundColor:
                      preview.text ||
                      "#111827",
                  }}
                />

                <div
                  className="h-1.5 w-4 rounded-full"
                  style={{
                    backgroundColor:
                      preview.primary ||
                      "#111827",
                  }}
                />
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SMALL ARTWORK
============================================================ */

function MiniSwirl() {
  return (
    <svg
      width="30"
      height="20"
      viewBox="0 0 70 40"
      fill="none"
    >
      <path
        d="M5 30 C20 30 28 7 18 7 C8 7 12 22 28 22 C43 22 53 10 65 10"
        stroke="#1153C2"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MiniTiger() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 120 120"
      fill="none"
    >
      <circle
        cx="60"
        cy="52"
        r="25"
        fill="#E8F0FF"
        stroke="#1153C2"
        strokeWidth="4"
      />

      <path
        d="M40 34 L47 23 L54 36"
        stroke="#1153C2"
        strokeWidth="4"
      />

      <path
        d="M66 36 L74 23 L80 34"
        stroke="#1153C2"
        strokeWidth="4"
      />

      <circle
        cx="51"
        cy="52"
        r="3"
        fill="#1153C2"
      />

      <circle
        cx="69"
        cy="52"
        r="3"
        fill="#1153C2"
      />

      <path
        d="M52 69 Q60 75 68 69"
        stroke="#1153C2"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MiniCloud() {
  return (
    <svg
      width="45"
      height="28"
      viewBox="0 0 90 55"
      fill="none"
    >
      <path
        d="M12 38 C4 38 4 26 16 26 C16 18 32 14 40 22 C48 14 64 16 68 26 C80 26 80 38 68 38 Z"
        fill="#E4F1F6"
        stroke="#76B4CE"
        strokeWidth="3"
      />

      <circle
        cx="40"
        cy="18"
        r="8"
        fill="white"
      />

      <circle
        cx="38"
        cy="17"
        r="1.2"
        fill="#0E4E73"
      />

      <circle
        cx="43"
        cy="17"
        r="1.2"
        fill="#0E4E73"
      />
    </svg>
  );
}

function MiniChecker() {
  return (
    <div
      className="h-full w-full"
      style={{
        backgroundImage:
          "linear-gradient(45deg,#0841B5 25%,transparent 25%),linear-gradient(-45deg,#0841B5 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#0841B5 75%),linear-gradient(-45deg,transparent 75%,#0841B5 75%)",
        backgroundSize:
          "8px 8px",
        backgroundPosition:
          "0 0, 0 4px, 4px -4px, -4px 0",
        backgroundColor:
          "#ffffff",
      }}
    />
  );
}

/* ============================================================
   COLOR DOT
============================================================ */

function ColorDot({
  color,
}) {
  return (
    <span
      className="h-2 w-2 shrink-0 rounded-full border border-black/10"
      style={{
        backgroundColor:
          color ||
          "#ffffff",
      }}
    />
  );
}