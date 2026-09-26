"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  Minus,
  Plus,
  Target,
  TrendingDown,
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

function calculatePricing(item = {}) {
  const sellingPrice = toNumber(item.price);
  const ingredientCost = toNumber(item.costPrice);
  const packagingCost = toNumber(item.packagingCost);

  const totalKnownCost =
    ingredientCost + packagingCost;

  const contribution =
    sellingPrice - totalKnownCost;

  const marginPercentage =
    sellingPrice > 0
      ? (contribution / sellingPrice) * 100
      : 0;

  const foodCostPercentage =
    sellingPrice > 0
      ? (ingredientCost / sellingPrice) * 100
      : 0;

  return {
    sellingPrice,
    ingredientCost,
    packagingCost,
    totalKnownCost,
    contribution,
    marginPercentage,
    foodCostPercentage,
  };
}

function getMarginStatus(marginPercentage) {
  if (marginPercentage >= 60) {
    return {
      label: "High Margin",
      tone: "green",
      description:
        "This item has strong contribution based on the entered costs.",
    };
  }

  if (marginPercentage >= 40) {
    return {
      label: "Healthy Margin",
      tone: "blue",
      description:
        "The current pricing provides a reasonable contribution.",
    };
  }

  if (marginPercentage >= 25) {
    return {
      label: "Watch Margin",
      tone: "amber",
      description:
        "There may be room to improve pricing, costs, or upsells.",
    };
  }

  if (marginPercentage > 0) {
    return {
      label: "Low Margin",
      tone: "red",
      description:
        "A large portion of the selling price is consumed by known costs.",
    };
  }

  if (marginPercentage === 0) {
    return {
      label: "Break-even",
      tone: "slate",
      description:
        "There is currently no contribution after known costs.",
    };
  }

  return {
    label: "Negative",
    tone: "red",
    description:
      "Known costs are greater than the current selling price.",
  };
}

function getToneClasses(tone) {
  const tones = {
    green: {
      container:
        "bg-emerald-50 border-emerald-200",
      icon: "text-emerald-600",
      title: "text-emerald-800",
      text: "text-emerald-700",
    },

    blue: {
      container:
        "bg-blue-50 border-blue-200",
      icon: "text-blue-600",
      title: "text-blue-800",
      text: "text-blue-700",
    },

    amber: {
      container:
        "bg-amber-50 border-amber-200",
      icon: "text-amber-600",
      title: "text-amber-800",
      text: "text-amber-700",
    },

    red: {
      container:
        "bg-red-50 border-red-200",
      icon: "text-red-600",
      title: "text-red-800",
      text: "text-red-700",
    },

    slate: {
      container:
        "bg-slate-50 border-slate-200",
      icon: "text-slate-500",
      title: "text-slate-800",
      text: "text-slate-600",
    },
  };

  return tones[tone] || tones.slate;
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function MenuPricingPanel({
  item = {},

  /**
   * Parent should provide the same callback used by
   * MenuItemCard.
   *
   * Example:
   *
   * onUpdateItem("price", "249")
   */
  onUpdateItem,

  /**
   * Optional callback when the user wants to create
   * a pricing recommendation.
   *
   * Not required for normal operation.
   */
  onPricingRecommendation,

  /**
   * Optional:
   * target margin percentage.
   */
  defaultTargetMargin = 50,

  className = "",
}) {
  const [targetMargin, setTargetMargin] =
    useState(defaultTargetMargin);

  const pricing = useMemo(
    () => calculatePricing(item),
    [item],
  );

  const marginStatus = useMemo(
    () =>
      getMarginStatus(
        pricing.marginPercentage,
      ),
    [pricing.marginPercentage],
  );

  const tone = getToneClasses(
    marginStatus.tone,
  );

  /**
   * Calculate selling price required for
   * the selected contribution margin.
   *
   * P = Cost / (1 - targetMargin)
   */
  const suggestedPrice = useMemo(() => {
    const totalCost =
      pricing.totalKnownCost;

    const target =
      Number(targetMargin) / 100;

    if (totalCost <= 0 || target >= 1) {
      return 0;
    }

    return totalCost / (1 - target);
  }, [
    pricing.totalKnownCost,
    targetMargin,
  ]);

  const priceDifference =
    suggestedPrice -
    pricing.sellingPrice;

  const update = (field, value) => {
    if (typeof onUpdateItem === "function") {
      onUpdateItem(field, value);
    }
  };

  /**
   * Increase/decrease target margin.
   */
  const decreaseTarget = () => {
    setTargetMargin((previous) =>
      Math.max(10, previous - 5),
    );
  };

  const increaseTarget = () => {
    setTargetMargin((previous) =>
      Math.min(90, previous + 5),
    );
  };

  /**
   * Apply calculated price.
   */
  const applySuggestedPrice = () => {
    if (suggestedPrice <= 0) return;

    const roundedPrice =
      Math.ceil(suggestedPrice / 10) * 10;

    update(
      "price",
      roundedPrice.toFixed(2),
    );

    if (
      typeof onPricingRecommendation ===
      "function"
    ) {
      onPricingRecommendation({
        type: "margin",
        targetMargin,
        suggestedPrice:
          roundedPrice,
      });
    }
  };

  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white overflow-hidden ${className}`}
    >
      {/* ===================================================
          HEADER
      ================================================== */}
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
            <TrendingUp size={15} />
          </div>

          <div className="min-w-0">
            <h3 className="text-xs font-bold text-slate-900">
              Pricing & Profit
            </h3>

            <p className="text-[10px] text-slate-500 mt-0.5">
              Understand what this item contributes
              after the costs you enter.
            </p>
          </div>
        </div>
      </div>

      {/* ===================================================
          PRICING INPUTS
      ================================================== */}
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <MoneyField
            label="Selling Price"
            value={item.price}
            required
            onChange={(value) =>
              update("price", value)
            }
          />

          <MoneyField
            label="Ingredient Cost"
            value={item.costPrice}
            placeholder="Optional"
            onChange={(value) =>
              update(
                "costPrice",
                value,
              )
            }
          />

          <MoneyField
            label="Packaging Cost"
            value={item.packagingCost}
            placeholder="Optional"
            onChange={(value) =>
              update(
                "packagingCost",
                value,
              )
            }
          />
        </div>

        {/* =================================================
            COST SUMMARY
        ================================================= */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SummaryValue
              label="Selling"
              value={formatCurrency(
                pricing.sellingPrice,
              )}
            />

            <SummaryValue
              label="Known Cost"
              value={formatCurrency(
                pricing.totalKnownCost,
              )}
            />

            <SummaryValue
              label="Contribution"
              value={formatCurrency(
                pricing.contribution,
              )}
              positive={
                pricing.contribution > 0
              }
            />

            <SummaryValue
              label="Margin"
              value={
                pricing.sellingPrice > 0
                  ? `${pricing.marginPercentage.toFixed(
                      1,
                    )}%`
                  : "—"
              }
              positive={
                pricing.marginPercentage >=
                40
              }
            />
          </div>
        </div>

        {/* =================================================
            MARGIN STATUS
        ================================================= */}
        <div
          className={`mt-3 rounded-xl border p-3 ${tone.container}`}
        >
          <div className="flex items-start gap-2.5">
            <StatusIcon
              tone={marginStatus.tone}
            />

            <div className="min-w-0">
              <p
                className={`text-[11px] font-bold ${tone.title}`}
              >
                {marginStatus.label}
              </p>

              <p
                className={`text-[10px] mt-0.5 leading-relaxed ${tone.text}`}
              >
                {marginStatus.description}
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            TARGET MARGIN
        ================================================= */}
        <div className="mt-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="text-[11px] font-bold text-slate-900">
                Target Margin
              </p>

              <p className="text-[9px] text-slate-400 mt-0.5">
                See what price would produce your
                chosen contribution margin.
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={decreaseTarget}
                className="w-7 h-7 rounded-md border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50"
              >
                <Minus size={12} />
              </button>

              <span className="min-w-[48px] text-center text-xs font-bold text-slate-900">
                {targetMargin}%
              </span>

              <button
                type="button"
                onClick={increaseTarget}
                className="w-7 h-7 rounded-md border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50"
              >
                <Plus size={12} />
              </button>
            </div>
          </div>

          <input
            type="range"
            min="10"
            max="90"
            step="5"
            value={targetMargin}
            onChange={(event) =>
              setTargetMargin(
                Number(event.target.value),
              )
            }
            className="w-full"
          />

          <div className="flex justify-between mt-1">
            <span className="text-[8px] text-slate-400">
              10%
            </span>

            <span className="text-[8px] text-slate-400">
              90%
            </span>
          </div>
        </div>

        {/* =================================================
            PRICE RECOMMENDATION
        ================================================= */}
        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3.5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-white text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
              <Target size={15} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-blue-950">
                Target-price calculation
              </p>

              {suggestedPrice > 0 ? (
                <>
                  <p className="text-sm font-extrabold text-blue-900 mt-1">
                    {formatCurrency(
                      suggestedPrice,
                    )}
                  </p>

                  <p className="text-[9px] text-blue-700 mt-1 leading-relaxed">
                    Based only on the known costs
                    entered above and a{" "}
                    <strong>
                      {targetMargin}%
                    </strong>{" "}
                    contribution margin target.
                  </p>
                </>
              ) : (
                <p className="text-[9px] text-blue-700 mt-1">
                  Enter ingredient or packaging
                  costs to calculate a target
                  price.
                </p>
              )}
            </div>
          </div>

          {suggestedPrice > 0 &&
            pricing.sellingPrice > 0 && (
              <div className="mt-3 pt-3 border-t border-blue-200/70">
                {priceDifference > 5 ? (
                  <div className="flex items-start gap-2">
                    <TrendingUp
                      size={13}
                      className="text-blue-600 mt-0.5"
                    />

                    <p className="text-[9px] text-blue-800 leading-relaxed">
                      The calculated target price
                      is{" "}
                      <strong>
                        {formatCurrency(
                          priceDifference,
                        )}{" "}
                        higher
                      </strong>{" "}
                      than the current price.
                    </p>
                  </div>
                ) : priceDifference < -5 ? (
                  <div className="flex items-start gap-2">
                    <TrendingDown
                      size={13}
                      className="text-blue-600 mt-0.5"
                    />

                    <p className="text-[9px] text-blue-800 leading-relaxed">
                      The current price is above
                      the calculated target for
                      this margin.
                    </p>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      size={13}
                      className="text-blue-600 mt-0.5"
                    />

                    <p className="text-[9px] text-blue-800 leading-relaxed">
                      The current price is close
                      to the selected margin
                      target.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={applySuggestedPrice}
                  className="mt-3 w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold transition"
                >
                  Apply Calculated Price
                </button>
              </div>
            )}
        </div>

        {/* =================================================
            PRICE CHECK
        ================================================= */}
        <PriceCheck
          pricing={pricing}
        />

        {/* =================================================
            INFORMATION
        ================================================= */}
        <div className="mt-4 flex items-start gap-2 text-[9px] text-slate-400 leading-relaxed">
          <Info
            size={12}
            className="shrink-0 mt-0.5"
          />

          <p>
            This is a management estimate, not
            accounting profit. It does not include
            rent, salaries, taxes, delivery fees,
            commissions, utilities or other
            overhead unless you add them separately.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MONEY FIELD
========================================================= */

function MoneyField({
  label,
  value,
  onChange,
  placeholder = "0",
  required = false,
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-1 text-[9px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">
        {label}

        {required && (
          <span className="text-red-500">
            *
          </span>
        )}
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
          className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-900 outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900"
        />
      </div>
    </label>
  );
}

/* =========================================================
   SUMMARY VALUE
========================================================= */

function SummaryValue({
  label,
  value,
  positive = false,
}) {
  return (
    <div>
      <p className="text-[8px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p
        className={`text-xs font-bold mt-0.5 ${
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

/* =========================================================
   STATUS ICON
========================================================= */

function StatusIcon({ tone }) {
  if (tone === "green") {
    return (
      <CheckCircle2
        size={15}
        className="text-emerald-600 shrink-0"
      />
    );
  }

  if (tone === "red") {
    return (
      <AlertTriangle
        size={15}
        className="text-red-600 shrink-0"
      />
    );
  }

  if (tone === "amber") {
    return (
      <AlertTriangle
        size={15}
        className="text-amber-600 shrink-0"
      />
    );
  }

  return (
    <Info
      size={15}
      className="text-slate-500 shrink-0"
    />
  );
}

/* =========================================================
   PRICE CHECK
========================================================= */

function PriceCheck({ pricing }) {
  const hasSellingPrice =
    pricing.sellingPrice > 0;

  const hasCost =
    pricing.totalKnownCost > 0;

  if (!hasSellingPrice) {
    return (
      <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 flex items-start gap-2">
        <AlertTriangle
          size={13}
          className="text-amber-600 mt-0.5 shrink-0"
        />

        <p className="text-[9px] text-amber-800 leading-relaxed">
          Add a selling price so SmartMenu can
          calculate this item's contribution.
        </p>
      </div>
    );
  }

  if (!hasCost) {
    return (
      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-start gap-2">
        <Lightbulb
          size={13}
          className="text-slate-500 mt-0.5 shrink-0"
        />

        <p className="text-[9px] text-slate-600 leading-relaxed">
          Add your ingredient cost to make the
          profitability calculation meaningful.
        </p>
      </div>
    );
  }

  if (pricing.contribution < 0) {
    return (
      <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 flex items-start gap-2">
        <AlertTriangle
          size={13}
          className="text-red-600 mt-0.5 shrink-0"
        />

        <p className="text-[9px] text-red-700 leading-relaxed">
          The known costs currently exceed the
          selling price. This item has a negative
          contribution before other business costs.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex items-start gap-2">
        <Lightbulb
          size={13}
          className="text-slate-500 mt-0.5 shrink-0"
        />

        <p className="text-[9px] text-slate-600 leading-relaxed">
          Known food cost is{" "}
          <strong className="text-slate-800">
            {pricing.foodCostPercentage.toFixed(
              1,
            )}
            %
          </strong>{" "}
          of the selling price.
        </p>
      </div>
    </div>
  );
}