"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function MarketingMobileHeader({ marketerRole }) {
  return (
    <header className="md:hidden bg-white border-b border-gray-200 px-4 pt-[calc(0.75rem+var(--safe-area-top))] pb-3 sticky top-0 z-30 shadow-sm flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-base font-bold text-gray-800 tracking-tight leading-none">BrandSync</h1>
        <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider block mt-0.5">
          {marketerRole === "marketing" ? "Marketing Director" : "Marketing Manager"}
        </span>
      </div>
      <button
        onClick={() => signOut({ callbackUrl: "/auth" })}
        className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg transition-colors cursor-pointer"
        title="Logout"
      >
        <LogOut size={18} />
      </button>
    </header>
  );
}
