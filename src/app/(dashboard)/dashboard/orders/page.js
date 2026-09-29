"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  Hash,
  Loader2,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Utensils,
  UtensilsCrossed,
  User,
  X,
  XCircle,
} from "lucide-react";

/* ============================================================
   CONSTANTS
============================================================ */

const POLL_INTERVAL = 3000;

const FILTERS = [
  {
    value: "all",
    label: "All",
  },
  {
    value: "pending",
    label: "New",
  },
  {
    value: "accepted",
    label: "Accepted",
  },
  {
    value: "preparing",
    label: "Preparing",
  },
  {
    value: "ready",
    label: "Ready",
  },
  {
    value: "completed",
    label: "Completed",
  },
];

/* ============================================================
   HELPERS
============================================================ */

function formatCurrency(value) {
  const amount = Number(value ?? 0);

  return `₹${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function formatDateTime(value) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function formatTime(value) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function normalizeStatus(value) {
  return String(value || "pending")
    .trim()
    .toLowerCase();
}

function normalizeOrderType(value) {
  return String(value || "dine_in")
    .trim()
    .toLowerCase();
}

function getOrderTypeLabel(value) {
  const type = normalizeOrderType(value);

  switch (type) {
    case "takeaway":
      return "Takeaway";

    case "delivery":
      return "Delivery";

    case "dine_in":
    default:
      return "Dine In";
  }
}

function getStatusLabel(status) {
  switch (normalizeStatus(status)) {
    case "pending":
      return "New";

    case "accepted":
      return "Accepted";

    case "preparing":
      return "Preparing";

    case "ready":
      return "Ready";

    case "completed":
      return "Completed";

    case "cancelled":
      return "Cancelled";

    default:
      return String(status || "Pending")
        .replaceAll("_", " ")
        .replace(/\b\w/g, (char) =>
          char.toUpperCase(),
        );
  }
}

function getStatusClasses(status) {
  switch (normalizeStatus(status)) {
    case "pending":
      return {
        badge:
          "border-amber-200 bg-amber-50 text-amber-700",
        dot: "bg-amber-500",
        soft: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
      };

    case "accepted":
      return {
        badge:
          "border-blue-200 bg-blue-50 text-blue-700",
        dot: "bg-blue-500",
        soft: "bg-blue-50",
        text: "text-blue-700",
        border: "border-blue-200",
      };

    case "preparing":
      return {
        badge:
          "border-violet-200 bg-violet-50 text-violet-700",
        dot: "bg-violet-500",
        soft: "bg-violet-50",
        text: "text-violet-700",
        border: "border-violet-200",
      };

    case "ready":
      return {
        badge:
          "border-emerald-200 bg-emerald-50 text-emerald-700",
        dot: "bg-emerald-500",
        soft: "bg-emerald-50",
        text: "text-emerald-700",
        border: "border-emerald-200",
      };

    case "completed":
      return {
        badge:
          "border-slate-200 bg-slate-100 text-slate-700",
        dot: "bg-slate-500",
        soft: "bg-slate-50",
        text: "text-slate-700",
        border: "border-slate-200",
      };

    case "cancelled":
      return {
        badge:
          "border-red-200 bg-red-50 text-red-700",
        dot: "bg-red-500",
        soft: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
      };

    default:
      return {
        badge:
          "border-slate-200 bg-slate-50 text-slate-600",
        dot: "bg-slate-400",
        soft: "bg-slate-50",
        text: "text-slate-600",
        border: "border-slate-200",
      };
  }
}

function getStatusIcon(status, size = 14) {
  switch (normalizeStatus(status)) {
    case "pending":
      return <Clock3 size={size} />;

    case "accepted":
      return (
        <CheckCircle2 size={size} />
      );

    case "preparing":
      return (
        <UtensilsCrossed size={size} />
      );

    case "ready":
      return (
        <PackageCheck size={size} />
      );

    case "completed":
      return (
        <CheckCircle2 size={size} />
      );

    case "cancelled":
      return <XCircle size={size} />;

    default:
      return <Clock3 size={size} />;
  }
}

function getOrderTypeIcon(orderType) {
  switch (
    normalizeOrderType(orderType)
  ) {
    case "takeaway":
      return <ShoppingBag size={14} />;

    case "delivery":
      return <MapPin size={14} />;

    case "dine_in":
    default:
      return <Utensils size={14} />;
  }
}

function getNextAction(status) {
  switch (normalizeStatus(status)) {
    case "pending":
      return {
        value: "accepted",
        label: "Accept Order",
        icon: <CheckCircle2 size={17} />,
        className:
          "border-blue-600 bg-blue-600 text-white hover:bg-blue-700",
      };

    case "accepted":
      return {
        value: "preparing",
        label: "Start Preparing",
        icon: <UtensilsCrossed size={17} />,
        className:
          "border-violet-600 bg-violet-600 text-white hover:bg-violet-700",
      };

    case "preparing":
      return {
        value: "ready",
        label: "Mark Ready",
        icon: <PackageCheck size={17} />,
        className:
          "border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700",
      };

    case "ready":
      return {
        value: "completed",
        label: "Complete Order",
        icon: <CheckCircle2 size={17} />,
        className:
          "border-slate-900 bg-slate-900 text-white hover:bg-slate-800",
      };

    default:
      return null;
  }
}

function getCancelAvailable(status) {
  const normalized = normalizeStatus(
    status,
  );

  return (
    normalized === "pending" ||
    normalized === "accepted" ||
    normalized === "preparing"
  );
}

function extractAddress(order) {
  if (order?.customerAddress) {
    return String(
      order.customerAddress,
    ).trim();
  }

  const notes = String(
    order?.notes || "",
  );

  const match = notes.match(
    /Address:\s*([\s\S]*?)(?:\n|$)/i,
  );

  return match?.[1]?.trim() || "";
}

function getSearchableText(order) {
  const items = Array.isArray(
    order?.items,
  )
    ? order.items
    : [];

  return [
    order?.orderNumber,
    order?.customerName,
    order?.customerPhone,
    order?.customerAddress,
    order?.notes,
    order?.orderType,
    order?.tableNumber,
    ...items.map(
      (item) =>
        item?.productName ||
        item?.itemName ||
        "",
    ),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

/* ============================================================
   PAGE
============================================================ */

export default function OrdersPage() {
  const [orders, setOrders] = useState(
    [],
  );

  const [business, setBusiness] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [lastSync, setLastSync] =
    useState(null);

  const [
    actionLoading,
    setActionLoading,
  ] = useState(null);

  const [activeFilter, setActiveFilter] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false);

  const previousIdsRef =
    useRef(new Set());

  const firstLoadRef =
    useRef(true);

  /* ==========================================================
     LOAD ORDERS
  ========================================================== */

  const loadOrders = useCallback(
    async (silent = false) => {
      try {
        if (!silent) {
          setLoading(true);
        } else {
          setRefreshing(true);
        }

        const response =
          await fetch(
            `/api/orders?_=${Date.now()}`,
            {
              method: "GET",
              cache: "no-store",
              headers: {
                "Cache-Control":
                  "no-cache, no-store, must-revalidate",
                Pragma: "no-cache",
              },
            },
          );

        const data =
          await response
            .json()
            .catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Failed to load orders.",
          );
        }

        const nextOrders =
          Array.isArray(
            data?.orders,
          )
            ? data.orders
            : [];

        setOrders(
          nextOrders,
        );

        setBusiness(
          data?.business ||
            null,
        );

        setError("");

        setLastSync(
          new Date(),
        );

        /* ----------------------------------------------
           Detect new orders
        ---------------------------------------------- */

        const nextIds =
          new Set(
            nextOrders.map(
              (order) =>
                String(order.id),
            ),
          );

        if (
          !firstLoadRef.current
        ) {
          const previousIds =
            previousIdsRef.current;

          const hasNew =
            nextOrders.some(
              (order) =>
                !previousIds.has(
                  String(
                    order.id,
                  ),
                ),
            );

          if (hasNew) {
            try {
              if (
                "Notification" in
                window
              ) {
                if (
                  Notification.permission ===
                  "granted"
                ) {
                  new Notification(
                    "New Order Received",
                    {
                      body:
                        "A new Digital Menu order has arrived.",
                    },
                  );
                }
              }
            } catch {}
          }
        }

        previousIdsRef.current =
          nextIds;

        firstLoadRef.current =
          false;
      } catch (err) {
        console.error(
          "LOAD_ORDERS_ERROR:",
          err,
        );

        setError(
          err?.message ||
            "Failed to load orders.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [],
  );

  /* ==========================================================
     INITIAL LOAD + LIVE SYNC
  ========================================================== */

  useEffect(() => {
    loadOrders(false);

    const interval =
      setInterval(() => {
        if (
          document.visibilityState ===
          "visible"
        ) {
          loadOrders(true);
        }
      }, POLL_INTERVAL);

    return () => {
      clearInterval(interval);
    };
  }, [loadOrders]);

  /* ==========================================================
     PAGE TITLE
  ========================================================== */

  const pendingCount =
    useMemo(
      () =>
        orders.filter(
          (order) =>
            normalizeStatus(
              order.status,
            ) === "pending",
        ).length,
      [orders],
    );

  useEffect(() => {
    document.title =
      pendingCount > 0
        ? `(${pendingCount}) New Orders`
        : "Orders";
  }, [pendingCount]);

  /* ==========================================================
     REQUEST NOTIFICATION PERMISSION
  ========================================================== */

  useEffect(() => {
    try {
      if (
        "Notification" in
        window &&
        Notification.permission ===
          "default"
      ) {
        Notification.requestPermission().catch(
          () => {},
        );
      }
    } catch {}
  }, []);

  /* ==========================================================
     ACTION HANDLER
  ========================================================== */

  async function handleOrderAction(
    order,
    nextStatus,
  ) {
    const orderId = Number(
      order?.id,
    );

    if (
      !Number.isSafeInteger(
        orderId,
      ) ||
      orderId <= 0
    ) {
      return;
    }

    const normalizedNext =
      normalizeStatus(
        nextStatus,
      );

    const actionKey = `${orderId}-${normalizedNext}`;

    try {
      setActionLoading(
        actionKey,
      );

      setError("");

      /* ==============================================
         CANCEL / DELETE
      ============================================== */

      if (
        normalizedNext ===
        "cancelled"
      ) {
        const confirmed =
          window.confirm(
            `Cancel ${order.orderNumber || "this order"}?\n\nThe order and its items will be permanently deleted from the database.`,
          );

        if (!confirmed) {
          return;
        }

        const response =
          await fetch(
            `/api/orders?id=${encodeURIComponent(
              orderId,
            )}`,
            {
              method: "DELETE",
              cache: "no-store",
            },
          );

        const data =
          await response
            .json()
            .catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Failed to cancel order.",
          );
        }

        setOrders(
          (current) =>
            current.filter(
              (item) =>
                Number(
                  item.id,
                ) !== orderId,
            ),
        );

        return;
      }

      /* ==============================================
         UPDATE STATUS
      ============================================== */

      const response =
        await fetch(
          "/api/orders",
          {
            method: "PATCH",
            headers: {
              "Content-Type":
                "application/json",
            },
            cache: "no-store",
            body: JSON.stringify({
              orderId,
              status:
                normalizedNext,
            }),
          },
        );

      const data =
        await response
          .json()
          .catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to update order.",
        );
      }

      setOrders(
        (current) =>
          current.map(
            (item) =>
              Number(
                item.id,
              ) === orderId
                ? {
                    ...item,
                    status:
                      normalizedNext,
                    updatedAt:
                      data?.order
                        ?.updatedAt ||
                      new Date().toISOString(),
                  }
                : item,
          ),
      );

      await loadOrders(
        true,
      );
    } catch (err) {
      console.error(
        "ORDER_ACTION_ERROR:",
        err,
      );

      setError(
        err?.message ||
          "Failed to update order.",
      );
    } finally {
      setActionLoading(
        null,
      );
    }
  }

  /* ==========================================================
     STATS
  ========================================================== */

  const stats = useMemo(() => {
    const accepted =
      orders.filter(
        (order) =>
          normalizeStatus(
            order.status,
          ) === "accepted",
      ).length;

    const preparing =
      orders.filter(
        (order) =>
          normalizeStatus(
            order.status,
          ) === "preparing",
      ).length;

    const ready =
      orders.filter(
        (order) =>
          normalizeStatus(
            order.status,
          ) === "ready",
      ).length;

    const completed =
      orders.filter(
        (order) =>
          normalizeStatus(
            order.status,
          ) === "completed",
      ).length;

    const revenue =
      orders.reduce(
        (sum, order) => {
          const status =
            normalizeStatus(
              order.status,
            );

          if (
            status ===
              "cancelled"
          ) {
            return sum;
          }

          return (
            sum +
            Number(
              order.total ?? 0,
            )
          );
        },
        0,
      );

    return {
      total:
        orders.length,
      pending:
        pendingCount,
      accepted,
      preparing,
      ready,
      completed,
      revenue,
    };
  }, [
    orders,
    pendingCount,
  ]);

  /* ==========================================================
     FILTERED ORDERS
  ========================================================== */

  const filteredOrders =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return orders.filter(
        (order) => {
          const status =
            normalizeStatus(
              order.status,
            );

          if (
            activeFilter !==
              "all" &&
            status !==
              activeFilter
          ) {
            return false;
          }

          if (!query) {
            return true;
          }

          return getSearchableText(
            order,
          ).includes(query);
        },
      );
    }, [
      orders,
      activeFilter,
      search,
    ]);

  /* ==========================================================
     COUNTS BY FILTER
  ========================================================== */

  const filterCounts =
    useMemo(() => {
      const counts = {
        all: orders.length,
        pending: 0,
        accepted: 0,
        preparing: 0,
        ready: 0,
        completed: 0,
      };

      for (const order of orders) {
        const status =
          normalizeStatus(
            order.status,
          );

        if (
          Object.prototype.hasOwnProperty.call(
            counts,
            status,
          )
        ) {
          counts[status] +=
            1;
        }
      }

      return counts;
    }, [orders]);

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <main className="min-h-screen bg-slate-50 pb-24 lg:pb-8">

      <div className="mx-auto w-full max-w-7xl px-3 py-3 sm:px-5 sm:py-5 lg:px-8">

        {/* ====================================================
            HEADER
        ==================================================== */}

        <header className="sticky top-0 z-30 -mx-3 mb-3 border-b border-slate-200 bg-slate-50/95 px-3 pb-3 pt-1 backdrop-blur sm:-mx-5 sm:px-5 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pb-0">

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:rounded-3xl sm:p-5">

            <div className="flex items-center justify-between gap-3">

              <div className="flex min-w-0 items-center gap-3">

                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 sm:h-13 sm:w-13">
                  {business?.logoUrl ? (
                    <img
                      src={
                        business.logoUrl
                      }
                      alt={
                        business.businessName ||
                        "Business"
                      }
                      className="h-full w-full object-contain p-1.5"
                    />
                  ) : (
                    <ShoppingBag
                      size={21}
                      className="text-slate-400"
                    />
                  )}

                  {pendingCount >
                    0 && (
                    <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-red-500" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="truncate text-lg font-black tracking-tight text-slate-900 sm:text-2xl">
                      Orders
                    </h1>

                    {pendingCount >
                      0 && (
                      <span className="hidden rounded-full bg-red-50 px-2 py-1 text-[9px] font-black text-red-600 sm:inline-flex">
                        {pendingCount} NEW
                      </span>
                    )}
                  </div>

                  <p className="truncate text-[11px] font-medium text-slate-500 sm:text-sm">
                    {business?.businessName ||
                      "Your Business"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">

                <div className="hidden items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10px] font-black text-emerald-700 sm:inline-flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Live
                </div>

                <button
                  type="button"
                  onClick={() =>
                    loadOrders(
                      true,
                    )
                  }
                  disabled={
                    refreshing
                  }
                  aria-label="Refresh orders"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 active:scale-95 disabled:opacity-50 sm:h-auto sm:w-auto sm:px-3 sm:py-2"
                >
                  {refreshing ? (
                    <Loader2
                      size={16}
                      className="animate-spin"
                    />
                  ) : (
                    <RefreshCw
                      size={16}
                    />
                  )}

                  <span className="ml-2 hidden text-[11px] font-black sm:inline">
                    Refresh
                  </span>
                </button>
              </div>
            </div>

            {/* LIVE STATUS */}

            <div className="mt-3 flex items-center justify-between gap-3">

              <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>

                Live sync every 3 seconds
              </div>

              {lastSync && (
                <span className="text-[10px] font-semibold text-slate-400">
                  Synced{" "}
                  {formatTime(
                    lastSync,
                  )}
                </span>
              )}
            </div>

            {/* SEARCH */}

            <div className="mt-3 flex gap-2">

              <div className="relative min-w-0 flex-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value,
                    )
                  }
                  placeholder="Search order, customer, phone..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-9 text-xs font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() =>
                      setSearch(
                        "",
                      )
                    }
                    className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X
                      size={14}
                    />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setMobileFiltersOpen(
                    (value) =>
                      !value,
                  )
                }
                className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-black text-slate-700 shadow-sm sm:hidden"
              >
                <SlidersHorizontal
                  size={15}
                />
                Filter
              </button>
            </div>

            {/* MOBILE FILTERS */}

            {mobileFiltersOpen && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                {FILTERS.map(
                  (filter) => {
                    const active =
                      activeFilter ===
                      filter.value;

                    const count =
                      filterCounts[
                        filter.value
                      ] ?? 0;

                    return (
                      <button
                        key={
                          filter.value
                        }
                        type="button"
                        onClick={() => {
                          setActiveFilter(
                            filter.value,
                          );
                          setMobileFiltersOpen(
                            false,
                          );
                        }}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-black transition ${
                          active
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <span>
                          {
                            filter.label
                          }
                        </span>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] ${
                            active
                              ? "bg-white/15 text-white"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  },
                )}
              </div>
            )}

            {/* DESKTOP FILTERS */}

            <div className="mt-3 hidden gap-2 overflow-x-auto pb-0.5 sm:flex">
              {FILTERS.map(
                (filter) => {
                  const active =
                    activeFilter ===
                    filter.value;

                  const count =
                    filterCounts[
                      filter.value
                    ] ?? 0;

                  return (
                    <button
                      key={
                        filter.value
                      }
                      type="button"
                      onClick={() =>
                        setActiveFilter(
                          filter.value,
                        )
                      }
                      className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-black transition ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {
                        filter.label
                      }

                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                          active
                            ? "bg-white/15 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </header>

        {/* ====================================================
            ERROR
        ==================================================== */}

        {error && (
          <div className="mb-3 rounded-2xl border border-red-200 bg-red-50 p-3.5 sm:p-4">
            <div className="flex items-start gap-3">

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <XCircle
                  size={17}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-black text-red-900">
                  Orders could not
                  be refreshed
                </p>

                <p className="mt-1 text-[11px] leading-5 text-red-700">
                  {error}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  loadOrders(false)
                }
                className="rounded-xl border border-red-200 bg-white px-3 py-2 text-[10px] font-black text-red-700 hover:bg-red-100"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* ====================================================
            TOP SUMMARY
        ==================================================== */}

     <section className="mb-3 space-y-2.5">

  {/* =====================================================
      TOTAL + REVENUE — PRIMARY STATS
  ===================================================== */}

  <div className="grid grid-cols-2 gap-2.5">

  

   

  </div>

  {/* =====================================================
      LIVE ORDER STATUS
  ===================================================== */}

  <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:rounded-3xl sm:p-3">

    <div className="mb-2 px-1">
      <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
        Live Order Status
      </p>
    </div>

    <div className="grid grid-cols-3 gap-2">

      {/* NEW */}
      <div className="rounded-xl border border-amber-100 bg-amber-50 p-2.5 sm:rounded-2xl sm:p-3">
        <div className="flex items-center justify-between gap-1">

          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
            <Clock3 size={15} />
          </div>

          <span className="text-xl font-black text-amber-700">
            {stats.pending}
          </span>

        </div>

        <p className="mt-2 truncate text-[9px] font-black uppercase tracking-[0.08em] text-amber-700">
          New
        </p>
      </div>

      {/* PREPARING */}
      <div className="rounded-xl border border-violet-100 bg-violet-50 p-2.5 sm:rounded-2xl sm:p-3">
        <div className="flex items-center justify-between gap-1">

          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
            <UtensilsCrossed size={15} />
          </div>

          <span className="text-xl font-black text-violet-700">
            {stats.preparing}
          </span>

        </div>

        <p className="mt-2 truncate text-[9px] font-black uppercase tracking-[0.08em] text-violet-700">
          Preparing
        </p>
      </div>

      {/* READY */}
      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-2.5 sm:rounded-2xl sm:p-3">
        <div className="flex items-center justify-between gap-1">

          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
            <PackageCheck size={15} />
          </div>

          <span className="text-xl font-black text-emerald-700">
            {stats.ready}
          </span>

        </div>

        <p className="mt-2 truncate text-[9px] font-black uppercase tracking-[0.08em] text-emerald-700">
          Ready
        </p>
      </div>

    </div>
  </div>

  {/* =====================================================
      ACCEPTED
  ===================================================== */}

  <div className="grid grid-cols-2 gap-2.5">

    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-3 shadow-sm sm:rounded-3xl sm:p-4">

      <div className="flex items-center justify-between gap-3">

        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.1em] text-blue-600">
            Accepted
          </p>

          <p className="mt-1 text-xl font-black text-blue-800 sm:text-2xl">
            {stats.accepted}
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
          <CheckCircle2 size={16} />
        </div>

      </div>
    </div>

    {/* COMPLETED */}
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-4">

      <div className="flex items-center justify-between gap-3">

        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400">
            Completed
          </p>

          <p className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
            {stats.completed}
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
          <CheckCircle2 size={16} />
        </div>

      </div>
    </div>

  </div>

</section>
        {/* ====================================================
            RESULT BAR
        ==================================================== */}

        {!loading &&
          orders.length >
            0 && (
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div>
                <p className="text-xs font-black text-slate-800">
                  {filteredOrders.length}{" "}
                  {filteredOrders.length ===
                  1
                    ? "order"
                    : "orders"}
                </p>

                {(search ||
                  activeFilter !==
                    "all") && (
                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    Filtered from{" "}
                    {
                      orders.length
                    }{" "}
                    total
                  </p>
                )}
              </div>

              {(search ||
                activeFilter !==
                  "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch(
                      "",
                    );
                    setActiveFilter(
                      "all",
                    );
                  }}
                  className="text-[10px] font-black text-slate-500 underline underline-offset-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

        {/* ====================================================
            LOADING
        ==================================================== */}

        {loading ? (
          <OrdersSkeleton />
        ) : filteredOrders.length ===
          0 ? (
          <EmptyState
            hasOrders={
              orders.length >
              0
            }
            onClear={() => {
              setSearch("");
              setActiveFilter(
                "all",
              );
            }}
          />
        ) : (
          <div className="space-y-3">
            {filteredOrders.map(
              (order) => (
                <OrderCard
                  key={
                    order.id
                  }
                  order={
                    order
                  }
                  actionLoading={
                    actionLoading
                  }
                  onAction={
                    handleOrderAction
                  }
                />
              ),
            )}
          </div>
        )}

        {/* ====================================================
            MOBILE BOTTOM STATUS BAR
        ==================================================== */}

        {!loading &&
          orders.length >
            0 && (
            <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur sm:hidden">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

                <div className="min-w-0">
                  <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                    Live Orders
                  </p>

                  <p className="mt-0.5 text-xs font-black text-slate-900">
                    {pendingCount >
                    0
                      ? `${pendingCount} new order${
                          pendingCount ===
                          1
                            ? ""
                            : "s"
                        }`
                      : "All caught up"}
                  </p>
                </div>

                <div className="flex items-center gap-2">

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[9px] font-black text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Live
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      loadOrders(
                        true,
                      )
                    }
                    disabled={
                      refreshing
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white disabled:opacity-50"
                    aria-label="Refresh"
                  >
                    {refreshing ? (
                      <Loader2
                        size={15}
                        className="animate-spin"
                      />
                    ) : (
                      <RefreshCw
                        size={15}
                      />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
      </div>
    </main>
  );
}

/* ============================================================
   MINI STAT
============================================================ */

function MiniStat({
  label,
  value,
  icon,
  tone = "slate",
}) {
  const toneClass = {
    slate:
      "bg-slate-100 text-slate-600",
    amber:
      "bg-amber-50 text-amber-600",
    blue:
      "bg-blue-50 text-blue-600",
    violet:
      "bg-violet-50 text-violet-600",
    emerald:
      "bg-emerald-50 text-emerald-600",
  }[tone];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-xl ${toneClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-2.5 truncate text-[9px] font-black uppercase tracking-[0.1em] text-slate-400">
        {label}
      </p>

      <p className="mt-0.5 truncate text-base font-black tracking-tight text-slate-900 sm:text-lg">
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   ORDER CARD
============================================================ */

function OrderCard({
  order,
  actionLoading,
  onAction,
}) {
  const status =
    normalizeStatus(
      order?.status,
    );

  const statusStyle =
    getStatusClasses(status);

  const orderType =
    normalizeOrderType(
      order?.orderType,
    );

  const orderTypeLabel =
    getOrderTypeLabel(
      orderType,
    );

  const customerName =
    order?.customerName ||
    "Customer";

  const customerPhone =
    order?.customerPhone ||
    "";

  const address =
    extractAddress(order);

  const tableNumber =
    Number.isSafeInteger(
      Number(
        order?.tableNumber,
      ),
    )
      ? Number(
          order.tableNumber,
        )
      : null;

  const subtotal =
    Number(
      order?.subtotal ?? 0,
    );

  const tax =
    Number(
      order?.tax ?? 0,
    );

  const discount =
    Number(
      order?.discount ?? 0,
    );

  const total =
    Number(
      order?.total ?? 0,
    );

  const paymentMethod =
    String(
      order?.paymentMethod ||
        "cod",
    )
      .replaceAll(
        "_",
        " ",
      )
      .toUpperCase();

  const paymentStatus =
    String(
      order?.paymentStatus ||
        "pending",
    )
      .replaceAll(
        "_",
        " ",
      );

  const items = Array.isArray(
    order?.items,
  )
    ? order.items
    : [];

  const primaryAction =
    getNextAction(status);

  const cancelAllowed =
    getCancelAvailable(
      status,
    );

  const primaryActionKey =
    primaryAction
      ? `${order.id}-${primaryAction.value}`
      : null;

  const primaryLoading =
    primaryActionKey &&
    actionLoading ===
      primaryActionKey;

  const cancelKey = `${order.id}-cancelled`;

  const cancelLoading =
    actionLoading ===
    cancelKey;

  const isNew =
    status === "pending";

  return (
    <article
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition ${
        isNew
          ? "border-amber-300 shadow-amber-100/60 ring-1 ring-amber-100"
          : "border-slate-200"
      }`}
    >
      {/* ======================================================
          ORDER HEADER
      ====================================================== */}

      <div
        className={`p-3.5 sm:p-5 ${
          isNew
            ? "bg-amber-50/30"
            : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">

          {/* ORDER NUMBER */}

          <div className="min-w-0 flex-1">

            <div className="flex flex-wrap items-center gap-1.5">

              <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-[10px] font-black text-slate-700">
                <Hash
                  size={11}
                  className="shrink-0"
                />

                <span className="truncate">
                  {order?.orderNumber ||
                    `ORD-${order?.id}`}
                </span>
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-black ${statusStyle.badge}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                />

                {getStatusLabel(
                  status,
                )}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold text-slate-400">

              <span>
                {formatDateTime(
                  order?.createdAt,
                )}
              </span>

              {isNew && (
                <span className="font-black text-amber-600">
                  New Order
                </span>
              )}
            </div>
          </div>

          {/* TOTAL */}

          <div className="shrink-0 text-right">
            <p className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
              Total
            </p>

            <p className="mt-0.5 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
              {formatCurrency(
                total,
              )}
            </p>
          </div>
        </div>

        {/* ORDER TYPE STRIP */}

        <div className="mt-3 flex flex-wrap items-center gap-2">

          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-black text-slate-600">
            {getOrderTypeIcon(
              orderType,
            )}

            {orderTypeLabel}
          </span>

          {orderType ===
            "dine_in" &&
            tableNumber !==
              null && (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[10px] font-black text-blue-700">
                Table{" "}
                {tableNumber}
              </span>
            )}

          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-black capitalize text-slate-500">
            <CreditCard
              size={12}
            />
            {paymentMethod}
          </span>

          <span
            className={`inline-flex rounded-xl px-2.5 py-1.5 text-[10px] font-bold capitalize ${paymentStatus === "paid"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            Payment{" "}
            {paymentStatus}
          </span>
        </div>
      </div>

      {/* ======================================================
          BODY
      ====================================================== */}

      <div className="border-t border-slate-100">

        <div className="grid lg:grid-cols-[1.4fr_0.6fr]">

          {/* ==================================================
              LEFT
          ================================================== */}

          <div className="p-3.5 sm:p-5">

            {/* CUSTOMER */}

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 sm:h-10 sm:w-10">
                <User
                  size={16}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
                  Customer
                </p>

                <p className="mt-0.5 truncate text-sm font-black text-slate-900">
                  {customerName}
                </p>

                {customerPhone && (
                  <a
                    href={`tel:${customerPhone}`}
                    className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-blue-600"
                  >
                    <Phone
                      size={12}
                    />

                    {customerPhone}
                  </a>
                )}
              </div>
            </div>

            {/* ADDRESS */}

            {address && (
              <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-start gap-2.5">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-slate-400">
                    <MapPin
                      size={14}
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
                      Address
                    </p>

                    <p className="mt-1 text-[11px] font-semibold leading-5 text-slate-600">
                      {address}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* NOTES */}

            {order?.notes &&
              !address && (
                <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <p className="text-[8px] font-black uppercase tracking-[0.12em] text-slate-400">
                    Notes
                  </p>

                  <p className="mt-1 text-[11px] font-semibold leading-5 text-slate-600">
                    {order.notes}
                  </p>
                </div>
              )}

            {/* ITEMS */}

            <div className="mt-5">

              <div className="mb-2.5 flex items-center justify-between">
                <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                  Items
                </p>

                <span className="rounded-lg bg-slate-100 px-2 py-1 text-[9px] font-black text-slate-500">
                  {items.length}{" "}
                  {items.length ===
                  1
                    ? "item"
                    : "items"}
                </span>
              </div>

              {items.length ===
              0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center">
                  <p className="text-[11px] font-semibold text-slate-400">
                    No order items
                    found.
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">

                  {items.map(
                    (
                      item,
                      index,
                    ) => {
                      const price =
                        Number(
                          item?.price ??
                            0,
                        );

                      const quantity =
                        Number(
                          item?.quantity ??
                            0,
                        );

                      const lineTotal =
                        Number(
                          item?.total ??
                            price *
                              quantity,
                        );

                      return (
                        <div
                          key={
                            item?.id ||
                            `${order.id}-${index}`
                          }
                          className={`flex items-center justify-between gap-3 p-3 ${
                            index !==
                            items.length -
                              1
                              ? "border-b border-slate-100"
                              : ""
                          }`}
                        >
                          <div className="min-w-0 flex-1">

                            <p className="truncate text-xs font-black text-slate-800 sm:text-sm">
                              {item?.productName ||
                                item?.itemName ||
                                "Item"}
                            </p>

                            <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                              <span>
                                Qty{" "}
                                {
                                  quantity
                                }
                              </span>

                              <span>
                                •
                              </span>

                              <span>
                                {formatCurrency(
                                  price,
                                )}{" "}
                                each
                              </span>
                            </div>
                          </div>

                          <p className="shrink-0 text-xs font-black text-slate-900 sm:text-sm">
                            {formatCurrency(
                              lineTotal,
                            )}
                          </p>
                        </div>
                      );
                    },
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ==================================================
              RIGHT SUMMARY
          ================================================== */}

          <div className="border-t border-slate-100 bg-slate-50/50 p-3.5 sm:p-5 lg:border-l lg:border-t-0">

            <div className="rounded-2xl border border-slate-200 bg-white p-4">

              <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                Bill Summary
              </p>

              <div className="mt-3 space-y-2.5">
                <PriceRow
                  label="Subtotal"
                  value={formatCurrency(
                    subtotal,
                  )}
                />

                {tax >
                  0 && (
                  <PriceRow
                    label="Tax"
                    value={formatCurrency(
                      tax,
                    )}
                  />
                )}

                {discount >
                  0 && (
                  <PriceRow
                    label="Discount"
                    value={`-${formatCurrency(
                      discount,
                    )}`}
                  />
                )}

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-black text-slate-900">
                      Total
                    </span>

                    <span className="text-lg font-black text-slate-900">
                      {formatCurrency(
                        total,
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* DESKTOP ACTIONS */}

            <div className="mt-4 hidden lg:block">

              <p className="mb-2 text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                Order Action
              </p>

              {primaryAction && (
                <button
                  type="button"
                  disabled={
                    actionLoading !==
                      null
                  }
                  onClick={() =>
                    onAction(
                      order,
                      primaryAction.value,
                    )
                  }
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-black shadow-sm transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${primaryAction.className}`}
                >
                  {primaryLoading ? (
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    primaryAction.icon
                  )}

                  {
                    primaryAction.label
                  }

                  {!primaryLoading && (
                    <ChevronRight
                      size={15}
                    />
                  )}
                </button>
              )}

              {cancelAllowed && (
                <button
                  type="button"
                  disabled={
                    actionLoading !==
                      null
                  }
                  onClick={() =>
                    onAction(
                      order,
                      "cancelled",
                    )
                  }
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-black text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                >
                  {cancelLoading ? (
                    <Loader2
                      size={16}
                      className="animate-spin"
                    />
                  ) : (
                    <XCircle
                      size={16}
                    />
                  )}

                  Cancel & Delete
                </button>
              )}

              {!primaryAction &&
                !cancelAllowed && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 text-center">
                    <div className="flex items-center justify-center gap-2 text-xs font-black text-slate-500">
                      {getStatusIcon(
                        status,
                        15,
                      )}

                      No further
                      actions
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          MOBILE STICKY ACTIONS INSIDE CARD
      ====================================================== */}

      {(primaryAction ||
        cancelAllowed) && (
        <div className="border-t border-slate-100 bg-white p-3 lg:hidden">
          <div className="grid grid-cols-[1fr_auto] gap-2">

            {primaryAction ? (
              <button
                type="button"
                disabled={
                  actionLoading !==
                    null
                }
                onClick={() =>
                  onAction(
                    order,
                    primaryAction.value,
                  )
                }
                className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-3 text-xs font-black shadow-sm transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${primaryAction.className}`}
              >
                {primaryLoading ? (
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  primaryAction.icon
                )}

                <span className="truncate">
                  {
                    primaryAction.label
                  }
                </span>
              </button>
            ) : (
              <div className="flex items-center justify-center rounded-2xl bg-slate-50 px-3 text-xs font-black text-slate-500">
                {getStatusIcon(
                  status,
                  15,
                )}

                <span className="ml-2">
                  {getStatusLabel(
                    status,
                  )}
                </span>
              </div>
            )}

            {cancelAllowed && (
              <button
                type="button"
                disabled={
                  actionLoading !==
                    null
                }
                onClick={() =>
                  onAction(
                    order,
                    "cancelled",
                  )
                }
                className="flex min-h-12 w-12 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-700 transition hover:bg-red-100 active:scale-[0.97] disabled:opacity-50"
                aria-label="Cancel order"
              >
                {cancelLoading ? (
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <X
                    size={18}
                  />
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* ======================================================
          FOOTER
      ====================================================== */}

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-3.5 py-2.5 sm:px-5">

        <div className="flex min-w-0 items-center gap-2 text-[9px] font-semibold text-slate-400">
          <span className="shrink-0">
            Order placed
          </span>

          <span>
            •
          </span>

          <span className="truncate">
            {formatTime(
              order?.createdAt,
            )}
          </span>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[8px] font-black ${statusStyle.soft} ${statusStyle.text}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
          />

          {getStatusLabel(
            status,
          )}
        </span>
      </div>
    </article>
  );
}

/* ============================================================
   PRICE ROW
============================================================ */

function PriceRow({
  label,
  value,
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[11px] font-semibold text-slate-500">
        {label}
      </span>

      <span className="text-[11px] font-black text-slate-700">
        {value}
      </span>
    </div>
  );
}

/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyState({
  hasOrders,
  onClear,
}) {
  if (hasOrders) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm sm:p-14">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <Search
            size={25}
          />
        </div>

        <h2 className="mt-4 text-base font-black text-slate-900 sm:text-lg">
          No matching orders
        </h2>

        <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-slate-500">
          No orders match your
          current search or
          status filter.
        </p>

        <button
          type="button"
          onClick={
            onClear
          }
          className="mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-black text-white hover:bg-slate-800"
        >
          Clear Filters
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm sm:p-14">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <ShoppingBag
          size={28}
        />
      </div>

      <h2 className="mt-5 text-lg font-black text-slate-900">
        Waiting for orders
      </h2>

      <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500 sm:text-sm">
        New orders from your
        Digital Menu will appear
        here automatically.
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-2xl border border-slate-100 bg-slate-50 p-4 text-left">
        <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
          Digital Menu Order Flow
        </p>

        <div className="mt-3 space-y-2.5">
          <FlowStep
            number="1"
            text="Customer scans your QR menu"
          />

          <FlowStep
            number="2"
            text="Customer selects food items"
          />

          <FlowStep
            number="3"
            text="Customer places order"
          />

          <FlowStep
            number="4"
            text="Order is saved to PostgreSQL"
          />

          <FlowStep
            number="5"
            text="Dashboard receives the order automatically"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   FLOW STEP
============================================================ */

function FlowStep({
  number,
  text,
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[10px] font-black text-slate-600 shadow-sm ring-1 ring-slate-100">
        {number}
      </div>

      <p className="text-[11px] font-semibold text-slate-600">
        {text}
      </p>
    </div>
  );
}

/* ============================================================
   SKELETON
============================================================ */

function OrdersSkeleton() {
  return (
    <div className="space-y-3">

      {[
        1,
        2,
        3,
      ].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="animate-pulse p-4 sm:p-5">

            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="h-6 w-40 rounded-lg bg-slate-100" />

                <div className="mt-3 h-3 w-28 rounded bg-slate-100" />
              </div>

              <div className="h-7 w-20 rounded-lg bg-slate-100" />
            </div>

            <div className="mt-4 flex gap-2">
              <div className="h-7 w-20 rounded-xl bg-slate-100" />
              <div className="h-7 w-24 rounded-xl bg-slate-100" />
              <div className="h-7 w-20 rounded-xl bg-slate-100" />
            </div>
          </div>

          <div className="border-t border-slate-100 p-4 sm:p-5">
            <div className="animate-pulse">

              <div className="h-4 w-32 rounded bg-slate-100" />

              <div className="mt-3 h-3 w-48 rounded bg-slate-100" />

              <div className="mt-5 space-y-2">
                <div className="h-12 rounded-2xl bg-slate-100" />
                <div className="h-12 rounded-2xl bg-slate-100" />
                <div className="h-12 rounded-2xl bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}