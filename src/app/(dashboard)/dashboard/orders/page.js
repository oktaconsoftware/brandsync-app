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
  ShoppingBag,
  User,
  UtensilsCrossed,
  XCircle,
} from "lucide-react";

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
      return "border-amber-200 bg-amber-50 text-amber-700";

    case "accepted":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "preparing":
      return "border-violet-200 bg-violet-50 text-violet-700";

    case "ready":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "completed":
      return "border-slate-200 bg-slate-100 text-slate-700";

    case "cancelled":
      return "border-red-200 bg-red-50 text-red-700";

    default:
      return "border-slate-200 bg-slate-50 text-slate-600";
  }
}

function getStatusIcon(status) {
  switch (normalizeStatus(status)) {
    case "pending":
      return <Clock3 size={13} />;

    case "accepted":
      return <CheckCircle2 size={13} />;

    case "preparing":
      return <UtensilsCrossed size={13} />;

    case "ready":
      return <PackageCheck size={13} />;

    case "completed":
      return <CheckCircle2 size={13} />;

    case "cancelled":
      return <XCircle size={13} />;

    default:
      return <Clock3 size={13} />;
  }
}

function getNextStatuses(status) {
  switch (normalizeStatus(status)) {
    case "pending":
      return [
        {
          value: "accepted",
          label: "Accept Order",
        },
        {
          value: "cancelled",
          label: "Cancel Order",
        },
      ];

    case "accepted":
      return [
        {
          value: "preparing",
          label: "Start Preparing",
        },
        {
          value: "cancelled",
          label: "Cancel Order",
        },
      ];

    case "preparing":
      return [
        {
          value: "ready",
          label: "Mark Ready",
        },
        {
          value: "cancelled",
          label: "Cancel Order",
        },
      ];

    case "ready":
      return [
        {
          value: "completed",
          label: "Complete Order",
        },
      ];

    case "completed":
      return [];

    case "cancelled":
      return [];

    default:
      return [
        {
          value: "accepted",
          label: "Accept Order",
        },
        {
          value: "cancelled",
          label: "Cancel Order",
        },
      ];
  }
}

function extractAddress(order) {
  if (order?.customerAddress) {
    return order.customerAddress;
  }

  const notes = String(order?.notes || "");

  const match = notes.match(
    /Address:\s*([\s\S]*?)(?:\n|$)/i,
  );

  return match?.[1]?.trim() || "";
}

/* ============================================================
   PAGE
============================================================ */

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [business, setBusiness] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [actionLoading, setActionLoading] = useState(null);

  const [error, setError] = useState("");
  const [lastSync, setLastSync] = useState(null);

  const previousOrderIdsRef = useRef(new Set());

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

        const response = await fetch(
          `/api/orders?_=${Date.now()}`,
          {
            method: "GET",
            cache: "no-store",
            headers: {
              "Cache-Control": "no-cache",
            },
          },
        );

        const data = await response
          .json()
          .catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Failed to load orders.",
          );
        }

        const nextOrders = Array.isArray(
          data?.orders,
        )
          ? data.orders
          : [];

        setOrders(nextOrders);

        setBusiness(
          data?.business || null,
        );

        setError("");
        setLastSync(new Date());

        /* ------------------------------------------
           Detect newly arrived orders
        ------------------------------------------ */

        const currentIds = new Set(
          nextOrders.map((order) =>
            String(order.id),
          ),
        );

        const previousIds =
          previousOrderIdsRef.current;

        const hasInitialData =
          previousIds.size > 0;

        const hasNewOrder =
          hasInitialData &&
          nextOrders.some(
            (order) =>
              !previousIds.has(
                String(order.id),
              ),
          );

        previousOrderIdsRef.current =
          currentIds;

        if (hasNewOrder) {
          try {
            document.title =
              "🔔 New Order • Orders";
          } catch {}
        }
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

    const interval = setInterval(() => {
      loadOrders(true);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [loadOrders]);

  /* ==========================================================
     RESTORE TITLE
  ========================================================== */

  useEffect(() => {
    if (orders.length >= 0) {
      const pendingCount =
        orders.filter(
          (order) =>
            normalizeStatus(
              order.status,
            ) === "pending",
        ).length;

      if (pendingCount > 0) {
        document.title =
          `(${pendingCount}) New Orders • Orders`;
      } else {
        document.title =
          "Orders";
      }
    }
  }, [orders]);

  /* ==========================================================
     ACTION
  ========================================================== */

  async function handleOrderAction(
    order,
    nextStatus,
  ) {
    const orderId = Number(order?.id);

    if (
      !Number.isSafeInteger(orderId) ||
      orderId <= 0
    ) {
      return;
    }

    const actionKey = `${orderId}-${nextStatus}`;

    try {
      setActionLoading(actionKey);
      setError("");

      /* ==============================================
         CANCEL
         
         CANCEL = DELETE FROM DATABASE
      ============================================== */

      if (
        normalizeStatus(nextStatus) ===
        "cancelled"
      ) {
        const confirmed = window.confirm(
          `Cancel order ${
            order.orderNumber ||
            orderId
          }?\n\nThis will permanently remove the order from the database.`,
        );

        if (!confirmed) {
          return;
        }

        const response = await fetch(
          `/api/orders?id=${encodeURIComponent(
            orderId,
          )}`,
          {
            method: "DELETE",
            cache: "no-store",
          },
        );

        const data = await response
          .json()
          .catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Failed to cancel order.",
          );
        }

        setOrders((current) =>
          current.filter(
            (item) =>
              Number(item.id) !==
              orderId,
          ),
        );

        return;
      }

      /* ==============================================
         NORMAL STATUS UPDATE
      ============================================== */

      const response = await fetch(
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
            status: nextStatus,
          }),
        },
      );

      const data = await response
        .json()
        .catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to update order.",
        );
      }

      setOrders((current) =>
        current.map((item) =>
          Number(item.id) === orderId
            ? {
                ...item,
                status: nextStatus,
                updatedAt:
                  data?.order?.updatedAt ||
                  new Date().toISOString(),
              }
            : item,
        ),
      );

      await loadOrders(true);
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
      setActionLoading(null);
    }
  }

  /* ==========================================================
     STATS
  ========================================================== */

  const stats = useMemo(() => {
    const pending = orders.filter(
      (order) =>
        normalizeStatus(
          order.status,
        ) === "pending",
    ).length;

    const accepted = orders.filter(
      (order) =>
        normalizeStatus(
          order.status,
        ) === "accepted",
    ).length;

    const preparing = orders.filter(
      (order) =>
        normalizeStatus(
          order.status,
        ) === "preparing",
    ).length;

    const ready = orders.filter(
      (order) =>
        normalizeStatus(
          order.status,
        ) === "ready",
    ).length;

    const completed = orders.filter(
      (order) =>
        normalizeStatus(
          order.status,
        ) === "completed",
    ).length;

    const revenue = orders
      .filter(
        (order) =>
          normalizeStatus(
            order.status,
          ) !== "cancelled",
      )
      .reduce(
        (sum, order) =>
          sum +
          Number(
            order.total ?? 0,
          ),
        0,
      );

    return {
      pending,
      accepted,
      preparing,
      ready,
      completed,
      revenue,
    };
  }, [orders]);

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 sm:py-6 lg:px-8">

        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 sm:h-14 sm:w-14">
                {business?.logoUrl ? (
                  <img
                    src={business.logoUrl}
                    alt={
                      business.businessName ||
                      "Business logo"
                    }
                    className="h-full w-full object-contain p-1.5"
                  />
                ) : (
                  <ShoppingBag
                    size={24}
                    className="text-slate-400"
                  />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                    Orders
                  </h1>

                  {stats.pending > 0 && (
                    <span className="rounded-full bg-red-50 px-2 py-1 text-[10px] font-black text-red-600">
                      {stats.pending} NEW
                    </span>
                  )}
                </div>

                <p className="mt-1 truncate text-xs text-slate-500 sm:text-sm">
                  {business?.businessName ||
                    "Your Business"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">

              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Live Sync
              </div>

              <button
                type="button"
                onClick={() =>
                  loadOrders(true)
                }
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
              >
                {refreshing ? (
                  <Loader2
                    size={14}
                    className="animate-spin"
                  />
                ) : (
                  <RefreshCw size={14} />
                )}

                Refresh
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-semibold text-slate-400">
            <span>
              Auto refresh: every 3 seconds
            </span>

            {lastSync && (
              <span>
                Last sync:{" "}
                {lastSync.toLocaleTimeString(
                  "en-IN",
                )}
              </span>
            )}
          </div>
        </div>

        {/* ====================================================
            ERROR
        ==================================================== */}

        {error && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
            <XCircle
              size={18}
              className="mt-0.5 shrink-0 text-red-500"
            />

            <div className="min-w-0 flex-1">
              <p className="text-xs font-black text-red-800">
                Orders Error
              </p>

              <p className="mt-1 text-xs leading-5 text-red-700">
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
        )}

        {/* ====================================================
            STATS
        ==================================================== */}

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

          <StatCard
            label="Total Orders"
            value={String(
              orders.length,
            )}
            icon={
              <ShoppingBag size={17} />
            }
          />

          <StatCard
            label="New"
            value={String(
              stats.pending,
            )}
            icon={
              <Clock3 size={17} />
            }
            accent="amber"
          />

          <StatCard
            label="Accepted"
            value={String(
              stats.accepted,
            )}
            icon={
              <CheckCircle2 size={17} />
            }
            accent="blue"
          />

          <StatCard
            label="Preparing"
            value={String(
              stats.preparing,
            )}
            icon={
              <UtensilsCrossed
                size={17}
              />
            }
            accent="violet"
          />

          <StatCard
            label="Ready"
            value={String(
              stats.ready,
            )}
            icon={
              <PackageCheck size={17} />
            }
            accent="emerald"
          />

          <StatCard
            label="Revenue"
            value={formatCurrency(
              stats.revenue,
            )}
            icon={
              <CreditCard size={17} />
            }
            accent="blue"
          />
        </div>

        {/* ====================================================
            LOADING
        ==================================================== */}

        {loading ? (
          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <Loader2
              size={28}
              className="mx-auto animate-spin text-slate-400"
            />

            <p className="mt-4 text-sm font-bold text-slate-600">
              Loading orders...
            </p>
          </div>
        ) : orders.length === 0 ? (
          <EmptyOrders />
        ) : (
          <div className="mt-4 space-y-3">
            {orders.map((order) => {
              const status =
                normalizeStatus(
                  order.status,
                );

              const actions =
                getNextStatuses(
                  status,
                );

              return (
                <OrderCard
                  key={order.id}
                  order={order}
                  status={status}
                  actions={actions}
                  actionLoading={
                    actionLoading
                  }
                  onAction={
                    handleOrderAction
                  }
                />
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

/* ============================================================
   STAT CARD
============================================================ */

function StatCard({
  label,
  value,
  icon,
  accent = "slate",
}) {
  const iconClass = {
    amber:
      "bg-amber-50 text-amber-600",
    violet:
      "bg-violet-50 text-violet-600",
    emerald:
      "bg-emerald-50 text-emerald-600",
    blue:
      "bg-blue-50 text-blue-600",
    slate:
      "bg-slate-100 text-slate-600",
  }[accent];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:p-4">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-lg font-black tracking-tight text-slate-900 sm:text-xl">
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
  status,
  actions,
  actionLoading,
  onAction,
}) {
  const customerName =
    order.customerName ||
    "Customer";

  const customerPhone =
    order.customerPhone ||
    "";

  const address =
    extractAddress(order);

  const orderType =
    normalizeOrderType(
      order.orderType,
    );

  const tableNumber =
    Number.isSafeInteger(
      Number(order.tableNumber),
    )
      ? Number(order.tableNumber)
      : null;

  const subtotal =
    Number(order.subtotal ?? 0);

  const tax =
    Number(order.tax ?? 0);

  const discount =
    Number(order.discount ?? 0);

  const total =
    Number(order.total ?? 0);

  const paymentMethod =
    order.paymentMethod ||
    "cod";

  const items = Array.isArray(
    order.items,
  )
    ? order.items
    : [];

  return (
    <article
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm ${
        status === "pending"
          ? "border-amber-300 ring-1 ring-amber-100"
          : "border-slate-200"
      }`}
    >
      {/* ======================================================
          TOP
      ====================================================== */}

      <div className="border-b border-slate-100 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">

              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-700">
                <Hash size={11} />
                {order.orderNumber ||
                  `ORD-${order.id}`}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-black ${getStatusClasses(
                  status,
                )}`}
              >
                {getStatusIcon(status)}

                {getStatusLabel(status)}
              </span>

              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-black capitalize text-slate-600">
                {orderType.replaceAll(
                  "_",
                  " ",
                )}
              </span>

              {tableNumber !== null &&
                orderType ===
                  "dine_in" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[10px] font-black text-blue-700">
                    Table {tableNumber}
                  </span>
                )}
            </div>

            <p className="mt-2 text-[11px] text-slate-400">
              {formatDateTime(
                order.createdAt,
              )}
            </p>
          </div>

          <div className="text-left lg:text-right">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
              Total
            </p>

            <p className="mt-0.5 text-2xl font-black tracking-tight text-slate-900">
              {formatCurrency(total)}
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================
          BODY
      ====================================================== */}

      <div className="grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">

        {/* ====================================================
            LEFT
        ==================================================== */}

        <div className="border-b border-slate-100 p-4 sm:p-5 lg:border-b-0 lg:border-r">

          {/* CUSTOMER */}

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <User size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                Customer
              </p>

              <p className="mt-0.5 text-sm font-black text-slate-900">
                {customerName}
              </p>

              {customerPhone && (
                <a
                  href={`tel:${customerPhone}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-blue-600"
                >
                  <Phone size={12} />
                  {customerPhone}
                </a>
              )}
            </div>
          </div>

          {/* ORDER TYPE */}

          <div className="mt-5 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <UtensilsCrossed
                size={17}
              />
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                Order Type
              </p>

              <p className="mt-0.5 text-sm font-black capitalize text-slate-900">
                {orderType.replaceAll(
                  "_",
                  " ",
                )}
              </p>

              {tableNumber !== null &&
                orderType ===
                  "dine_in" && (
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                    Table {tableNumber}
                  </p>
                )}
            </div>
          </div>

          {/* PAYMENT */}

          <div className="mt-5 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <CreditCard size={17} />
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                Payment
              </p>

              <p className="mt-0.5 text-sm font-black capitalize text-slate-900">
                {String(
                  paymentMethod,
                ).replaceAll(
                  "_",
                  " ",
                )}
              </p>

              <p className="mt-0.5 text-[10px] font-semibold capitalize text-slate-400">
                {String(
                  order.paymentStatus ||
                    "pending",
                ).replaceAll(
                  "_",
                  " ",
                )}
              </p>
            </div>
          </div>

          {/* ADDRESS */}

          {address && (
            <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-3">
              <div className="flex items-start gap-2">
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                    Customer Address
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {address}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* NOTES */}

          {order.notes &&
            !address && (
              <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
                  Notes
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                  {order.notes}
                </p>
              </div>
            )}

          {/* ITEMS */}

          <div className="mt-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
                Order Items
              </p>

              <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold text-slate-500">
                {items.length}{" "}
                {items.length === 1
                  ? "item"
                  : "items"}
              </span>
            </div>

            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-[11px] text-slate-400">
                No order items found.
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-slate-100">
                {items.map(
                  (item, index) => {
                    const price =
                      Number(
                        item.price ?? 0,
                      );

                    const quantity =
                      Number(
                        item.quantity ?? 0,
                      );

                    const lineTotal =
                      Number(
                        item.total ??
                          price *
                            quantity,
                      );

                    return (
                      <div
                        key={
                          item.id ||
                          `${order.id}-${index}`
                        }
                        className={`flex items-start justify-between gap-4 p-3 ${
                          index !==
                          items.length -
                            1
                            ? "border-b border-slate-100"
                            : ""
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-black text-slate-800">
                            {item.productName ||
                              item.itemName ||
                              "Item"}
                          </p>

                          <p className="mt-1 text-[10px] text-slate-400">
                            {quantity} ×{" "}
                            {formatCurrency(
                              price,
                            )}
                          </p>
                        </div>

                        <p className="shrink-0 text-xs font-black text-slate-900">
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

        {/* ====================================================
            RIGHT
        ==================================================== */}

        <div className="p-4 sm:p-5">

          {/* PRICE SUMMARY */}

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
              Price Summary
            </p>

            <div className="mt-3 space-y-2.5">
              <SummaryRow
                label="Subtotal"
                value={formatCurrency(
                  subtotal,
                )}
              />

              {tax > 0 && (
                <SummaryRow
                  label="Tax"
                  value={formatCurrency(
                    tax,
                  )}
                />
              )}

              {discount > 0 && (
                <SummaryRow
                  label="Discount"
                  value={`-${formatCurrency(
                    discount,
                  )}`}
                />
              )}

              <div className="border-t border-slate-200 pt-3">
                <SummaryRow
                  label="Total"
                  value={formatCurrency(
                    total,
                  )}
                  strong
                />
              </div>
            </div>
          </div>

          {/* STATUS ACTIONS */}

          <div className="mt-4">
            <p className="text-[9px] font-black uppercase tracking-[0.12em] text-slate-400">
              Update Order
            </p>

            {actions.length === 0 ? (
              <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 text-center">
                <p className="text-xs font-bold text-slate-500">
                  No further actions
                </p>
              </div>
            ) : (
              <div className="mt-2 space-y-2">
                {actions.map(
                  (action) => {
                    const actionKey = `${order.id}-${action.value}`;

                    const loading =
                      actionLoading ===
                      actionKey;

                    const isCancel =
                      action.value ===
                      "cancelled";

                    return (
                      <button
                        key={
                          action.value
                        }
                        type="button"
                        disabled={
                          actionLoading !==
                            null ||
                          loading
                        }
                        onClick={() =>
                          onAction(
                            order,
                            action.value,
                          )
                        }
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-xs font-black transition hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60 ${
                          isCancel
                            ? "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                            : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {loading ? (
                            <Loader2
                              size={14}
                              className="animate-spin"
                            />
                          ) : isCancel ? (
                            <XCircle
                              size={14}
                            />
                          ) : (
                            <CheckCircle2
                              size={14}
                            />
                          )}

                          {action.label}
                        </span>

                        {!loading && (
                          <ChevronRight
                            size={14}
                          />
                        )}
                      </button>
                    );
                  },
                )}
              </div>
            )}
          </div>

          {/* CURRENT STATUS */}

          <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Current Status
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-black ${getStatusClasses(
                  status,
                )}`}
              >
                {getStatusIcon(status)}

                {getStatusLabel(status)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================
   SUMMARY ROW
============================================================ */

function SummaryRow({
  label,
  value,
  strong = false,
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span
        className={
          strong
            ? "text-xs font-black text-slate-900"
            : "text-[11px] font-semibold text-slate-500"
        }
      >
        {label}
      </span>

      <span
        className={
          strong
            ? "text-sm font-black text-slate-900"
            : "text-[11px] font-bold text-slate-700"
        }
      >
        {value}
      </span>
    </div>
  );
}

/* ============================================================
   EMPTY
============================================================ */

function EmptyOrders() {
  return (
    <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm sm:p-14">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <ShoppingBag size={28} />
      </div>

      <h2 className="mt-5 text-lg font-black text-slate-900">
        No orders yet
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        Orders placed through your Digital
        Menu will appear here
        automatically.
      </p>

      <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-slate-100 bg-slate-50 p-4 text-left">
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">
          Live Order Flow
        </p>

        <div className="mt-3 space-y-2 text-xs font-semibold text-slate-600">
          <p>1. Customer scans QR</p>
          <p>2. Customer selects items</p>
          <p>3. Customer places order</p>
          <p>4. Order is saved in Digital Menu DB</p>
          <p>5. Dashboard syncs automatically</p>
        </div>
      </div>
    </div>
  );
}