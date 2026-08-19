"use client";

import {
  Store,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  User,
} from "lucide-react";

export default function ReferralsTab({
  loadingReferrals,
  referrals,
  getReferrerName,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header bar */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-sm md:text-base">Referred Clients</h3>
        <span className="text-xs text-gray-500 font-medium">Total: {referrals.length}</span>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3">Client / Brand</th>
              <th className="px-6 py-3">Verification Link</th>
              <th className="px-6 py-3">Referred By</th>
              <th className="px-6 py-3">Owner Contact</th>
              <th className="px-6 py-3 text-right">Registered</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loadingReferrals ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-32" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-16" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-24" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="h-4 bg-gray-100 rounded w-24" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="h-4 bg-gray-100 rounded w-20 ml-auto" />
                  </td>
                </tr>
              ))
            ) : referrals.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                  <Store size={36} className="mx-auto text-gray-300 mb-3" />
                  <p className="font-semibold text-gray-800 text-sm">
                    No clients referred yet
                  </p>
                  <p className="text-xs mt-1 text-gray-400">
                    Clients registered under your hierarchy will display here.
                  </p>
                </td>
              </tr>
            ) : (
              referrals.map((biz) => (
                <tr
                  key={biz.id}
                  className="hover:bg-gray-50 transition-colors border-b border-gray-100"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900 truncate max-w-[240px]">
                        {biz.businessName}
                      </p>
                      <p className="text-xs text-gray-400 font-medium">
                        {biz.category}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {biz.isVerified ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 whitespace-nowrap">
                        <CheckCircle2 size={13} /> Live / Linked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 whitespace-nowrap">
                        <Clock size={13} /> Pending Setup
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 whitespace-nowrap">
                      {getReferrerName(biz.marketingCode)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-0.5">
                      <p className="font-medium text-gray-800 text-xs">{biz.ownerName}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-400 font-mono">
                        <Phone size={11} className="text-gray-400" /> {biz.whatsappNumber}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs font-medium text-right">
                    {new Date(biz.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS (Referrals) */}
      <div className="block sm:hidden p-4 space-y-4">
        {loadingReferrals ? (
          [1, 2].map((i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 animate-pulse shadow-sm"
            >
              <div className="h-4 bg-gray-100 rounded w-40" />
              <div className="h-3 bg-gray-100 rounded w-24" />
              <div className="h-px bg-gray-100 w-full" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-3 bg-gray-100 rounded w-28" />
                <div className="h-3 bg-gray-100 rounded w-28" />
              </div>
            </div>
          ))
        ) : referrals.length === 0 ? (
          <div className="p-8 text-center text-gray-500 bg-white border border-gray-200 rounded-xl shadow-sm">
            <Store size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="font-semibold text-gray-800 text-xs">
              No clients referred yet
            </p>
            <p className="text-[10px] mt-0.5 text-gray-400">
              Your referred brands will list here.
            </p>
          </div>
        ) : (
          referrals.map((biz) => (
            <div
              key={biz.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-3"
            >
              {/* Top Header & Status Badge */}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm leading-tight">
                    {biz.businessName}
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5 font-normal">
                    {biz.category || "Client Overview"}
                  </p>
                </div>
                {biz.isVerified ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />{" "}
                    Live
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />{" "}
                    Pending
                  </span>
                )}
              </div>

              <hr className="border-gray-100" />

              {/* 2-Column Info Grid */}
              <div className="grid grid-cols-2 gap-x-4">
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider font-semibold mb-1">
                    OWNER CONTACT
                  </span>
                  <div className="flex items-center gap-2 text-gray-700 text-xs font-medium">
                    <Mail size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">
                      {biz.emailAddress || biz.ownerName || "N/A"}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider font-semibold mb-1">
                    REFERRED BY
                  </span>
                  <div className="flex items-center gap-2 text-gray-700 text-xs font-medium">
                    <User size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">
                      {getReferrerName(biz.marketingCode)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Bar with WhatsApp and Date */}
              <div className="flex justify-between items-center pt-2">
                {biz.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${biz.whatsappNumber}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium transition-colors hover:bg-blue-100 cursor-pointer"
                  >
                    <Phone size={12} /> {biz.whatsappNumber}
                  </a>
                ) : (
                  <div className="text-xs text-gray-400 italic">
                    No Phone
                  </div>
                )}
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock size={12} className="text-gray-400" />
                  <span>
                    {new Date(biz.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
