"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import {
  Search,
  ShoppingBag,
  CheckCircle2,
  Clock,
  Truck,
  CheckCheck,
  XCircle,
  Trash2,
  Eye,
  RefreshCw,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  PackageCheck,
  AlertTriangle,
  X,
  MessageCircle,
  Printer,
  Loader2,
  IndianRupee,
  ChevronDown,
  ArrowRight,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

/* ============================================================
   STATUS CONFIGURATION & TOKENS (REFINED SAAS PALETTE)
============================================================ */

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    nextLabel: "Confirm Order",
    nextStatus: "confirmed",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    badgeBorder: "border-amber-200/80",
    dotBg: "bg-amber-500",
    cardAccent: "border-l-amber-500",
    icon: Clock,
  },
  confirmed: {
    label: "Confirmed",
    nextLabel: "Start Processing",
    nextStatus: "processing",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    badgeBorder: "border-blue-200/80",
    dotBg: "bg-blue-500",
    cardAccent: "border-l-blue-500",
    icon: CheckCircle2,
  },
  processing: {
    label: "Processing",
    nextLabel: "Mark as Shipped",
    nextStatus: "shipped",
    badgeBg: "bg-purple-50",
    badgeText: "text-purple-700",
    badgeBorder: "border-purple-200/80",
    dotBg: "bg-purple-500",
    cardAccent: "border-l-purple-500",
    icon: PackageCheck,
  },
  shipped: {
    label: "Shipped",
    nextLabel: "Mark as Delivered",
    nextStatus: "delivered",
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-700",
    badgeBorder: "border-indigo-200/80",
    dotBg: "bg-indigo-500",
    cardAccent: "border-l-indigo-500",
    icon: Truck,
  },
  delivered: {
    label: "Delivered",
    nextLabel: null,
    nextStatus: null,
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    badgeBorder: "border-emerald-200/80",
    dotBg: "bg-emerald-500",
    cardAccent: "border-l-emerald-500",
    icon: CheckCheck,
  },
  cancelled: {
    label: "Cancelled",
    nextLabel: null,
    nextStatus: null,
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
    badgeBorder: "border-rose-200/80",
    dotBg: "bg-rose-500",
    cardAccent: "border-l-rose-400",
    icon: XCircle,
  },
};

const STATUS_WORKFLOW = ["pending", "confirmed", "processing", "shipped", "delivered"];

function formatCurrency(amount) {
  const val = Number(amount || 0);
  return `₹${val.toLocaleString("en-IN")}`;
}

function formatDateTime(val) {
  if (!val) return "-";
  const date = new Date(val);
  if (isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export default function WebsiteOrdersPage() {
  // Main Data States
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pending: 0,
    confirmed: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
    totalRevenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState("all");
  const [selectedFulfillment, setSelectedFulfillment] = useState("all");
  const [selectedDateFilter, setSelectedDateFilter] = useState("all");

  // Modals & Action States
  const [activeOrderDetail, setActiveOrderDetail] = useState(null);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isDeletingOrder, setIsDeletingOrder] = useState(false);
  const [cancelReason, setCancelReason] = useState("");

  // Tracking seen order IDs for new order live notifications
  const knownOrderIdsRef = useRef(new Set());
  const initialLoadDoneRef = useRef(false);

  /* ============================================================
     FETCH ORDERS & STATS (8-SEC LIVE POLLING)
  ============================================================ */
  const fetchOrders = useCallback(
    async (showLoading = false) => {
      if (showLoading) setIsLoading(true);
      else setIsRefreshing(true);

      try {
        const params = new URLSearchParams();
        if (searchQuery.trim()) params.set("q", searchQuery.trim());
        if (selectedStatus !== "all") params.set("status", selectedStatus);
        if (selectedPaymentStatus !== "all") params.set("paymentStatus", selectedPaymentStatus);
        if (selectedFulfillment !== "all") params.set("fulfillmentType", selectedFulfillment);
        if (selectedDateFilter !== "all") params.set("date", selectedDateFilter);
        params.set("limit", "100");

        const res = await fetch(`/api/website-orders?${params.toString()}`, {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load website orders.");
        }

        const data = await res.json();
        if (data.success) {
          const fetchedOrders = data.orders || [];
          setOrders(fetchedOrders);
          if (data.stats) {
            setStats(data.stats);
          }

          // Check for newly received orders after initial load
          if (initialLoadDoneRef.current) {
            const newArrivals = fetchedOrders.filter(
              (o) => !knownOrderIdsRef.current.has(o.id) && o.status === "pending"
            );

            if (newArrivals.length > 0) {
              newArrivals.forEach((no) => {
                toast.success(
                  `New Website Order #${no.orderNumber} received from ${no.customerName} (${formatCurrency(no.total)})`,
                  {
                    duration: 6000,
                    style: {
                      borderRadius: "12px",
                      background: "#0f172a",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 600,
                    },
                  }
                );
              });

              // Play soft notification sound
              try {
                const audio = new Audio(
                  "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbqWE2Mmih2+eqYDY3ZaHX5qpjODZkodfmqmM3NWWh1+aqYzg1ZaHX5qpjNzVkodfmqmM2NWWh1+aqYzg1ZaHX5qphNzZkodfnqmM4NmWh2OeqYjc="
                );
                audio.play().catch(() => {});
              } catch {
                // Audio autoplay might be restricted by browser policy
              }

              // Notify sidebar
              window.dispatchEvent(new Event("website-orders-updated"));
            }
          }

          fetchedOrders.forEach((o) => knownOrderIdsRef.current.add(o.id));
          initialLoadDoneRef.current = true;
        }
      } catch (err) {
        console.error("[WebsiteOrders Fetch Error]", err);
        if (showLoading) {
          toast.error("Could not load orders. Please refresh.");
        }
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [searchQuery, selectedStatus, selectedPaymentStatus, selectedFulfillment, selectedDateFilter]
  );

  // Initial load & when filters change
  useEffect(() => {
    fetchOrders(true);
  }, [fetchOrders]);

  // Polling for live updates every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchOrders(false);
    }, 8000);

    return () => clearInterval(interval);
  }, [fetchOrders]);

  /* ============================================================
     ORDER STATUS ACTIONS
  ============================================================ */

  const handleUpdateStatus = async (orderId, newStatus) => {
    if (!orderId || !newStatus) return;
    setIsUpdatingStatus(true);

    try {
      const res = await fetch("/api/website-orders/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status: newStatus }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to update order status.");
      }

      toast.success(data.message || `Order status updated to ${newStatus}.`);

      // Immediate UI update
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, ...data.order } : o))
      );

      if (activeOrderDetail && activeOrderDetail.id === orderId) {
        setActiveOrderDetail((prev) => (prev ? { ...prev, ...data.order } : null));
      }

      // Notify sidebar & refresh stats in background
      window.dispatchEvent(new Event("website-orders-updated"));
      fetchOrders(false);
    } catch (err) {
      console.error("[Update Status Error]", err);
      toast.error(err.message || "Failed to update status.");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleConfirmCancel = async () => {
    if (!orderToCancel) return;
    setIsUpdatingStatus(true);

    try {
      const res = await fetch("/api/website-orders/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: orderToCancel.id,
          status: "cancelled",
          notes: cancelReason.trim()
            ? `${orderToCancel.notes ? orderToCancel.notes + " | " : ""}Cancel Reason: ${cancelReason.trim()}`
            : orderToCancel.notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to cancel order.");
      }

      toast.success(`Order #${orderToCancel.orderNumber} has been cancelled.`);

      setOrders((prev) =>
        prev.map((o) => (o.id === orderToCancel.id ? { ...o, ...data.order } : o))
      );

      if (activeOrderDetail && activeOrderDetail.id === orderToCancel.id) {
        setActiveOrderDetail((prev) => (prev ? { ...prev, ...data.order } : null));
      }

      setOrderToCancel(null);
      setCancelReason("");
      window.dispatchEvent(new Event("website-orders-updated"));
      fetchOrders(false);
    } catch (err) {
      console.error("[Cancel Order Error]", err);
      toast.error(err.message || "Failed to cancel order.");
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!orderToDelete) return;
    setIsDeletingOrder(true);

    try {
      const res = await fetch(`/api/website-orders/delete?id=${orderToDelete.id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to delete order.");
      }

      toast.success(data.message || `Order #${orderToDelete.orderNumber} deleted successfully.`);

      setOrders((prev) => prev.filter((o) => o.id !== orderToDelete.id));

      if (activeOrderDetail && activeOrderDetail.id === orderToDelete.id) {
        setActiveOrderDetail(null);
      }

      setOrderToDelete(null);
      window.dispatchEvent(new Event("website-orders-updated"));
      fetchOrders(false);
    } catch (err) {
      console.error("[Delete Order Error]", err);
      toast.error(err.message || "Failed to delete order.");
    } finally {
      setIsDeletingOrder(false);
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedStatus("all");
    setSelectedPaymentStatus("all");
    setSelectedFulfillment("all");
    setSelectedDateFilter("all");
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedStatus !== "all" ||
    selectedPaymentStatus !== "all" ||
    selectedFulfillment !== "all" ||
    selectedDateFilter !== "all";

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-12 font-sans antialiased">
      <Toaster position="top-right" toastOptions={{ duration: 3500 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* ======================================================
            1. PAGE HEADER (PREMIUM MINIMALIST SAAS DESIGN)
        ====================================================== */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-3">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  Website Orders
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/60">
                  {stats.totalOrders} total
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 pl-0.5">
              Manage and fulfill customer orders placed directly through your published online store.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {/* Live Sync Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/80 text-slate-600 text-xs font-medium shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Live Sync Active</span>
            </div>

            {/* Refresh Button */}
            <button
              type="button"
              onClick={() => fetchOrders(false)}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-medium transition shadow-2xs active:scale-[0.98] disabled:opacity-60"
              title="Refresh Orders"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-slate-900" : "text-slate-500"}`}
              />
              <span className="hidden xs:inline">Refresh</span>
            </button>
          </div>
        </header>

        {/* ======================================================
            2. STATISTICS OVERVIEW CARDS (REFINED & COMPACT)
        ====================================================== */}
        <section aria-label="Order Statistics" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3">
          {/* Card: Total Orders */}
          <div
            onClick={() => setSelectedStatus("all")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "all"
                ? "bg-white border-slate-900 shadow-xs ring-1 ring-slate-900/10"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Total
              </span>
              <ShoppingBag className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
              {stats.totalOrders}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">All received</p>
          </div>

          {/* Card: Revenue (Premium Charcoal Anchor Card) */}
          <div className="rounded-xl p-3.5 bg-slate-900 text-white shadow-xs border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                Revenue
              </span>
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-white truncate" title={formatCurrency(stats.totalRevenue)}>
              {formatCurrency(stats.totalRevenue)}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">Net order value</p>
          </div>

          {/* Card: Pending */}
          <div
            onClick={() => setSelectedStatus("pending")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "pending"
                ? "bg-white border-amber-500 shadow-xs ring-1 ring-amber-500/20"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-amber-500 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Pending
              </span>
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-amber-600">
              {stats.pending}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">Needs action</p>
          </div>

          {/* Card: Confirmed */}
          <div
            onClick={() => setSelectedStatus("confirmed")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "confirmed"
                ? "bg-white border-blue-500 shadow-xs ring-1 ring-blue-500/20"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-blue-500 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Confirmed
              </span>
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-blue-600">
              {stats.confirmed}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">Ready to pack</p>
          </div>

          {/* Card: Processing */}
          <div
            onClick={() => setSelectedStatus("processing")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "processing"
                ? "bg-white border-purple-500 shadow-xs ring-1 ring-purple-500/20"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-purple-500 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Processing
              </span>
              <PackageCheck className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-purple-600">
              {stats.processing}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">In packaging</p>
          </div>

          {/* Card: Shipped */}
          <div
            onClick={() => setSelectedStatus("shipped")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "shipped"
                ? "bg-white border-indigo-500 shadow-xs ring-1 ring-indigo-500/20"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-indigo-500 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Shipped
              </span>
              <Truck className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-indigo-600">
              {stats.shipped}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">On the way</p>
          </div>

          {/* Card: Delivered */}
          <div
            onClick={() => setSelectedStatus("delivered")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "delivered"
                ? "bg-white border-emerald-500 shadow-xs ring-1 ring-emerald-500/20"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-emerald-500 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Delivered
              </span>
              <CheckCheck className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-emerald-600">
              {stats.delivered}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">Completed</p>
          </div>

          {/* Card: Cancelled */}
          <div
            onClick={() => setSelectedStatus("cancelled")}
            role="button"
            tabIndex={0}
            className={`cursor-pointer rounded-xl p-3.5 transition-all duration-150 border select-none ${
              selectedStatus === "cancelled"
                ? "bg-white border-rose-500 shadow-xs ring-1 ring-rose-500/20"
                : "bg-white border-slate-200/70 hover:border-slate-300 shadow-2xs hover:shadow-xs"
            }`}
          >
            <div className="flex items-center justify-between text-rose-500 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Cancelled
              </span>
              <XCircle className="w-3.5 h-3.5" />
            </div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-rose-600">
              {stats.cancelled}
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">Voided orders</p>
          </div>
        </section>

        {/* ======================================================
            3. SEARCH & FILTERS TOOLBAR
        ====================================================== */}
        <div className="bg-white rounded-xl border border-slate-200/70 p-3 sm:p-4 shadow-2xs space-y-3">
          {/* Top Row: Search Input + Select Dropdowns */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by order #, customer name, or phone number..."
                className="w-full pl-9 pr-8 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded transition"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter Dropdowns */}
            <div className="flex items-center flex-wrap sm:flex-nowrap gap-2">
              {/* Payment Filter */}
              <div className="relative">
                <select
                  value={selectedPaymentStatus}
                  onChange={(e) => setSelectedPaymentStatus(e.target.value)}
                  className="appearance-none pl-3 pr-7 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium focus:outline-none focus:border-slate-900 transition cursor-pointer"
                >
                  <option value="all">Payment: All</option>
                  <option value="pending">Payment: Pending</option>
                  <option value="paid">Payment: Paid</option>
                  <option value="failed">Payment: Failed</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Fulfillment Filter */}
              <div className="relative">
                <select
                  value={selectedFulfillment}
                  onChange={(e) => setSelectedFulfillment(e.target.value)}
                  className="appearance-none pl-3 pr-7 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium focus:outline-none focus:border-slate-900 transition cursor-pointer"
                >
                  <option value="all">Fulfillment: All</option>
                  <option value="delivery">Delivery</option>
                  <option value="pickup">Self Pickup</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Date Filter */}
              <div className="relative">
                <select
                  value={selectedDateFilter}
                  onChange={(e) => setSelectedDateFilter(e.target.value)}
                  className="appearance-none pl-3 pr-7 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium focus:outline-none focus:border-slate-900 transition cursor-pointer"
                >
                  <option value="all">Date: All Time</option>
                  <option value="today">Date: Today</option>
                  <option value="yesterday">Date: Yesterday</option>
                  <option value="this_week">Date: This Week</option>
                  <option value="this_month">Date: This Month</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* Reset Action */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-2.5 py-2 rounded-lg text-rose-600 hover:bg-rose-50 text-xs font-semibold transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Bottom Row: Horizontal Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 pb-0.5 border-t border-slate-100 scrollbar-none">
            {[
              { value: "all", label: "All Orders", count: stats.totalOrders },
              { value: "pending", label: "Pending", count: stats.pending },
              { value: "confirmed", label: "Confirmed", count: stats.confirmed },
              { value: "processing", label: "Processing", count: stats.processing },
              { value: "shipped", label: "Shipped", count: stats.shipped },
              { value: "delivered", label: "Delivered", count: stats.delivered },
              { value: "cancelled", label: "Cancelled", count: stats.cancelled },
            ].map((tab) => {
              const isActive = selectedStatus === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setSelectedStatus(tab.value)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all ${
                    isActive
                      ? "bg-slate-900 text-white font-semibold shadow-2xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex items-center justify-center px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================
            4. ORDERS LIST (DESKTOP TABLE & MOBILE CARDS)
        ====================================================== */}
        {isLoading ? (
          <div className="bg-white rounded-xl border border-slate-200/70 p-12 text-center shadow-2xs space-y-3">
            <Loader2 className="w-6 h-6 text-slate-700 animate-spin mx-auto" />
            <p className="text-xs text-slate-500 font-medium">Loading orders data...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200/70 p-12 text-center shadow-2xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">No Orders Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {hasActiveFilters
                  ? "No website orders match your active filter criteria. Try adjusting or clearing your filters."
                  : "When customers submit orders through your published website, they will appear here in real-time."}
              </p>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Desktop Table (lg and above) */}
            <div className="hidden lg:block bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/75 border-b border-slate-200/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="py-3 px-4">Order</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Fulfillment</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => {
                    const statusMeta = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                    const StatusIcon = statusMeta.icon;

                    return (
                      <tr
                        key={order.id}
                        onClick={() => setActiveOrderDetail(order)}
                        className="hover:bg-slate-50/60 transition-colors group cursor-pointer"
                      >
                        {/* Order & Date */}
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-bold text-slate-900 group-hover:text-blue-600 transition">
                            #{order.orderNumber}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {formatDateTime(order.createdAt)}
                          </div>
                        </td>

                        {/* Customer */}
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-semibold text-slate-900">{order.customerName}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            <a
                              href={`tel:${order.customerPhone}`}
                              onClick={(e) => e.stopPropagation()}
                              className="hover:underline text-slate-600"
                            >
                              {order.customerPhone}
                            </a>
                          </div>
                          {order.customerAddress && (
                            <div className="text-[11px] text-slate-400 truncate max-w-[180px] mt-0.5" title={order.customerAddress}>
                              {order.customerAddress}
                            </div>
                          )}
                        </td>

                        {/* Ordered Items Preview */}
                        <td className="py-3.5 px-4 align-top">
                          <div className="space-y-1">
                            {(order.items || []).slice(0, 2).map((item, idx) => (
                              <div key={idx} className="text-[11px] text-slate-700 flex items-center gap-1.5">
                                <span className="font-bold text-slate-900">{item.quantity}×</span>
                                <span className="truncate max-w-[160px]">{item.productName}</span>
                              </div>
                            ))}
                            {(order.items || []).length > 2 && (
                              <span className="text-[10px] font-semibold text-slate-400">
                                +{(order.items || []).length - 2} more item(s)
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Order Total */}
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <div className="font-bold text-slate-900 text-sm">
                            {formatCurrency(order.total)}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            Subtotal: {formatCurrency(order.subtotal)}
                          </div>
                        </td>

                        {/* Payment Method & Status */}
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <span className="text-slate-800 font-semibold uppercase text-[11px] block">
                            {order.paymentMethod || "COD"}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border mt-1 ${
                              order.paymentStatus === "paid"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                : order.paymentStatus === "failed"
                                ? "bg-rose-50 text-rose-700 border-rose-200"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }`}
                          >
                            {order.paymentStatus || "pending"}
                          </span>
                        </td>

                        {/* Fulfillment */}
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700">
                            {order.fulfillmentType === "pickup" ? (
                              <>
                                <ShoppingBag className="w-3 h-3 text-slate-500" />
                                <span>Pickup</span>
                              </>
                            ) : (
                              <>
                                <Truck className="w-3 h-3 text-slate-500" />
                                <span>Delivery</span>
                              </>
                            )}
                          </span>
                        </td>

                        {/* Status Badge */}
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusMeta.badgeBg} ${statusMeta.badgeText} ${statusMeta.badgeBorder}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotBg}`} />
                            <StatusIcon className="w-3 h-3" />
                            <span>{statusMeta.label}</span>
                          </span>
                        </td>

                        {/* Row Actions */}
                        <td
                          className="py-3.5 px-4 align-top text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Primary Workflow Advance Button */}
                            {statusMeta.nextStatus && (
                              <button
                                type="button"
                                onClick={() => handleUpdateStatus(order.id, statusMeta.nextStatus)}
                                disabled={isUpdatingStatus}
                                className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold transition shadow-2xs disabled:opacity-50"
                              >
                                {statusMeta.nextLabel}
                              </button>
                            )}

                            {/* Cancel Button */}
                            {order.status !== "delivered" && order.status !== "cancelled" && (
                              <button
                                type="button"
                                onClick={() => setOrderToCancel(order)}
                                className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                title="Cancel Order"
                              >
                                <XCircle className="w-4 h-4" />
                              </button>
                            )}

                            {/* Delete Button */}
                            <button
                              type="button"
                              onClick={() => setOrderToDelete(order)}
                              className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                              title="Delete Order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>

                            {/* View Detail Button */}
                            <button
                              type="button"
                              onClick={() => setActiveOrderDetail(order)}
                              className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Card Layout (< 1024px) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-3">
              {orders.map((order) => {
                const statusMeta = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                const StatusIcon = statusMeta.icon;

                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-3.5 shadow-2xs hover:border-slate-300 transition"
                  >
                    {/* Card Header: Order #, Status, Date */}
                    <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div>
                        <div className="font-bold text-slate-900 text-sm">
                          #{order.orderNumber}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {formatDateTime(order.createdAt)}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusMeta.badgeBg} ${statusMeta.badgeText} ${statusMeta.badgeBorder}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        <span>{statusMeta.label}</span>
                      </span>
                    </div>

                    {/* Customer Info */}
                    <div className="space-y-1 text-xs">
                      <div className="font-semibold text-slate-900">{order.customerName}</div>
                      <div className="text-slate-600 flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <a href={`tel:${order.customerPhone}`} className="hover:underline">
                          {order.customerPhone}
                        </a>
                      </div>
                      {order.customerAddress && (
                        <div className="text-slate-500 flex items-start gap-1.5">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{order.customerAddress}</span>
                        </div>
                      )}
                    </div>

                    {/* Ordered Items Preview */}
                    <div className="bg-slate-50 rounded-lg p-2.5 text-xs space-y-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Items ({(order.items || []).length})
                      </div>
                      {(order.items || []).map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-slate-700">
                          <span className="truncate pr-2">
                            <span className="font-bold text-slate-900">{item.quantity}×</span>{" "}
                            {item.productName}
                          </span>
                          <span className="font-medium shrink-0">
                            {formatCurrency(item.total)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Total & Meta Tags */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">
                          {order.paymentMethod || "COD"}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                            order.paymentStatus === "paid"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}
                        >
                          {order.paymentStatus || "pending"}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block leading-tight">Total</span>
                        <span className="text-sm font-bold text-slate-900">
                          {formatCurrency(order.total)}
                        </span>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveOrderDetail(order)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-medium transition"
                      >
                        Details
                      </button>

                      <div className="flex items-center gap-1.5">
                        {statusMeta.nextStatus && (
                          <button
                            type="button"
                            onClick={() => handleUpdateStatus(order.id, statusMeta.nextStatus)}
                            disabled={isUpdatingStatus}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition active:scale-[0.98] disabled:opacity-50"
                          >
                            {statusMeta.nextLabel}
                          </button>
                        )}

                        {order.status !== "delivered" && order.status !== "cancelled" && (
                          <button
                            type="button"
                            onClick={() => setOrderToCancel(order)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Cancel Order"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setOrderToDelete(order)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ======================================================
          5. ORDER DETAILS MODAL (ENTERPRISE SAAS QUALITY)
      ====================================================== */}
      {activeOrderDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200/80 overflow-hidden">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-base">
                      Order #{activeOrderDetail.orderNumber}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        STATUS_CONFIG[activeOrderDetail.status]?.badgeBg
                      } ${STATUS_CONFIG[activeOrderDetail.status]?.badgeText} ${
                        STATUS_CONFIG[activeOrderDetail.status]?.badgeBorder
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          STATUS_CONFIG[activeOrderDetail.status]?.dotBg
                        }`}
                      />
                      <span>{STATUS_CONFIG[activeOrderDetail.status]?.label}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Placed on {formatDateTime(activeOrderDetail.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                  title="Print Slip"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOrderDetail(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                  title="Close Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              {/* Order Progression Stepper */}
              <div className="bg-slate-50/80 border border-slate-200/60 rounded-xl p-3.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  Order Progression
                </div>
                <div className="flex items-center justify-between relative px-2">
                  {STATUS_WORKFLOW.map((step, idx) => {
                    const currentIdx = STATUS_WORKFLOW.indexOf(activeOrderDetail.status);
                    const isDone = activeOrderDetail.status !== "cancelled" && currentIdx >= idx;
                    const isCurrent = activeOrderDetail.status === step;
                    const isCancelled = activeOrderDetail.status === "cancelled";

                    return (
                      <div key={step} className="flex-1 flex flex-col items-center relative z-1">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                            isCancelled
                              ? "bg-slate-200 text-slate-400"
                              : isDone
                              ? "bg-slate-900 text-white"
                              : "bg-slate-200 text-slate-500"
                          } ${isCurrent ? "ring-4 ring-slate-900/15" : ""}`}
                        >
                          {idx + 1}
                        </div>
                        <span
                          className={`text-[10px] font-medium mt-1 capitalize ${
                            isCurrent
                              ? "text-slate-900 font-bold"
                              : isDone
                              ? "text-slate-700"
                              : "text-slate-400"
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {activeOrderDetail.status === "cancelled" && (
                  <div className="mt-3 p-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>This order has been cancelled and is inactive.</span>
                  </div>
                )}
              </div>

              {/* Two Column Grid: Customer Info & Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Customer Details */}
                <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 space-y-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Customer Information
                  </div>
                  <div className="font-bold text-slate-900 text-sm">
                    {activeOrderDetail.customerName}
                  </div>
                  <div className="text-xs text-slate-600 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`tel:${activeOrderDetail.customerPhone}`} className="hover:underline">
                      {activeOrderDetail.customerPhone}
                    </a>
                  </div>
                  {activeOrderDetail.customerEmail && (
                    <div className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>{activeOrderDetail.customerEmail}</span>
                    </div>
                  )}

                  {/* Customer Quick WhatsApp Contact */}
                  <div className="pt-1.5 flex items-center gap-2">
                    <a
                      href={`https://wa.me/91${activeOrderDetail.customerPhone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(
                        `Hello ${activeOrderDetail.customerName}, regarding your website order #${activeOrderDetail.orderNumber}:`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Customer</span>
                    </a>
                  </div>
                </div>

                {/* Delivery & Payment Details */}
                <div className="bg-white border border-slate-200/70 rounded-xl p-3.5 space-y-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Fulfillment & Payment
                  </div>
                  <div className="text-xs text-slate-700 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{activeOrderDetail.customerAddress || "No address provided"}</span>
                  </div>
                  <div className="text-xs text-slate-700 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      Payment: <strong className="uppercase">{activeOrderDetail.paymentMethod || "COD"}</strong> (
                      {activeOrderDetail.paymentStatus || "pending"})
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      Fulfillment:{" "}
                      <strong>
                        {activeOrderDetail.fulfillmentType === "pickup" ? "Self Pickup" : "Standard Delivery"}
                      </strong>
                    </span>
                  </div>
                  {activeOrderDetail.notes && (
                    <div className="text-xs text-slate-600 bg-amber-50/70 p-2 rounded-lg border border-amber-200/80">
                      <strong>Customer Notes:</strong> {activeOrderDetail.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* Order Items Table */}
              <div className="space-y-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Ordered Products ({(activeOrderDetail.items || []).length})
                </div>
                <div className="border border-slate-200/80 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">Product</th>
                        <th className="py-2.5 px-2 text-center">Qty</th>
                        <th className="py-2.5 px-3 text-right">Price</th>
                        <th className="py-2.5 px-3 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(activeOrderDetail.items || []).map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="py-2.5 px-3 text-slate-900">
                            <div className="flex items-center gap-2">
                              {item.imageUrl ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={item.imageUrl}
                                  alt={item.productName}
                                  className="w-7 h-7 rounded-md object-cover border border-slate-200 shrink-0"
                                />
                              ) : (
                                <div className="w-7 h-7 rounded-md bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                </div>
                              )}
                              <span className="font-medium truncate max-w-[220px]">{item.productName}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-center font-bold text-slate-700">
                            {item.quantity}
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-600">
                            {formatCurrency(item.price)}
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                            {formatCurrency(item.total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Financial Breakdown */}
              <div className="bg-slate-50/80 border border-slate-200/60 rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatCurrency(activeOrderDetail.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping & Delivery</span>
                  <span className="font-medium">
                    {activeOrderDetail.shipping > 0
                      ? formatCurrency(activeOrderDetail.shipping)
                      : "FREE"}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-1.5 flex justify-between text-sm font-bold text-slate-900">
                  <span>Grand Total</span>
                  <span className="text-base text-slate-900 font-extrabold">
                    {formatCurrency(activeOrderDetail.total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="px-5 py-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 bg-slate-50/70 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOrderToDelete(activeOrderDetail)}
                  className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold transition"
                >
                  Delete Order
                </button>
              </div>

              <div className="flex items-center gap-2">
                {activeOrderDetail.status !== "delivered" && activeOrderDetail.status !== "cancelled" && (
                  <button
                    type="button"
                    onClick={() => setOrderToCancel(activeOrderDetail)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold transition"
                  >
                    Cancel Order
                  </button>
                )}

                {STATUS_CONFIG[activeOrderDetail.status]?.nextStatus && (
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateStatus(
                        activeOrderDetail.id,
                        STATUS_CONFIG[activeOrderDetail.status].nextStatus
                      )
                    }
                    disabled={isUpdatingStatus}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition shadow-2xs disabled:opacity-50"
                  >
                    {STATUS_CONFIG[activeOrderDetail.status].nextLabel}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================
          6. CONFIRM CANCELLATION DIALOG
      ====================================================== */}
      {orderToCancel && (
        <div className="fixed inset-0 z-60 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold mx-auto">
              <AlertTriangle className="w-5 h-5" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-bold text-slate-900 text-base">Cancel Order?</h3>
              <p className="text-xs text-slate-500">
                Are you sure you want to cancel order <strong>#{orderToCancel.orderNumber}</strong>{" "}
                from {orderToCancel.customerName}?
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Cancellation Reason (Optional)
              </label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="e.g. Out of stock, customer requested cancellation..."
                rows={2}
                className="w-full p-2.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:border-slate-900 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setOrderToCancel(null);
                  setCancelReason("");
                }}
                disabled={isUpdatingStatus}
                className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition"
              >
                Keep Order
              </button>

              <button
                type="button"
                onClick={handleConfirmCancel}
                disabled={isUpdatingStatus}
                className="flex-1 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition shadow-xs disabled:opacity-50"
              >
                {isUpdatingStatus ? "Cancelling..." : "Confirm Cancellation"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================
          7. CONFIRM DELETION DIALOG
      ====================================================== */}
      {orderToDelete && (
        <div className="fixed inset-0 z-60 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl border border-slate-200/80">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold mx-auto">
              <Trash2 className="w-5 h-5" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-bold text-slate-900 text-base">Permanently Delete Order?</h3>
              <p className="text-xs text-slate-500">
                Order <strong>#{orderToDelete.orderNumber}</strong> and all associated items will be
                permanently deleted from your database. This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setOrderToDelete(null)}
                disabled={isDeletingOrder}
                className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition"
              >
                Go Back
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeletingOrder}
                className="flex-1 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition shadow-xs disabled:opacity-50"
              >
                {isDeletingOrder ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
