"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Folder,
  Info,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import MenuCategory from "./MenuCategory";

const DEFAULT_PLACEHOLDERS = [
  "e.g. Starters & Appetizers",
  "e.g. Main Course & Curries",
  "e.g. Wood-Fired Pizzas",
  "e.g. Burgers & Sandwiches",
  "e.g. Cold Drinks & Mocktails",
  "e.g. Specialty Coffee & Teas",
  "e.g. Desserts & Pastries",
  "e.g. Breakfast & Brunch",
];

function useTypewriter(
  words = DEFAULT_PLACEHOLDERS,
  typeSpeed = 65,
  deleteSpeed = 30,
  pauseTime = 1400,
) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  React.useEffect(() => {
    if (!words?.length) return;

    let timeout;

    const currentWord =
      words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex(
        (prev) => (prev + 1) % words.length,
      );
    } else {
      timeout = setTimeout(() => {
        setText((previous) =>
          isDeleting
            ? currentWord.substring(
                0,
                previous.length - 1,
              )
            : currentWord.substring(
                0,
                previous.length + 1,
              ),
        );
      }, isDeleting ? deleteSpeed : typeSpeed);
    }

    return () => clearTimeout(timeout);
  }, [
    text,
    isDeleting,
    wordIndex,
    words,
    typeSpeed,
    deleteSpeed,
    pauseTime,
  ]);

  return text;
}

function getCategoryItemCount(category) {
  return Array.isArray(category?.items)
    ? category.items.length
    : 0;
}

export default function MenuBuilder({
  categories = [],
  flatItems = [],

  currentCategoryIndex = 0,
  setCurrentCategoryIndex,

  onAddCategory,
  onAddItem,

  onUpdateItem,
  onUpdateCategoryName,

  onDeleteItem,
  onDeleteCategory,

  onPreviousCategory,
  onNextCategory,

  categoryPlaceholders = DEFAULT_PLACEHOLDERS,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showOnlyAvailable, setShowOnlyAvailable] =
    useState(false);

  const typingPlaceholder =
    useTypewriter(categoryPlaceholders);

  const currentCategory =
    categories[currentCategoryIndex] || null;

  /**
   * Search/filter statistics.
   */
  const filteredStats = useMemo(() => {
    const search = searchTerm
      .trim()
      .toLowerCase();

    let total = 0;
    let visible = 0;
    let available = 0;
    let unavailable = 0;

    flatItems.forEach((item) => {
      total += 1;

      if (item?.isAvailable && item?.isActive) {
        available += 1;
      } else {
        unavailable += 1;
      }

      const searchable = [
        item?.submenuName,
        item?.description,
        item?.menuName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search || searchable.includes(search);

      const matchesAvailability =
        !showOnlyAvailable ||
        (item?.isAvailable &&
          item?.isActive);

      if (
        matchesSearch &&
        matchesAvailability
      ) {
        visible += 1;
      }
    });

    return {
      total,
      visible,
      available,
      unavailable,
    };
  }, [
    flatItems,
    searchTerm,
    showOnlyAvailable,
  ]);

  /**
   * We only show the selected category.
   *
   * This keeps the editor compact even when a restaurant
   * has 15-20 categories.
   */
  const visibleCategory = useMemo(() => {
    if (!currentCategory) return null;

    const search =
      searchTerm.trim().toLowerCase();

    if (!search && !showOnlyAvailable) {
      return currentCategory;
    }

    const filteredItems =
      currentCategory.items.filter(
        (item) => {
          const searchable = [
            item?.submenuName,
            item?.description,
            item?.menuName,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          const matchesSearch =
            !search ||
            searchable.includes(search);

          const matchesAvailability =
            !showOnlyAvailable ||
            (item?.isAvailable &&
              item?.isActive);

          return (
            matchesSearch &&
            matchesAvailability
          );
        },
      );

    return {
      ...currentCategory,
      items: filteredItems,
    };
  }, [
    currentCategory,
    searchTerm,
    showOnlyAvailable,
  ]);

  /**
   * Keyboard-style navigation protection.
   */
  const goPrevious = () => {
    if (typeof onPreviousCategory === "function") {
      onPreviousCategory();
      return;
    }

    if (typeof setCurrentCategoryIndex === "function") {
      setCurrentCategoryIndex((prev) =>
        Math.max(0, prev - 1),
      );
    }
  };

  const goNext = () => {
    if (typeof onNextCategory === "function") {
      onNextCategory();
      return;
    }

    if (typeof setCurrentCategoryIndex === "function") {
      setCurrentCategoryIndex((prev) =>
        Math.min(
          categories.length - 1,
          prev + 1,
        ),
      );
    }
  };

  /**
   * EMPTY MENU.
   */
  if (categories.length === 0) {
    return (
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Build Your Menu
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                Add your categories and menu items.
                You can later configure pricing,
                profit and upselling.
              </p>
            </div>

            <button
              type="button"
              onClick={onAddCategory}
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-bold transition"
            >
              <Plus size={14} />
              Add Category
            </button>
          </div>

          <div className="mt-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 p-10 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm">
              <Folder size={24} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-800">
              No categories yet
            </h3>

            <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Start by creating a category such as
              Starters, Main Course, Drinks or
              Desserts.
            </p>

            <button
              type="button"
              onClick={onAddCategory}
              className="mt-5 inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition"
            >
              <Plus size={14} />
              Create First Category
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* HEADER */}
      <div className="p-5 border-b border-slate-100">
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Menu & Sales Setup
            </h2>

            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              Create your menu, control availability,
              highlight important products and
              configure the information needed for
              profitable recommendations.
            </p>
          </div>

          <button
            type="button"
            onClick={onAddCategory}
            className="self-start inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-xs font-bold transition"
          >
            <Plus size={14} />
            Add Category
          </button>
        </div>
      </div>

      {/* GUIDANCE */}
      <div className="px-5 pt-5">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-3">
          <Info
            size={17}
            className="text-blue-600 shrink-0 mt-0.5"
          />

          <div>
            <p className="text-xs font-bold text-blue-950">
              Build a menu that sells, not just
              displays.
            </p>

            <p className="text-[11px] leading-relaxed text-blue-800 mt-1">
              Add item costs, availability,
              featured products and add-ons.
              These become the foundation for
              SmartMenu's sales and profitability
              tools.
            </p>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="px-5 pt-5">
        <div className="flex flex-col md:flex-row gap-2">
          {/* SEARCH */}
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(
                  event.target.value,
                )
              }
              placeholder="Search items or categories..."
              className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
            />
          </div>

          {/* AVAILABLE FILTER */}
          <button
            type="button"
            onClick={() =>
              setShowOnlyAvailable(
                (previous) => !previous,
              )
            }
            className={`inline-flex items-center justify-center gap-2 px-3.5 h-10 rounded-lg border text-xs font-bold transition ${
              showOnlyAvailable
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <SlidersHorizontal size={14} />

            {showOnlyAvailable
              ? "Available Only"
              : "All Items"}
          </button>
        </div>

        {/* SEARCH INFO */}
        {(searchTerm ||
          showOnlyAvailable) && (
          <div className="mt-2 text-[10px] text-slate-500">
            Showing{" "}
            <strong className="text-slate-700">
              {filteredStats.visible}
            </strong>{" "}
            of{" "}
            <strong className="text-slate-700">
              {filteredStats.total}
            </strong>{" "}
            items
          </div>
        )}
      </div>

      {/* CATEGORY NAVIGATION */}
      {categories.length > 1 && (
        <div className="px-5 pt-5">
          <div className="bg-slate-950 rounded-xl p-3 flex items-center gap-2">
            <button
              type="button"
              onClick={goPrevious}
              disabled={
                currentCategoryIndex === 0
              }
              className="inline-flex items-center gap-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={15} />
              <span className="hidden sm:inline">
                Previous
              </span>
            </button>

            <div className="flex-1 text-center min-w-0">
              <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                Category{" "}
                {currentCategoryIndex + 1} of{" "}
                {categories.length}
              </p>

              <p className="text-xs text-white font-bold truncate mt-0.5">
                {currentCategory?.menuName ||
                  "New Category"}
              </p>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={
                currentCategoryIndex >=
                categories.length - 1
              }
              className="inline-flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              <span className="hidden sm:inline">
                Next
              </span>
              <ChevronRight size={15} />
            </button>
          </div>

          {/* CATEGORY TABS */}
          <div className="flex gap-1.5 overflow-x-auto mt-3 pb-1 scrollbar-none">
            {categories.map(
              (category, index) => {
                const isActive =
                  index ===
                  currentCategoryIndex;

                const itemCount =
                  getCategoryItemCount(
                    category,
                  );

                return (
                  <button
                    type="button"
                    key={category.menuId}
                    onClick={() =>
                      setCurrentCategoryIndex(
                        index,
                      )
                    }
                    className={`shrink-0 rounded-lg px-3 py-2 border text-left transition ${
                      isActive
                        ? "bg-slate-900 border-slate-900 text-white"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold">
                        {index + 1}
                      </span>

                      <span className="text-[10px] font-bold max-w-[130px] truncate">
                        {category.menuName ||
                          "Category"}
                      </span>

                      <span
                        className={`text-[9px] font-bold ${
                          isActive
                            ? "text-slate-300"
                            : "text-slate-400"
                        }`}
                      >
                        {itemCount}
                      </span>
                    </div>
                  </button>
                );
              },
            )}
          </div>
        </div>
      )}

      {/* CURRENT CATEGORY */}
      <div className="p-5">
        {visibleCategory ? (
          <MenuCategory
            category={visibleCategory}
            allCategories={categories}
            currentCategoryIndex={
              currentCategoryIndex
            }
            onAddItem={onAddItem}
            onUpdateItem={onUpdateItem}
            onUpdateCategoryName={
              onUpdateCategoryName
            }
            onDeleteItem={onDeleteItem}
            onDeleteCategory={
              onDeleteCategory
            }
            onPreviousCategory={
              goPrevious
            }
            onNextCategory={goNext}
            typingPlaceholder={
              typingPlaceholder
            }
          />
        ) : (
          <div className="rounded-xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Category not found.
          </div>
        )}
      </div>

      {/* FOOTER STATS */}
      <div className="px-5 pb-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Stat
            label="Categories"
            value={categories.length}
          />

          <Stat
            label="Total Items"
            value={filteredStats.total}
          />

          <Stat
            label="Available"
            value={filteredStats.available}
          />

          <Stat
            label="Unavailable"
            value={filteredStats.unavailable}
          />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
      <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-sm font-bold text-slate-900 mt-0.5">
        {value}
      </p>
    </div>
  );
}