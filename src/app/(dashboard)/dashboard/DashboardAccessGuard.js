"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardAccessGuard({
  isActive,
  children,
  businessName
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isUnlockPage =
    pathname === "/dashboard/unlock";

  useEffect(() => {
    // Pending / expired user attempting to access
    // anything other than the unlock page.
    if (!isActive && !isUnlockPage) {
      router.replace("/pricing");
    }
  }, [isActive, isUnlockPage, router]);

  // ==========================================
  // ACTIVE USER
  // ==========================================
  if (isActive) {
    return children;
  }

  // ==========================================
  // PENDING / EXPIRED USER
  // ALLOW ONLY UNLOCK PAGE
  // ==========================================
  if (isUnlockPage) {
    return children;
  }

  // ==========================================
  // REDIRECTING TO PRICING
  // ==========================================
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#3956BC]" />

        <p className="mt-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
          Redirecting to pricing
        </p>
      </div>
    </div>
  );
}