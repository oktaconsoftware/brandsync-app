"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Folder,
  Info,
  Plus,
  Trash2,
  TrendingUp,
  Star,
  BadgeCheck,
  Package,
} from "lucide-react";

function useTypewriter(
  words = [],
  typeSpeed = 65,
  deleteSpeed = 30,
  pauseTime = 1400,
) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] =
    useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!words.length) return;

    let timeout;

    const currentWord =
      words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(
        () => setIsDeleting(true),
        pauseTime,
      );
    } else if (isDeleting && text === "") {
      setIsDeleting(false);

      setWordIndex(
        (prev) => (prev + 1) % words.length,
      );
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.substring(
                  0,
                  prev.length - 1,
                )
              : currentWord.substring(
                  0,
                  prev.length + 1,
                ),
          );
        },
        isDeleting ? deleteSpeed : typeSpeed,
      );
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

function toNumber(value) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : 0;
}

function getItemMargin(item) {
  const sellingPrice = toNumber(item.price);
  const costPrice = toNumber(item.costPrice);
  const packagingCost = toNumber(
    item.packagingCost,
  );

  if (sellingPrice <= 0) {
    return {
      amount: 0,
      percentage: 0,
    };
  }

  const amount =
    sellingPrice -
    costPrice -
    packagingCost;

  const percentage =
    (amount / sellingPrice) * 100;

  return {
    amount,
    percentage,
  };
}

export default function DigitalMenuEditor({
  categories = [],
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

  categoryPlaceholders = [],
}) {
  const typingPlaceholder =
    useTypewriter(categoryPlaceholders);

  const currentCategory =
    categories[currentCategoryIndex];

  return (
    <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-100">
        <div>
          <h2 className="font-bold text-base text-slate-900">
            Menu & Sales Setup
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Build a menu that helps customers
            order more and helps you sell smarter.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddCategory}
          className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
        >
          <Plus size={14} />
          Add Category
        </button>
      </div>

      {/* VALUE PROPOSITION */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-3">
        <Info
          size={17}
          className="text-blue-600 mt-0.5 shrink-0"
        />

        <div>
          <p className="text-xs font-bold text-blue-950">
            Make every menu item work for the
            business.
          </p>

          <p className="text-[11px] text-blue-800 mt-1 leading-relaxed">
            Add your selling price, costs,
            featured items and add-ons. These
            settings power smarter upselling and
            profitability insights later.
          </p>
        </div>
      </div>

      {/* EMPTY STATE */}
      {categories.length === 0 ? (
        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center bg-slate-50">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Folder size={22} />
          </div>

          <h3 className="font-bold text-sm text-slate-800 mt-4">
            Your menu is empty
          </h3>

          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Start with categories such as
            Starters, Main Course, Drinks and
            Desserts.
          </p>

          <button
            type="button"
            onClick={onAddCategory}
            className="mt-5 inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg"
          >
            <Plus size={15} />
            Create First Category
          </button>
        </div>
      ) : (
        <>
          {/* CATEGORY NAVIGATION */}
          {categories.length > 1 && (
            <div className="bg-slate-950 text-white p-3 rounded-xl flex items-center gap-2">
              <button
                type="button"
                onClick={onPreviousCategory}
                disabled={
                  currentCategoryIndex === 0
                }
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-xs font-bold transition"
              >
                <ChevronLeft size={15} />
                Prev
              </button>

              <div className="flex-1 text-center min-w-0">
                <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                  Category{" "}
                  {currentCategoryIndex + 1} /{" "}
                  {categories.length}
                </p>

                <p className="text-xs font-bold truncate mt-0.5">
                  {currentCategory?.menuName ||
                    "New Category"}
                </p>
              </div>

              <button
                type="button"
                onClick={onNextCategory}
                disabled={
                  currentCategoryIndex >=
                  categories.length - 1
                }
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-xs font-bold transition"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          )}

          {/* CATEGORY PILLS */}
          {categories.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map(
                (category, index) => (
                  <button
                    type="button"
                    key={category.menuId}
                    onClick={() =>
                      setCurrentCategoryIndex(
                        index,
                      )
                    }
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
                      index ===
                      currentCategoryIndex
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {index + 1}.{" "}
                    {category.menuName ||
                      "Category"}
                  </button>
                ),
              )}
            </div>
          )}

          {/* CURRENT CATEGORY */}
          {currentCategory && (
            <CategoryEditor
              category={currentCategory}
              categoriesCount={categories.length}
              currentCategoryIndex={
                currentCategoryIndex
              }
              typingPlaceholder={
                typingPlaceholder
              }
              onAddItem={onAddItem}
              onUpdateCategoryName={
                onUpdateCategoryName
              }
              onUpdateItem={onUpdateItem}
              onDeleteItem={onDeleteItem}
              onDeleteCategory={
                onDeleteCategory
              }
              onPreviousCategory={
                onPreviousCategory
              }
              onNextCategory={
                onNextCategory
              }
            />
          )}
        </>
      )}
    </div>
  );
}

function CategoryEditor({
  category,
  categoriesCount,
  currentCategoryIndex,

  typingPlaceholder,

  onAddItem,
  onUpdateCategoryName,
  onUpdateItem,

  onDeleteItem,
  onDeleteCategory,

  onPreviousCategory,
  onNextCategory,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-4">
      {/* CATEGORY HEADER */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between sm:items-end">
        <div className="flex-1">
          <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-1.5">
            <Folder size={12} />
            Category Name
          </label>

          <input
            type="text"
            value={category.menuName}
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
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              onAddItem(
                category.menuId,
                category.menuName,
              )
            }
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition"
          >
            <Plus size={14} />
            Add Item
          </button>

          <button
            type="button"
            onClick={() =>
              onDeleteCategory(category)
            }
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
            title="Delete category"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* ITEMS */}
      <div className="space-y-3">
        {category.items.length === 0 ? (
          <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center bg-white">
            <p className="text-xs text-slate-500">
              No items in this category yet.
            </p>

            <button
              type="button"
              onClick={() =>
                onAddItem(
                  category.menuId,
                  category.menuName,
                )
              }
              className="mt-3 text-xs font-bold text-blue-600"
            >
              + Add first item
            </button>
          </div>
        ) : (
          category.items.map((item) => (
            <MenuItemEditor
              key={`${item.menuId}-${item.submenuId}`}
              item={item}
              menuId={category.menuId}
              onUpdateItem={onUpdateItem}
              onDeleteItem={onDeleteItem}
            />
          ))
        )}
      </div>

      {/* NAVIGATION */}
      {categoriesCount > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 pt-3">
          <button
            type="button"
            onClick={onPreviousCategory}
            disabled={currentCategoryIndex === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 disabled:opacity-30"
          >
            <ChevronLeft size={14} />
            Previous
          </button>

          <span className="text-[11px] font-bold text-slate-400">
            {currentCategoryIndex + 1} of{" "}
            {categoriesCount}
          </span>

          <button
            type="button"
            onClick={onNextCategory}
            disabled={
              currentCategoryIndex >=
              categoriesCount - 1
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold disabled:opacity-30"
          >
            Next
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function MenuItemEditor({
  item,
  menuId,
  onUpdateItem,
  onDeleteItem,
}) {
  const [expanded, setExpanded] =
    useState(false);

  const margin = getItemMargin(item);

  const marginClass =
    margin.percentage >= 50
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : margin.percentage >= 25
        ? "text-amber-700 bg-amber-50 border-amber-200"
        : "text-red-700 bg-red-50 border-red-200";

  const update = (field, value) => {
    onUpdateItem(
      menuId,
      item.submenuId,
      field,
      value,
    );
  };

  const addAddOn = () => {
    const newAddOn = {
      id: `${menuId}-${item.submenuId}-${Date.now()}`,
      name: "",
      price: "",
      costPrice: "",
      isAvailable: true,
    };

    update("addOns", [
      ...(item.addOns || []),
      newAddOn,
    ]);
  };

  const updateAddOn = (
    addOnId,
    field,
    value,
  ) => {
    const next = (item.addOns || []).map(
      (addOn) =>
        addOn.id === addOnId
          ? {
              ...addOn,
              [field]: value,
            }
          : addOn,
    );

    update("addOns", next);
  };

  const deleteAddOn = (addOnId) => {
    update(
      "addOns",
      (item.addOns || []).filter(
        (addOn) => addOn.id !== addOnId,
      ),
    );
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* COMPACT ITEM ROW */}
      <div className="p-3">
        <div className="flex items-start gap-3">
          {/* IMAGE */}
          <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              <Package
                size={18}
                className="text-slate-400"
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row gap-2">
              {/* NAME */}
              <input
                type="text"
                value={item.submenuName}
                onChange={(event) =>
                  update(
                    "submenuName",
                    event.target.value,
                  )
                }
                placeholder="Item name"
                className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
              />

              {/* SELLING PRICE */}
              <div className="sm:w-28 shrink-0 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  ₹
                </span>

                <input
                  type="text"
                  inputMode="decimal"
                  value={item.price}
                  onChange={(event) =>
                    update(
                      "price",
                      event.target.value,
                    )
                  }
                  placeholder="Price"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-6 pr-2 py-2 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              {/* DELETE */}
              <button
                type="button"
                onClick={() =>
                  onDeleteItem(
                    menuId,
                    item.submenuId,
                  )
                }
                className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition shrink-0"
              >
                <Trash2 size={15} />
              </button>
            </div>

            {/* DESCRIPTION */}
            <input
              type="text"
              value={item.description || ""}
              onChange={(event) =>
                update(
                  "description",
                  event.target.value,
                )
              }
              placeholder="Short description customers will understand"
              className="mt-2 w-full bg-slate-50/70 border border-slate-200 rounded-lg px-3 py-1.5 text-[11px] text-slate-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
            />

            {/* QUICK STATUS */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {item.isBestSeller && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-50 border border-amber-200 text-[9px] font-bold text-amber-700">
                  <Star size={10} />
                  Best Seller
                </span>
              )}

              {item.isFeatured && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 border border-blue-200 text-[9px] font-bold text-blue-700">
                  <BadgeCheck size={10} />
                  Featured
                </span>
              )}

              {margin.percentage > 0 && (
                <span
                  className={`px-2 py-1 rounded-md border text-[9px] font-bold ${marginClass}`}
                >
                  <TrendingUp
                    size={10}
                    className="inline mr-1"
                  />
                  {Math.round(
                    margin.percentage,
                  )}
                  % margin
                </span>
              )}

              {!item.isAvailable && (
                <span className="px-2 py-1 rounded-md bg-red-50 border border-red-200 text-[9px] font-bold text-red-700">
                  Sold Out
                </span>
              )}
            </div>

            {/* EXPAND */}
            <button
              type="button"
              onClick={() =>
                setExpanded((prev) => !prev)
              }
              className="mt-3 text-[10px] font-bold text-slate-500 hover:text-slate-900"
            >
              {expanded
                ? "Hide business settings"
                : "Edit pricing, profit & selling settings →"}
            </button>
          </div>
        </div>
      </div>

      {/* ADVANCED BUSINESS SETTINGS */}
      {expanded && (
        <div className="border-t border-slate-200 bg-slate-50/80 p-4 space-y-4">
          {/* PRICING */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp
                size={14}
                className="text-slate-700"
              />

              <h4 className="text-xs font-bold text-slate-900">
                Profit Settings
              </h4>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <Field
                label="Selling Price"
                value={item.price}
                prefix="₹"
                onChange={(value) =>
                  update("price", value)
                }
              />

              <Field
                label="Ingredient Cost"
                value={item.costPrice}
                prefix="₹"
                placeholder="Optional"
                onChange={(value) =>
                  update(
                    "costPrice",
                    value,
                  )
                }
              />

              <Field
                label="Packaging Cost"
                value={item.packagingCost}
                prefix="₹"
                placeholder="Optional"
                onChange={(value) =>
                  update(
                    "packagingCost",
                    value,
                  )
                }
              />
            </div>

            <div className="mt-3 rounded-lg bg-white border border-slate-200 p-3">
              <div className="flex justify-between gap-3">
                <span className="text-[10px] font-medium text-slate-500">
                  Estimated contribution
                </span>

                <strong className="text-xs text-slate-900">
                  ₹
                  {Math.round(
                    margin.amount,
                  ).toLocaleString("en-IN")}
                </strong>
              </div>

              <p className="text-[9px] text-slate-400 mt-1">
                Contribution = selling price -
                ingredient cost - packaging cost.
              </p>
            </div>
          </div>

          {/* SELLING CONTROLS */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 mb-2">
              Selling Settings
            </h4>

            <div className="grid grid-cols-2 gap-2">
              <Toggle
                checked={item.isAvailable}
                label="Available"
                onChange={(value) =>
                  update(
                    "isAvailable",
                    value,
                  )
                }
              />

              <Toggle
                checked={item.isFeatured}
                label="Featured"
                onChange={(value) =>
                  update(
                    "isFeatured",
                    value,
                  )
                }
              />

              <Toggle
                checked={item.isBestSeller}
                label="Best Seller"
                onChange={(value) =>
                  update(
                    "isBestSeller",
                    value,
                  )
                }
              />

              <Toggle
                checked={item.isRecommended}
                label="Recommended"
                onChange={(value) =>
                  update(
                    "isRecommended",
                    value,
                  )
                }
              />
            </div>
          </div>

          {/* VEG / NON VEG */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 mb-2">
              Food Type
            </h4>

            <div className="flex gap-2">
              <ChoiceButton
                active={item.isVeg === true}
                onClick={() =>
                  update("isVeg", true)
                }
              >
                Veg
              </ChoiceButton>

              <ChoiceButton
                active={item.isVeg === false}
                onClick={() =>
                  update("isVeg", false)
                }
              >
                Non-Veg
              </ChoiceButton>

              <ChoiceButton
                active={item.isVeg === null}
                onClick={() =>
                  update("isVeg", null)
                }
              >
                Not Set
              </ChoiceButton>
            </div>
          </div>

          {/* IMAGE */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 mb-2">
              Item Image
            </h4>

            <input
              type="url"
              value={item.imageUrl || ""}
              onChange={(event) =>
                update(
                  "imageUrl",
                  event.target.value,
                )
              }
              placeholder="https://..."
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          {/* ADD ONS */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  Add-ons
                </h4>

                <p className="text-[9px] text-slate-400 mt-0.5">
                  Increase order value with relevant extras.
                </p>
              </div>

              <button
                type="button"
                onClick={addAddOn}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600"
              >
                <Plus size={12} />
                Add Add-on
              </button>
            </div>

            {(item.addOns || []).length ===
            0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-3 text-[10px] text-slate-400">
                No add-ons configured.
              </div>
            ) : (
              <div className="space-y-2">
                {(item.addOns || []).map(
                  (addOn) => (
                    <div
                      key={addOn.id}
                      className="grid grid-cols-[1fr_90px_32px] gap-2"
                    >
                      <input
                        value={
                          addOn.name || ""
                        }
                        onChange={(event) =>
                          updateAddOn(
                            addOn.id,
                            "name",
                            event.target
                              .value,
                          )
                        }
                        placeholder="e.g. Coke"
                        className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-[10px] outline-none"
                      />

                      <input
                        value={
                          addOn.price || ""
                        }
                        onChange={(event) =>
                          updateAddOn(
                            addOn.id,
                            "price",
                            event.target
                              .value,
                          )
                        }
                        placeholder="₹ Price"
                        className="bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-[10px] outline-none"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          deleteAddOn(
                            addOn.id,
                          )
                        }
                        className="rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2
                          size={13}
                        />
                      </button>
                    </div>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  prefix,
  placeholder = "",
  onChange,
}) {
  return (
    <label className="block">
      <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">
        {label}
      </span>

      <div className="relative">
        {prefix && (
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
            {prefix}
          </span>
        )}

        <input
          type="text"
          inputMode="decimal"
          value={value ?? ""}
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder={placeholder}
          className={`w-full bg-white border border-slate-200 rounded-lg py-2 text-[11px] font-semibold text-slate-900 outline-none focus:ring-1 focus:ring-slate-900 ${
            prefix ? "pl-6 pr-2" : "px-2"
          }`}
        />
      </div>
    </label>
  );
}

function Toggle({
  checked,
  label,
  onChange,
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-[10px] font-bold transition ${
        checked
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-500"
      }`}
    >
      <span>{label}</span>

      <span
        className={`w-7 h-4 rounded-full p-0.5 transition ${
          checked
            ? "bg-emerald-500"
            : "bg-slate-300"
        }`}
      >
        <span
          className={`block w-3 h-3 rounded-full bg-white transition ${
            checked
              ? "translate-x-3"
              : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

function ChoiceButton({
  active,
  onClick,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition ${
        active
          ? "bg-slate-900 border-slate-900 text-white"
          : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
      }`}
    >
      {children}
    </button>
  );
}