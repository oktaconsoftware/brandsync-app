"use client";

import {
  FolderTree,
  RefreshCw,
  Plus,
  Users,
  CheckCircle2,
  Coins,
  TrendingUp,
} from "lucide-react";
import CopyLinkBox from "../CopyLinkBox";

export default function WelcomeStatsHeader({
  currentUser,
  marketerName,
  marketerRole,
  marketerId,
  loadingReferrals,
  referrals,
  activeGoogleLinks,
  grossBalance,
  netOverride,
  onViewHierarchy,
  onRefresh,
  onAddMemberClick,
}) {
  return (
    <div className="space-y-6">
      {/* Welcome Banner Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          {currentUser.image ? (
            <img
              src={currentUser.image}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover border border-gray-200 shadow-sm shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl border border-blue-100 shrink-0">
              {marketerName?.charAt(0)?.toUpperCase() || "M"}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2
                onClick={onViewHierarchy}
                className="text-lg md:text-xl font-bold text-gray-800 hover:text-blue-600 cursor-pointer flex items-center gap-2 transition-colors select-none"
                title="Click to view complete team hierarchy"
              >
                Welcome back, {marketerName}
                <FolderTree
                  size={16}
                  className="text-gray-400 hover:text-blue-600 transition-colors shrink-0"
                />
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                {marketerRole === "marketing" ? "Director" : "Manager"}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {currentUser.email} {currentUser.phone ? `• ${currentUser.phone}` : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
          <button
            onClick={onRefresh}
            className="flex-1 md:flex-initial px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            title="Refresh stats"
          >
            <RefreshCw size={14} /> Refresh
          </button>
          <button
            onClick={onAddMemberClick}
            className="flex-1 md:flex-initial px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Plus size={16} /> Add Team Member
          </button>
        </div>
      </div>

      {/* UNIQUE REFERRAL LINK BOX */}
      <CopyLinkBox marketingCode={marketerId} marketerName={currentUser.name} />

      {/* METRICS STATS GRID (Support-Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Gross Balance</p>
            <h3 className="text-2xl font-bold text-gray-800 mt-1">
              ₹{grossBalance.toLocaleString()}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg flex-shrink-0">
            <Coins size={20} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
              {marketerRole === "marketing" ? "Net Override" : "Net Balance"}
            </p>
            <h3 className="text-2xl font-bold text-blue-600 mt-1">
              ₹{netOverride.toLocaleString()}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg flex-shrink-0">
            <TrendingUp size={20} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Hierarchy Signups</p>
            <h3 className="text-2xl font-bold text-purple-600 mt-1">
              {loadingReferrals ? "..." : referrals.length}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg flex-shrink-0">
            <Users size={20} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Active Deployments</p>
            <h3 className="text-2xl font-bold text-emerald-600 mt-1">
              {loadingReferrals ? "..." : activeGoogleLinks}
            </h3>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg flex-shrink-0">
            <CheckCircle2 size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
