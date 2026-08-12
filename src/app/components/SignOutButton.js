'use client';

import React from 'react';
import { LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react'; // Ensure this is imported if using NextAuth

export default function SignOutButton() {
  const handleCompleteSignOut = async () => {
    // 1. Clear local & session storage
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
      console.error("Storage clear error:", e);
    }

    // 2. Clear all browser cookies explicitly
    try {
      document.cookie.split(";").forEach((c) => {
        document.cookie = c
          .replace(/^ +/, "")
          .replace(/=.*/, "=;expires=" + new Date(0).toUTCString() + ";path=/");
      });
    } catch (e) {
      console.error("Cookie clear error:", e);
    }

    // 3. Trigger NextAuth client sign out and redirect to auth
    await signOut({ callbackUrl: "/auth" });
  };

  return (
    <button
      type="button"
      onClick={handleCompleteSignOut}
      className="group mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-400 transition-all hover:bg-red-50 hover:text-red-500 md:py-2.5 md:text-[12px]"
    >
      <LogOut size={18} className="transition-transform group-hover:translate-x-1" />
      <span>Exit System</span>
    </button>
  );
}