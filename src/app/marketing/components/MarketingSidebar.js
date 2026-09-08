"use client";

import {
  Store,
  Users,
  Coins,
  TicketPercent,
  User,
  LogOut,
} from "lucide-react";
import { signOut } from "next-auth/react";

export default function MarketingSidebar({
  view,
  setView,
  activeTab,
  setActiveTab,
  marketerRole,
  currentUser,
  teamCount,
  onOpenProfile,
}) {
  const isDirector = marketerRole === "mdirector";

  const handleNavigation = (tab) => {
    setView("dashboard");
    setActiveTab(tab);
  };

  return (
    <aside className="hidden md:flex md:w-64 lg:w-72 bg-slate-900 text-slate-300 flex-col justify-between flex-shrink-0 sticky top-0 h-screen">
      <div className="min-h-0 flex flex-col">
        {/* BRAND */}
        <div className="p-5 lg:p-6 border-b border-slate-800 flex items-center gap-3">
          <img
            src="/apple-touch-icon.png"
            alt="BrandSync"
            className="w-10 h-10 rounded-xl object-contain shrink-0 border border-slate-700 bg-slate-800"
          />

          <div className="min-w-0">
            <h1 className="text-lg lg:text-xl font-semibold text-white tracking-wide leading-tight truncate">
              BrandSync
            </h1>

            <span className="text-[10px] lg:text-xs text-blue-400 font-semibold uppercase tracking-wider block mt-0.5 truncate">
              {isDirector
                ? "Marketing Director"
                : marketerRole === "m_manager"
                  ? "Marketing Manager"
                  : marketerRole === "m_executive"
                    ? "Marketing Executive"
                    : "Marketing"}
            </span>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="p-3 lg:p-4 space-y-1 overflow-y-auto">
          {/* REFERRED CLIENTS */}
          <button
            type="button"
            onClick={() =>
              handleNavigation("referrals")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" &&
              activeTab === "referrals"
                ? "bg-blue-600 text-white shadow-sm"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <Store
              size={18}
              className="shrink-0"
            />
            <span className="truncate">
              Referred Clients
            </span>
          </button>

          {/* TEAM */}
          <button
            type="button"
            onClick={() =>
              handleNavigation("team")
            }
            className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" &&
              activeTab === "team"
                ? "bg-blue-600 text-white shadow-sm"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <span className="flex items-center gap-3 min-w-0">
              <Users
                size={18}
                className="shrink-0"
              />

              <span className="truncate">
                Team Network
              </span>
            </span>

            <span className="min-w-6 h-6 px-1.5 rounded-full bg-slate-800 text-slate-300 text-[11px] font-semibold inline-flex items-center justify-center shrink-0">
              {teamCount || 0}
            </span>
          </button>

          {/* COUPONS */}
          <button
            type="button"
            onClick={() =>
              handleNavigation("coupons")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" &&
              activeTab === "coupons"
                ? "bg-blue-600 text-white shadow-sm"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <TicketPercent
              size={18}
              className="shrink-0"
            />

            <span className="truncate">
              Coupons
            </span>
          </button>

          {/* PAYMENTS */}
          <button
            type="button"
            onClick={() =>
              handleNavigation("payments")
            }
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" &&
              activeTab === "payments"
                ? "bg-blue-600 text-white shadow-sm"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <Coins
              size={18}
              className="shrink-0"
            />

            <span className="truncate">
              Payments
            </span>
          </button>

          {/* PROFILE */}
          <button
            type="button"
            onClick={() => {
              if (
                typeof onOpenProfile ===
                "function"
              ) {
                onOpenProfile();
              }

              setView("dashboard");
              setActiveTab("profile");
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" &&
              activeTab === "profile"
                ? "bg-blue-600 text-white shadow-sm"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <User
              size={18}
              className="shrink-0"
            />

            <span className="truncate">
              Profile Settings
            </span>
          </button>
        </nav>
      </div>

      {/* USER / LOGOUT */}
      <div className="p-3 lg:p-4 border-t border-slate-800">
        <div className="rounded-xl bg-slate-800/50 border border-slate-800 p-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            {currentUser?.image ? (
              <img
                src={currentUser.image}
                alt={currentUser?.name || "Profile"}
                className="w-10 h-10 rounded-full object-cover border border-slate-700 shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-semibold flex-shrink-0">
                {currentUser?.name
                  ?.charAt(0)
                  ?.toUpperCase() || "M"}
              </div>
            )}

            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {currentUser?.name ||
                  "Marketing User"}
              </p>

              <p className="text-xs text-slate-400 truncate mt-0.5">
                {currentUser?.email || ""}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            signOut({
              callbackUrl: "/auth",
            })
          }
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-red-600/20 hover:text-red-400 text-slate-300 rounded-xl text-xs font-semibold transition-colors border border-slate-700 cursor-pointer"
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </aside>
  );
}