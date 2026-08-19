"use client";

import { Store, Users, Coins, User, LogOut } from "lucide-react";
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
  return (
    <aside className="hidden md:flex md:w-64 bg-slate-900 text-slate-300 flex-col justify-between flex-shrink-0 sticky top-0 h-screen">
      <div>
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <img
            src="/apple-touch-icon.png"
            alt="BrandSync"
            className="w-10 h-10 rounded-xl object-contain shrink-0 border border-slate-700 bg-slate-800"
          />
          <div>
            <h1 className="text-xl font-bold text-white tracking-wide leading-tight">BrandSync</h1>
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider block mt-0.5">
              {marketerRole === "marketing" ? "Marketing Director" : "Marketing Manager"}
            </span>
          </div>
        </div>

        <nav className="p-4 space-y-1 flex md:flex-col overflow-x-auto md:overflow-visible gap-1 md:gap-0">
          <button
            onClick={() => {
              setView("dashboard");
              setActiveTab("referrals");
            }}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" && activeTab === "referrals"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <Store size={18} /> Referred Clients
          </button>
          <button
            onClick={() => {
              setView("dashboard");
              setActiveTab("team");
            }}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" && activeTab === "team"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <Users size={18} /> Team Network ({teamCount})
          </button>
          <button
            onClick={() => {
              setView("dashboard");
              setActiveTab("payments");
            }}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" && activeTab === "payments"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <Coins size={18} /> Payments
          </button>
          <button
            onClick={() => {
              if (typeof onOpenProfile === "function") {
                onOpenProfile();
              }
              setView("dashboard");
              setActiveTab("profile");
            }}
            className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              view === "dashboard" && activeTab === "profile"
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-800 text-slate-300"
            }`}
          >
            <User size={18} /> Profile Settings
          </button>
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800 hidden md:block">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 overflow-hidden">
            {currentUser.image ? (
              <img
                src={currentUser.image}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold flex-shrink-0">
                {currentUser.name?.charAt(0) || "M"}
              </div>
            )}
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/auth" })}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-red-600/20 hover:text-red-400 text-slate-300 rounded-lg text-xs font-semibold transition-colors border border-slate-700 cursor-pointer"
        >
          <LogOut size={14} /> Logout
        </button>
      </div>
    </aside>
  );
}
