"use client";

import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Folder,
  Plus,
  Trash2,
} from "lucide-react";

import MenuItemCard from "./MenuItemCard";

export default function MenuCategory({
  category,
  allCategories = [],

  currentCategoryIndex = 0,

  onAddItem,
  onUpdateItem,
  onUpdateCategoryName,

  onDeleteItem,
  onDeleteCategory,

  onPreviousCategory,
  onNextCategory,

  typingPlaceholder = "",
}) {
  if (!category) {
    return null;
  }

  const items = Array.isArray(category.items)
    ? category.items
    : [];

  const categoryHasItems = items.length > 0;

  return (
    <div className="space-y-4">
      {/* CATEGORY CARD */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden">
        {/* CATEGORY HEADER */}
        <div className="p-4 border-b border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div className="flex-1">
              <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1.5">
                <Folder size={12} />
                Category Name
              </label>

              <input
                type="text"
                value={category.menuName || ""}
                onChange={(event) =>
                  onUpdateCategoryName(
                    category.menuId,
                    event.target.value,
                  )
                }
                placeholder={
                  typingPlaceholder
                    ? `${typingPlaceholder}|`
                    : "e.g. Starters"
                }
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
              />

              <p className="text-[10px] text-slate-400 mt-1.5">
                Customers will see this as the
                main menu category heading.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onAddItem(
                    category.menuId,
                    category.menuName,
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-xs font-bold shadow-sm transition"
              >
                <Plus size={14} />
                Add Item
              </button>

              <button
                type="button"
                onClick={() =>
                  onDeleteCategory(category)
                }
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition"
                title="Delete category"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* CATEGORY SUMMARY */}
        <CategorySummary
          category={category}
        />

        {/* ITEMS */}
        <div className="p-4">
          {categoryHasItems ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    Items in this category
                  </p>

                  <p className="text-xs text-slate-600 mt-0.5">
                    Configure what customers see
                    and how each item can generate
                    more revenue.
                  </p>
                </div>

                <span className="shrink-0 text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg">
                  {items.length}{" "}
                  {items.length === 1
                    ? "item"
                    : "items"}
                </span>
              </div>

              {items.map(
                (item, itemIndex) => (
                  <MenuItemCard
                    key={`${item.menuId}-${item.submenuId}`}
                    item={item}
                    category={category}
                    itemIndex={itemIndex}
                    onUpdateItem={
                      onUpdateItem
                    }
                    onDeleteItem={
                      onDeleteItem
                    }
                  />
                ),
              )}
            </div>
          ) : (
            <EmptyCategory
              category={category}
              onAddItem={onAddItem}
            />
          )}
        </div>

        {/* CATEGORY NAVIGATION */}
        {allCategories.length > 1 && (
          <div className="px-4 pb-4">
            <div className="border-t border-slate-200 pt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onPreviousCategory}
                disabled={
                  currentCategoryIndex ===
                  0
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                <ChevronLeft size={14} />
                Previous
              </button>

              <div className="text-center">
                <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">
                  Category
                </p>

                <p className="text-[11px] font-bold text-slate-700 mt-0.5">
                  {currentCategoryIndex + 1}{" "}
                  / {allCategories.length}
                </p>
              </div>

              <button
                type="button"
                onClick={onNextCategory}
                disabled={
                  currentCategoryIndex >=
                  allCategories.length - 1
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
              >
                Next
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Category business summary.
 */
function CategorySummary({ category }) {
  const items = Array.isArray(category.items)
    ? category.items
    : [];

  const available = items.filter(
    (item) =>
      item?.isAvailable &&
      item?.isActive,
  ).length;

  const featured = items.filter(
    (item) => item?.isFeatured,
  ).length;

  const bestSeller = items.filter(
    (item) => item?.isBestSeller,
  ).length;

  return (
    <div className="px-4 py-3 bg-white border-b border-slate-200">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <MiniStat
          label="Items"
          value={items.length}
        />

        <MiniStat
          label="Available"
          value={available}
        />

        <MiniStat
          label="Featured"
          value={featured}
        />

        <MiniStat
          label="Best Sellers"
          value={bestSeller}
        />
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-2">
      <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-xs font-bold text-slate-800 mt-0.5">
        {value}
      </p>
    </div>
  );
}

function EmptyCategory({
  category,
  onAddItem,
}) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-200 bg-white p-8 text-center">
      <div className="w-11 h-11 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
        <Plus size={19} />
      </div>

      <h3 className="text-sm font-bold text-slate-800 mt-3">
        No items yet
      </h3>

      <p className="text-[11px] text-slate-500 mt-1 max-w-sm mx-auto">
        Add your first item to{" "}
        <strong>
          {category.menuName ||
            "this category"}
        </strong>
        .
      </p>

      <button
        type="button"
        onClick={() =>
          onAddItem(
            category.menuId,
            category.menuName,
          )
        }
        className="mt-4 inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition"
      >
        <Plus size={14} />
        Add First Item
      </button>
    </div>
  );
}