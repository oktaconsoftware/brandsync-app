"use client";

import { Store, Users, Coins, User } from "lucide-react";

export default function MarketingMobileNav({
  activeTab,
  setActiveTab,
  onOpenProfile,
}) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50 p-2 flex justify-around gap-1">
      <button
        onClick={() => setActiveTab("referrals")}
        className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
          activeTab === "referrals"
            ? "bg-blue-600 text-white"
            : "text-slate-400 hover:bg-slate-800"
        }`}
      >
        <Store size={18} className="mb-0.5" />
        <span>Clients</span>
      </button>
      <button
        onClick={() => setActiveTab("team")}
        className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
          activeTab === "team"
            ? "bg-blue-600 text-white"
            : "text-slate-400 hover:bg-slate-800"
        }`}
      >
        <Users size={18} className="mb-0.5" />
        <span>Team</span>
      </button>
      <button
        onClick={() => setActiveTab("payments")}
        className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
          activeTab === "payments"
            ? "bg-blue-600 text-white"
            : "text-slate-400 hover:bg-slate-800"
        }`}
      >
        <Coins size={18} className="mb-0.5" />
        <span>Payments</span>
      </button>
      <button
        onClick={() => {
          onOpenProfile();
          setActiveTab("profile");
        }}
        className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
          activeTab === "profile"
            ? "bg-blue-600 text-white"
            : "text-slate-400 hover:bg-slate-800"
        }`}
      >
        <User size={18} className="mb-0.5" />
        <span>Profile</span>
      </button>
    </nav>
  );
}
