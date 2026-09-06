"use client";

import {
  Store,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  User,
  IndianRupee,
  Percent,
} from "lucide-react";

export default function ReferralsTab({
  loadingReferrals,
  referrals = [],
  getReferrerName,
}) {
  const isPaid = (business) => {
    const status = String(
      business?.paymentStatus || ""
    ).toLowerCase();

    return [
      "active",
      "paid",
      "success",
      "successful",
      "completed",
    ].includes(status);
  };

  const getNumber = (...values) => {
    for (const value of values) {
      const number = Number(value);

      if (
        Number.isFinite(number) &&
        number >= 0
      ) {
        return number;
      }
    }

    return null;
  };

  const getOriginalAmount = (business) => {
    return getNumber(
      business?.originalAmount,
      business?.planPrice,
      business?.basePrice,
      business?.price
    );
  };

  const getDiscountPercentage = (
    business
  ) => {
    return getNumber(
      business?.discountPercentage,
      business?.discountPercent
    );
  };

  const getDiscountAmount = (business) => {
    const directDiscount = getNumber(
      business?.discountAmount
    );

    if (directDiscount !== null) {
      return directDiscount;
    }

    const originalAmount =
      getOriginalAmount(business);

    const discountPercentage =
      getDiscountPercentage(business);

    if (
      originalAmount !== null &&
      discountPercentage !== null
    ) {
      return (
        (originalAmount *
          discountPercentage) /
        100
      );
    }

    return null;
  };

  const getFinalAmount = (business) => {
    return getNumber(
      business?.finalAmount,
      business?.paidAmount,
      business?.amountPaid,
      business?.customerPaidAmount
    );
  };

  const getCommissionAmount = (
    business
  ) => {
    return getNumber(
      business?.commissionAmount,
      business?.mdCommission,
      business?.directorCommission
    );
  };

  const formatCurrency = (value) => {
    if (
      value === null ||
      value === undefined ||
      !Number.isFinite(Number(value))
    ) {
      return "—";
    }

    return `₹${Number(value).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits:
          Number(value) % 1 === 0
            ? 0
            : 2,
        maximumFractionDigits: 2,
      }
    )}`;
  };

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return date.toLocaleDateString(
      "en-IN",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* =========================================================
          HEADER
      ========================================================== */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-gray-800 text-sm md:text-base">
            Referred Clients
          </h3>

          <p className="text-xs text-gray-400 mt-0.5">
            Customers from your MD team
          </p>
        </div>

        <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
          Total: {referrals.length}
        </span>
      </div>

      {/* =========================================================
          DESKTOP TABLE
      ========================================================== */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3">
                Client / Brand
              </th>

              <th className="px-6 py-3">
                Salesperson
              </th>

              <th className="px-6 py-3">
                Status
              </th>

              <th className="px-6 py-3 text-right">
                Plan Price
              </th>

              <th className="px-6 py-3 text-right">
                Discount
              </th>

              <th className="px-6 py-3 text-right">
                Final Paid
              </th>

              <th className="px-6 py-3 text-right">
                MD Commission
              </th>

              <th className="px-6 py-3">
                Owner Contact
              </th>

              <th className="px-6 py-3 text-right">
                Registered
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loadingReferrals ? (
              [1, 2, 3, 4].map((item) => (
                <tr
                  key={item}
                  className="animate-pulse"
                >
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-32" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-24" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-6 bg-gray-100 rounded-full w-20" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-16 ml-auto" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-24" />
                  </td>

                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </td>
                </tr>
              ))
            ) : referrals.length === 0 ? (
              <tr>
                <td
                  colSpan="9"
                  className="px-6 py-14 text-center text-gray-500"
                >
                  <Store
                    size={36}
                    className="mx-auto text-gray-300 mb-3"
                  />

                  <p className="font-semibold text-gray-800 text-sm">
                    No clients referred yet
                  </p>

                  <p className="text-xs mt-1 text-gray-400">
                    Customers registered through your team will appear here.
                  </p>
                </td>
              </tr>
            ) : (
              referrals.map((biz) => {
                const paid = isPaid(biz);

                const originalAmount =
                  getOriginalAmount(biz);

                const discountPercentage =
                  getDiscountPercentage(
                    biz
                  );

                const discountAmount =
                  getDiscountAmount(biz);

                const finalAmount =
                  getFinalAmount(biz);

                const commissionAmount =
                  getCommissionAmount(
                    biz
                  );

                return (
                  <tr
                    key={biz.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* CLIENT */}
                    <td className="px-6 py-4">
                      <div className="min-w-[180px]">
                        <p className="font-semibold text-gray-900 truncate max-w-[240px]">
                          {biz.businessName ||
                            "Unnamed Business"}
                        </p>

                        <p className="text-xs text-gray-400 font-medium mt-0.5">
                          {biz.category ||
                            "Client"}
                        </p>
                      </div>
                    </td>

                    {/* SALESPERSON */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                        <User size={12} />

                        {getReferrerName
                          ? getReferrerName(
                              biz.marketingId ||
                                biz.marketingCode
                            )
                          : "Team Referral"}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-4">
                      {paid ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          <CheckCircle2
                            size={13}
                          />
                          Paid
                        </span>
                      ) : biz.isVerified ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                          <CheckCircle2
                            size={13}
                          />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                          <Clock size={13} />
                          Pending
                        </span>
                      )}
                    </td>

                    {/* PLAN PRICE */}
                    <td className="px-6 py-4 text-right">
                      <span className="text-xs font-medium text-gray-600">
                        {formatCurrency(
                          originalAmount
                        )}
                      </span>
                    </td>

                    {/* DISCOUNT */}
                    <td className="px-6 py-4 text-right">
                      {discountPercentage !==
                      null ? (
                        <div className="flex flex-col items-end">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600">
                            <Percent
                              size={11}
                            />
                            {discountPercentage}%
                          </span>

                          {discountAmount !==
                            null && (
                            <span className="text-[11px] text-gray-400 mt-0.5">
                              -
                              {formatCurrency(
                                discountAmount
                              )}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-xs">
                          —
                        </span>
                      )}
                    </td>

                    {/* FINAL PAID */}
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(
                          finalAmount
                        )}
                      </span>
                    </td>

                    {/* MD COMMISSION */}
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <IndianRupee
                          size={12}
                        />

                        {commissionAmount !==
                        null
                          ? Number(
                              commissionAmount
                            ).toLocaleString(
                              "en-IN",
                              {
                                maximumFractionDigits: 2,
                              }
                            )
                          : "—"}
                      </span>
                    </td>

                    {/* CONTACT */}
                    <td className="px-6 py-4">
                      <div className="space-y-1 min-w-[150px]">
                        <p className="font-medium text-gray-800 text-xs">
                          {biz.ownerName ||
                            "N/A"}
                        </p>

                        {biz.emailAddress && (
                          <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Mail
                              size={11}
                            />

                            <span className="truncate max-w-[180px]">
                              {
                                biz.emailAddress
                              }
                            </span>
                          </div>
                        )}

                        {biz.whatsappNumber && (
                          <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Phone
                              size={11}
                            />

                            <span>
                              {
                                biz.whatsappNumber
                              }
                            </span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* DATE */}
                    <td className="px-6 py-4 text-gray-400 text-xs font-medium text-right">
                      {formatDate(
                        biz.createdAt
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* =========================================================
          TABLET / MOBILE CARDS
      ========================================================== */}
      <div className="block lg:hidden p-4 space-y-4">
        {loadingReferrals ? (
          [1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 animate-pulse shadow-sm"
            >
              <div className="flex justify-between gap-3">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-100 rounded w-36" />
                  <div className="h-3 bg-gray-100 rounded w-24" />
                </div>

                <div className="h-6 bg-gray-100 rounded-full w-20" />
              </div>

              <div className="h-px bg-gray-100 w-full" />

              <div className="grid grid-cols-2 gap-4">
                <div className="h-4 bg-gray-100 rounded w-24" />
                <div className="h-4 bg-gray-100 rounded w-24 ml-auto" />
                <div className="h-4 bg-gray-100 rounded w-24" />
                <div className="h-4 bg-gray-100 rounded w-24 ml-auto" />
              </div>
            </div>
          ))
        ) : referrals.length === 0 ? (
          <div className="p-8 text-center text-gray-500 bg-white border border-gray-200 rounded-xl shadow-sm">
            <Store
              size={32}
              className="mx-auto text-gray-300 mb-2"
            />

            <p className="font-semibold text-gray-800 text-xs">
              No clients referred yet
            </p>

            <p className="text-[10px] mt-0.5 text-gray-400">
              Your team referrals will appear here.
            </p>
          </div>
        ) : (
          referrals.map((biz) => {
            const paid = isPaid(biz);

            const originalAmount =
              getOriginalAmount(biz);

            const discountPercentage =
              getDiscountPercentage(
                biz
              );

            const discountAmount =
              getDiscountAmount(biz);

            const finalAmount =
              getFinalAmount(biz);

            const commissionAmount =
              getCommissionAmount(
                biz
              );

            return (
              <div
                key={biz.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4"
              >
                {/* TOP */}
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm leading-tight truncate">
                      {biz.businessName ||
                        "Unnamed Business"}
                    </h4>

                    <p className="text-xs text-gray-400 mt-0.5 font-normal">
                      {biz.category ||
                        "Client Overview"}
                    </p>
                  </div>

                  {paid ? (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <CheckCircle2
                        size={11}
                      />
                      Paid
                    </span>
                  ) : biz.isVerified ? (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                      <CheckCircle2
                        size={11}
                      />
                      Active
                    </span>
                  ) : (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                      <Clock size={11} />
                      Pending
                    </span>
                  )}
                </div>

                {/* SALESPERSON */}
                <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-blue-50 border border-blue-100">
                  <span className="text-[10px] text-blue-600 font-semibold uppercase tracking-wider">
                    Salesperson
                  </span>

                  <span className="text-xs text-blue-800 font-semibold truncate max-w-[55%]">
                    {getReferrerName
                      ? getReferrerName(
                          biz.marketingId ||
                            biz.marketingCode
                        )
                      : "Team Referral"}
                  </span>
                </div>

                {/* PRICING */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2.5">
                    <span className="block text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-1">
                      Plan Price
                    </span>

                    <span className="text-sm font-semibold text-gray-800">
                      {formatCurrency(
                        originalAmount
                      )}
                    </span>
                  </div>

                  <div className="rounded-lg border border-orange-100 bg-orange-50 px-3 py-2.5">
                    <span className="block text-[10px] text-orange-500 uppercase tracking-wider font-semibold mb-1">
                      Discount
                    </span>

                    <span className="text-sm font-semibold text-orange-700">
                      {discountPercentage !==
                      null
                        ? `${discountPercentage}%`
                        : "—"}
                    </span>

                    {discountAmount !==
                      null && (
                      <span className="block text-[10px] text-orange-500 mt-0.5">
                        -
                        {formatCurrency(
                          discountAmount
                        )}
                      </span>
                    )}
                  </div>

                  <div className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2.5">
                    <span className="block text-[10px] text-emerald-600 uppercase tracking-wider font-semibold mb-1">
                      Final Paid
                    </span>

                    <span className="text-sm font-semibold text-emerald-800">
                      {formatCurrency(
                        finalAmount
                      )}
                    </span>
                  </div>

                  <div className="rounded-lg border border-purple-100 bg-purple-50 px-3 py-2.5">
                    <span className="block text-[10px] text-purple-600 uppercase tracking-wider font-semibold mb-1">
                      MD Commission
                    </span>

                    <span className="text-sm font-semibold text-purple-800">
                      {formatCurrency(
                        commissionAmount
                      )}
                    </span>
                  </div>
                </div>

                <hr className="border-gray-100" />

                {/* OWNER */}
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider font-semibold mb-1.5">
                    OWNER CONTACT
                  </span>

                  <div className="space-y-1.5">
                    {biz.ownerName && (
                      <div className="flex items-center gap-2 text-gray-700 text-xs font-medium">
                        <User
                          size={13}
                          className="text-gray-400 shrink-0"
                        />

                        <span className="truncate">
                          {biz.ownerName}
                        </span>
                      </div>
                    )}

                    {biz.emailAddress && (
                      <div className="flex items-center gap-2 text-gray-700 text-xs font-medium">
                        <Mail
                          size={13}
                          className="text-gray-400 shrink-0"
                        />

                        <span className="truncate">
                          {
                            biz.emailAddress
                          }
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* BOTTOM */}
                <div className="flex justify-between items-center gap-3 pt-1">
                  {biz.whatsappNumber ? (
                    <a
                      href={`https://wa.me/${String(
                        biz.whatsappNumber
                      ).replace(
                        /\D/g,
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium transition-colors hover:bg-blue-100 cursor-pointer"
                    >
                      <Phone size={12} />

                      {
                        biz.whatsappNumber
                      }
                    </a>
                  ) : (
                    <span className="text-xs text-gray-400 italic">
                      No Phone
                    </span>
                  )}

                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock size={12} />

                    <span>
                      {formatDate(
                        biz.createdAt
                      )}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}