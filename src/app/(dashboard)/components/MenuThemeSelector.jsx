// "use client";

// import React from "react";
// import { THEMES, getNormalizedThemeId } from "./themes/themeConfig";
// import { Check } from "lucide-react";

// export default function MenuThemeSelector({ selectedTheme, onSelectTheme }) {
//   const normalizedSelected = getNormalizedThemeId(selectedTheme);
//   const themeList = Object.values(THEMES);

//   return (
//     <div className="space-y-2.5">
//       <div className="flex items-center justify-between">
//         <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
//           Select Theme Preset
//         </span>
//       </div>

//       {/* DYNAMIC PREVIEW THEME CARDS GRID */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
//         {themeList.map((theme) => {
//           const isSelected = normalizedSelected === theme.id;
//           const colors = theme.colors || {};
//           const variant = theme.styleVariant || theme.id;

//           return (
//             <button
//               key={theme.id}
//               type="button"
//               onClick={() => onSelectTheme(theme.id)}
//               className={`group relative text-center rounded-xl border p-1.5 transition-all duration-200 flex flex-col items-center bg-white cursor-pointer select-none ${
//                 isSelected
//                   ? "border-slate-900 ring-2 ring-slate-900 shadow-md"
//                   : "border-slate-200 hover:border-slate-400 hover:shadow-xs"
//               }`}
//             >
//               {/* THEME PREVIEW CARD CONTAINER */}
//               <div className="relative aspect-[1/1.414] w-full rounded-lg overflow-hidden border border-slate-200/80 mb-1.5">
//                 <div
//                   className="w-full h-full p-2 flex flex-col justify-between select-none relative transition-transform duration-200 group-hover:scale-[1.02]"
//                   style={{
//                     backgroundColor: colors.background || "#FFFFFF",
//                     color: colors.text || "#111827",
//                   }}
//                 >
//                   {/* CLASSIC MINIMAL DOUBLE BORDER */}
//                   {variant === "classic-minimal" && (
//                     <div className="absolute inset-1.5 border-2 border-double border-[#2C2C2C] pointer-events-none rounded opacity-80" />
//                   )}

//                   {/* OBSIDIAN GOLD ART-DECO CORNERS */}
//                   {variant === "obsidian-gold" && (
//                     <>
//                       <div className="absolute inset-1.5 border border-[#D4AF37] pointer-events-none rounded opacity-70" />
//                       <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-[#D4AF37]" />
//                       <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-[#D4AF37]" />
//                       <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-[#D4AF37]" />
//                       <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-[#D4AF37]" />
//                     </>
//                   )}

//                   {/* LAVENDER ELEGANCE FLORAL ACCENTS */}
//                   {variant === "lavender-elegance" && (
//                     <>
//                       <div className="absolute inset-1.5 border border-[#C4A7D0] pointer-events-none rounded opacity-60" />
//                       <div className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full border border-[#B88E44] opacity-70" />
//                       <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full border border-[#B88E44] opacity-70" />
//                     </>
//                   )}

//                   {/* BOTANICAL TEAL BORDER */}
//                   {variant === "botanical-teal" && (
//                     <div className="absolute inset-1.5 border border-[#165B54] pointer-events-none rounded opacity-60" />
//                   )}

//                   {/* LOOKIES POP TOP CHECKERBOARD BANNER */}
//                   {variant === "lookies-pop" && (
//                     <div className="absolute top-0 left-0 right-0 h-2 bg-[#67BDB0] flex">
//                       <div className="w-1/2 h-full bg-[#3643BA]/30" />
//                     </div>
//                   )}

//                   {/* CALMO BISTRO SIDE CHECKER FLANKS */}
//                   {variant === "calmo-bistro" && (
//                     <>
//                       <div className="absolute top-0 bottom-0 left-0 w-1 bg-[#0841B5]" />
//                       <div className="absolute top-0 bottom-0 right-0 w-1 bg-[#0841B5]" />
//                     </>
//                   )}

//                   {/* THEME CARD HEADER TITLE */}
//                   <div className="text-center pt-1 z-10">
//                     <div
//                       className="text-[9px] font-extrabold tracking-tight truncate px-0.5"
//                       style={{
//                         color: colors.heading || "#111827",
//                         fontFamily: theme.fontFamilyHeader,
//                       }}
//                     >
//                       {theme.name}
//                     </div>
//                     <div
//                       className="w-5 h-[1px] mx-auto mt-0.5 opacity-50"
//                       style={{ backgroundColor: colors.lineDivider || "#D1D5DB" }}
//                     />
//                   </div>

//                   {/* THEME-SPECIFIC CARD CONTENT SKELETON */}
//                   {variant === "little-joy-artisan" ? (
//                     <div className="grid grid-cols-2 gap-1 my-auto z-10">
//                       <div className="space-y-0.5">
//                         <div className="h-1 w-6 rounded bg-[#0E4E73]" />
//                         <div className="h-0.5 w-full rounded bg-[#0E4E73] opacity-30" />
//                         <div className="h-0.5 w-3/4 rounded bg-[#0E4E73] opacity-30" />
//                       </div>
//                       <div className="bg-[#0E4E73] rounded-md p-1 space-y-0.5 text-white">
//                         <div className="h-1 w-5 rounded bg-white opacity-90" />
//                         <div className="h-0.5 w-full rounded bg-white opacity-40" />
//                       </div>
//                     </div>
//                   ) : variant === "brewhaus-cobalt" ? (
//                     <div className="space-y-1 my-auto text-white z-10 px-0.5">
//                       <div className="h-1.5 w-8 rounded bg-white" />
//                       <div className="flex justify-between items-center gap-1">
//                         <div className="h-0.5 flex-1 rounded bg-white/40" />
//                         <div className="h-1 w-3 rounded bg-amber-400" />
//                       </div>
//                       <div className="flex justify-between items-center gap-1">
//                         <div className="h-0.5 flex-1 rounded bg-white/30" />
//                         <div className="h-1 w-2.5 rounded bg-amber-400" />
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="space-y-1 my-auto z-10 px-0.5">
//                       <div className="space-y-0.5">
//                         <div
//                           className="h-1 w-8 rounded"
//                           style={{ backgroundColor: colors.heading || "#111827" }}
//                         />
//                         <div className="flex justify-between items-center gap-1">
//                           <div
//                             className="h-0.5 flex-1 rounded opacity-40"
//                             style={{ backgroundColor: colors.text || "#374151" }}
//                           />
//                           <div
//                             className="h-1 w-3 rounded"
//                             style={{ backgroundColor: colors.price || colors.heading }}
//                           />
//                         </div>
//                       </div>
//                       <div className="space-y-0.5 pt-0.5">
//                         <div
//                           className="h-1 w-6 rounded"
//                           style={{ backgroundColor: colors.heading || "#111827" }}
//                         />
//                         <div className="flex justify-between items-center gap-1">
//                           <div
//                             className="h-0.5 flex-1 rounded opacity-40"
//                             style={{ backgroundColor: colors.text || "#374151" }}
//                           />
//                           <div
//                             className="h-1 w-2.5 rounded"
//                             style={{ backgroundColor: colors.price || colors.heading }}
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {/* THEME CARD FOOTER DECORATION */}
//                   <div className="pt-0.5 flex items-center justify-between opacity-70 z-10">
//                     <div
//                       className="h-0.5 w-5 rounded"
//                       style={{ backgroundColor: colors.subtext || "#6B7280" }}
//                     />
//                     <div
//                       className="h-1 w-1 rounded-full"
//                       style={{ backgroundColor: colors.accent || colors.heading }}
//                     />
//                   </div>
//                 </div>

//                 {/* SELECTED BADGE */}
//                 {isSelected && (
//                   <div className="absolute top-1.5 right-1.5 bg-slate-900 text-white p-0.5 rounded-full shadow-md z-20">
//                     <Check size={10} />
//                   </div>
//                 )}
//               </div>

//               {/* THEME PRESET NAME */}
//               <span
//                 className={`text-[10px] font-medium truncate w-full ${
//                   isSelected ? "text-slate-900 font-bold" : "text-slate-600"
//                 }`}
//               >
//                 {theme.name}
//               </span>
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }


"use client";

import React from "react";
import { THEMES, getNormalizedThemeId } from "./themes/themeConfig";
import { Check } from "lucide-react";

export default function MenuThemeSelector({
  selectedTheme,
  onSelectTheme,
}) {
  const normalizedSelected =
    getNormalizedThemeId(selectedTheme);

  const themeList = Object.values(THEMES);

  return (
    <section className="w-full">
      {/* HEADER */}
      <div className="mb-2 flex items-center justify-between px-0.5">
        <div className="min-w-0">
          <h2 className="text-xs font-bold tracking-tight text-slate-900 sm:text-sm">
            Theme Style
          </h2>

          <p className="mt-0.5 text-[9px] text-slate-500 sm:text-[11px]">
            Choose your menu design.
          </p>
        </div>

        <span className="text-[8px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[9px]">
          {themeList.length} Styles
        </span>
      </div>

      {/* THEME GRID */}
      <div
        className="
          grid
          grid-cols-3
          gap-1

          sm:grid-cols-3
          sm:gap-2

          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-6
        "
      >
        {themeList.map((theme) => {
          const isSelected =
            normalizedSelected === theme.id;

          const colors = theme.colors || {};

          const background =
            colors.background || "#FFFFFF";

          const text =
            colors.text || "#111827";

          const heading =
            colors.heading || "#111827";

          const accent =
            colors.accent ||
            colors.price ||
            heading ||
            "#111827";

          const divider =
            colors.lineDivider ||
            heading ||
            "#D1D5DB";

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() =>
                onSelectTheme(theme.id)
              }
              aria-pressed={isSelected}
              title={theme.name}
              className={`
                group
                relative
                flex
                min-w-0
                w-full
                flex-col
                overflow-hidden
                rounded-md
                border
                bg-white
                text-left
                transition-all
                duration-150
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-slate-900
                focus-visible:ring-offset-1

                ${
                  isSelected
                    ? "border-slate-900 ring-1 ring-slate-900/20 shadow-sm"
                    : "border-slate-200 hover:border-slate-300"
                }
              `}
            >
              {/* =========================================
                  SMALL THEME PREVIEW
              ========================================= */}
              <div
                className="
                  relative
                  aspect-[1.35/0.82]
                  w-full
                  overflow-hidden
                "
                style={{
                  backgroundColor:
                    background,
                  color: text,
                }}
              >
                {/* INNER FRAME */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-1
                    rounded-[3px]
                    border
                  "
                  style={{
                    borderColor:
                      `${heading}28`,
                  }}
                />

                {/* TOP LINE */}
                <div
                  className="
                    absolute
                    left-2
                    right-2
                    top-1.5
                    h-[1.5px]
                    rounded-full
                    opacity-70
                  "
                  style={{
                    backgroundColor:
                      accent,
                  }}
                />

                {/* CENTER */}
                <div
                  className="
                    absolute
                    inset-0
                    flex
                    flex-col
                    items-center
                    justify-center
                    px-2
                  "
                >
                  {/* MINI LOGO */}
                  <div
                    className="
                      mb-1
                      flex
                      h-3.5
                      w-3.5
                      items-center
                      justify-center
                      rounded-full
                      border
                    "
                    style={{
                      borderColor:
                        `${heading}35`,
                    }}
                  >
                    <span
                      className="
                        h-1
                        w-1
                        rounded-full
                      "
                      style={{
                        backgroundColor:
                          accent,
                      }}
                    />
                  </div>

                  {/* TITLE */}
                  <div
                    className="
                      max-w-[90%]
                      truncate
                      text-center
                      text-[6px]
                      font-extrabold
                      leading-none
                      sm:text-[7px]
                    "
                    style={{
                      color: heading,
                      fontFamily:
                        theme.fontFamilyHeader,
                    }}
                  >
                    {theme.name}
                  </div>

                  {/* DIVIDER */}
                  <div
                    className="
                      my-1
                      h-px
                      w-4
                      opacity-50
                    "
                    style={{
                      backgroundColor:
                        divider,
                    }}
                  />

                  {/* MENU LINES */}
                  <div className="w-full max-w-[75px] space-y-[3px]">
                    <div className="flex items-center gap-1">
                      <span
                        className="
                          h-[2px]
                          flex-1
                          rounded-full
                          opacity-55
                        "
                        style={{
                          backgroundColor:
                            heading,
                        }}
                      />

                      <span
                        className="
                          h-[2px]
                          w-3
                          rounded-full
                        "
                        style={{
                          backgroundColor:
                            accent,
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-1">
                      <span
                        className="
                          h-[2px]
                          w-[62%]
                          rounded-full
                          opacity-30
                        "
                        style={{
                          backgroundColor:
                            text,
                        }}
                      />

                      <span
                        className="
                          h-[2px]
                          w-2.5
                          rounded-full
                          opacity-70
                        "
                        style={{
                          backgroundColor:
                            accent,
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-1">
                      <span
                        className="
                          h-[2px]
                          flex-1
                          rounded-full
                          opacity-20
                        "
                        style={{
                          backgroundColor:
                            text,
                        }}
                      />

                      <span
                        className="
                          h-[2px]
                          w-2.5
                          rounded-full
                          opacity-60
                        "
                        style={{
                          backgroundColor:
                            accent,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* SELECTED CHECK */}
                {isSelected && (
                  <div
                    className="
                      absolute
                      right-1
                      top-1
                      z-20
                      flex
                      h-4
                      w-4
                      items-center
                      justify-center
                      rounded-full
                      bg-slate-950
                      text-white
                      shadow
                    "
                  >
                    <Check
                      size={9}
                      strokeWidth={3}
                    />
                  </div>
                )}
              </div>

              {/* =========================================
                  COMPACT FOOTER
              ========================================= */}
              <div
                className={`
                  flex
                  min-h-[28px]
                  items-center
                  justify-between
                  gap-1
                  border-t
                  px-1.5
                  py-1

                  sm:min-h-[34px]
                  sm:px-2
                  sm:py-1.5

                  ${
                    isSelected
                      ? "border-slate-200 bg-slate-50"
                      : "border-slate-100 bg-white"
                  }
                `}
              >
                {/* NAME */}
                <div className="min-w-0 flex-1">
                  <div
                    className={`
                      truncate
                      text-[7px]
                      leading-tight
                      sm:text-[9px]
                      ${
                        isSelected
                          ? "font-bold text-slate-950"
                          : "font-semibold text-slate-700"
                      }
                    `}
                  >
                    {theme.name}
                  </div>
                </div>

                {/* COLOR DOTS */}
                <div className="flex shrink-0 items-center gap-[2px]">
                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      border
                      border-black/10
                    "
                    style={{
                      backgroundColor:
                        background,
                    }}
                  />

                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      border
                      border-black/10
                    "
                    style={{
                      backgroundColor:
                        heading,
                    }}
                  />

                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      border
                      border-black/10
                    "
                    style={{
                      backgroundColor:
                        accent,
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
