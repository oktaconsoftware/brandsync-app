"use client";

import { useEffect, useState } from "react";
import {
  Copy,
  Check,
  Megaphone,
  TicketPercent,
  RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";

export default function CopyLinkBox({
  marketingCode,
  marketerName,
}) {
  const [copied, setCopied] = useState(false);
  const [copiedCouponId, setCopiedCouponId] = useState(null);
  const [origin, setOrigin] = useState("");
  const [coupons, setCoupons] = useState([]);
  const [loadingCoupons, setLoadingCoupons] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const cleanMarketingCode =
    typeof marketingCode === "string"
      ? marketingCode.trim()
      : "";

  const cleanMarketerName =
    typeof marketerName === "string"
      ? marketerName.trim()
      : "";

  /*
   * ----------------------------------------------------------
   * REFERRAL LINK
   * ----------------------------------------------------------
   */

  const params = new URLSearchParams();

  if (cleanMarketingCode) {
    params.set("ref", cleanMarketingCode);
  }

  if (cleanMarketerName) {
    params.set("name", cleanMarketerName);
  }

  params.set("mode", "signup");

  const path = `/auth?${params.toString()}`;

  const referralLink = origin
    ? `${origin}${path}`
    : path;

  /*
   * ----------------------------------------------------------
   * LOAD COUPONS
   * ----------------------------------------------------------
   */

  const loadCoupons = async () => {
    setLoadingCoupons(true);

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

      /*
       * Only show active coupons here.
       */
      const activeCoupons = (
        data?.coupons || []
      ).filter(
        (coupon) =>
          coupon?.status === "active"
      );

      setCoupons(activeCoupons);
    } catch (error) {
      console.error(
        "LOAD_REFERRAL_COUPONS_ERROR:",
        error
      );
    } finally {
      setLoadingCoupons(false);
    }
  };

  useEffect(() => {
    if (cleanMarketingCode) {
      loadCoupons();
    }
  }, [cleanMarketingCode]);

  /*
   * ----------------------------------------------------------
   * COPY FALLBACK
   * ----------------------------------------------------------
   */

  const fallbackCopy = (text) => {
    const textarea =
      document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute(
      "readonly",
      ""
    );

    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(
      0,
      textarea.value.length
    );

    let success = false;

    try {
      success =
        document.execCommand("copy");
    } catch (error) {
      console.error(
        "COPY_FALLBACK_ERROR:",
        error
      );
    }

    document.body.removeChild(textarea);

    return success;
  };

  /*
   * ----------------------------------------------------------
   * COPY REFERRAL LINK
   * ----------------------------------------------------------
   */

  const handleCopyReferral = async () => {
    if (!cleanMarketingCode) {
      toast.error(
        "Referral code is not available."
      );
      return;
    }

    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${path}`
        : referralLink;

    try {
      let success = false;

      if (
        typeof navigator !==
          "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard
          .writeText === "function"
      ) {
        try {
          await navigator.clipboard.writeText(
            fullUrl
          );

          success = true;
        } catch (clipboardError) {
          console.warn(
            "Clipboard API failed:",
            clipboardError
          );
        }
      }

      if (!success) {
        success =
          fallbackCopy(fullUrl);
      }

      if (!success) {
        throw new Error(
          "Copy operation failed."
        );
      }

      setCopied(true);

      toast.success(
        "Referral link copied!"
      );

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(
        "COPY_REFERRAL_LINK_ERROR:",
        error
      );

      toast.error(
        "Failed to copy link."
      );
    }
  };

  /*
   * ----------------------------------------------------------
   * COPY COUPON
   * ----------------------------------------------------------
   */

  const handleCopyCoupon = async (
    coupon
  ) => {
    if (!coupon?.code) {
      return;
    }

    try {
      let success = false;

      if (
        typeof navigator !==
          "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard
          .writeText === "function"
      ) {
        try {
          await navigator.clipboard.writeText(
            coupon.code
          );

          success = true;
        } catch (clipboardError) {
          console.warn(
            "Coupon clipboard failed:",
            clipboardError
          );
        }
      }

      if (!success) {
        success = fallbackCopy(
          coupon.code
        );
      }

      if (!success) {
        throw new Error(
          "Coupon copy failed."
        );
      }

      setCopiedCouponId(coupon.id);

      toast.success(
        `${coupon.code} copied!`
      );

      window.setTimeout(() => {
        setCopiedCouponId(null);
      }, 1800);
    } catch (error) {
      console.error(
        "COPY_COUPON_ERROR:",
        error
      );

      toast.error(
        "Failed to copy coupon."
      );
    }
  };

  /*
   * ----------------------------------------------------------
   * COUPON LABEL
   * ----------------------------------------------------------
   */

  const getCouponLabel = (coupon) => {
    const discountValue = Number(
      coupon?.discountValue || 0
    );

    if (
      coupon?.discountType ===
      "percentage"
    ) {
      if (
        coupon?.maxDiscountAmount !==
          null &&
        coupon?.maxDiscountAmount !==
          undefined
      ) {
        const maxAmount = Number(
          coupon.maxDiscountAmount
        );

        if (
          Number.isFinite(maxAmount) &&
          maxAmount > 0
        ) {
          return `${discountValue}% OFF up to ₹${maxAmount.toLocaleString(
            "en-IN"
          )}`;
        }
      }

      return `${discountValue}% OFF`;
    }

    return `₹${discountValue.toLocaleString(
      "en-IN"
    )} OFF`;
  };

  /*
   * ----------------------------------------------------------
   * RENDER
   * ----------------------------------------------------------
   */

  return (
    <div className="space-y-4">
      {/* =====================================================
          REFERRAL LINK
      ====================================================== */}
      <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm p-5 sm:p-6 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:border-slate-300">
        <div className="absolute right-0 top-0 opacity-[0.03] translate-x-4 -translate-y-4 pointer-events-none">
          <Megaphone size={140} />
        </div>

        <div className="relative">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <h3 className="font-semibold text-slate-900 text-base sm:text-lg">
                Your Unique Signup Link
              </h3>

              <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
                Share this link with clients. Signups
                through this link are automatically
                credited to your account and sub-teams.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-2 w-full lg:w-auto">
              <div
                className="flex-1 lg:w-96 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-mono text-slate-600 truncate select-all leading-tight flex items-center min-h-11"
                title={referralLink}
              >
                {cleanMarketingCode
                  ? referralLink
                  : "Referral code is not available"}
              </div>

              <button
                type="button"
                onClick={handleCopyReferral}
                disabled={!cleanMarketingCode}
                className="h-11 px-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:hover:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 active:scale-95 transition-all shrink-0 cursor-pointer shadow-sm shadow-blue-500/10 border border-blue-600 disabled:border-slate-300"
              >
                {copied ? (
                  <Check size={14} />
                ) : (
                  <Copy size={14} />
                )}

                {copied
                  ? "Copied!"
                  : "Copy Link"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          ACTIVE COUPONS
      ====================================================== */}
      {cleanMarketingCode && (
        <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <TicketPercent
                    size={18}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 text-base">
                    Your Active Coupons
                  </h3>

                  <p className="text-xs text-slate-500 font-normal mt-0.5">
                    Share these coupon codes with your
                    clients.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={loadCoupons}
              disabled={loadingCoupons}
              className="h-9 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              <RefreshCw
                size={13}
                className={
                  loadingCoupons
                    ? "animate-spin"
                    : ""
                }
              />
              Refresh
            </button>
          </div>

          {loadingCoupons ? (
            <div className="py-8 flex items-center justify-center text-xs text-slate-500">
              <RefreshCw
                size={15}
                className="animate-spin mr-2"
              />
              Loading coupons...
            </div>
          ) : coupons.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-7 text-center">
              <TicketPercent
                size={22}
                className="mx-auto text-slate-300"
              />

              <p className="text-sm font-semibold text-slate-700 mt-2">
                No active coupons
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Create a coupon from the Coupons section.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {coupons.map((coupon) => (
                <div
                  key={coupon.id}
                  className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                        Coupon Code
                      </p>

                      <p className="font-mono text-base font-semibold text-slate-900 mt-1 truncate">
                        {coupon.code}
                      </p>
                    </div>

                    <span className="shrink-0 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-semibold">
                      Active
                    </span>
                  </div>

                  <div className="mt-3">
                    <p className="text-sm font-semibold text-blue-600">
                      {getCouponLabel(coupon)}
                    </p>

                    <div className="flex items-center justify-between gap-3 mt-2">
                      <p className="text-[11px] text-slate-400">
                        {coupon.usageLimit !==
                          null &&
                        coupon.usageLimit !==
                          undefined
                          ? `${coupon.usedCount || 0} / ${coupon.usageLimit} used`
                          : `${coupon.usedCount || 0} used`}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCoupon(
                            coupon
                          )
                        }
                        className="h-8 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedCouponId ===
                        coupon.id ? (
                          <Check size={12} />
                        ) : (
                          <Copy size={12} />
                        )}

                        {copiedCouponId ===
                        coupon.id
                          ? "Copied"
                          : "Copy"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}