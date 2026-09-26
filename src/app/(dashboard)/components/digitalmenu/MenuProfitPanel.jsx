"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Info,
  Lightbulb,
  Minus,
  Plus,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

/* ============================================================
   HELPERS
============================================================ */

function toNumber(value) {
  const number = Number.parseFloat(value);

  return Number.isFinite(number) ? number : 0;
}

function formatCurrency(value) {
  return `₹${Math.round(
    Number(value) || 0,
  ).toLocaleString("en-IN")}`;
}

function clamp(value, min, max) {
  return Math.min(
    max,
    Math.max(min, value),
  );
}

/* ============================================================
   ITEM PROFIT CALCULATION
============================================================ */

function calculateItemProfit(item) {
  const sellingPrice = toNumber(
    item?.price,
  );

  const ingredientCost = toNumber(
    item?.costPrice,
  );

  const packagingCost = toNumber(
    item?.packagingCost,
  );

  const totalDirectCost =
    ingredientCost +
    packagingCost;

  const contribution =
    sellingPrice -
    totalDirectCost;

  const marginPercentage =
    sellingPrice > 0
      ? (contribution / sellingPrice) *
        100
      : 0;

  const foodCostPercentage =
    sellingPrice > 0
      ? (ingredientCost /
          sellingPrice) *
        100
      : 0;

  return {
    sellingPrice,
    ingredientCost,
    packagingCost,
    totalDirectCost,
    contribution,
    marginPercentage,
    foodCostPercentage,
  };
}

/* ============================================================
   CATEGORY TOTALS
============================================================ */

function calculateCategoryProfit(
  category,
) {
  const items = Array.isArray(
    category?.items,
  )
    ? category.items
    : [];

  let revenue = 0;
  let directCost = 0;
  let contribution = 0;

  items.forEach((item) => {
    const result =
      calculateItemProfit(item);

    revenue += result.sellingPrice;
    directCost +=
      result.totalDirectCost;
    contribution +=
      result.contribution;
  });

  return {
    revenue,
    directCost,
    contribution,
    margin:
      revenue > 0
        ? (contribution / revenue) *
          100
        : 0,
  };
}

/* ============================================================
   ALL MENU TOTALS
============================================================ */

function calculateMenuTotals(
  categories,
) {
  let totalItems = 0;
  let configuredCostItems = 0;
  let availableItems = 0;

  let revenue = 0;
  let directCost = 0;
  let contribution = 0;

  let highMarginItems = 0;
  let lowMarginItems = 0;
  let negativeItems = 0;

  const products = [];

  categories.forEach(
    (category) => {
      const items =
        Array.isArray(
          category?.items,
        )
          ? category.items
          : [];

      items.forEach((item) => {
        totalItems += 1;

        if (
          item?.isAvailable !== false &&
          item?.isActive !== false
        ) {
          availableItems += 1;
        }

        const result =
          calculateItemProfit(item);

        if (
          result.ingredientCost > 0 ||
          result.packagingCost > 0
        ) {
          configuredCostItems += 1;
        }

        revenue +=
          result.sellingPrice;

        directCost +=
          result.totalDirectCost;

        contribution +=
          result.contribution;

        if (
          result.marginPercentage >=
          60
        ) {
          highMarginItems += 1;
        }

        if (
          result.sellingPrice > 0 &&
          result.marginPercentage <
            30
        ) {
          lowMarginItems += 1;
        }

        if (
          result.contribution < 0
        ) {
          negativeItems += 1;
        }

        products.push({
          ...item,
          categoryName:
            category?.menuName ||
            "Uncategorized",
          profit: result,
        });
      });
    },
  );

  const menuMargin =
    revenue > 0
      ? (contribution / revenue) *
        100
      : 0;

  return {
    totalItems,
    configuredCostItems,
    availableItems,
    revenue,
    directCost,
    contribution,
    menuMargin,
    highMarginItems,
    lowMarginItems,
    negativeItems,
    products,
  };
}

/* ============================================================
   MARGIN STATUS
============================================================ */

function getMarginStatus(
  margin,
) {
  if (margin >= 60) {
    return {
      label: "Strong",
      tone: "green",
      description:
        "High contribution based on the costs entered.",
    };
  }

  if (margin >= 40) {
    return {
      label: "Healthy",
      tone: "blue",
      description:
        "The current pricing gives a healthy contribution.",
    };
  }

  if (margin >= 30) {
    return {
      label: "Watch",
      tone: "amber",
      description:
        "There may be room to improve pricing or costs.",
    };
  }

  if (margin > 0) {
    return {
      label: "Low",
      tone: "red",
      description:
        "Known costs consume a large part of the selling price.",
    };
  }

  if (margin === 0) {
    return {
      label: "Break-even",
      tone: "slate",
      description:
        "No contribution remains after known costs.",
    };
  }

  return {
    label: "Negative",
    tone: "red",
    description:
      "Known direct costs exceed the selling price.",
  };
}

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function MenuProfitPanel({
  categories = [],
  flatItems = [],

  /**
   * Optional:
   * Allows the parent to update individual items.
   *
   * Example:
   * onUpdateItem(menuId, submenuId, "price", "299")
   */
  onUpdateItem,

  /**
   * Optional callback for future analytics.
   */
  onApplyRecommendation,

  /**
   * Optional default target margin.
   */
  defaultTargetMargin = 50,

  className = "",
}) {
  const [targetMargin, setTargetMargin] =
    useState(
      clamp(
        toNumber(
          defaultTargetMargin,
        ) || 50,
        10,
        90,
      ),
    );

  const [showDetails, setShowDetails] =
    useState(false);

  const [expandedSection, setExpandedSection] =
    useState("overview");

  const totals = useMemo(
    () => {
      /**
       * Prefer grouped categories because
       * they contain category names.
       */
      if (
        Array.isArray(categories) &&
        categories.length > 0
      ) {
        return calculateMenuTotals(
          categories,
        );
      }

      /**
       * Fallback for callers that only
       * provide flatItems.
       */
      const fallbackCategories = [
        {
          menuName: "",
          items: Array.isArray(flatItems)
            ? flatItems
            : [],
        },
      ];

      return calculateMenuTotals(
        fallbackCategories,
      );
    },
    [categories, flatItems],
  );

  const marginStatus =
    getMarginStatus(
      totals.menuMargin,
    );

  const targetPriceInfo =
    useMemo(() => {
      const totalDirectCost =
        totals.directCost;

      const target =
        clamp(
          targetMargin,
          10,
          90,
        ) / 100;

      if (
        totalDirectCost <= 0 ||
        target >= 1
      ) {
        return {
          requiredRevenue: 0,
          difference: 0,
        };
      }

      const requiredRevenue =
        totalDirectCost /
        (1 - target);

      return {
        requiredRevenue,
        difference:
          requiredRevenue -
          totals.revenue,
      };
    }, [
      totals.directCost,
      totals.revenue,
      targetMargin,
    ]);

  /* ==========================================================
     TOP PRODUCTS
  ========================================================== */

  const topMarginProducts =
    useMemo(() => {
      return [...totals.products]
        .filter(
          (product) =>
            product.profit
              .sellingPrice > 0,
        )
        .sort(
          (a, b) =>
            b.profit
              .marginPercentage -
            a.profit
              .marginPercentage,
        )
        .slice(0, 5);
    }, [totals.products]);

  /* ==========================================================
     LOW MARGIN PRODUCTS
  ========================================================== */

  const lowMarginProducts =
    useMemo(() => {
      return [...totals.products]
        .filter(
          (product) =>
            product.profit
              .sellingPrice > 0,
        )
        .sort(
          (a, b) =>
            a.profit
              .marginPercentage -
            b.profit
              .marginPercentage,
        )
        .slice(0, 5);
    }, [totals.products]);

  /* ==========================================================
     MISSING COST PRODUCTS
  ========================================================== */

  const missingCostProducts =
    useMemo(() => {
      return totals.products
        .filter(
          (product) =>
            product.profit
              .sellingPrice > 0 &&
            product.profit
              .totalDirectCost <= 0,
        )
        .slice(0, 5);
    }, [totals.products]);

  /* ==========================================================
     CATEGORY PERFORMANCE
  ========================================================== */

  const categoryPerformance =
    useMemo(() => {
      return categories
        .map((category) => ({
          ...category,
          performance:
            calculateCategoryProfit(
              category,
            ),
        }))
        .sort(
          (a, b) =>
            b.performance
              .contribution -
            a.performance
              .contribution,
        );
    }, [categories]);

  /* ==========================================================
     RECOMMENDATION
  ========================================================== */

  const recommendation =
    useMemo(() => {
      if (
        totals.totalItems === 0
      ) {
        return null;
      }

      if (
        totals.negativeItems > 0
      ) {
        const product =
          totals.products.find(
            (item) =>
              item.profit
                .contribution < 0,
          );

        return {
          type: "negative",
          title:
            "Review negative-contribution items",
          description: `${
            totals.negativeItems
          } menu ${
            totals.negativeItems ===
            1
              ? "item has"
              : "items have"
          } known direct costs above the selling price.`,
          product,
        };
      }

      if (
        missingCostProducts.length >
        0
      ) {
        return {
          type: "missing-cost",
          title:
            "Complete your cost data",
          description: `${missingCostProducts.length} items have a selling price but no ingredient or packaging cost.`,
          product:
            missingCostProducts[0],
        };
      }

      if (
        totals.menuMargin < 30
      ) {
        return {
          type: "margin",
          title:
            "Menu contribution is low",
          description:
            "Review low-margin items, portion costs, pricing and relevant add-ons.",
          product:
            lowMarginProducts[0],
        };
      }

      if (
        totals.lowMarginItems > 0
      ) {
        return {
          type: "low-margin",
          title:
            "Review low-margin products",
          description: `${totals.lowMarginItems} items are below a 30% contribution margin based on entered costs.`,
          product:
            lowMarginProducts[0],
        };
      }

      return {
        type: "healthy",
        title:
          "Menu costs are configured",
        description:
          "Your menu has usable cost data. The next step is comparing profitability with actual sales volume.",
        product:
          topMarginProducts[0],
      };
    }, [
      totals,
      missingCostProducts,
      lowMarginProducts,
      topMarginProducts,
    ]);

  /* ==========================================================
     UPDATE HELPER
  ========================================================== */

  const updateItem = (
    item,
    field,
    value,
  ) => {
    if (
      typeof onUpdateItem !==
      "function"
    ) {
      return;
    }

    onUpdateItem(
      item.menuId,
      item.submenuId,
      field,
      value,
    );
  };

  /* ==========================================================
     TARGET MARGIN CONTROLS
  ========================================================== */

  const decreaseTarget = () => {
    setTargetMargin((previous) =>
      clamp(previous - 5, 10, 90),
    );
  };

  const increaseTarget = () => {
    setTargetMargin((previous) =>
      clamp(previous + 5, 10, 90),
    );
  };

  /* ==========================================================
     EMPTY STATE
  ========================================================== */

  if (totals.totalItems === 0) {
    return (
      <section
        className={`rounded-2xl border border-slate-200 bg-white overflow-hidden ${className}`}
      >
        <Header />

        <div className="p-8 text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center">
            <BarChart3 size={21} />
          </div>

          <h3 className="mt-4 text-sm font-bold text-slate-800">
            No menu data yet
          </h3>

          <p className="mt-1 text-[11px] text-slate-500 max-w-md mx-auto leading-relaxed">
            Add menu items and their selling
            prices first. Then you can enter
            ingredient and packaging costs to
            understand contribution and margins.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white overflow-hidden ${className}`}
    >
      <Header />

      <div className="p-4 sm:p-5 space-y-5">
        {/* ====================================================
            OVERVIEW CARDS
        ==================================================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <OverviewCard
            label="Menu Revenue"
            value={formatCurrency(
              totals.revenue,
            )}
            helper="Configured item prices"
            icon={
              <Wallet size={15} />
            }
          />

          <OverviewCard
            label="Direct Cost"
            value={formatCurrency(
              totals.directCost,
            )}
            helper="Known ingredient + packaging"
            icon={
              <DollarSign size={15} />
            }
          />

          <OverviewCard
            label="Contribution"
            value={formatCurrency(
              totals.contribution,
            )}
            helper="Revenue after known direct cost"
            icon={
              <TrendingUp size={15} />
            }
            positive={
              totals.contribution > 0
            }
          />

          <OverviewCard
            label="Menu Margin"
            value={
              totals.revenue > 0
                ? `${totals.menuMargin.toFixed(
                    1,
                  )}%`
                : "—"
            }
            helper={`${totals.totalItems} items`}
            icon={
              <BarChart3 size={15} />
            }
            positive={
              totals.menuMargin >= 40
            }
          />
        </div>

        {/* ====================================================
            DATA COMPLETENESS
        ==================================================== */}

        <DataCompleteness
          totalItems={totals.totalItems}
          configuredCostItems={
            totals.configuredCostItems
          }
        />

        {/* ====================================================
            HEALTH STATUS
        ==================================================== */}

        <div
          className={`rounded-xl border p-4 ${getHealthContainerClass(
            marginStatus.tone,
          )}`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center bg-white border ${getHealthIconBorder(
                marginStatus.tone,
              )}`}
            >
              <HealthIcon
                tone={marginStatus.tone}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p
                  className={`text-xs font-bold ${getHealthTitleClass(
                    marginStatus.tone,
                  )}`}
                >
                  Menu Profitability:{" "}
                  {marginStatus.label}
                </p>

                <span
                  className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${getHealthBadgeClass(
                    marginStatus.tone,
                  )}`}
                >
                  {totals.menuMargin.toFixed(
                    1,
                  )}
                  %
                </span>
              </div>

              <p
                className={`text-[10px] mt-1 leading-relaxed ${getHealthTextClass(
                  marginStatus.tone,
                )}`}
              >
                {marginStatus.description}
              </p>
            </div>
          </div>
        </div>

        {/* ====================================================
            BUSINESS TARGET
        ==================================================== */}

        <section className="rounded-xl border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() =>
              setExpandedSection(
                (
                  previous,
                ) =>
                  previous ===
                  "target"
                    ? ""
                    : "target",
              )
            }
            className="w-full px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                <Target size={14} />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900">
                  Margin Target
                </p>

                <p className="text-[9px] text-slate-400 mt-0.5">
                  Calculate the revenue needed to
                  reach your chosen menu margin.
                </p>
              </div>
            </div>

            {expandedSection ===
            "target" ? (
              <ChevronUp
                size={15}
                className="text-slate-400"
              />
            ) : (
              <ChevronDown
                size={15}
                className="text-slate-400"
              />
            )}
          </button>

          {expandedSection ===
            "target" && (
            <div className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    Target contribution margin
                  </p>

                  <p className="text-xs text-slate-600 mt-1">
                    Current:{" "}
                    <strong className="text-slate-900">
                      {totals.menuMargin.toFixed(
                        1,
                      )}
                      %
                    </strong>
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={
                      decreaseTarget
                    }
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50"
                  >
                    <Minus size={13} />
                  </button>

                  <div className="w-14 text-center">
                    <p className="text-sm font-extrabold text-slate-900">
                      {
                        targetMargin
                      }
                      %
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={
                      increaseTarget
                    }
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={targetMargin}
                onChange={(
                  event,
                ) =>
                  setTargetMargin(
                    Number(
                      event
                        .target
                        .value,
                    ),
                  )
                }
                className="w-full mt-4"
              />

              <div className="flex justify-between text-[8px] text-slate-400">
                <span>
                  10%
                </span>
                <span>
                  50%
                </span>
                <span>
                  90%
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <TargetMetric
                  label="Known Direct Cost"
                  value={formatCurrency(
                    totals.directCost,
                  )}
                />

                <TargetMetric
                  label="Current Revenue"
                  value={formatCurrency(
                    totals.revenue,
                  )}
                />

                <TargetMetric
                  label="Target Revenue"
                  value={formatCurrency(
                    targetPriceInfo.requiredRevenue,
                  )}
                  positive
                />
              </div>

              <div className="mt-3 rounded-lg bg-blue-50 border border-blue-100 p-3 flex items-start gap-2">
                <Info
                  size={13}
                  className="text-blue-600 mt-0.5 shrink-0"
                />

                <p className="text-[9px] leading-relaxed text-blue-800">
                  To produce a{" "}
                  <strong>
                    {
                      targetMargin
                    }
                    %
                  </strong>{" "}
                  contribution margin on
                  the known direct costs, the
                  menu would need approximately{" "}
                  <strong>
                    {formatCurrency(
                      targetPriceInfo.requiredRevenue,
                    )}
                  </strong>{" "}
                  of revenue at the current
                  cost base.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* ====================================================
            RECOMMENDATION
        ==================================================== */}

        {recommendation && (
          <section className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Lightbulb size={15} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[9px] uppercase tracking-wider font-bold text-blue-600">
                  Business recommendation
                </p>

                <h3 className="text-xs font-bold text-blue-950 mt-1">
                  {
                    recommendation.title
                  }
                </h3>

                <p className="text-[10px] text-blue-800 mt-1 leading-relaxed">
                  {
                    recommendation.description
                  }
                </p>

                {recommendation.product && (
                  <div className="mt-3 rounded-lg bg-white border border-blue-100 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-900 truncate">
                          {
                            recommendation
                              .product
                              .submenuName
                          }
                        </p>

                        <p className="text-[9px] text-slate-400 mt-0.5">
                          {
                            recommendation
                              .product
                              .categoryName
                          }
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-xs font-bold text-slate-900">
                          {formatCurrency(
                            recommendation
                              .product
                              .profit
                              .sellingPrice,
                          )}
                        </p>

                        <p
                          className={`text-[9px] font-bold ${
                            recommendation
                              .product
                              .profit
                              .marginPercentage >=
                            40
                              ? "text-emerald-600"
                              : "text-amber-600"
                          }`}
                        >
                          {recommendation
                            .product
                            .profit
                            .marginPercentage.toFixed(
                              1,
                            )}
                          % margin
                        </p>
                      </div>
                    </div>

                    {typeof onApplyRecommendation ===
                      "function" && (
                      <button
                        type="button"
                        onClick={() =>
                          onApplyRecommendation(
                            recommendation,
                          )
                        }
                        className="mt-3 w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold transition"
                      >
                        Review This Item
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ====================================================
            BEST / LOW MARGIN
        ==================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ProductTable
            title="Highest Margin Items"
            description="Items with the strongest contribution percentage."
            icon={
              <TrendingUp size={14} />
            }
            products={
              topMarginProducts
            }
            positive
            onUpdateItem={
              updateItem
            }
          />

          <ProductTable
            title="Lowest Margin Items"
            description="Items that may need pricing or cost review."
            icon={
              <TrendingDown size={14} />
            }
            products={
              lowMarginProducts
            }
            onUpdateItem={
              updateItem
            }
          />
        </div>

        {/* ====================================================
            CATEGORY ANALYSIS
        ==================================================== */}

        <section className="rounded-xl border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() =>
              setExpandedSection(
                (
                  previous,
                ) =>
                  previous ===
                  "categories"
                    ? ""
                    : "categories",
              )
            }
            className="w-full px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                <BarChart3 size={14} />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900">
                  Category Profitability
                </p>

                <p className="text-[9px] text-slate-400 mt-0.5">
                  Compare contribution across menu
                  categories.
                </p>
              </div>
            </div>

            {expandedSection ===
            "categories" ? (
              <ChevronUp
                size={15}
                className="text-slate-400"
              />
            ) : (
              <ChevronDown
                size={15}
                className="text-slate-400"
              />
            )}
          </button>

          {expandedSection ===
            "categories" && (
            <div className="p-4">
              {categoryPerformance.length ===
              0 ? (
                <p className="text-xs text-slate-400 text-center py-5">
                  No category data available.
                </p>
              ) : (
                <div className="space-y-2">
                  {categoryPerformance.map(
                    (category) => (
                      <CategoryProfitRow
                        key={
                          category.menuId
                        }
                        category={
                          category
                        }
                      />
                    ),
                  )}
                </div>
              )}
            </div>
          )}
        </section>

        {/* ====================================================
            ACTIONS / DATA QUALITY
        ==================================================== */}

        <section className="rounded-xl border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() =>
              setShowDetails(
                (
                  previous,
                ) =>
                  !previous,
              )
            }
            className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                <Info size={14} />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900">
                  Data Quality & Important Notes
                </p>

                <p className="text-[9px] text-slate-400 mt-0.5">
                  Understand what this panel does and
                  does not calculate.
                </p>
              </div>
            </div>

            {showDetails ? (
              <ChevronUp
                size={15}
                className="text-slate-400"
              />
            ) : (
              <ChevronDown
                size={15}
                className="text-slate-400"
              />
            )}
          </button>

          {showDetails && (
            <div className="px-4 pb-4 space-y-2.5">
              <Note
                title="Direct contribution"
                text="Selling price minus ingredient cost and packaging cost."
              />

              <Note
                title="Not accounting profit"
                text="Rent, salaries, utilities, taxes, payment fees, delivery commissions, wastage and other overhead are not included unless you model them separately."
              />

              <Note
                title="Sales data is required for real performance"
                text="A high-margin item is not automatically a high-profit item. Actual quantity sold and sales frequency are required to understand total contribution."
              />

              <Note
                title="Use actual costs"
                text="Ingredient cost should reflect realistic portion cost, not the full purchase price of an ingredient package."
              />
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

/* ============================================================
   HEADER
============================================================ */

function Header() {
  return (
    <div className="px-4 sm:px-5 py-4 bg-slate-950 text-white">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
          <BarChart3 size={17} />
        </div>

        <div>
          <h2 className="text-sm font-bold">
            Menu Profit Intelligence
          </h2>

          <p className="text-[10px] text-slate-300 mt-0.5 leading-relaxed">
            See which menu items contribute the most,
            where costs are hurting margins and what
            needs attention.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   OVERVIEW CARD
============================================================ */

function OverviewCard({
  label,
  value,
  helper,
  icon,
  positive = false,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center">
          {icon}
        </div>

        <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">
          {label}
        </p>
      </div>

      <p
        className={`text-sm sm:text-base font-extrabold mt-2 ${
          positive
            ? "text-emerald-700"
            : "text-slate-900"
        }`}
      >
        {value}
      </p>

      <p className="text-[8px] text-slate-400 mt-0.5 leading-relaxed">
        {helper}
      </p>
    </div>
  );
}

/* ============================================================
   DATA COMPLETENESS
============================================================ */

function DataCompleteness({
  totalItems,
  configuredCostItems,
}) {
  const percentage =
    totalItems > 0
      ? Math.round(
          (configuredCostItems /
            totalItems) *
            100,
        )
      : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold text-slate-800">
            Cost data completeness
          </p>

          <p className="text-[9px] text-slate-400 mt-0.5">
            {
              configuredCostItems
            }{" "}
            of {totalItems} items have entered
            cost data.
          </p>
        </div>

        <span className="text-xs font-extrabold text-slate-800">
          {percentage}%
        </span>
      </div>

      <div className="mt-2 h-2 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-slate-900 transition-all"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

/* ============================================================
   TARGET METRIC
============================================================ */

function TargetMetric({
  label,
  value,
  positive = false,
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="text-[8px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p
        className={`text-xs font-extrabold mt-1 ${
          positive
            ? "text-blue-700"
            : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   PRODUCT TABLE
============================================================ */

function ProductTable({
  title,
  description,
  icon,
  products = [],
  positive = false,
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-200 bg-slate-50/70">
        <div className="flex items-center gap-2">
          <span className="text-slate-700">
            {icon}
          </span>

          <div>
            <h3 className="text-xs font-bold text-slate-900">
              {title}
            </h3>

            <p className="text-[9px] text-slate-400 mt-0.5">
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="p-3">
        {products.length === 0 ? (
          <div className="py-5 text-center">
            <p className="text-[10px] text-slate-400">
              No priced items available.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {products.map(
              (product, index) => (
                <div
                  key={`${product.menuId}-${product.submenuId}-${index}`}
                  className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-100 bg-white"
                >
                  <div className="w-6 h-6 rounded-md bg-slate-100 text-slate-500 flex items-center justify-center text-[9px] font-extrabold shrink-0">
                    {index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-800 truncate">
                      {product.submenuName ||
                        "Unnamed item"}
                    </p>

                    <p className="text-[8px] text-slate-400 truncate mt-0.5">
                      {product.categoryName ||
                        "Category"}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-[10px] font-bold text-slate-800">
                      {formatCurrency(
                        product
                          .profit
                          .sellingPrice,
                      )}
                    </p>

                    <p
                      className={`text-[9px] font-bold ${
                        positive
                          ? "text-emerald-600"
                          : product
                                .profit
                                .marginPercentage <
                              30
                            ? "text-red-600"
                            : "text-amber-600"
                      }`}
                    >
                      {product.profit.marginPercentage.toFixed(
                        1,
                      )}
                      %
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   CATEGORY PROFIT ROW
============================================================ */

function CategoryProfitRow({
  category,
}) {
  const performance =
    category.performance;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold text-slate-800 truncate">
            {category.menuName ||
              "Unnamed Category"}
          </p>

          <p className="text-[8px] text-slate-400 mt-0.5">
            {category.items
              ?.length || 0}{" "}
            items
          </p>
        </div>

        <div className="text-right shrink-0">
          <p className="text-[10px] font-bold text-slate-900">
            {formatCurrency(
              performance.contribution,
            )}
          </p>

          <p
            className={`text-[9px] font-bold ${
              performance.margin >=
              40
                ? "text-emerald-600"
                : performance.margin >=
                    30
                  ? "text-amber-600"
                  : "text-red-600"
            }`}
          >
            {performance.margin.toFixed(
              1,
            )}
            %
          </p>
        </div>
      </div>

      <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${
            performance.margin >=
            40
              ? "bg-emerald-500"
              : performance.margin >=
                  30
                ? "bg-amber-500"
                : "bg-red-500"
          }`}
          style={{
            width: `${clamp(
              performance.margin,
              0,
              100,
            )}%`,
          }}
        />
      </div>
    </div>
  );
}

/* ============================================================
   NOTE
============================================================ */

function Note({
  title,
  text,
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="text-[9px] font-bold text-slate-700">
        {title}
      </p>

      <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">
        {text}
      </p>
    </div>
  );
}

/* ============================================================
   HEALTH ICON
============================================================ */

function HealthIcon({
  tone,
}) {
  if (tone === "green") {
    return (
      <CheckCircle2
        size={16}
        className="text-emerald-600"
      />
    );
  }

  if (tone === "blue") {
    return (
      <TrendingUp
        size={16}
        className="text-blue-600"
      />
    );
  }

  if (tone === "amber") {
    return (
      <AlertCircle
        size={16}
        className="text-amber-600"
      />
    );
  }

  if (tone === "red") {
    return (
      <AlertCircle
        size={16}
        className="text-red-600"
      />
    );
  }

  return (
    <Info
      size={16}
      className="text-slate-500"
    />
  );
}

/* ============================================================
   HEALTH STYLES
============================================================ */

function getHealthContainerClass(
  tone,
) {
  const classes = {
    green:
      "bg-emerald-50 border-emerald-200",
    blue:
      "bg-blue-50 border-blue-200",
    amber:
      "bg-amber-50 border-amber-200",
    red:
      "bg-red-50 border-red-200",
    slate:
      "bg-slate-50 border-slate-200",
  };

  return (
    classes[tone] ||
    classes.slate
  );
}

function getHealthIconBorder(
  tone,
) {
  const classes = {
    green:
      "border-emerald-100",
    blue:
      "border-blue-100",
    amber:
      "border-amber-100",
    red:
      "border-red-100",
    slate:
      "border-slate-200",
  };

  return (
    classes[tone] ||
    classes.slate
  );
}

function getHealthTitleClass(
  tone,
) {
  const classes = {
    green:
      "text-emerald-800",
    blue:
      "text-blue-800",
    amber:
      "text-amber-800",
    red:
      "text-red-800",
    slate:
      "text-slate-800",
  };

  return (
    classes[tone] ||
    classes.slate
  );
}

function getHealthTextClass(
  tone,
) {
  const classes = {
    green:
      "text-emerald-700",
    blue:
      "text-blue-700",
    amber:
      "text-amber-700",
    red:
      "text-red-700",
    slate:
      "text-slate-600",
  };

  return (
    classes[tone] ||
    classes.slate
  );
}

function getHealthBadgeClass(
  tone,
) {
  const classes = {
    green:
      "bg-emerald-100 border-emerald-200 text-emerald-700",
    blue:
      "bg-blue-100 border-blue-200 text-blue-700",
    amber:
      "bg-amber-100 border-amber-200 text-amber-700",
    red:
      "bg-red-100 border-red-200 text-red-700",
    slate:
      "bg-slate-100 border-slate-200 text-slate-600",
  };

  return (
    classes[tone] ||
    classes.slate
  );
}