"use client";

import {
  FolderTree,
  RefreshCw,
  Plus,
  Users,
  CheckCircle2,
  Coins,
  TrendingUp,
  Percent,
} from "lucide-react";

import CopyLinkBox from "../CopyLinkBox";

export default function WelcomeStatsHeader({
  currentUser,
  marketer,
  marketerName,
  marketerRole,
  marketerId,
  marketingCode,
  loadingReferrals,
  referrals = [],
  activeGoogleLinks,
  grossBalance,
  netOverride,
  onViewHierarchy,
  onRefresh,
  onAddMemberClick,
}) {
  /*
   * Resolve marketer data from the marketer object first.
   * Falls back to the existing individual props.
   */

  const resolvedMarketer = marketer || {};

  const resolvedName =
    resolvedMarketer?.name ||
    marketerName ||
    currentUser?.name ||
    "";

  const resolvedRole =
    resolvedMarketer?.role ||
    marketerRole ||
    "";

  const resolvedId =
    resolvedMarketer?.id ||
    marketerId ||
    "";

  /*
   * IMPORTANT:
   * Use marketingCode for referral links.
   * Do NOT use marketer.id.
   */
  const resolvedMarketingCode =
    resolvedMarketer?.marketingCode ||
    marketingCode ||
    currentUser?.marketingCode ||
    "";

  const resolvedEmail =
    resolvedMarketer?.email ||
    currentUser?.email ||
    "";

  const resolvedPhone =
    resolvedMarketer?.phone ||
    currentUser?.phone ||
    "";

  const resolvedImage =
    currentUser?.image ||
    resolvedMarketer?.image ||
    resolvedMarketer?.profilePicture ||
    "";

  const resolvedProfitSharingPercentage =
    resolvedMarketer?.profitSharingPercentage ??
    currentUser?.profitSharingPercentage ??
    0;

  const resolvedMaxDiscountPercentage =
    resolvedMarketer?.maxDiscountPercentage ??
    currentUser?.maxDiscountPercentage ??
    0;

  const roleLabel =
    resolvedRole === "mdirector"
      ? "Marketing Director"
      : resolvedRole === "m_manager"
        ? "Marketing Manager"
        : resolvedRole === "m_executive"
          ? "Marketing Executive"
          : "Marketing";

  const isDirector = resolvedRole === "mdirector";
  const isManager = resolvedRole === "m_manager";
  const isExecutive = resolvedRole === "m_executive";

  return (
    <div className="space-y-6">
      {/* =========================================================
          WELCOME BANNER
      ========================================================== */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          {resolvedImage ? (
            <img
              src={resolvedImage}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover border border-gray-200 shadow-sm shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-semibold text-xl border border-blue-100 shrink-0">
              {resolvedName?.charAt(0)?.toUpperCase() || "M"}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2
                onClick={onViewHierarchy}
                className="text-lg md:text-xl font-semibold text-gray-800 hover:text-blue-600 cursor-pointer flex items-center gap-2 transition-colors select-none"
                title="Click to view complete team hierarchy"
              >
                <span className="truncate max-w-[260px] sm:max-w-none">
                  Welcome back, {resolvedName}
                </span>

                <FolderTree
                  size={16}
                  className="text-gray-400 hover:text-blue-600 transition-colors shrink-0"
                />
              </h2>

              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                {roleLabel}
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-1 truncate">
              {resolvedEmail}
              {resolvedPhone ? ` • ${resolvedPhone}` : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            className="flex-1 md:flex-initial px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            title="Refresh stats"
          >
            <RefreshCw size={14} />
            Refresh
          </button>

          {(isDirector || isManager) && onAddMemberClick && (
            <button
              type="button"
              onClick={onAddMemberClick}
              className="flex-1 md:flex-initial px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Plus size={16} />
              {isDirector ? "Add Team Member" : "Add Executive"}
            </button>
          )}
        </div>
      </div>

      {/* =========================================================
          REFERRAL LINK
      ========================================================== */}
     <CopyLinkBox
  marketingCode={resolvedMarketingCode}
  marketerName={marketer?.name || marketerName || currentUser?.name || ""}
/>

      {/* =========================================================
          DIRECTOR COMMERCIAL SETTINGS
      ========================================================== */}
      {isDirector && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  Profit Share
                </p>

                <p className="text-2xl font-semibold text-gray-800 mt-1">
                  {Number(resolvedProfitSharingPercentage || 0)}%
                </p>
              </div>

              <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0">
                <Coins size={20} />
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-2">
              Your BrandSync commission percentage.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                  Maximum Discount
                </p>

                <p className="text-2xl font-semibold text-gray-800 mt-1">
                  {Number(resolvedMaxDiscountPercentage || 0)}%
                </p>
              </div>

              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                <Percent size={20} />
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-2">
              Maximum customer discount your team can offer.
            </p>
          </div>
        </div>
      )}

      {/* =========================================================
          METRICS
      ========================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {/* GROSS BALANCE */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              {isDirector ? "Team Revenue" : "Gross Balance"}
            </p>

            <h3 className="text-2xl font-semibold text-gray-800 mt-1">
              ₹{Number(grossBalance || 0).toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg flex-shrink-0">
            <Coins size={20} />
          </div>
        </div>

        {/* COMMISSION */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              {isDirector ? "MD Commission" : "Net Balance"}
            </p>

            <h3 className="text-2xl font-semibold text-blue-600 mt-1">
              ₹{Number(netOverride || 0).toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg flex-shrink-0">
            <TrendingUp size={20} />
          </div>
        </div>

        {/* SIGNUPS */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              {isDirector ? "Team Signups" : "Signups"}
            </p>

            <h3 className="text-2xl font-semibold text-purple-600 mt-1">
              {loadingReferrals ? "..." : referrals.length}
            </h3>
          </div>

          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg flex-shrink-0">
            <Users size={20} />
          </div>
        </div>

        {/* ACTIVE */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Active Deployments
            </p>

            <h3 className="text-2xl font-semibold text-emerald-600 mt-1">
              {loadingReferrals
                ? "..."
                : Number(activeGoogleLinks || 0)}
            </h3>
          </div>

          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg flex-shrink-0">
            <CheckCircle2 size={20} />
          </div>
        </div>
      </div>

      {/* =========================================================
          ROLE INFORMATION
      ========================================================== */}
      {isDirector && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
          <p className="text-sm text-blue-800 font-semibold">
            You are the Marketing Director.
          </p>

          <p className="text-xs text-blue-600 mt-1">
            Your Managers and Executives operate under your team. BrandSync
            commission is assigned to you as the MD.
          </p>
        </div>
      )}

      {isManager && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
          <p className="text-sm text-slate-800 font-semibold">
            You are a Marketing Manager.
          </p>

          <p className="text-xs text-slate-500 mt-1">
            You can create Executives under your team. Your team remains under
            the Marketing Director.
          </p>
        </div>
      )}

      {isExecutive && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
          <p className="text-sm text-slate-800 font-semibold">
            You are a Marketing Executive.
          </p>

          <p className="text-xs text-slate-500 mt-1">
            Your sales and referrals are attributed to your Marketing Director
            team.
          </p>
        </div>
      )}
    </div>
  );
}