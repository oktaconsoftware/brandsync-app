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
