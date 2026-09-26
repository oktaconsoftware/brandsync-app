"use client";

import React, { useMemo, useState } from "react";
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Package,
  Plus,
  Star,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";

function toNumber(value) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : 0;
}

function calculateProfit(item) {
  const sellingPrice = toNumber(item?.price);
  const costPrice = toNumber(item?.costPrice);
  const packagingCost = toNumber(
    item?.packagingCost,
  );

  const contribution =
    sellingPrice -
    costPrice -
    packagingCost;

  const marginPercentage =
    sellingPrice > 0
      ? (contribution / sellingPrice) * 100
      : 0;

  return {
    sellingPrice,
    costPrice,
    packagingCost,
    contribution,
    marginPercentage,
  };
}

function getMarginState(percentage) {
  if (percentage >= 60) {
    return {
      label: "High Margin",
      className:
        "bg-emerald-50 text-emerald-700 border-emerald-200",
    };
  }

  if (percentage >= 30) {
    return {
      label: "Healthy Margin",
      className:
        "bg-blue-50 text-blue-700 border-blue-200",
    };
  }

  if (percentage > 0) {
    return {
      label: "Low Margin",
      className:
        "bg-amber-50 text-amber-700 border-amber-200",
    };
  }

  return {
    label: "Cost Not Set",
    className:
      "bg-slate-50 text-slate-500 border-slate-200",
  };
}

export default function MenuItemCard({
  item,
  category,
  itemIndex = 0,

  onUpdateItem,
  onDeleteItem,
}) {
  const [expanded, setExpanded] =
    useState(false);

  const profit = useMemo(
    () => calculateProfit(item),
    [item],
  );

  const marginState = getMarginState(
    profit.marginPercentage,
  );

  const update = (field, value) => {
    onUpdateItem(
      item.menuId,
      item.submenuId,
      field,
      value,
    );
  };

  /**
   * Add-on operations.
   */
  const addAddOn = () => {
    const nextAddOn = {
      id: `${item.menuId}-${item.submenuId}-${Date.now()}`,
      name: "",
      price: "",
      costPrice: "",
      isAvailable: true,
    };

    update("addOns", [
      ...(item.addOns || []),
      nextAddOn,
    ]);
  };

  const updateAddOn = (
    addOnId,
    field,
    value,
  ) => {
    const nextAddOns = (
      item.addOns || []
    ).map((addOn) =>
      addOn.id === addOnId
        ? {
            ...addOn,
            [field]: value,
          }
        : addOn,
    );

    update("addOns", nextAddOns);
  };

  const removeAddOn = (addOnId) => {
    update(
      "addOns",
      (item.addOns || []).filter(
        (addOn) =>
          addOn.id !== addOnId,
      ),
    );
  };

  return (
    <article
      className={`rounded-xl border overflow-hidden transition ${
        item?.isAvailable
          ? "border-slate-200 bg-white"
          : "border-red-200 bg-red-50/30"
      }`}
    >
      {/* =========================================
          MAIN ITEM AREA
      ========================================== */}
      <div className="p-3.5">
        <div className="flex gap-3">
          {/* ITEM IMAGE */}
          <ItemImage item={item} />

          {/* ITEM CONTENT */}
          <div className="flex-1 min-w-0">
            {/* TOP ROW */}
            <div className="flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <input
                  type="text"
                  value={
                    item.submenuName ||
                    ""
                  }
                  onChange={(event) =>
                    update(
                      "submenuName",
                      event.target.value,
                    )
                  }
                  placeholder="Item name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:bg-white focus:ring-1 focus:ring-slate-900 focus:border-slate-900"
                />
              </div>

              {/* PRICE */}
              <div className="w-24 sm:w-28 shrink-0 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  ₹
                </span>

                <input
                  type="text"
                  inputMode="decimal"
                  value={item.price ?? ""}
                  onChange={(event) =>
                    update(
                      "price",
                      event.target.value,
                    )
                  }
                  placeholder="Price"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-6 pr-2 py-2 text-xs font-bold text-slate-900 text-right outline-none focus:bg-white focus:ring-1 focus:ring-slate-900 focus:border-slate-900"
                />
              </div>

              {/* DELETE */}
              <button
                type="button"
                onClick={() =>
                  onDeleteItem(
                    item.menuId,
                    item.submenuId,
                  )
                }
                className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                title="Delete item"
              >
                <Trash2 size={15} />
              </button>
            </div>

            {/* DESCRIPTION */}
            <input
              type="text"
              value={
                item.description || ""
              }
              onChange={(event) =>
                update(
                  "description",
                  event.target.value,
                )
              }
              placeholder="Short description customers will understand"
              className="mt-2 w-full bg-slate-50/70 border border-slate-200 rounded-lg px-3 py-1.5 text-[11px] text-slate-600 outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
            />

            {/* STATUS STRIP */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <StatusChip
                active={item.isAvailable}
                label={
                  item.isAvailable
                    ? "Available"
                    : "Unavailable"
                }
                tone={
                  item.isAvailable
                    ? "green"
                    : "red"
                }
              />

              {item.isVeg === true && (
                <StatusChip
                  active
                  label="Veg"
                  tone="green"
                />
              )}

              {item.isVeg === false && (
                <StatusChip
                  active
                  label="Non-Veg"
                  tone="red"
                />
              )}

              {item.isBestSeller && (
                <StatusChip
                  active
                  label="Best Seller"
                  tone="amber"
                  icon={<Star size={9} />}
                />
              )}

              {item.isFeatured && (
                <StatusChip
                  active
                  label="Featured"
                  tone="blue"
                  icon={
                    <BadgeCheck size={9} />
                  }
                />
              )}

              {item.isRecommended && (
                <StatusChip
                  active
                  label="Recommended"
                  tone="purple"
                />
              )}

              <span
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[9px] font-bold ${marginState.className}`}
              >
                <TrendingUp size={9} />

                {profit.marginPercentage > 0
                  ? `${Math.round(
                      profit.marginPercentage,
                    )}%`
                  : "—"}

                <span className="hidden sm:inline">
                  {marginState.label}
                </span>
              </span>
            </div>

            {/* EXPAND BUTTON */}
            <button
              type="button"
              onClick={() =>
                setExpanded(
                  (previous) =>
                    !previous,
                )
              }
              className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-slate-900 transition"
            >
              {expanded ? (
                <>
                  Hide business settings
                  <ChevronUp size={12} />
                </>
              ) : (
                <>
                  Pricing, profit & selling settings
                  <ChevronDown size={12} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* =========================================
          ADVANCED SETTINGS
      ========================================== */}
      {expanded && (
        <div className="border-t border-slate-200 bg-slate-50/80 p-4 space-y-5">
          {/* ---------------------------------------
              PROFITABILITY
          ---------------------------------------- */}
          <section>
            <SectionHeader
              icon={
                <TrendingUp size={14} />
              }
              title="Profitability"
              description="Understand how much this item contributes."
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <MoneyField
                label="Selling Price"
                value={item.price}
                onChange={(value) =>
                  update("price", value)
                }
              />

              <MoneyField
                label="Ingredient Cost"
                value={item.costPrice}
                onChange={(value) =>
                  update(
                    "costPrice",
                    value,
                  )
                }
                placeholder="Optional"
              />

              <MoneyField
                label="Packaging Cost"
                value={
                  item.packagingCost
                }
                onChange={(value) =>
                  update(
                    "packagingCost",
                    value,
                  )
                }
                placeholder="Optional"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <ProfitMetric
                label="Contribution"
                value={`₹${Math.round(
                  profit.contribution,
                ).toLocaleString(
                  "en-IN",
                )}`}
                positive={
                  profit.contribution > 0
                }
              />

              <ProfitMetric
                label="Margin"
                value={
                  profit.sellingPrice > 0
                    ? `${profit.marginPercentage.toFixed(
                        1,
                      )}%`
                    : "—"
                }
                positive={
                  profit.marginPercentage >=
                  30
                }
              />
            </div>

            <p className="text-[9px] text-slate-400 mt-2 leading-relaxed">
              Contribution is calculated from
              selling price minus ingredient
              and packaging cost. It is not
              the same as final accounting
              profit.
            </p>
          </section>

          {/* ---------------------------------------
              CUSTOMER PRESENTATION
          ---------------------------------------- */}
          <section>
            <SectionHeader
              icon={
                <BadgeCheck size={14} />
              }
              title="Customer Presentation"
              description="Control how this item appears on the digital menu."
            />

            <div className="grid grid-cols-2 gap-2">
              <Toggle
                checked={
                  item.isAvailable !== false
                }
                label="Available"
                description="Customers can order it"
                onChange={(value) =>
                  update(
                    "isAvailable",
                    value,
                  )
                }
              />

              <Toggle
                checked={
                  item.isFeatured === true
                }
                label="Featured"
                description="Give it more visibility"
                onChange={(value) =>
                  update(
                    "isFeatured",
                    value,
                  )
                }
              />

              <Toggle
                checked={
                  item.isBestSeller === true
                }
                label="Best Seller"
                description="Show social proof"
                onChange={(value) =>
                  update(
                    "isBestSeller",
                    value,
                  )
                }
              />

              <Toggle
                checked={
                  item.isRecommended ===
                  true
                }
                label="Recommended"
                description="Use in recommendations"
                onChange={(value) =>
                  update(
                    "isRecommended",
                    value,
                  )
                }
              />
            </div>
          </section>

          {/* ---------------------------------------
              FOOD TYPE
          ---------------------------------------- */}
          <section>
            <SectionHeader
              title="Food Type"
              description="Useful for customer filtering."
            />

            <div className="flex flex-wrap gap-2">
              <Choice
                active={item.isVeg === true}
                onClick={() =>
                  update("isVeg", true)
                }
              >
                Veg
              </Choice>

              <Choice
                active={item.isVeg === false}
                onClick={() =>
                  update(
                    "isVeg",
                    false,
                  )
                }
              >
                Non-Veg
              </Choice>

              <Choice
                active={item.isVeg === null}
                onClick={() =>
                  update("isVeg", null)
                }
              >
                Not Specified
              </Choice>
            </div>
          </section>

          {/* ---------------------------------------
              IMAGE
          ---------------------------------------- */}
          <section>
            <SectionHeader
              icon={
                <ImageIcon size={14} />
              }
              title="Product Image"
              description="A good image can improve product selection."
            />

            <input
              type="url"
              value={item.imageUrl || ""}
              onChange={(event) =>
                update(
                  "imageUrl",
                  event.target.value,
                )
              }
              placeholder="https://your-image-url.com/item.jpg"
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 outline-none focus:ring-1 focus:ring-slate-900"
            />

            {item.imageUrl && (
              <div className="mt-2 rounded-lg border border-slate-200 bg-white overflow-hidden h-32">
                <img
                  src={item.imageUrl}
                  alt={
                    item.submenuName ||
                    "Menu item"
                  }
                  className="w-full h-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display =
                      "none";
                  }}
                />
              </div>
            )}
          </section>

          {/* ---------------------------------------
              ADD-ONS
          ---------------------------------------- */}
          <section>
            <div className="flex items-start justify-between gap-3">
              <SectionHeader
                icon={<Plus size={14} />}
                title="Add-ons & Extras"
                description="Use relevant extras to increase order value."
              />

              <button
                type="button"
                onClick={addAddOn}
                className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-700"
              >
                <Plus size={12} />
                Add
              </button>
            </div>

            {(item.addOns || []).length ===
            0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center">
                <p className="text-[10px] text-slate-400">
                  No add-ons added.
                </p>

                <button
                  type="button"
                  onClick={addAddOn}
                  className="mt-2 text-[10px] font-bold text-blue-600"
                >
                  + Add first add-on
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {(item.addOns || []).map(
                  (addOn, index) => (
                    <AddOnRow
                      key={
                        addOn.id ??
                        `${index}`
                      }
                      addOn={addOn}
                      onUpdate={
                        updateAddOn
                      }
                      onDelete={
                        removeAddOn
                      }
                    />
                  ),
                )}
              </div>
            )}

            <div className="mt-2 rounded-lg bg-blue-50 border border-blue-100 px-3 py-2.5">
              <p className="text-[9px] text-blue-700 leading-relaxed">
                Example: For Pizza, offer
                Garlic Bread, Coke or extra
                Cheese. Keep add-ons relevant
                to the main product.
              </p>
            </div>
          </section>

          {/* ---------------------------------------
              INTERNAL ACTIVE STATE
          ---------------------------------------- */}
          <section>
            <SectionHeader
              title="Visibility"
              description="Controls whether this item is active in the system."
            />

            <Toggle
              checked={
                item.isActive !== false
              }
              label="Active"
              description="Keep this item active"
              onChange={(value) =>
                update(
                  "isActive",
                  value,
                )
              }
            />
          </section>
        </div>
      )}
    </article>
  );
}

/* =================================================
   IMAGE
================================================= */

function ItemImage({ item }) {
  return (
    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200 flex items-center justify-center">
      {item?.imageUrl ? (
        <img
          src={item.imageUrl}
          alt=""
          className="w-full h-full object-cover"
          onError={(event) => {
            event.currentTarget.style.display =
              "none";
          }}
        />
      ) : (
        <Package
          size={20}
          className="text-slate-400"
        />
      )}
    </div>
  );
}

/* =================================================
   STATUS CHIP
================================================= */

function StatusChip({
  active,
  label,
  tone = "slate",
  icon,
}) {
  if (!active) return null;

  const tones = {
    green:
      "bg-emerald-50 text-emerald-700 border-emerald-200",
    red:
      "bg-red-50 text-red-700 border-red-200",
    amber:
      "bg-amber-50 text-amber-700 border-amber-200",
    blue:
      "bg-blue-50 text-blue-700 border-blue-200",
    purple:
      "bg-purple-50 text-purple-700 border-purple-200",
    slate:
      "bg-slate-50 text-slate-600 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border text-[9px] font-bold ${tones[tone] || tones.slate}`}
    >
      {icon}
      {label}
    </span>
  );
}

/* =================================================
   SECTION HEADER
================================================= */

function SectionHeader({
  icon,
  title,
  description,
}) {
  return (
    <div className="mb-3">
      <div className="flex items-center gap-1.5">
        {icon && (
          <span className="text-slate-700">
            {icon}
          </span>
        )}

        <h3 className="text-xs font-bold text-slate-900">
          {title}
        </h3>
      </div>

      {description && (
        <p className="text-[9px] text-slate-400 mt-0.5">
          {description}
        </p>
      )}
    </div>
  );
}

/* =================================================
   MONEY FIELD
================================================= */

function MoneyField({
  label,
  value,
  onChange,
  placeholder = "0",
}) {
  return (
    <label className="block">
      <span className="block text-[9px] uppercase tracking-wider font-bold text-slate-400 mb-1">
        {label}
      </span>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
          ₹
        </span>

        <input
          type="text"
          inputMode="decimal"
          value={value ?? ""}
          onChange={(event) =>
            onChange(
              event.target.value,
            )
          }
          placeholder={placeholder}
          className="w-full pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-900 outline-none focus:ring-1 focus:ring-slate-900"
        />
      </div>
    </label>
  );
}

/* =================================================
   PROFIT METRIC
================================================= */

function ProfitMetric({
  label,
  value,
  positive,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg px-3 py-2.5">
      <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p
        className={`text-sm font-bold mt-0.5 ${
          positive
            ? "text-emerald-700"
            : "text-slate-800"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

/* =================================================
   TOGGLE
================================================= */

function Toggle({
  checked,
  label,
  description,
  onChange,
}) {
  return (
    <button
      type="button"
      onClick={() =>
        onChange(!checked)
      }
      className={`w-full flex items-center justify-between gap-3 text-left px-3 py-2.5 rounded-lg border transition ${
        checked
          ? "bg-emerald-50 border-emerald-200"
          : "bg-white border-slate-200"
      }`}
    >
      <div className="min-w-0">
        <p
          className={`text-[10px] font-bold ${
            checked
              ? "text-emerald-800"
              : "text-slate-700"
          }`}
        >
          {label}
        </p>

        {description && (
          <p className="text-[8px] text-slate-400 mt-0.5 truncate">
            {description}
          </p>
        )}
      </div>

      <span
        className={`shrink-0 w-8 h-[18px] rounded-full p-0.5 transition ${
          checked
            ? "bg-emerald-500"
            : "bg-slate-300"
        }`}
      >
        <span
          className={`block w-[14px] h-[14px] rounded-full bg-white shadow-sm transition-transform ${
            checked
              ? "translate-x-[14px]"
              : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

/* =================================================
   CHOICE
================================================= */

function Choice({
  active,
  onClick,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition ${
        active
          ? "bg-slate-900 border-slate-900 text-white"
          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
      }`}
    >
      {children}
    </button>
  );
}

/* =================================================
   ADD-ON ROW
================================================= */

function AddOnRow({
  addOn,
  onUpdate,
  onDelete,
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-2.5">
      <div className="grid grid-cols-[1fr_90px_34px] gap-2">
        <input
          type="text"
          value={addOn.name || ""}
          onChange={(event) =>
            onUpdate(
              addOn.id,
              "name",
              event.target.value,
            )
          }
          placeholder="Add-on name"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-[10px] font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
        />

        <div className="relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
            ₹
          </span>

          <input
            type="text"
            inputMode="decimal"
            value={addOn.price || ""}
            onChange={(event) =>
              onUpdate(
                addOn.id,
                "price",
                event.target.value,
              )
            }
            placeholder="Price"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-5 pr-2 py-2 text-[10px] font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
          />
        </div>

        <button
          type="button"
          onClick={() =>
            onDelete(addOn.id)
          }
          className="rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition flex items-center justify-center"
          title="Delete add-on"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={
              addOn.isAvailable !== false
            }
            onChange={(event) =>
              onUpdate(
                addOn.id,
                "isAvailable",
                event.target.checked,
              )
            }
            className="w-3.5 h-3.5"
          />

          <span className="text-[9px] font-medium text-slate-500">
            Available
          </span>
        </label>

        <input
          type="text"
          inputMode="decimal"
          value={addOn.costPrice || ""}
          onChange={(event) =>
            onUpdate(
              addOn.id,
              "costPrice",
              event.target.value,
            )
          }
          placeholder="Optional cost"
          className="w-28 bg-white border border-slate-200 rounded-md px-2 py-1.5 text-[9px] outline-none"
        />
      </div>
    </div>
  );
}