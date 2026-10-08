"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Settings,
  Shield,
} from "lucide-react";

export default function UserMenu({
  email,
  avatar,
  businessLogo,
  role = "user",
  marketer,
}) {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // =========================================================
  // Close when clicking outside
  // =========================================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // =========================================================
  // Escape key
  // =========================================================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // =========================================================
  // Logout
  // =========================================================

  // const handleLogout = async () => {
  //   if (loggingOut) return;

  //   setLoggingOut(true);

  //   try {
  //     if (typeof window !== "undefined") {
  //       localStorage.clear();
  //       sessionStorage.clear();

  //       document.cookie
  //         .split(";")
  //         .forEach((cookie) => {
  //           const eqPos =
  //             cookie.indexOf("=");

  //           const name =
  //             eqPos > -1
  //               ? cookie
  //                   .substring(
  //                     0,
  //                     eqPos
  //                   )
  //                   .trim()
  //               : cookie.trim();

  //           if (name) {
  //             document.cookie =
  //               `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;`;
  //           }
  //         });
  //     }

  //     await signOut({
  //       callbackUrl: "/",
  //     });
  //   } catch (error) {
  //     console.error(
  //       "LOGOUT_ERROR:",
  //       error
  //     );

  //     setLoggingOut(false);
  //   }
  // };

  const handleLogout = async () => {
  if (loggingOut) return;

  setLoggingOut(true);

  try {
    await signOut({
      callbackUrl: "/auth",
    });
  } catch (error) {
    console.error("LOGOUT_ERROR:", error);
    setLoggingOut(false);
  }
};

  // =========================================================
  // Normalize role
  // =========================================================

  const normalizedRole = String(
    role || "user"
  )
    .trim()
    .toLowerCase();

  // =========================================================
  // Role detection
  // =========================================================

  const isAdmin =
    normalizedRole === "admin";

  /*
   * Marketing accounts:
   *
   * MD:
   * users.role = "marketing"
   *
   * MM:
   * users.role = "m_manager"
   *
   * We also support "mdirector" in case the
   * marketer role is passed directly to this component.
   */
  const isMarketing =
    normalizedRole === "marketing" ||
    normalizedRole === "mdirector" ||
    normalizedRole === "m_manager";

  const isMarketingDirector =
    normalizedRole === "marketing" ||
    normalizedRole === "mdirector";

  const isMarketingManager =
    normalizedRole === "m_manager";

  const displayRole = isAdmin
    ? "Admin"
    : isMarketingDirector
      ? "Marketing Director"
      : isMarketingManager
        ? "Marketing Manager"
        : "Owner";

  // =========================================================
  // User information
  // =========================================================

  const safeEmail =
    email || "User";

  const emailName =
    safeEmail.split("@")[0] ||
    "User";

  const fallbackAvatar =
    `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
      safeEmail
    )}&backgroundColor=2563eb`;

 const imageSrc =
  isMarketing
    ? marketer?.profilePicture ||
      marketer?.image ||
      avatar ||
      fallbackAvatar
    : businessLogo ||
      avatar ||
      fallbackAvatar;

  // =========================================================
  // Role-based destination
  // =========================================================

  const dashboardHref = isAdmin
    ? "/admin"
    : isMarketing
      ? "/marketing"
      : "/dashboard";

  const dashboardLabel = isAdmin
    ? "Admin panel"
    : isMarketing
      ? "Marketing Dashboard"
      : "Dashboard";

  // =========================================================
  // Render
  // =========================================================
  

  return (
    <div
      ref={menuRef}
      className="relative font-sans"
    >
      {/* =====================================================
          TRIGGER
      ====================================================== */}

      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() =>
          setOpen(
            (current) => !current
          )
        }
        className={`group flex min-h-[44px] items-center gap-2 rounded-full border p-1 pl-1 pr-2.5 transition-all duration-200 active:scale-[0.98] sm:pr-3 ${
          open
            ? "border-white/20 bg-white/[0.08] shadow-lg shadow-black/10"
            : "border-white/10 bg-white/[0.03] hover:border-white/15 hover:bg-white/[0.06]"
        }`}
      >
        {/* Avatar */}

        <div className="relative shrink-0">
          <img
            src={imageSrc}
            alt={`${safeEmail} avatar`}
            className="h-8 w-8 rounded-full border border-white/15 bg-[#0a1930] object-cover sm:h-9 sm:w-9"
          />

          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#020617] bg-emerald-400" />
        </div>

        {/* Name */}

        <div className="hidden min-w-0 text-left sm:block">
          <p className="max-w-[110px] truncate text-[11px] font-semibold text-slate-200 md:max-w-[140px] md:text-xs">
            {emailName}
          </p>

          <p className="text-[9px] font-medium text-slate-500">
            {displayRole}
          </p>
        </div>

        <ChevronDown
          size={14}
          className={`shrink-0 text-slate-500 transition-transform duration-200 ${
            open
              ? "rotate-180 text-[#50A2FF]"
              : "group-hover:text-slate-300"
          }`}
        />
      </button>

      {/* =====================================================
          DROPDOWN
      ====================================================== */}

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-[100] mt-2 w-[min(300px,calc(100vw-2rem))] origin-top-right rounded-2xl border border-white/10 bg-[#06152a]/95 p-1.5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
        >
          {/* User info */}

          <div className="rounded-xl border border-white/5 bg-white/[0.045] p-3">
            <div className="flex items-start gap-3">
              <img
                src={imageSrc}
                alt=""
                className="h-9 w-9 shrink-0 rounded-full border border-white/10 object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-medium text-slate-500">
                    Signed in as
                  </p>

                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[9px] font-semibold text-slate-300">
                    {displayRole}
                  </span>
                </div>

                <p className="mt-1 truncate text-xs font-semibold text-white">
                  {safeEmail}
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              MENU
          ================================================== */}

          <div className="mt-1.5 space-y-0.5">
            {isAdmin ? (
              <MenuLink
                href="/admin"
                icon={
                  <Shield size={15} />
                }
                label="Admin panel"
                onClick={() =>
                  setOpen(false)
                }
              />
            ) : isMarketing ? (
              <MenuLink
                href="/marketing"
                icon={
                  <Megaphone size={15} />
                }
                label="Marketing Dashboard"
                onClick={() =>
                  setOpen(false)
                }
              />
            ) : (
              <>
                <MenuLink
                  href="/dashboard"
                  icon={
                    <LayoutDashboard
                      size={15}
                    />
                  }
                  label="Dashboard"
                  onClick={() =>
                    setOpen(false)
                  }
                />

                <MenuLink
                  href="/dashboard/settings"
                  icon={
                    <Settings
                      size={15}
                    />
                  }
                  label="Account settings"
                  onClick={() =>
                    setOpen(false)
                  }
                />
              </>
            )}
          </div>

          {/* =================================================
              LOGOUT
          ================================================== */}

          <div className="mt-1.5 border-t border-white/10 pt-1.5">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogOut size={15} />

              {loggingOut
                ? "Signing out..."
                : "Log out"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================
// Menu Link
// =========================================================

function MenuLink({
  href,
  icon,
  label,
  onClick,
}) {
  return (
    <Link
      href={href}
      role="menuitem"
      onClick={onClick}
      className="group flex min-h-[42px] items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-300 transition-all hover:bg-white/[0.06] hover:text-white active:scale-[0.98]"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-slate-500 transition-colors group-hover:bg-[#50A2FF]/10 group-hover:text-[#50A2FF]">
        {icon}
      </span>

      <span>{label}</span>
    </Link>
  );
}