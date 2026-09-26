"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Plus,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";

/* =========================================================
   HELPERS
========================================================= */

function toNumber(value) {
  const number = Number.parseFloat(value);

  return Number.isFinite(number) ? number : 0;
}

function formatCurrency(value) {
  return `₹${Math.round(value || 0).toLocaleString("en-IN")}`;
}

function calculateAddOn(addOn = {}) {
  const price = toNumber(addOn.price);
  const cost = toNumber(addOn.costPrice);

  const contribution = price - cost;

  const margin =
    price > 0
      ? (contribution / price) * 100
      : 0;

  return {
    price,
    cost,
    contribution,
    margin,
  };
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function MenuUpsellManager({
  item = {},
  categories = [],

  /**
   * Parent callback.
   *
   * Example:
   *
   * onUpdateItem("addOns", nextAddOns)
   */
  onUpdateItem,

  /**
   * Optional callback for future AI/recommendation
   * engine integration.
   */
  onCreateRecommendation,

  className = "",
}) {
  const [showAdvanced, setShowAdvanced] =
    useState(false);

  const addOns = Array.isArray(
    item.addOns,
  )
    ? item.addOns
    : [];

  /**
   * Calculate total add-on economics.
   */
  const stats = useMemo(() => {
    const validAddOns = addOns.filter(
      (addOn) =>
        addOn?.name &&
        toNumber(addOn.price) > 0,
    );

    let totalSellingValue = 0;
    let totalContribution = 0;

    validAddOns.forEach((addOn) => {
      const data = calculateAddOn(
        addOn,
      );

      totalSellingValue += data.price;
      totalContribution +=
        data.contribution;
    });

    return {
      count: addOns.length,
      validCount: validAddOns.length,
      totalSellingValue,
      totalContribution,
    };
  }, [addOns]);

  /**
   * Generic item update.
   */
  const update = (field, value) => {
    if (typeof onUpdateItem === "function") {
      onUpdateItem(field, value);
    }
  };

  /**
   * Add a new add-on.
   */
  const addAddOn = () => {
    const newAddOn = {
      id: createAddOnId(item),

      name: "",
      price: "",
      costPrice: "",

      isAvailable: true,

      /**
       * This controls whether the option
       * appears by default as a recommendation.
       */
      isRecommended: true,

      /**
       * Type lets you distinguish the commercial
       * role of the add-on.
       */
      type: "extra",
    };

    update("addOns", [
      ...addOns,
      newAddOn,
    ]);

    setShowAdvanced(true);
  };

  /**
   * Update one add-on.
   */
  const updateAddOn = (
    addOnId,
    field,
    value,
  ) => {
    const nextAddOns = addOns.map(
      (addOn) =>
        addOn.id === addOnId
          ? {
              ...addOn,
              [field]: value,
            }
          : addOn,
    );

    update("addOns", nextAddOns);
  };

  /**
   * Delete one add-on.
   */
  const deleteAddOn = (addOnId) => {
    update(
      "addOns",
      addOns.filter(
        (addOn) =>
          addOn.id !== addOnId,
      ),
    );
  };

  /**
   * Create a basic recommendation template.
   *
   * This is not AI yet. It provides deterministic
   * recommendations that can later be replaced
   * by your recommendation engine.
   */
  const recommendation =
    useMemo(() => {
      if (!addOns.length) {
        return null;
      }

      const usable = addOns
        .filter(
          (addOn) =>
            addOn.isAvailable !== false &&
            addOn.name &&
            toNumber(addOn.price) > 0,
        )
        .map((addOn) => ({
          ...addOn,
          economics:
            calculateAddOn(
              addOn,
            ),
        }))
        .sort(
          (a, b) =>
            b.economics.contribution -
            a.economics.contribution,
        );

      return usable[0] || null;
    }, [addOns]);

  /**
   * Send future recommendation action to parent.
   */
  const createRecommendation = () => {
    if (
      typeof onCreateRecommendation !==
        "function" ||
      !recommendation
    ) {
      return;
    }

    onCreateRecommendation({
      sourceItemId: item.submenuId,
      sourceItemName:
        item.submenuName,
      addOnId: recommendation.id,
      addOnName:
        recommendation.name,
      type: "single-add-on",
    });
  };

  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white overflow-hidden ${className}`}
    >
      {/* ===================================================
          HEADER
      ================================================== */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <TrendingUp size={15} />
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-900">
                Smart Upselling
              </h3>

              <p className="text-[10px] text-slate-500 mt-0.5">
                Give customers useful extras
                that can increase order value.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setShowAdvanced(
                (previous) =>
                  !previous,
              )
            }
            className="shrink-0 text-slate-400 hover:text-slate-700"
          >
            {showAdvanced ? (
              <ChevronUp size={15} />
            ) : (
              <ChevronDown size={15} />
            )}
          </button>
        </div>
      </div>

      {/* ===================================================
          SUMMARY
      ================================================== */}
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <Metric
            label="Add-ons"
            value={stats.count}
          />

          <Metric
            label="Configured"
            value={stats.validCount}
          />

          <Metric
            label="Potential Value"
            value={formatCurrency(
              stats.totalSellingValue,
            )}
          />
        </div>

        {/* =================================================
            RECOMMENDATION PREVIEW
        ================================================= */}
        {recommendation && (
          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3.5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Sparkles size={15} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[9px] uppercase tracking-wider font-bold text-blue-600">
                  Example recommendation
                </p>

                <p className="text-xs font-bold text-blue-950 mt-1">
                  Add{" "}
                  {recommendation.name}
                </p>

                <p className="text-[10px] text-blue-700 mt-0.5">
                  +{" "}
                  {formatCurrency(
                    recommendation.economics.price,
                  )}{" "}
                  to this order
                </p>
              </div>
            </div>

            {typeof onCreateRecommendation ===
              "function" && (
              <button
                type="button"
                onClick={
                  createRecommendation
                }
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 text-[10px] font-bold transition"
              >
                <ArrowUpRight size={12} />
                Use as Recommendation
              </button>
            )}
          </div>
        )}

        {!recommendation && (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
            <Lightbulb
              size={17}
              className="mx-auto text-slate-400"
            />

            <p className="text-[10px] font-bold text-slate-700 mt-2">
              No upsell configured
            </p>

            <p className="text-[9px] text-slate-400 mt-1">
              Add extras such as drinks,
              sauces, sides or upgrades.
            </p>
          </div>
        )}

        {/* =================================================
            ADD BUTTON
        ================================================= */}
        <button
          type="button"
          onClick={addAddOn}
          className="mt-4 w-full inline-flex items-center justify-center gap-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-lg py-2.5 text-[10px] font-bold transition"
        >
          <Plus size={13} />
          Add Upsell / Add-on
        </button>

        {/* =================================================
            ADVANCED LIST
        ================================================= */}
        {showAdvanced && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <p className="text-[10px] font-bold text-slate-900">
                  Upsell Options
                </p>

                <p className="text-[9px] text-slate-400 mt-0.5">
                  Configure exactly what customers
                  can add.
                </p>
              </div>

              <button
                type="button"
                onClick={addAddOn}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-700"
              >
                <Plus size={12} />
                Add
              </button>
            </div>

            {addOns.length === 0 ? (
              <EmptyAddOn
                onAdd={addAddOn}
              />
            ) : (
              <div className="space-y-2.5">
                {addOns.map(
                  (addOn, index) => (
                    <UpsellRow
                      key={
                        addOn.id ??
                        `${item.submenuId}-${index}`
                      }
                      addOn={addOn}
                      onUpdate={
                        updateAddOn
                      }
                      onDelete={
                        deleteAddOn
                      }
                    />
                  ),
                )}
              </div>
            )}

            {/* =================================================
                BUSINESS GUIDANCE
            ================================================= */}
            <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 p-3">
              <p className="text-[9px] font-bold text-slate-700">
                Better upsell pattern
              </p>

              <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">
                Keep the recommendation related
                to the item being purchased.
                For example, Pizza → Garlic Bread
                → Coke → Extra Cheese.
              </p>
            </div>

            {/* =================================================
                QUICK ROLE SELECTOR
            ================================================= */}
            <UpsellRoleHelp />
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   UPSELL ROW
========================================================= */

function UpsellRow({
  addOn,
  onUpdate,
  onDelete,
}) {
  const economics = calculateAddOn(
    addOn,
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      {/* NAME / PRICE */}
      <div className="grid grid-cols-[1fr_90px_32px] gap-2">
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
          placeholder="e.g. Coke"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-[10px] font-semibold text-slate-900 outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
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
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-5 pr-2 py-2 text-[10px] font-semibold text-right text-slate-900 outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
          />
        </div>

        <button
          type="button"
          onClick={() =>
            onDelete(addOn.id)
          }
          className="rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 flex items-center justify-center transition"
          title="Delete upsell"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* ROLE */}
      <div className="mt-3">
        <label className="block text-[8px] uppercase tracking-wider font-bold text-slate-400 mb-1">
          Upsell Type
        </label>

        <select
          value={addOn.type || "extra"}
          onChange={(event) =>
            onUpdate(
              addOn.id,
              "type",
              event.target.value,
            )
          }
          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-[10px] text-slate-700 font-semibold outline-none focus:ring-1 focus:ring-slate-900"
        >
          <option value="extra">
            Extra / Add-on
          </option>

          <option value="side">
            Side
          </option>

          <option value="drink">
            Drink
          </option>

          <option value="sauce">
            Sauce / Dip
          </option>

          <option value="upgrade">
            Premium Upgrade
          </option>

          <option value="dessert">
            Dessert
          </option>

          <option value="combo">
            Combo Component
          </option>
        </select>
      </div>

      {/* COST */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <label>
          <span className="block text-[8px] uppercase tracking-wider font-bold text-slate-400 mb-1">
            Cost
          </span>

          <div className="relative">
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
              ₹
            </span>

            <input
              type="text"
              inputMode="decimal"
              value={
                addOn.costPrice || ""
              }
              onChange={(event) =>
                onUpdate(
                  addOn.id,
                  "costPrice",
                  event.target.value,
                )
              }
              placeholder="Optional"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-5 pr-2 py-2 text-[10px] outline-none focus:bg-white focus:ring-1 focus:ring-slate-900"
            />
          </div>
        </label>

        <div>
          <span className="block text-[8px] uppercase tracking-wider font-bold text-slate-400 mb-1">
            Contribution
          </span>

          <div
            className={`px-2.5 py-2 rounded-lg border text-[10px] font-bold ${
              economics.contribution >= 0
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {formatCurrency(
              economics.contribution,
            )}
          </div>
        </div>
      </div>

      {/* SETTINGS */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <SmallToggle
          checked={
            addOn.isAvailable !== false
          }
          label="Available"
          onChange={(value) =>
            onUpdate(
              addOn.id,
              "isAvailable",
              value,
            )
          }
        />

        <SmallToggle
          checked={
            addOn.isRecommended !==
            false
          }
          label="Recommend"
          onChange={(value) =>
            onUpdate(
              addOn.id,
              "isRecommended",
              value,
            )
          }
        />
      </div>

      {/* MARGIN */}
      {economics.price > 0 && (
        <div className="mt-2 text-[9px] text-slate-400">
          Add-on margin:{" "}
          <strong className="text-slate-600">
            {economics.margin.toFixed(1)}%
          </strong>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   METRIC
========================================================= */

function Metric({
  label,
  value,
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
      <p className="text-[8px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-xs font-bold text-slate-800 mt-0.5">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   SMALL TOGGLE
========================================================= */

function SmallToggle({
  checked,
  label,
  onChange,
}) {
  return (
    <button
      type="button"
      onClick={() =>
        onChange(!checked)
      }
      className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-[9px] font-bold transition ${
        checked
          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
          : "bg-slate-50 border-slate-200 text-slate-500"
      }`}
    >
      <span
        className={`w-6 h-3.5 rounded-full p-0.5 ${
          checked
            ? "bg-emerald-500"
            : "bg-slate-300"
        }`}
      >
        <span
          className={`block w-2.5 h-2.5 bg-white rounded-full transition-transform ${
            checked
              ? "translate-x-2.5"
              : "translate-x-0"
          }`}
        />
      </span>

      {label}
    </button>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyAddOn({ onAdd }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center">
      <Plus
        size={16}
        className="mx-auto text-slate-400"
      />

      <p className="text-[10px] font-bold text-slate-700 mt-2">
        Add your first upsell
      </p>

      <p className="text-[9px] text-slate-400 mt-1">
        Drinks, sides, sauces or premium
        upgrades work well here.
      </p>

      <button
        type="button"
        onClick={onAdd}
        className="mt-3 text-[10px] font-bold text-blue-600"
      >
        + Add Upsell
      </button>
    </div>
  );
}

/* =========================================================
   UPSell ROLE HELP
========================================================= */

function UpsellRoleHelp() {
  return (
    <div className="mt-4">
      <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400 mb-2">
        Recommended use
      </p>

      <div className="space-y-1.5">
        <HelpRow
          title="Extra"
          text="Cheese, extra paneer, toppings"
        />

        <HelpRow
          title="Side"
          text="Fries, garlic bread, salad"
        />

        <HelpRow
          title="Drink"
          text="Coke, coffee, juice"
        />

        <HelpRow
          title="Upgrade"
          text="Regular → Large / Premium"
        />
      </div>
    </div>
  );
}

function HelpRow({
  title,
  text,
}) {
  return (
    <div className="flex items-center gap-2 text-[9px]">
      <span className="font-bold text-slate-700 min-w-[50px]">
        {title}
      </span>

      <span className="text-slate-400">
        {text}
      </span>
    </div>
  );
}

/* =========================================================
   ID
========================================================= */

function createAddOnId(item) {
  return `addon-${item?.menuId ?? "menu"}-${
    item?.submenuId ?? "item"
  }-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}