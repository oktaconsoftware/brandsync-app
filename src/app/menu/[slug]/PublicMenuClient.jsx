// "use client";

// import React, { useState } from "react";
// import MenuPreview from "@/app/(dashboard)/components/digitalmenu/MenuPreview";
// import { Search, Sparkles, Utensils, Share2, Check, ArrowUp, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

// export default function PublicMenuClient({
//   businessName,
//   logoUrl,
//   themeId,
//   categories = [],
// }) {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [copied, setCopied] = useState(false);
//   const [flipKey, setFlipKey] = useState(0);

//   const handleCategorySelect = (catId) => {
//     if (activeCategory === catId) return;
//     setActiveCategory(catId);
//     setFlipKey((prev) => prev + 1);
//   };

//   const handleSearchChange = (e) => {
//     setSearchTerm(e.target.value);
//     setFlipKey((prev) => prev + 1);
//   };

//   const currentCatIndex =
//     activeCategory === "all"
//       ? -1
//       : categories.findIndex((c) => String(c.menuId) === String(activeCategory));

//   const handlePrevCategory = () => {
//     if (activeCategory === "all") return;
//     if (currentCatIndex <= 0) {
//       handleCategorySelect("all");
//     } else {
//       handleCategorySelect(String(categories[currentCatIndex - 1].menuId));
//     }
//   };

//   const handleNextCategory = () => {
//     if (activeCategory === "all") {
//       if (categories.length > 0) handleCategorySelect(String(categories[0].menuId));
//     } else if (currentCatIndex < categories.length - 1) {
//       handleCategorySelect(String(categories[currentCatIndex + 1].menuId));
//     }
//   };

//   // Filter items based on search term & active category
//   const filteredCategories = categories
//     .map((cat) => {
//       const filteredItems = cat.items.filter(
//         (item) =>
//           item.submenuName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           (item.description &&
//             item.description.toLowerCase().includes(searchTerm.toLowerCase()))
//       );
//       return { ...cat, items: filteredItems };
//     })
//     .filter((cat) => {
//       if (activeCategory !== "all" && String(cat.menuId) !== String(activeCategory)) {
//         return false;
//       }
//       return cat.items.length > 0;
//     });

//   const handleShare = () => {
//     if (navigator.clipboard) {
//       navigator.clipboard.writeText(window.location.href);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2500);
//     }
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-6 px-3 sm:px-6">
//       {/* TOP BRAND BAR */}
//       <header className="w-full max-w-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md rounded-2xl p-4 mb-6 shadow-2xl flex items-center justify-between sticky top-3 z-30">
//         <div className="flex items-center gap-3 min-w-0">
//           {logoUrl ? (
//             <img
//               src={logoUrl}
//               alt={businessName}
//               className="w-10 h-10 rounded-xl object-contain bg-white/10 p-1 shrink-0 border border-slate-700"
//             />
//           ) : (
//             <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold text-lg shrink-0">
//               <Utensils size={20} />
//             </div>
//           )}
//           <div className="min-w-0">
//             <h1 className="text-base font-bold text-white truncate">
//               {businessName}
//             </h1>
//             <p className="text-[11px] text-slate-400 flex items-center gap-1">
//               <Sparkles size={11} className="text-amber-400" /> Official Digital Menu
//             </p>
//           </div>
//         </div>

//         <button
//           onClick={handleShare}
//           className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-xl border border-slate-700 transition cursor-pointer shrink-0 active:scale-95"
//         >
//           {copied ? <Check size={14} className="text-emerald-400" /> : <Share2 size={14} />}
//           <span>{copied ? "Link Copied" : "Share"}</span>
//         </button>
//       </header>

//       {/* SEARCH BAR & CATEGORY PILLS */}
//       <div className="w-full max-w-2xl space-y-3 mb-4">
//         <div className="relative">
//           <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={handleSearchChange}
//             placeholder="Search food, drinks, or specials..."
//             className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition shadow-inner"
//           />
//         </div>

//         {/* Category Filter Pills */}
//         {categories.length > 1 && (
//           <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
//             <button
//               onClick={() => handleCategorySelect("all")}
//               className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
//                 activeCategory === "all"
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
//                   : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
//               }`}
//             >
//               <BookOpen size={13} />
//               <span>All Items</span>
//             </button>
//             {categories.map((cat) => (
//               <button
//                 key={cat.menuId}
//                 onClick={() => handleCategorySelect(String(cat.menuId))}
//                 className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition cursor-pointer ${
//                   String(activeCategory) === String(cat.menuId)
//                     ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
//                     : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
//                 }`}
//               >
//                 {cat.menuName}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* MOBILE CATEGORY STEPPER BUTTONS */}
//       {categories.length > 1 && (
//         <div className="sm:hidden flex items-center justify-between gap-2 bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-xs w-full max-w-2xl mb-4 shadow-md">
//           <button
//             onClick={handlePrevCategory}
//             disabled={activeCategory === "all"}
//             className="flex items-center gap-1 font-bold px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
//           >
//             <ChevronLeft size={16} /> Back
//           </button>

//           <div className="text-center min-w-0 flex-1 px-1">
//             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
//               {activeCategory === "all" ? "All Categories" : `Category ${currentCatIndex + 1} of ${categories.length}`}
//             </span>
//             <span className="text-xs font-extrabold text-white truncate block">
//               {activeCategory === "all" ? "All Items" : categories[currentCatIndex]?.menuName}
//             </span>
//           </div>

//           <button
//             onClick={handleNextCategory}
//             disabled={activeCategory !== "all" && currentCatIndex >= categories.length - 1}
//             className="flex items-center gap-1 font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-xs"
//           >
//             Next <ChevronRight size={16} />
//           </button>
//         </div>
//       )}

//       {/* SOFT ELEGANT BOOK PAGE TURN ANIMATION */}
//       <main className="w-full max-w-2xl perspective-[1200px] relative">
//         <div
//           key={flipKey}
//           className="animate-book-open origin-left relative"
//         >
//           <MenuPreview
//             themeId={themeId}
//             businessName={businessName}
//             logoUrl={logoUrl}
//             categories={filteredCategories}
//           />
//         </div>
//       </main>

//       {/* FOOTER */}
//       <footer className="w-full max-w-2xl mt-10 pt-6 border-t border-slate-900 text-center space-y-2 pb-8">
       
//         <p className="text-xs text-slate-500">
//           Powered by <a href="https://brandsync.oktacon.com" target="_blank" rel="noopener noreferrer"><strong className="text-slate-300">BrandSync </strong></a> — Digital Menu &amp; Brand Automation
//         </p>
//       </footer>
//     </div>
//   );
// }
"use client";

import React, {
  useMemo,
  useState,
} from "react";

import {
  Search,
  Sparkles,
  Utensils,
  Share2,
  Check,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import MenuPreview from "@/app/(dashboard)/components/digitalmenu/MenuPreview";

import {
  getNormalizedThemeId,
} from "@/app/(dashboard)/components/digitalmenu/themes/themeConfig";

export default function PublicMenuClient({
  businessName = "",
  logoUrl = "",
  themeId = "theme11",
  categories = [],
  slug = "",
}) {
  /*
   * IMPORTANT:
   * The public page and dashboard use the SAME theme ID.
   */

  const normalizedThemeId =
    getNormalizedThemeId(
      themeId,
    );

  console.log(
    "PUBLIC CLIENT THEME:",
    {
      received:
        themeId,

      normalized:
        normalizedThemeId,
    },
  );

  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("all");

  const [
    copied,
    setCopied,
  ] = useState(false);

  const [
    animationKey,
    setAnimationKey,
  ] = useState(0);

  /* ==========================================================
     NORMALIZE CATEGORIES
  ========================================================== */

  const normalizedCategories =
    useMemo(() => {
      return (
        Array.isArray(
          categories,
        )
          ? categories
          : []
      ).map(
        (
          category,
        ) => ({
          ...category,

          menuId:
            category?.menuId,

          menuName:
            category?.menuName ||
            "Menu",

          items:
            Array.isArray(
              category?.items,
            )
              ? category.items
              : [],
        }),
      );
    }, [categories]);

  /* ==========================================================
     FILTER
  ========================================================== */

  const filteredCategories =
    useMemo(() => {
      const search =
        searchTerm
          .trim()
          .toLowerCase();

      return normalizedCategories
        .map(
          (
            category,
          ) => {
            const items =
              category.items.filter(
                (
                  item,
                ) => {
                  if (
                    !search
                  ) {
                    return true;
                  }

                  const name =
                    String(
                      item?.submenuName ||
                        "",
                    ).toLowerCase();

                  const description =
                    String(
                      item?.description ||
                        "",
                    ).toLowerCase();

                  return (
                    name.includes(
                      search,
                    ) ||
                    description.includes(
                      search,
                    )
                  );
                },
              );

            return {
              ...category,
              items,
            };
          },
        )
        .filter(
          (
            category,
          ) => {
            if (
              activeCategory !==
                "all" &&
              String(
                category.menuId,
              ) !==
                String(
                  activeCategory,
                )
            ) {
              return false;
            }

            return (
              category.items
                .length > 0
            );
          },
        );
    }, [
      normalizedCategories,
      searchTerm,
      activeCategory,
    ]);

  /* ==========================================================
     CATEGORY NAVIGATION
  ========================================================== */

  const currentCatIndex =
    activeCategory ===
    "all"
      ? -1
      : normalizedCategories.findIndex(
          (
            category,
          ) =>
            String(
              category.menuId,
            ) ===
            String(
              activeCategory,
            ),
        );

  const handleCategorySelect = (
    categoryId,
  ) => {
    setActiveCategory(
      String(
        categoryId,
      ),
    );

    setAnimationKey(
      (
        previous,
      ) =>
        previous + 1,
    );

    window.scrollTo({
      top: 0,
      behavior:
        "smooth",
    });
  };

  const handlePrevCategory =
    () => {
      if (
        activeCategory ===
        "all"
      ) {
        return;
      }

      if (
        currentCatIndex <=
        0
      ) {
        handleCategorySelect(
          "all",
        );

        return;
      }

      const previous =
        normalizedCategories[
          currentCatIndex -
            1
        ];

      if (previous) {
        handleCategorySelect(
          previous.menuId,
        );
      }
    };

  const handleNextCategory =
    () => {
      if (
        activeCategory ===
        "all"
      ) {
        if (
          normalizedCategories.length >
          0
        ) {
          handleCategorySelect(
            normalizedCategories[
              0
            ].menuId,
          );
        }

        return;
      }

      if (
        currentCatIndex <
        normalizedCategories.length -
          1
      ) {
        const next =
          normalizedCategories[
            currentCatIndex +
              1
          ];

        if (next) {
          handleCategorySelect(
            next.menuId,
          );
        }
      }
    };

  /* ==========================================================
     SHARE
  ========================================================== */

  const handleShare =
    async () => {
      try {
        const url =
          window.location.href;

        if (
          navigator.share
        ) {
          await navigator.share(
            {
              title:
                `${businessName || "Digital"} Menu`,
              text:
                `View ${businessName || "our"} digital menu.`,
              url,
            },
          );

          return;
        }

        if (
          navigator.clipboard
        ) {
          await navigator.clipboard.writeText(
            url,
          );

          setCopied(true);

          window.setTimeout(
            () =>
              setCopied(
                false,
              ),
            2500,
          );
        }
      } catch (
        error
      ) {
        console.warn(
          "Share cancelled:",
          error,
        );
      }
    };

  /* ==========================================================
     SEARCH
  ========================================================== */

  const handleSearchChange =
    (event) => {
      setSearchTerm(
        event.target.value,
      );

      setAnimationKey(
        (
          previous,
        ) =>
          previous + 1,
      );
    };

  /* ==========================================================
     PAGE
  ========================================================== */

  return (
    <div className="min-h-screen bg-slate-950">
      {/* ======================================================
          TOP BAR
      ====================================================== */}

      <header className="sticky top-0 z-30 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl pt-[var(--safe-area-top)]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-3 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={
                  businessName ||
                  "Business logo"
                }
                className="h-10 w-10 shrink-0 rounded-xl border border-slate-700 bg-white object-contain p-1"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <Utensils
                  size={19}
                />
              </div>
            )}

            <div className="min-w-0">
              <h1 className="truncate text-sm font-black text-white">
                {businessName ||
                  "Our Business"}
              </h1>

              <p className="mt-0.5 flex items-center gap-1 text-[9px] text-slate-400">
                <Sparkles
                  size={10}
                  className="text-amber-400"
                />

                Official Digital Menu
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={
              handleShare
            }
            className="flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-[10px] font-bold text-slate-200 transition hover:bg-slate-800"
          >
            {copied ? (
              <Check
                size={13}
                className="text-emerald-400"
              />
            ) : (
              <Share2
                size={13}
              />
            )}

            <span className="hidden sm:inline">
              {copied
                ? "Link Copied"
                : "Share"}
            </span>
          </button>
        </div>
      </header>

      {/* ======================================================
          SEARCH
      ====================================================== */}

      <div className="mx-auto w-full max-w-5xl px-3 pt-4 sm:px-5">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-3.5 text-slate-500"
          />

          <input
            type="text"
            value={
              searchTerm
            }
            onChange={
              handleSearchChange
            }
            placeholder="Search food, drinks, or specials..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 pl-10 text-xs text-slate-200 outline-none placeholder:text-slate-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* ======================================================
          CATEGORY FILTER
      ====================================================== */}

      {normalizedCategories.length >
        1 && (
        <div className="mx-auto w-full max-w-5xl px-3 pt-3 sm:px-5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() =>
                handleCategorySelect(
                  "all",
                )
              }
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] font-black transition ${
                activeCategory ===
                "all"
                  ? "bg-blue-600 text-white"
                  : "border border-slate-800 bg-slate-900 text-slate-400"
              }`}
            >
              <BookOpen
                size={12}
              />

              All Items
            </button>

            {normalizedCategories.map(
              (
                category,
              ) => (
                <button
                  key={
                    category.menuId
                  }
                  type="button"
                  onClick={() =>
                    handleCategorySelect(
                      category.menuId,
                    )
                  }
                  className={`shrink-0 rounded-full px-3.5 py-2 text-[10px] font-black transition ${
                    String(
                      activeCategory,
                    ) ===
                    String(
                      category.menuId,
                    )
                      ? "bg-blue-600 text-white"
                      : "border border-slate-800 bg-slate-900 text-slate-400"
                  }`}
                >
                  {
                    category.menuName
                  }
                </button>
              ),
            )}
          </div>
        </div>
      )}

      {/* ======================================================
          MOBILE NAV
      ====================================================== */}

      {normalizedCategories.length >
        1 && (
        <div className="mx-auto w-full max-w-5xl px-3 pt-3 sm:hidden">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900 p-2">
            <button
              type="button"
              onClick={
                handlePrevCategory
              }
              disabled={
                activeCategory ===
                "all"
              }
              className="flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-2 text-[10px] font-black text-white disabled:opacity-30"
            >
              <ChevronLeft
                size={13}
              />

              Back
            </button>

            <div className="min-w-0 flex-1 text-center">
              <span className="block text-[8px] font-black uppercase tracking-widest text-slate-500">
                {activeCategory ===
                "all"
                  ? "All Categories"
                  : `Category ${
                      currentCatIndex +
                      1
                    } of ${
                      normalizedCategories.length
                    }`}
              </span>

              <span className="block truncate text-[10px] font-black text-white">
                {activeCategory ===
                "all"
                  ? "All Items"
                  : normalizedCategories[
                      currentCatIndex
                    ]?.menuName}
              </span>
            </div>

            <button
              type="button"
              onClick={
                handleNextCategory
              }
              disabled={
                activeCategory !==
                  "all" &&
                currentCatIndex >=
                  normalizedCategories.length -
                    1
              }
              className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-black text-white disabled:opacity-30"
            >
              Next

              <ChevronRight
                size={13}
              />
            </button>
          </div>
        </div>
      )}

      {/* ======================================================
          ACTUAL DIGITAL MENU

          IMPORTANT:
          EXACT SAME MenuPreview COMPONENT
          EXACT SAME themeId
      ====================================================== */}

      <main className="mx-auto w-full max-w-5xl px-2 py-4 sm:px-5 sm:py-6">
        {filteredCategories.length ===
        0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-16 text-center">
            <Search
              size={22}
              className="mx-auto text-slate-600"
            />

            <h2 className="mt-4 text-sm font-black text-white">
              No menu items found
            </h2>

            <p className="mt-1 text-[10px] text-slate-500">
              Try another search term.
            </p>
          </div>
        ) : (
          <div
            key={`${normalizedThemeId}-${animationKey}`}
          >
            <MenuPreview
              themeId={
                normalizedThemeId
              }
              businessName={
                businessName
              }
              logoUrl={
                logoUrl
              }
              categories={
                filteredCategories
              }
            />
          </div>
        )}
      </main>

      {/* ======================================================
          FOOTER
      ====================================================== */}

      <footer className="border-t border-slate-900 py-7 text-center">
        <p className="text-[10px] text-slate-500">
          Powered by{" "}
          <a
            href="https://brandsync.oktacon.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-black text-slate-300"
          >
            BrandSync
          </a>{" "}
          — Digital Menu & Brand Automation
        </p>
      </footer>
    </div>
  );
}