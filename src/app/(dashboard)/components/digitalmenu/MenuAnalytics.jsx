"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Filter,
  Info,
  MousePointerClick,
  Package,
  RefreshCw,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
  XCircle,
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
    toNumber(value),
  ).toLocaleString("en-IN")}`;
}

function formatNumber(value) {
  return Math.round(
    toNumber(value),
  ).toLocaleString("en-IN");
}

function formatPercentage(value) {
  return `${toNumber(value).toFixed(1)}%`;
}

function percentageChange(current, previous) {
  const currentValue = toNumber(current);
  const previousValue = toNumber(previous);

  if (previousValue === 0) {
    return currentValue > 0 ? 100 : 0;
  }

  return (
    ((currentValue - previousValue) /
      Math.abs(previousValue)) *
    100
  );
}

function clamp(value, min, max) {
  return Math.min(
    max,
    Math.max(min, value),
  );
}

/* ============================================================
   DEFAULT ANALYTICS SHAPE

   This makes the component safe even before the API is
   connected.

   Replace these values with actual API data.
============================================================ */

const EMPTY_ANALYTICS = {
  summary: {
    menuViews: 0,
    previousMenuViews: 0,

    itemViews: 0,
    previousItemViews: 0,

    cartAdds: 0,
    previousCartAdds: 0,

    orders: 0,
    previousOrders: 0,

    revenue: 0,
    previousRevenue: 0,

    averageOrderValue: 0,
    previousAverageOrderValue: 0,

    uniqueCustomers: 0,
    previousUniqueCustomers: 0,

    repeatCustomers: 0,
    previousRepeatCustomers: 0,

    upsellOrders: 0,
    upsellRevenue: 0,
    previousUpsellRevenue: 0,
  },

  funnel: {
    menuVisitors: 0,
    itemViewers: 0,
    cartUsers: 0,
    checkoutUsers: 0,
    completedOrders: 0,
  },

  daily: [],

  topItems: [],

  lowPerformingItems: [],

  upsells: [],

  categories: [],

  trafficSources: [],

  customerSegments: [],
};

/* ============================================================
   SAMPLE DEMO DATA

   You can remove this after connecting the API.
============================================================ */

const DEMO_ANALYTICS = {
  summary: {
    menuViews: 4280,
    previousMenuViews: 3910,

    itemViews: 8250,
    previousItemViews: 7440,

    cartAdds: 1284,
    previousCartAdds: 1110,

    orders: 694,
    previousOrders: 612,

    revenue: 184920,
    previousRevenue: 159400,

    averageOrderValue: 266,
    previousAverageOrderValue: 261,

    uniqueCustomers: 581,
    previousUniqueCustomers: 519,

    repeatCustomers: 142,
    previousRepeatCustomers: 117,

    upsellOrders: 211,
    upsellRevenue: 12860,
    previousUpsellRevenue: 9210,
  },

  funnel: {
    menuVisitors: 4280,
    itemViewers: 3120,
    cartUsers: 1284,
    checkoutUsers: 821,
    completedOrders: 694,
  },

  daily: [
    {
      date: "Sep 19",
      views: 520,
      carts: 142,
      orders: 71,
      revenue: 18840,
    },
    {
      date: "Sep 20",
      views: 610,
      carts: 173,
      orders: 86,
      revenue: 22410,
    },
    {
      date: "Sep 21",
      views: 575,
      carts: 158,
      orders: 79,
      revenue: 20970,
    },
    {
      date: "Sep 22",
      views: 670,
      carts: 195,
      orders: 101,
      revenue: 27360,
    },
    {
      date: "Sep 23",
      views: 715,
      carts: 219,
      orders: 118,
      revenue: 32180,
    },
    {
      date: "Sep 24",
      views: 590,
      carts: 175,
      orders: 103,
      revenue: 29820,
    },
    {
      date: "Sep 25",
      views: 600,
      carts: 222,
      orders: 136,
      revenue: 33340,
    },
  ],

  topItems: [
    {
      id: 1,
      name: "Chicken Biryani",
      category: "Main Course",
      views: 1150,
      orders: 184,
      revenue: 54916,
      quantitySold: 184,
      conversionRate: 16.0,
      marginPercentage: 54.2,
    },
    {
      id: 2,
      name: "Paneer Tikka",
      category: "Starters",
      views: 910,
      orders: 126,
      revenue: 31474,
      quantitySold: 126,
      conversionRate: 13.8,
      marginPercentage: 68.4,
    },
    {
      id: 3,
      name: "Butter Naan",
      category: "Breads",
      views: 1340,
      orders: 232,
      revenue: 18560,
      quantitySold: 232,
      conversionRate: 17.3,
      marginPercentage: 71.2,
    },
    {
      id: 4,
      name: "Cold Coffee",
      category: "Beverages",
      views: 720,
      orders: 86,
      revenue: 17114,
      quantitySold: 86,
      conversionRate: 11.9,
      marginPercentage: 64.8,
    },
    {
      id: 5,
      name: "Garlic Bread",
      category: "Sides",
      views: 620,
      orders: 66,
      revenue: 5214,
      quantitySold: 66,
      conversionRate: 10.6,
      marginPercentage: 61.9,
    },
  ],

  lowPerformingItems: [
    {
      id: 11,
      name: "Special Pizza",
      category: "Pizza",
      views: 810,
      orders: 29,
      revenue: 10150,
      quantitySold: 29,
      conversionRate: 3.6,
      marginPercentage: 19.8,
    },
    {
      id: 12,
      name: "Veg Pasta",
      category: "Main Course",
      views: 605,
      orders: 24,
      revenue: 6696,
      quantitySold: 24,
      conversionRate: 4.0,
      marginPercentage: 26.3,
    },
    {
      id: 13,
      name: "Fruit Shake",
      category: "Beverages",
      views: 490,
      orders: 17,
      revenue: 4078,
      quantitySold: 17,
      conversionRate: 3.5,
      marginPercentage: 31.4,
    },
  ],

  upsells: [
    {
      id: 1,
      name: "Coke",
      parentItem: "Chicken Biryani",
      views: 680,
      adds: 134,
      orders: 112,
      revenue: 4480,
      conversionRate: 16.5,
    },
    {
      id: 2,
      name: "Garlic Bread",
      parentItem: "Pizza",
      views: 530,
      adds: 91,
      orders: 82,
      revenue: 6478,
      conversionRate: 17.2,
    },
    {
      id: 3,
      name: "Raita",
      parentItem: "Biryani",
      views: 720,
      adds: 172,
      orders: 151,
      revenue: 4530,
      conversionRate: 21.0,
    },
    {
      id: 4,
      name: "Extra Cheese",
      parentItem: "Pizza",
      views: 410,
      adds: 37,
      orders: 30,
      revenue: 2370,
      conversionRate: 9.0,
    },
  ],

  categories: [
    {
      id: 1,
      name: "Main Course",
      views: 2020,
      orders: 278,
      revenue: 84620,
      conversionRate: 13.8,
    },
    {
      id: 2,
      name: "Starters",
      views: 970,
      orders: 126,
      revenue: 31474,
      conversionRate: 13.0,
    },
    {
      id: 3,
      name: "Beverages",
      views: 1140,
      orders: 122,
      revenue: 24280,
      conversionRate: 10.7,
    },
    {
      id: 4,
      name: "Breads",
      views: 810,
      orders: 168,
      revenue: 20950,
      conversionRate: 20.7,
    },
  ],

  trafficSources: [
    {
      name: "QR Scan",
      visitors: 2840,
      orders: 482,
      revenue: 127420,
    },
    {
      name: "WhatsApp",
      visitors: 730,
      orders: 104,
      revenue: 31080,
    },
    {
      name: "Direct Link",
      visitors: 490,
      orders: 67,
      revenue: 18220,
    },
    {
      name: "Google",
      visitors: 220,
      orders: 41,
      revenue: 8210,
    },
  ],

  customerSegments: [
    {
      name: "New Customers",
      customers: 439,
      orders: 439,
      revenue: 121840,
    },
    {
      name: "Returning Customers",
      customers: 142,
      orders: 255,
      revenue: 63080,
    },
  ],
};

/* ============================================================
   MAIN COMPONENT
============================================================ */

export default function MenuAnalytics({
  data = DEMO_ANALYTICS,
  loading = false,
  error = null,
  onRefresh,
  className = "",
}) {
  const analytics = normalizeAnalytics(
    data,
  );

  const [period, setPeriod] =
    useState("7d");

  const [activeSection, setActiveSection] =
    useState("overview");

  const [showDetailedFunnel, setShowDetailedFunnel] =
    useState(false);

  const summary = analytics.summary;

  /* ==========================================================
     DERIVED METRICS
  ========================================================== */

  const metrics = useMemo(() => {
    const menuToItemRate =
      summary.menuViews > 0
        ? (summary.itemViews /
            summary.menuViews) *
          100
        : 0;

    const itemToCartRate =
      summary.itemViews > 0
        ? (summary.cartAdds /
            summary.itemViews) *
          100
        : 0;

    const cartToOrderRate =
      summary.cartAdds > 0
        ? (summary.orders /
            summary.cartAdds) *
          100
        : 0;

    const overallConversionRate =
      summary.menuViews > 0
        ? (summary.orders /
            summary.menuViews) *
          100
        : 0;

    const upsellRate =
      summary.orders > 0
        ? (summary.upsellOrders /
            summary.orders) *
          100
        : 0;

    const repeatRate =
      summary.uniqueCustomers > 0
        ? (summary.repeatCustomers /
            summary.uniqueCustomers) *
          100
        : 0;

    return {
      menuToItemRate,
      itemToCartRate,
      cartToOrderRate,
      overallConversionRate,
      upsellRate,
      repeatRate,
    };
  }, [summary]);

  /* ==========================================================
     PERIOD LABEL
  ========================================================== */

  const periodLabel =
    period === "7d"
      ? "Last 7 days"
      : period === "30d"
        ? "Last 30 days"
        : period === "90d"
          ? "Last 90 days"
          : "All time";

  /* ==========================================================
     BUSINESS INSIGHTS
  ========================================================== */

  const insights = useMemo(() => {
    const list = [];

    const revenueChange =
      percentageChange(
        summary.revenue,
        summary.previousRevenue,
      );

    const aovChange =
      percentageChange(
        summary.averageOrderValue,
        summary.previousAverageOrderValue,
      );

    const upsellChange =
      percentageChange(
        summary.upsellRevenue,
        summary.previousUpsellRevenue,
      );

    if (revenueChange > 10) {
      list.push({
        type: "positive",
        title: "Revenue is increasing",
        description: `Revenue is up ${revenueChange.toFixed(
          1,
        )}% compared with the previous period.`,
      });
    }

    if (
      metrics.overallConversionRate <
      10
    ) {
      list.push({
        type: "warning",
        title:
          "Menu-to-order conversion needs attention",
        description: `Only ${metrics.overallConversionRate.toFixed(
          1,
        )}% of menu visitors completed an order.`,
      });
    }

    if (
      metrics.upsellRate >= 20
    ) {
      list.push({
        type: "positive",
        title: "Upselling is working",
        description: `${metrics.upsellRate.toFixed(
          1,
        )}% of orders included an upsell.`,
      });
    } else {
      list.push({
        type: "opportunity",
        title:
          "Upsell opportunity available",
        description: `Only ${metrics.upsellRate.toFixed(
          1,
        )}% of orders included an upsell. Relevant add-ons could increase order value.`,
      });
    }

    if (
      summary.repeatCustomers >
      summary.previousRepeatCustomers
    ) {
      list.push({
        type: "positive",
        title:
          "Returning customer count is growing",
        description: `${formatNumber(
          summary.repeatCustomers,
        )} returning customers were recorded in this period.`,
      });
    }

    const lowItem =
      analytics.lowPerformingItems?.[0];

    if (lowItem) {
      list.push({
        type: "warning",
        title:
          `${lowItem.name} gets attention but few orders`,
        description: `${formatNumber(
          lowItem.views,
        )} views resulted in ${formatNumber(
          lowItem.orders,
        )} orders (${formatPercentage(
          lowItem.conversionRate,
        )}).`,
      });
    }

    if (aovChange > 5) {
      list.push({
        type: "positive",
        title:
          "Average order value is rising",
        description: `AOV increased by ${aovChange.toFixed(
          1,
        )}% compared with the previous period.`,
      });
    }

    if (
      upsellChange > 20
    ) {
      list.push({
        type: "positive",
        title:
          "Upsell revenue is growing",
        description: `Upsell revenue increased by ${upsellChange.toFixed(
          1,
        )}%.`,
      });
    }

    return list.slice(0, 6);
  }, [
    summary,
    metrics,
    analytics.lowPerformingItems,
  ]);

  /* ==========================================================
     LOADING
  ========================================================== */

  if (loading) {
    return (
      <div
        className={`rounded-2xl border border-slate-200 bg-white ${className}`}
      >
        <AnalyticsHeader
          period={period}
          setPeriod={setPeriod}
          onRefresh={onRefresh}
        />

        <div className="p-10 flex flex-col items-center justify-center">
          <RefreshCw
            size={26}
            className="animate-spin text-blue-600"
          />

          <p className="text-sm font-semibold text-slate-700 mt-3">
            Loading analytics...
          </p>

          <p className="text-[10px] text-slate-400 mt-1">
            Preparing your menu insights.
          </p>
        </div>
      </div>
    );
  }

  /* ==========================================================
     ERROR
  ========================================================== */

  if (error) {
    return (
      <div
        className={`rounded-2xl border border-red-200 bg-white overflow-hidden ${className}`}
      >
        <AnalyticsHeader
          period={period}
          setPeriod={setPeriod}
          onRefresh={onRefresh}
        />

        <div className="p-8 text-center">
          <div className="w-11 h-11 mx-auto rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
            <AlertCircle size={20} />
          </div>

          <h3 className="mt-3 text-sm font-bold text-slate-800">
            Analytics could not be loaded
          </h3>

          <p className="mt-1 text-[10px] text-slate-500">
            {typeof error === "string"
              ? error
              : "Something went wrong while loading menu analytics."}
          </p>

          {typeof onRefresh ===
            "function" && (
            <button
              type="button"
              onClick={onRefresh}
              className="mt-4 inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold"
            >
              <RefreshCw size={13} />
              Try Again
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white overflow-hidden ${className}`}
    >
      <AnalyticsHeader
        period={period}
        setPeriod={setPeriod}
        onRefresh={onRefresh}
        periodLabel={periodLabel}
      />

      {/* ========================================================
          SECTION NAVIGATION
      ======================================================== */}

      <div className="px-4 sm:px-5 pt-4">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <SectionTab
            active={
              activeSection === "overview"
            }
            onClick={() =>
              setActiveSection(
                "overview",
              )
            }
          >
            Overview
          </SectionTab>

          <SectionTab
            active={
              activeSection === "products"
            }
            onClick={() =>
              setActiveSection(
                "products",
              )
            }
          >
            Products
          </SectionTab>

          <SectionTab
            active={
              activeSection === "upsells"
            }
            onClick={() =>
              setActiveSection(
                "upsells",
              )
            }
          >
            Upsells
          </SectionTab>

          <SectionTab
            active={
              activeSection === "customers"
            }
            onClick={() =>
              setActiveSection(
                "customers",
              )
            }
          >
            Customers
          </SectionTab>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {/* ======================================================
            OVERVIEW
        ====================================================== */}

        {activeSection ===
          "overview" && (
          <div className="space-y-5">
            {/* KPI GRID */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <AnalyticsCard
                label="Menu Views"
                value={formatNumber(
                  summary.menuViews,
                )}
                change={percentageChange(
                  summary.menuViews,
                  summary.previousMenuViews,
                )}
                icon={
                  <Eye size={15} />
                }
              />

              <AnalyticsCard
                label="Orders"
                value={formatNumber(
                  summary.orders,
                )}
                change={percentageChange(
                  summary.orders,
                  summary.previousOrders,
                )}
                icon={
                  <ShoppingCart
                    size={15}
                  />
                }
              />

              <AnalyticsCard
                label="Revenue"
                value={formatCurrency(
                  summary.revenue,
                )}
                change={percentageChange(
                  summary.revenue,
                  summary.previousRevenue,
                )}
                icon={
                  <Wallet size={15} />
                }
                money
              />

              <AnalyticsCard
                label="Average Order"
                value={formatCurrency(
                  summary.averageOrderValue,
                )}
                change={percentageChange(
                  summary.averageOrderValue,
                  summary.previousAverageOrderValue,
                )}
                icon={
                  <TrendingUp
                    size={15}
                  />
                }
                money
              />
            </div>

            {/* SECONDARY METRICS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <SmallKpi
                label="Item Views"
                value={formatNumber(
                  summary.itemViews,
                )}
                icon={
                  <Package size={13} />
                }
              />

              <SmallKpi
                label="Cart Adds"
                value={formatNumber(
                  summary.cartAdds,
                )}
                icon={
                  <MousePointerClick
                    size={13}
                  />
                }
              />

              <SmallKpi
                label="Customers"
                value={formatNumber(
                  summary.uniqueCustomers,
                )}
                icon={
                  <Users size={13} />
                }
              />

              <SmallKpi
                label="Upsell Revenue"
                value={formatCurrency(
                  summary.upsellRevenue,
                )}
                icon={
                  <ArrowUpRight
                    size={13}
                  />
                }
              />
            </div>

            {/* FUNNEL */}
            <section className="rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                    <Activity
                      size={15}
                    />
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Customer Conversion Funnel
                    </h3>

                    <p className="text-[9px] text-slate-400 mt-0.5">
                      Find where customers stop before
                      ordering.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowDetailedFunnel(
                      (previous) =>
                        !previous,
                    )
                  }
                  className="text-slate-400 hover:text-slate-700"
                >
                  {showDetailedFunnel ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown
                      size={15}
                    />
                  )}
                </button>
              </div>

              <div className="p-4">
                <Funnel
                  data={analytics.funnel}
                />

                {showDetailedFunnel && (
                  <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <FunnelMetric
                      label="Menu → Item"
                      value={`${metrics.menuToItemRate.toFixed(
                        1,
                      )}%`}
                    />

                    <FunnelMetric
                      label="Item → Cart"
                      value={`${metrics.itemToCartRate.toFixed(
                        1,
                      )}%`}
                    />

                    <FunnelMetric
                      label="Cart → Order"
                      value={`${metrics.cartToOrderRate.toFixed(
                        1,
                      )}%`}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* TREND */}
            <TrendChart
              data={analytics.daily}
            />

            {/* INSIGHTS */}
            <InsightsPanel
              insights={insights}
            />

            {/* QUICK PERFORMANCE */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <TopItems
                products={
                  analytics.topItems
                }
              />

              <TrafficSources
                sources={
                  analytics.trafficSources
                }
              />
            </div>
          </div>
        )}

        {/* ======================================================
            PRODUCTS
        ====================================================== */}

        {activeSection ===
          "products" && (
          <div className="space-y-5">
            <ProductPerformanceTable
              title="Top Performing Products"
              description="Products generating the strongest combination of orders, views and revenue."
              products={
                analytics.topItems
              }
              positive
            />

            <ProductPerformanceTable
              title="Products Needing Attention"
              description="High-visibility products with relatively weak order conversion."
              products={
                analytics.lowPerformingItems
              }
            />

            <CategoryPerformance
              categories={
                analytics.categories
              }
            />
          </div>
        )}

        {/* ======================================================
            UPSELLS
        ====================================================== */}

        {activeSection ===
          "upsells" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <AnalyticsCard
                label="Upsell Orders"
                value={formatNumber(
                  summary.upsellOrders,
                )}
                change={percentageChange(
                  summary.upsellOrders,
                  0,
                )}
                icon={
                  <ArrowUpRight
                    size={15}
                  />
                }
              />

              <AnalyticsCard
                label="Upsell Revenue"
                value={formatCurrency(
                  summary.upsellRevenue,
                )}
                change={percentageChange(
                  summary.upsellRevenue,
                  summary.previousUpsellRevenue,
                )}
                icon={
                  <TrendingUp
                    size={15}
                  />
                }
                money
              />

              <AnalyticsCard
                label="Upsell Rate"
                value={`${metrics.upsellRate.toFixed(
                  1,
                )}%`}
                icon={
                  <Target size={15} />
                }
              />

              <AnalyticsCard
                label="Extra / Order"
                value={
                  summary.orders > 0
                    ? formatCurrency(
                        summary.upsellRevenue /
                          summary.orders,
                      )
                    : "₹0"
                }
                icon={
                  <Wallet size={15} />
                }
                money
              />
            </div>

            <UpsellPerformance
              upsells={
                analytics.upsells
              }
            />

            <UpsellOpportunity
              upsells={
                analytics.upsells
              }
            />
          </div>
        )}

        {/* ======================================================
            CUSTOMERS
        ====================================================== */}

        {activeSection ===
          "customers" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <AnalyticsCard
                label="Unique Customers"
                value={formatNumber(
                  summary.uniqueCustomers,
                )}
                change={percentageChange(
                  summary.uniqueCustomers,
                  summary.previousUniqueCustomers,
                )}
                icon={
                  <Users size={15} />
                }
              />

              <AnalyticsCard
                label="Returning"
                value={formatNumber(
                  summary.repeatCustomers,
                )}
                change={percentageChange(
                  summary.repeatCustomers,
                  summary.previousRepeatCustomers,
                )}
                icon={
                  <RefreshCw
                    size={15}
                  />
                }
              />

              <AnalyticsCard
                label="Repeat Rate"
                value={`${metrics.repeatRate.toFixed(
                  1,
                )}%`}
                icon={
                  <TrendingUp
                    size={15}
                  />
                }
              />

              <AnalyticsCard
                label="Customer Revenue"
                value={formatCurrency(
                  summary.revenue,
                )}
                icon={
                  <Wallet size={15} />
                }
                money
              />
            </div>

            <CustomerSegments
              segments={
                analytics.customerSegments
              }
            />

            <CustomerOpportunity
              repeatRate={
                metrics.repeatRate
              }
              repeatCustomers={
                summary.repeatCustomers
              }
              uniqueCustomers={
                summary.uniqueCustomers
              }
            />
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="px-4 sm:px-5 py-3 border-t border-slate-100 bg-slate-50/60">
        <div className="flex items-start gap-2">
          <Info
            size={12}
            className="text-slate-400 mt-0.5 shrink-0"
          />

          <p className="text-[9px] text-slate-400 leading-relaxed">
            Analytics become more useful as actual
            menu views, cart events, orders, customer
            records and revenue are captured. A
            high-conversion item is not automatically
            the most profitable item; combine these
            metrics with your Menu Profit Panel.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   HEADER
============================================================ */

function AnalyticsHeader({
  period,
  setPeriod,
  onRefresh,
  periodLabel = "Last 7 days",
}) {
  return (
    <div className="px-4 sm:px-5 py-4 bg-slate-950 text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center">
              <BarChart3 size={17} />
            </div>

            <div>
              <h2 className="text-sm font-bold">
                Menu Analytics
              </h2>

              <p className="text-[10px] text-slate-300 mt-0.5">
                Understand how customers interact
                with your menu and what drives sales.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(event) =>
              setPeriod(
                event.target.value,
              )
            }
            className="h-9 px-3 rounded-lg bg-white/10 border border-white/10 text-white text-[10px] font-semibold outline-none"
          >
            <option
              value="7d"
              className="text-slate-900"
            >
              Last 7 days
            </option>

            <option
              value="30d"
              className="text-slate-900"
            >
              Last 30 days
            </option>

            <option
              value="90d"
              className="text-slate-900"
            >
              Last 90 days
            </option>

            <option
              value="all"
              className="text-slate-900"
            >
              All time
            </option>
          </select>

          {typeof onRefresh ===
            "function" && (
            <button
              type="button"
              onClick={onRefresh}
              className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 hover:bg-white/15 flex items-center justify-center transition"
              title="Refresh analytics"
            >
              <RefreshCw
                size={14}
              />
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 text-[9px] text-slate-400">
        Showing{" "}
        <span className="text-slate-200 font-semibold">
          {periodLabel}
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   SECTION TAB
============================================================ */

function SectionTab({
  active,
  onClick,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 px-3.5 py-2 rounded-lg text-[10px] font-bold transition ${
        active
          ? "bg-slate-900 text-white"
          : "bg-slate-100 text-slate-500 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}

/* ============================================================
   ANALYTICS CARD
============================================================ */

function AnalyticsCard({
  label,
  value,
  change,
  icon,
  money = false,
}) {
  const hasChange =
    typeof change === "number";

  const positive =
    hasChange && change >= 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center">
          {icon}
        </div>

        <p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">
          {label}
        </p>
      </div>

      <p
        className={`mt-2 text-base font-extrabold ${
          money
            ? "text-slate-900"
            : "text-slate-900"
        }`}
      >
        {value}
      </p>

      {hasChange && (
        <div
          className={`mt-1 inline-flex items-center gap-1 text-[8px] font-bold ${
            positive
              ? "text-emerald-600"
              : "text-red-600"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={10} />
          ) : (
            <ArrowDownRight
              size={10}
            />
          )}

          {Math.abs(change).toFixed(
            1,
          )}
          %
        </div>
      )}
    </div>
  );
}

/* ============================================================
   SMALL KPI
============================================================ */

function SmallKpi({
  label,
  value,
  icon,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center gap-2 text-slate-400">
        {icon}

        <span className="text-[8px] uppercase tracking-wider font-bold">
          {label}
        </span>
      </div>

      <p className="text-xs font-extrabold text-slate-800 mt-1.5">
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   FUNNEL
============================================================ */

function Funnel({
  data,
}) {
  const steps = [
    {
      label: "Menu Visitors",
      value: toNumber(
        data.menuVisitors,
      ),
      color:
        "bg-slate-900",
    },
    {
      label: "Item Viewers",
      value: toNumber(
        data.itemViewers,
      ),
      color:
        "bg-slate-700",
    },
    {
      label: "Added to Cart",
      value: toNumber(
        data.cartUsers,
      ),
      color:
        "bg-slate-600",
    },
    {
      label: "Checkout",
      value: toNumber(
        data.checkoutUsers,
      ),
      color:
        "bg-blue-600",
    },
    {
      label: "Completed Orders",
      value: toNumber(
        data.completedOrders,
      ),
      color:
        "bg-emerald-600",
    },
  ];

  const maximum =
    steps[0]?.value || 1;

  return (
    <div className="space-y-3">
      {steps.map(
        (step, index) => {
          const previous =
            index > 0
              ? steps[index - 1]
                  .value
              : step.value;

          const conversion =
            previous > 0
              ? (step.value /
                  previous) *
                100
              : 0;

          const width = clamp(
            (step.value /
              maximum) *
              100,
            4,
            100,
          );

          return (
            <div
              key={step.label}
            >
              <div className="flex items-center justify-between gap-3 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-5 h-5 rounded-md bg-slate-100 flex items-center justify-center text-[8px] font-extrabold text-slate-500">
                    {index + 1}
                  </span>

                  <span className="text-[10px] font-bold text-slate-700 truncate">
                    {step.label}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {index > 0 && (
                    <span className="text-[8px] font-semibold text-slate-400">
                      {conversion.toFixed(
                        1,
                      )}
                      %
                    </span>
                  )}

                  <span className="text-[10px] font-extrabold text-slate-900">
                    {formatNumber(
                      step.value,
                    )}
                  </span>
                </div>
              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden ml-7">
                <div
                  className={`h-full rounded-full ${step.color}`}
                  style={{
                    width: `${width}%`,
                  }}
                />
              </div>
            </div>
          );
        },
      )}
    </div>
  );
}

/* ============================================================
   FUNNEL METRIC
============================================================ */

function FunnelMetric({
  label,
  value,
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="text-[8px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-sm font-extrabold text-slate-900 mt-1">
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   TREND CHART
============================================================ */

function TrendChart({
  data = [],
}) {
  const maximumRevenue =
    Math.max(
      ...data.map((item) =>
        toNumber(
          item.revenue,
        ),
      ),
      1,
    );

  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center">
            <TrendingUp size={14} />
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-900">
              Revenue Trend
            </h3>

            <p className="text-[9px] text-slate-400 mt-0.5">
              Daily revenue and ordering activity.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {data.length === 0 ? (
          <EmptyAnalytics />
        ) : (
          <>
            <div className="h-48 flex items-end gap-2">
              {data.map(
                (item, index) => {
                  const revenue =
                    toNumber(
                      item.revenue,
                    );

                  const height =
                    clamp(
                      (revenue /
                        maximumRevenue) *
                        100,
                      5,
                      100,
                    );

                  return (
                    <div
                      key={`${item.date}-${index}`}
                      className="flex-1 h-full flex flex-col justify-end items-center gap-2"
                    >
                      <div className="w-full flex-1 flex items-end justify-center">
                        <div
                          className="w-full max-w-[48px] rounded-t-md bg-slate-900 transition-all hover:bg-blue-600"
                          style={{
                            height: `${height}%`,
                          }}
                          title={`${item.date}: ${formatCurrency(
                            revenue,
                          )}`}
                        />
                      </div>

                      <span className="text-[8px] text-slate-400 whitespace-nowrap">
                        {item.date}
                      </span>
                    </div>
                  );
                },
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2">
              <MiniTrendMetric
                label="Total Views"
                value={formatNumber(
                  data.reduce(
                    (
                      total,
                      item,
                    ) =>
                      total +
                      toNumber(
                        item.views,
                      ),
                    0,
                  ),
                )}
              />

              <MiniTrendMetric
                label="Cart Adds"
                value={formatNumber(
                  data.reduce(
                    (
                      total,
                      item,
                    ) =>
                      total +
                      toNumber(
                        item.carts,
                      ),
                    0,
                  ),
                )}
              />

              <MiniTrendMetric
                label="Orders"
                value={formatNumber(
                  data.reduce(
                    (
                      total,
                      item,
                    ) =>
                      total +
                      toNumber(
                        item.orders,
                      ),
                    0,
                  ),
                )}
              />

              <MiniTrendMetric
                label="Revenue"
                value={formatCurrency(
                  data.reduce(
                    (
                      total,
                      item,
                    ) =>
                      total +
                      toNumber(
                        item.revenue,
                      ),
                    0,
                  ),
                )}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   MINI TREND METRIC
============================================================ */

function MiniTrendMetric({
  label,
  value,
}) {
  return (
    <div>
      <p className="text-[8px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-xs font-bold text-slate-800 mt-1">
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   INSIGHTS PANEL
============================================================ */

function InsightsPanel({
  insights = [],
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
            <Sparkles size={15} />
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-900">
              Business Insights
            </h3>

            <p className="text-[9px] text-slate-400 mt-0.5">
              Turn your menu data into actions.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {insights.length === 0 ? (
          <EmptyAnalytics
            text="More data is needed to generate useful business insights."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {insights.map(
              (insight, index) => (
                <InsightRow
                  key={`${insight.title}-${index}`}
                  insight={
                    insight
                  }
                />
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   INSIGHT ROW
============================================================ */

function InsightRow({
  insight,
}) {
  const styles = {
    positive: {
      box: "bg-emerald-50 border-emerald-200",
      icon: "bg-white text-emerald-600 border-emerald-100",
      title: "text-emerald-900",
      text: "text-emerald-700",
    },

    warning: {
      box: "bg-amber-50 border-amber-200",
      icon: "bg-white text-amber-600 border-amber-100",
      title: "text-amber-900",
      text: "text-amber-700",
    },

    opportunity: {
      box: "bg-blue-50 border-blue-200",
      icon: "bg-white text-blue-600 border-blue-100",
      title: "text-blue-900",
      text: "text-blue-700",
    },
  };

  const style =
    styles[insight.type] ||
    styles.opportunity;

  return (
    <div
      className={`rounded-xl border p-3 ${style.box}`}
    >
      <div className="flex items-start gap-2.5">
        <div
          className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${style.icon}`}
        >
          {insight.type ===
          "positive" ? (
            <CheckCircle2 size={13} />
          ) : insight.type ===
            "warning" ? (
            <AlertCircle size={13} />
          ) : (
            <Sparkles size={13} />
          )}
        </div>

        <div>
          <p
            className={`text-[10px] font-bold ${style.title}`}
          >
            {insight.title}
          </p>

          <p
            className={`text-[9px] mt-1 leading-relaxed ${style.text}`}
          >
            {insight.description}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TOP ITEMS
============================================================ */

function TopItems({
  products = [],
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-900">
          Top Products
        </h3>

        <p className="text-[9px] text-slate-400 mt-0.5">
          Products generating strong menu activity.
        </p>
      </div>

      <div className="p-3 space-y-2">
        {products
          .slice(0, 5)
          .map((product, index) => (
            <ProductMiniRow
              key={
                product.id ??
                index
              }
              product={
                product
              }
              index={
                index
              }
            />
          ))}
      </div>
    </section>
  );
}

/* ============================================================
   PRODUCT MINI ROW
============================================================ */

function ProductMiniRow({
  product,
  index,
}) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
      <div className="w-6 h-6 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[9px] font-extrabold text-slate-500">
        {index + 1}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-slate-800 truncate">
          {product.name}
        </p>

        <p className="text-[8px] text-slate-400 mt-0.5">
          {formatNumber(
            product.orders,
          )}{" "}
          orders
        </p>
      </div>

      <div className="text-right shrink-0">
        <p className="text-[10px] font-bold text-slate-800">
          {formatCurrency(
            product.revenue,
          )}
        </p>

        <p className="text-[8px] text-emerald-600 font-bold">
          {formatPercentage(
            product.conversionRate,
          )}
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   TRAFFIC SOURCES
============================================================ */

function TrafficSources({
  sources = [],
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-900">
          Where Customers Come From
        </h3>

        <p className="text-[9px] text-slate-400 mt-0.5">
          Compare traffic sources and their order output.
        </p>
      </div>

      <div className="p-3 space-y-2">
        {sources.map(
          (source, index) => {
            const conversion =
              source.visitors >
              0
                ? (source.orders /
                    source.visitors) *
                  100
                : 0;

            return (
              <div
                key={
                  source.name ??
                  index
                }
                className="p-2.5 rounded-lg bg-slate-50 border border-slate-100"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-bold text-slate-800">
                    {source.name}
                  </p>

                  <p className="text-[10px] font-bold text-slate-900">
                    {formatCurrency(
                      source.revenue,
                    )}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-1">
                  <p className="text-[8px] text-slate-400">
                    {formatNumber(
                      source.visitors,
                    )}{" "}
                    visitors ·{" "}
                    {formatNumber(
                      source.orders,
                    )}{" "}
                    orders
                  </p>

                  <p className="text-[8px] font-bold text-blue-600">
                    {conversion.toFixed(
                      1,
                    )}
                    %
                  </p>
                </div>
              </div>
            );
          },
        )}
      </div>
    </section>
  );
}

/* ============================================================
   PRODUCT PERFORMANCE TABLE
============================================================ */

function ProductPerformanceTable({
  title,
  description,
  products = [],
  positive = false,
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-900">
          {title}
        </h3>

        <p className="text-[9px] text-slate-400 mt-0.5">
          {description}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Product
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Views
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Orders
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Conversion
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Revenue
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Margin
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map(
              (product, index) => (
                <tr
                  key={
                    product.id ??
                    index
                  }
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-[10px] font-bold text-slate-800">
                        {product.name}
                      </p>

                      <p className="text-[8px] text-slate-400 mt-0.5">
                        {
                          product.category
                        }
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-right text-[10px] font-semibold text-slate-700">
                    {formatNumber(
                      product.views,
                    )}
                  </td>

                  <td className="px-4 py-3 text-right text-[10px] font-semibold text-slate-700">
                    {formatNumber(
                      product.orders,
                    )}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <span
                      className={`text-[9px] font-bold ${
                        product.conversionRate >=
                        10
                          ? "text-emerald-600"
                          : product.conversionRate >=
                              5
                            ? "text-amber-600"
                            : "text-red-600"
                      }`}
                    >
                      {formatPercentage(
                        product.conversionRate,
                      )}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right text-[10px] font-bold text-slate-800">
                    {formatCurrency(
                      product.revenue,
                    )}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <span
                      className={`text-[9px] font-bold ${
                        product.marginPercentage >=
                        50
                          ? "text-emerald-600"
                          : product.marginPercentage >=
                              30
                            ? "text-amber-600"
                            : "text-red-600"
                      }`}
                    >
                      {formatPercentage(
                        product.marginPercentage,
                      )}
                    </span>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ============================================================
   CATEGORY PERFORMANCE
============================================================ */

function CategoryPerformance({
  categories = [],
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-900">
          Category Performance
        </h3>

        <p className="text-[9px] text-slate-400 mt-0.5">
          See which menu sections attract customers and orders.
        </p>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {categories.map(
          (category) => (
            <div
              key={
                category.id ??
                category.name
              }
              className="rounded-xl border border-slate-200 p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold text-slate-800">
                  {category.name}
                </p>

                <p className="text-[10px] font-bold text-slate-900">
                  {formatCurrency(
                    category.revenue,
                  )}
                </p>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2">
                <MiniValue
                  label="Views"
                  value={formatNumber(
                    category.views,
                  )}
                />

                <MiniValue
                  label="Orders"
                  value={formatNumber(
                    category.orders,
                  )}
                />

                <MiniValue
                  label="Conv."
                  value={formatPercentage(
                    category.conversionRate,
                  )}
                />
              </div>
            </div>
          ),
        )}
      </div>
    </section>
  );
}

/* ============================================================
   UPSELL PERFORMANCE
============================================================ */

function UpsellPerformance({
  upsells = [],
}) {
  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-900">
          Upsell Performance
        </h3>

        <p className="text-[9px] text-slate-400 mt-0.5">
          Which extras are actually being purchased?
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Add-on
              </th>

              <th className="text-left px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Parent Item
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Views
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Adds
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Conversion
              </th>

              <th className="text-right px-4 py-2 text-[8px] uppercase tracking-wider font-bold text-slate-400">
                Revenue
              </th>
            </tr>
          </thead>

          <tbody>
            {upsells.map(
              (upsell, index) => (
                <tr
                  key={
                    upsell.id ??
                    index
                  }
                  className="border-b border-slate-100 last:border-0"
                >
                  <td className="px-4 py-3 text-[10px] font-bold text-slate-800">
                    {upsell.name}
                  </td>

                  <td className="px-4 py-3 text-[9px] text-slate-500">
                    {
                      upsell.parentItem
                    }
                  </td>

                  <td className="px-4 py-3 text-right text-[10px] text-slate-700">
                    {formatNumber(
                      upsell.views,
                    )}
                  </td>

                  <td className="px-4 py-3 text-right text-[10px] text-slate-700">
                    {formatNumber(
                      upsell.adds,
                    )}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <span
                      className={`text-[9px] font-bold ${
                        upsell.conversionRate >=
                        15
                          ? "text-emerald-600"
                          : upsell.conversionRate >=
                              8
                            ? "text-amber-600"
                            : "text-red-600"
                      }`}
                    >
                      {formatPercentage(
                        upsell.conversionRate,
                      )}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right text-[10px] font-bold text-slate-800">
                    {formatCurrency(
                      upsell.revenue,
                    )}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ============================================================
   UPSELL OPPORTUNITY
============================================================ */

function UpsellOpportunity({
  upsells = [],
}) {
  const opportunity =
    [...upsells].sort(
      (a, b) =>
        toNumber(
          a.views,
        ) -
        toNumber(
          a.orders,
        ) -
        (toNumber(
          b.views,
        ) -
          toNumber(
            b.orders,
          )),
    )[0];

  if (!opportunity) {
    return null;
  }

  const gap =
    opportunity.views >
    0
      ? ((opportunity.views -
          opportunity.orders) /
          opportunity.views) *
        100
      : 0;

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-white border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
          <Sparkles size={15} />
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-wider font-bold text-blue-600">
            Upsell opportunity
          </p>

          <h3 className="text-xs font-bold text-blue-950 mt-1">
            Review{" "}
            {opportunity.name}
          </h3>

          <p className="text-[9px] text-blue-800 mt-1 leading-relaxed">
            This add-on has{" "}
            <strong>
              {formatNumber(
                opportunity.views,
              )}{" "}
              views
            </strong>{" "}
            and{" "}
            <strong>
              {formatNumber(
                opportunity.orders,
              )}{" "}
              purchases
            </strong>
            . Consider testing its placement,
            price, wording or relevance.
          </p>

          <p className="text-[9px] text-blue-700 mt-2">
            Unconverted view share:{" "}
            <strong>
              {gap.toFixed(1)}%
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CUSTOMER SEGMENTS
============================================================ */

function CustomerSegments({
  segments = [],
}) {
  const totalCustomers =
    segments.reduce(
      (total, segment) =>
        total +
        toNumber(
          segment.customers,
        ),
      0,
    );

  return (
    <section className="rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold text-slate-900">
          Customer Segments
        </h3>

        <p className="text-[9px] text-slate-400 mt-0.5">
          Understand new versus returning customers.
        </p>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {segments.map(
          (segment, index) => {
            const share =
              totalCustomers >
              0
                ? (toNumber(
                    segment.customers,
                  ) /
                    totalCustomers) *
                  100
                : 0;

            return (
              <div
                key={
                  segment.name ??
                  index
                }
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold text-slate-800">
                      {
                        segment.name
                      }
                    </p>

                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {
                        segment.orders
                      }{" "}
                      orders
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-extrabold text-slate-900">
                      {formatCurrency(
                        segment.revenue,
                      )}
                    </p>

                    <p className="text-[8px] font-bold text-blue-600 mt-0.5">
                      {share.toFixed(
                        1,
                      )}
                      %
                    </p>
                  </div>
                </div>

                <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-900 rounded-full"
                    style={{
                      width: `${clamp(
                        share,
                        2,
                        100,
                      )}%`,
                    }}
                  />
                </div>
              </div>
            );
          },
        )}
      </div>
    </section>
  );
}

/* ============================================================
   CUSTOMER OPPORTUNITY
============================================================ */

function CustomerOpportunity({
  repeatRate,
  repeatCustomers,
  uniqueCustomers,
}) {
  const remaining =
    Math.max(
      0,
      uniqueCustomers -
        repeatCustomers,
    );

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-white border border-blue-100 text-blue-600 flex items-center justify-center">
          <Users size={15} />
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-wider font-bold text-blue-600">
            Customer retention opportunity
          </p>

          <h3 className="text-xs font-bold text-blue-950 mt-1">
            {remaining.toLocaleString(
              "en-IN",
            )}{" "}
            customers are not currently repeat
            customers
          </h3>

          <p className="text-[9px] text-blue-800 mt-1 leading-relaxed">
            Current repeat-customer rate is{" "}
            <strong>
              {repeatRate.toFixed(
                1,
              )}
              %
            </strong>
            . A useful next step is connecting
            your menu orders with loyalty,
            WhatsApp opt-ins and repeat-visit
            campaigns.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MINI VALUE
============================================================ */

function MiniValue({
  label,
  value,
}) {
  return (
    <div className="rounded-lg bg-slate-50 p-2">
      <p className="text-[7px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-[10px] font-bold text-slate-800 mt-0.5">
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   EMPTY ANALYTICS
============================================================ */

function EmptyAnalytics({
  text = "No analytics data is available yet.",
}) {
  return (
    <div className="py-8 text-center">
      <BarChart3
        size={20}
        className="mx-auto text-slate-300"
      />

      <p className="text-[10px] text-slate-400 mt-2">
        {text}
      </p>
    </div>
  );
}

/* ============================================================
   NORMALIZE DATA
============================================================ */

function normalizeAnalytics(
  data,
) {
  const source = data || {};

  return {
    summary: {
      ...EMPTY_ANALYTICS.summary,
      ...(source.summary || {}),
    },

    funnel: {
      ...EMPTY_ANALYTICS.funnel,
      ...(source.funnel || {}),
    },

    daily: Array.isArray(
      source.daily,
    )
      ? source.daily
      : [],

    topItems: Array.isArray(
      source.topItems,
    )
      ? source.topItems
      : [],

    lowPerformingItems:
      Array.isArray(
        source.lowPerformingItems,
      )
        ? source.lowPerformingItems
        : [],

    upsells: Array.isArray(
      source.upsells,
    )
      ? source.upsells
      : [],

    categories: Array.isArray(
      source.categories,
    )
      ? source.categories
      : [],

    trafficSources:
      Array.isArray(
        source.trafficSources,
      )
        ? source.trafficSources
        : [],

    customerSegments:
      Array.isArray(
        source.customerSegments,
      )
        ? source.customerSegments
        : [],
  };
}