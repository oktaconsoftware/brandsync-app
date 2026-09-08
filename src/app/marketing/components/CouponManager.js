"use client";

import { useEffect, useState } from "react";
import {
  Copy,
  Check,
  Plus,
  TicketPercent,
  Trash2,
  Power,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";

export default function CouponManager({
  marketer,
}) {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showCreateForm, setShowCreateForm] =
    useState(false);

  const [copiedId, setCopiedId] = useState(null);

  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    maxDiscountAmount: "",
    usageLimit: "",
    validFrom: "",
    validUntil: "",
  });

  const loadCoupons = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        "/api/marketing/coupons",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to load coupons."
        );
      }

      setCoupons(data.coupons || []);
    } catch (error) {
      console.error(
        "LOAD_COUPONS_ERROR:",
        error
      );

      toast.error(
        error?.message ||
          "Failed to load coupons."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "code"
          ? value
              .toUpperCase()
              .replace(/[^A-Z0-9_-]/g, "")
          : value,
    }));
  };

  const resetForm = () => {
    setForm({
      code: "",
      discountType: "percentage",
      discountValue: "",
      maxDiscountAmount: "",
      usageLimit: "",
      validFrom: "",
      validUntil: "",
    });
  };

  const handleCreateCoupon = async (
    event
  ) => {
    event.preventDefault();

    if (!form.code.trim()) {
      toast.error("Enter a coupon code.");
      return;
    }

    if (!form.discountValue) {
      toast.error("Enter a discount value.");
      return;
    }

    if (
      Number(form.discountValue) <= 0
    ) {
      toast.error(
        "Discount must be greater than 0."
      );
      return;
    }

    if (
      form.discountType === "percentage" &&
      Number(form.discountValue) > 100
    ) {
      toast.error(
        "Percentage discount cannot be greater than 100%."
      );
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "/api/marketing/coupons",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            code: form.code.trim(),
            discountType:
              form.discountType,
            discountValue:
              Number(form.discountValue),
            maxDiscountAmount:
              form.maxDiscountAmount
                ? Number(
                    form.maxDiscountAmount
                  )
                : null,
            usageLimit:
              form.usageLimit
                ? Number(form.usageLimit)
                : null,
            validFrom:
              form.validFrom || null,
            validUntil:
              form.validUntil || null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to create coupon."
        );
      }

      toast.success(
        "Coupon created successfully."
      );

      setCoupons((previous) => [
        data.coupon,
        ...previous,
      ]);

      resetForm();
      setShowCreateForm(false);
    } catch (error) {
      console.error(
        "CREATE_COUPON_ERROR:",
        error
      );

      toast.error(
        error?.message ||
          "Failed to create coupon."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCopyCoupon = async (coupon) => {
    try {
      await navigator.clipboard.writeText(
        coupon.code
      );

      setCopiedId(coupon.id);

      toast.success(
        `${coupon.code} copied!`
      );

      window.setTimeout(() => {
        setCopiedId(null);
      }, 1800);
    } catch (error) {
      console.error(
        "COPY_COUPON_ERROR:",
        error
      );

      toast.error(
        "Failed to copy coupon code."
      );
    }
  };

  const handleToggleStatus = async (
    coupon
  ) => {
    const nextStatus =
      coupon.status === "active"
        ? "inactive"
        : "active";

    try {
      const response = await fetch(
        "/api/marketing/coupons",
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id: coupon.id,
            discountType:
              coupon.discountType,
            discountValue:
              Number(
                coupon.discountValue || 0
              ),
            maxDiscountAmount:
              coupon.maxDiscountAmount !==
              null
                ? Number(
                    coupon.maxDiscountAmount
                  )
                : null,
            usageLimit:
              coupon.usageLimit !== null
                ? Number(coupon.usageLimit)
                : null,
            validFrom:
              coupon.validFrom || null,
            validUntil:
              coupon.validUntil || null,
            status: nextStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to update coupon."
        );
      }

      setCoupons((previous) =>
        previous.map((item) =>
          item.id === coupon.id
            ? {
                ...item,
                ...data.coupon,
              }
            : item
        )
      );

      toast.success(
        nextStatus === "active"
          ? "Coupon activated."
          : "Coupon deactivated."
      );
    } catch (error) {
      console.error(
        "TOGGLE_COUPON_ERROR:",
        error
      );

      toast.error(
        error?.message ||
          "Failed to update coupon."
      );
    }
  };

  const handleDeleteCoupon = async (
    coupon
  ) => {
    const confirmed = window.confirm(
      coupon.usedCount > 0
        ? `This coupon has already been used ${coupon.usedCount} time(s). It will be deactivated instead of deleted. Continue?`
        : `Delete coupon ${coupon.code}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/marketing/coupons?id=${encodeURIComponent(
          coupon.id
        )}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to delete coupon."
        );
      }

      if (data.deactivated) {
        setCoupons((previous) =>
          previous.map((item) =>
            item.id === coupon.id
              ? {
                  ...item,
                  status: "inactive",
                }
              : item
          )
        );

        toast.success(
          "Coupon deactivated."
        );
      } else {
        setCoupons((previous) =>
          previous.filter(
            (item) =>
              item.id !== coupon.id
          )
        );

        toast.success(
          "Coupon deleted."
        );
      }
    } catch (error) {
      console.error(
        "DELETE_COUPON_ERROR:",
        error
      );

      toast.error(
        error?.message ||
          "Failed to delete coupon."
      );
    }
  };

  const formatDate = (value) => {
    if (!value) {
      return "No limit";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const getDiscountLabel = (coupon) => {
    const value = Number(
      coupon.discountValue || 0
    );

    if (
      coupon.discountType ===
      "percentage"
    ) {
      const maxAmount =
        coupon.maxDiscountAmount !== null &&
        coupon.maxDiscountAmount !==
          undefined
          ? Number(
              coupon.maxDiscountAmount
            )
          : null;

      return maxAmount
        ? `${value}% OFF up to ₹${maxAmount.toLocaleString(
            "en-IN"
          )}`
        : `${value}% OFF`;
    }

    return `₹${value.toLocaleString(
      "en-IN"
    )} OFF`;
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <TicketPercent
                  size={19}
                />
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                  Coupon Management
                </h2>

                <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
                  Create special offers and track
                  coupon usage from your referrals.
                </p>
              </div>
            </div>

            {marketer?.marketingCode && (
              <p className="text-xs text-slate-400 font-mono mt-3">
                Marketing Code:{" "}
                {marketer.marketingCode}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadCoupons}
              className="h-10 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw
                size={14}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => {
                setShowCreateForm(
                  (previous) =>
                    !previous
                );
              }}
              className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus size={15} />
              Create Coupon
            </button>
          </div>
        </div>
      </div>

      {/* CREATE FORM */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateCoupon}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Create New Coupon
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                This coupon will automatically belong to
                your marketing account.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setShowCreateForm(false)
              }
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* CODE */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Coupon Code
              </label>

              <input
                type="text"
                name="code"
                value={form.code}
                onChange={handleChange}
                placeholder="ONKAR10"
                maxLength={50}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-mono text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              />
            </div>

            {/* DISCOUNT TYPE */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Discount Type
              </label>

              <select
                name="discountType"
                value={form.discountType}
                onChange={handleChange}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              >
                <option value="percentage">
                  Percentage
                </option>
                <option value="fixed">
                  Fixed Amount
                </option>
              </select>
            </div>

            {/* DISCOUNT VALUE */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {form.discountType ===
                "percentage"
                  ? "Discount Percentage"
                  : "Discount Amount"}
              </label>

              <input
                type="number"
                name="discountValue"
                value={
                  form.discountValue
                }
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder={
                  form.discountType ===
                  "percentage"
                    ? "10"
                    : "500"
                }
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              />
            </div>

            {/* MAX DISCOUNT */}
            {form.discountType ===
              "percentage" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Maximum Discount
                </label>

                <input
                  type="number"
                  name="maxDiscountAmount"
                  value={
                    form.maxDiscountAmount
                  }
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="500"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                />

                <p className="text-[11px] text-slate-400 mt-1">
                  Leave empty for no maximum.
                </p>
              </div>
            )}

            {/* USAGE LIMIT */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Usage Limit
              </label>

              <input
                type="number"
                name="usageLimit"
                value={
                  form.usageLimit
                }
                onChange={handleChange}
                min="1"
                step="1"
                placeholder="100"
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              />

              <p className="text-[11px] text-slate-400 mt-1">
                Leave empty for unlimited usage.
              </p>
            </div>

            {/* VALID FROM */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Valid From
              </label>

              <input
                type="datetime-local"
                name="validFrom"
                value={
                  form.validFrom
                }
                onChange={handleChange}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              />
            </div>

            {/* VALID UNTIL */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Valid Until
              </label>

              <input
                type="datetime-local"
                name="validUntil"
                value={
                  form.validUntil
                }
                onChange={handleChange}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              />
            </div>
          </div>

          <div className="flex justify-end mt-5">
            <button
              type="submit"
              disabled={saving}
              className="h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <RefreshCw
                    size={14}
                    className="animate-spin"
                  />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={15} />
                  Create Coupon
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* COUPON LIST */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Your Coupons
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            {coupons.length} coupon
            {coupons.length === 1
              ? ""
              : "s"} created
          </p>
        </div>

        {loading ? (
          <div className="p-10 flex items-center justify-center text-sm text-slate-500">
            <RefreshCw
              size={17}
              className="animate-spin mr-2"
            />
            Loading coupons...
          </div>
        ) : coupons.length === 0 ? (
          <div className="p-10 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto">
              <TicketPercent
                size={22}
              />
            </div>

            <p className="text-sm font-semibold text-slate-800 mt-3">
              No coupons yet
            </p>

            <p className="text-xs text-slate-500 mt-1">
              Create your first coupon to offer
              special discounts to clients.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {coupons.map((coupon) => {
              const isActive =
                coupon.status ===
                "active";

              const usageText =
                coupon.usageLimit !==
                  null &&
                coupon.usageLimit !==
                  undefined
                  ? `${coupon.usedCount || 0} / ${coupon.usageLimit}`
                  : `${coupon.usedCount || 0} used`;

              return (
                <div
                  key={coupon.id}
                  className="p-5 sm:p-6 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                          <span className="font-mono text-sm font-semibold text-slate-800">
                            {coupon.code}
                          </span>
                        </div>

                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : "bg-slate-100 text-slate-500 border border-slate-200"
                          }`}
                        >
                          {isActive
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3">
                        <div>
                          <p className="text-[11px] text-slate-400 uppercase tracking-wide font-semibold">
                            Discount
                          </p>

                          <p className="text-sm text-slate-700 font-semibold mt-0.5">
                            {getDiscountLabel(
                              coupon
                            )}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] text-slate-400 uppercase tracking-wide font-semibold">
                            Usage
                          </p>

                          <p className="text-sm text-slate-700 font-semibold mt-0.5">
                            {usageText}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] text-slate-400 uppercase tracking-wide font-semibold">
                            Valid Until
                          </p>

                          <p className="text-sm text-slate-700 font-semibold mt-0.5">
                            {formatDate(
                              coupon.validUntil
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCoupon(
                            coupon
                          )
                        }
                        className="h-10 px-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                        title="Copy coupon code"
                      >
                        {copiedId ===
                        coupon.id ? (
                          <Check
                            size={14}
                          />
                        ) : (
                          <Copy
                            size={14}
                          />
                        )}

                        {copiedId ===
                        coupon.id
                          ? "Copied"
                          : "Copy"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleToggleStatus(
                            coupon
                          )
                        }
                        className={`h-10 px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${
                          isActive
                            ? "bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100"
                        }`}
                        title={
                          isActive
                            ? "Deactivate coupon"
                            : "Activate coupon"
                        }
                      >
                        <Power
                          size={14}
                        />

                        {isActive
                          ? "Disable"
                          : "Enable"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteCoupon(
                            coupon
                          )
                        }
                        className="h-10 w-10 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 inline-flex items-center justify-center cursor-pointer"
                        title="Delete coupon"
                      >
                        <Trash2
                          size={14}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}