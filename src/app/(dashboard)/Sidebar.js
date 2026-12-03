
"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


import {
  HelpCircle,
  Globe,
  LayoutDashboard,
  LogOut,
  Megaphone,
  QrCode,
  MessageSquare,
  Star,
  Link2,
  BookOpen,
  Sparkles,
  Home,
  Settings,
  X,
  ChevronRight,
  User,
  IdCard,
  ClipboardList,
  ShoppingBag,
  LayoutGrid, 
  BookMarked,  Globe2,
} from "lucide-react";

import {
  signOut,
} from "next-auth/react";



export default function Sidebar({
  brandColor,
  businessName,
  logoUrl,
  userEmail,
}) {
  const pathname = usePathname();

  /* ==========================================================
     ACTIVE LINK
  ========================================================== */

  const isActive = (path) => {
    /* Dashboard should only match exactly */
    if (path === "/dashboard") {
      return pathname === "/dashboard";
    }

    /* AI Reviews should only be active on its own page */
    if (path === "/dashboard/reviews") {
      return pathname === "/dashboard/reviews";
    }

    /* Everything else supports nested routes */
    return (
      pathname === path ||
      pathname.startsWith(`${path}/`)
    );
  };

  /* ==========================================================
     SIDEBAR STATE
  ========================================================== */

  const [
    isOpen,
    setIsOpen,
  ] = useState(false);

  const [
    isProfileOpen,
    setIsProfileOpen,
  ] = useState(false);

  const [
    hasOrders,
    setHasOrders,
  ] = useState(false);

  const [
    ordersLoading,
    setOrdersLoading,
  ] = useState(true);

  const [
    hasWebsiteOrders,
    setHasWebsiteOrders,
  ] = useState(false);

  const [
    websiteOrdersCount,
    setWebsiteOrdersCount,
  ] = useState(0);

  const [
    websiteOrdersLoading,
    setWebsiteOrdersLoading,
  ] = useState(true);

  const themeColor =
    brandColor || "#3b82f6";

  /* ==========================================================
     REFS
  ========================================================== */

  const dropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);

  /* ==========================================================
     CLOSE SIDEBAR
  ========================================================== */

  const closeSidebar = () =>
    setIsOpen(false);

  /* ==========================================================
     TOGGLE SIDEBAR
  ========================================================== */

  const toggleSidebar = () =>
    setIsOpen((prev) => !prev);

  /* ==========================================================
     LOAD ORDER AVAILABILITY
     
     Orders is shown ONLY when the currently logged-in
     business has at least one order.
  ========================================================== */

  const loadOrderAvailability =
    useCallback(
      async () => {
        try {
          setOrdersLoading(true);

          const response =
            await fetch(
              "/api/business/orders/count",
              {
                method: "GET",
                credentials:
                  "same-origin",
                cache: "no-store",
              },
            );

          if (!response.ok) {
            setHasOrders(false);
            return;
          }

          const data =
            await response
              .json()
              .catch(
                () => ({}),
              );

          setHasOrders(
            data?.hasOrders === true ||
              Number(
                data?.count || 0,
              ) > 0,
          );
        } catch (error) {
          console.error(
            "SIDEBAR_ORDER_CHECK_ERROR:",
            error,
          );

          setHasOrders(false);
        } finally {
          setOrdersLoading(false);
        }
      },
      [],
    );

  /* ==========================================================
     INITIAL ORDER CHECK
  ========================================================== */

  useEffect(() => {
    loadOrderAvailability();
  }, [
    loadOrderAvailability,
  ]);

  /* ==========================================================
     REFRESH ORDER CHECK WHEN TAB BECOMES VISIBLE
  ========================================================== */

  useEffect(() => {
    const handleVisibility =
      () => {
        if (
          document.visibilityState ===
          "visible"
        ) {
          loadOrderAvailability();
        }
      };

    document.addEventListener(
      "visibilitychange",
      handleVisibility,
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility,
      );
    };
  }, [
    loadOrderAvailability,
  ]);

  /* ==========================================================
     OPTIONAL POLLING
     
     This allows the Orders item to appear after a customer
     places the first order without requiring a full page
     refresh.
     
     Checks every 30 seconds.
  ========================================================== */

  useEffect(() => {
    const interval =
      window.setInterval(
        () => {
          loadOrderAvailability();
        },
        30000,
      );

    return () =>
      window.clearInterval(
        interval,
      );
  }, [
    loadOrderAvailability,
  ]);

  /* ==========================================================
     LOAD WEBSITE ORDER AVAILABILITY
     
     Website Orders is shown ONLY when the currently logged-in
     business has at least one ACTIVE website order
     (pending, confirmed, processing, shipped).
     Delivered and cancelled orders are inactive.
  ========================================================== */

  const loadWebsiteOrderAvailability = useCallback(async () => {
    try {
      setWebsiteOrdersLoading(true);

      const response = await fetch("/api/business/website-orders/count", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });

      if (!response.ok) {
        setHasWebsiteOrders(false);
        setWebsiteOrdersCount(0);
        return;
      }

      const data = await response.json().catch(() => ({}));
      const activeCount = Number(data?.activeCount || 0);
      const hasActive = data?.hasActiveOrders === true || activeCount > 0;

      setHasWebsiteOrders(hasActive);
      setWebsiteOrdersCount(activeCount);
    } catch (error) {
      console.error("SIDEBAR_WEBSITE_ORDER_CHECK_ERROR:", error);
      setHasWebsiteOrders(false);
      setWebsiteOrdersCount(0);
    } finally {
      setWebsiteOrdersLoading(false);
    }
  }, []);

  /* Initial Website Orders Check */
  useEffect(() => {
    loadWebsiteOrderAvailability();
  }, [loadWebsiteOrderAvailability]);

  /* Refresh Website Orders when tab becomes visible */
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        loadWebsiteOrderAvailability();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [loadWebsiteOrderAvailability]);

  /* Instant sync via custom event */
  useEffect(() => {
    const handleSync = () => {
      loadWebsiteOrderAvailability();
    };

    window.addEventListener("website-orders-updated", handleSync);
    return () => {
      window.removeEventListener("website-orders-updated", handleSync);
    };
  }, [loadWebsiteOrderAvailability]);

  /* Website Orders Polling (every 15s) */
  useEffect(() => {
    const interval = window.setInterval(() => {
      loadWebsiteOrderAvailability();
    }, 15000);

    return () => window.clearInterval(interval);
  }, [loadWebsiteOrderAvailability]);

  /* ==========================================================
     CLOSE PROFILE WHEN CLICKING OUTSIDE
  ========================================================== */

    useEffect(() => {
      const handleClickOutside = (event) => {
        const clickedInsideDesktop = dropdownRef.current?.contains(
          event.target,
        );

        const clickedInsideMobile = mobileDropdownRef.current?.contains(
          event.target,
        );

        if (!clickedInsideDesktop && !clickedInsideMobile) {
          setIsProfileOpen(false);
        }
      };

      if (isProfileOpen) {
        document.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isProfileOpen]);
  /* ==========================================================
     CLOSE SIDEBAR ON ROUTE CHANGE
  ========================================================== */

  useEffect(() => {
    setIsOpen(false);
  }, [
    pathname,
  ]);



  
  /* ==========================================================
     PREVENT BODY SCROLL WHEN MOBILE SIDEBAR IS OPEN
  ========================================================== */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow =
      document.body.style
        .overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [
    isOpen,
  ]);

const [loggingOut, setLoggingOut] = useState(false);
  const handleCompleteSignOut = async () => {
  if (loggingOut) return;

  setLoggingOut(true);

  try {
    // 1. Clear application storage
    if (typeof window !== "undefined") {
      localStorage.clear();
      sessionStorage.clear();
    }

    // 2. Let Auth.js properly remove the authentication session
    await signOut({
      callbackUrl: "/auth",
    });
  } catch (error) {
    console.error(
      "SIGN_OUT_ERROR:",
      error
    );

    setLoggingOut(false);
  }
};

  /* ==========================================================
     RENDER
  ========================================================== */


  const [profileLogo, setProfileLogo] = useState(logoUrl || null);

useEffect(() => {
  const fetchBusinessProfile = async () => {
    try {
      const response = await fetch("/api/business/profile", {
        cache: "no-store",
      });

      if (!response.ok) return;

      const data = await response.json();

      setProfileLogo(data.logoUrl || null);
    } catch (error) {
      console.error("PROFILE_LOGO_ERROR:", error);
    }
  };

  fetchBusinessProfile();
}, []);

  return (
    <>
      {/* ======================================================
          MOBILE HEADER
      ====================================================== */}
      {/*Changed by aditya salokhe for mobile header logo and profile dropdown */}
   

{/* MODERN MOBILE HEADER */}
<header
  className="
    sticky top-0 z-50 md:hidden
    flex min-h-[calc(4rem+var(--safe-area-top,0px))]
    w-full items-center justify-between
    border-b border-slate-200/60
    bg-white/85 px-4
    pt-[var(--safe-area-top,0px)]
    shadow-sm backdrop-blur-2xl
  "
>
  {/* BUSINESS LOGO */}
  <Link
    href="/dashboard"
    className="flex min-w-0 flex-1 items-center"
  >
    <div className="flex h-18 w-42 shrink-0 items-center justify-start sm:w-44 ">
      <img
        src="/whitebglogo.png"
        alt={businessName || "Business"}
        className="h-full w-full object-contain object-left p-1"
      />
    </div>
  </Link>

  {/* BUSINESS PROFILE */}
  <div className="relative ml-3 shrink-0" ref={mobileDropdownRef}>

    <button
      type="button"
      onClick={() => setIsProfileOpen((prev) => !prev)}
      aria-label="Business profile"
      aria-expanded={isProfileOpen}
      className={`
        relative flex h-12 w-12 shrink-0
        items-center justify-center overflow-hidden
        rounded-full border-2 bg-white
        transition-all duration-300 active:scale-90
        ${
          isProfileOpen
            ? "border-blue-300 shadow-lg ring-4 ring-blue-100"
            : "border-slate-200 shadow-md hover:border-blue-300"
        }
      `}
    >
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={businessName || "Business Logo"}
          className="h-full w-full object-contain "
        />
      ) : (
        <User size={22} className="text-slate-500" />
      )}

      {/* Status Indicator */}
      <span className="
        absolute bottom-0 right-0
        h-3 w-3 rounded-full
        
        bg-emerald-500
      " />
    </button>

    {/* PROFILE POPUP */}
    <div
      className={`
        absolute right-0 top-[calc(100%+14px)]
        z-[100] w-[min(290px,calc(100vw-24px))]
        origin-top-right
        rounded-[24px]
        border border-white/80
        bg-white/90 p-3
        shadow-[0_15px_50px_rgba(15,23,42,0.18)]
        backdrop-blur-2xl
        transition-all duration-200 ease-out
        ${
          isProfileOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0 pointer-events-none"
        }
      `}
    >

      {/* BUSINESS PROFILE INFO */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/90 p-3">

        <div className="
          flex h-12 w-12 shrink-0 items-center
          justify-center overflow-hidden
          rounded-full border border-slate-200
          bg-white shadow-sm
        ">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={businessName || "Business"}
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <User size={22} className="text-slate-500" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Business Account
          </p>

          <p className="mt-1 truncate text-sm font-bold text-slate-900">
            {businessName || "My Business"}
          </p>

          <p
            className="mt-0.5 truncate text-[10px] font-medium text-slate-500"
            title={userEmail || ""}
          >
            {userEmail || "Not available"}
          </p>
        </div>
      </div>

      {/* ACCOUNT OPTIONS */}
      <div className="mt-3 space-y-1">

        <Link
          href="/dashboard/settings"
          onClick={() => setIsProfileOpen(false)}
          className="
            flex items-center gap-3 rounded-xl px-3 py-3
            text-sm font-semibold text-slate-700
            transition-colors hover:bg-blue-50 hover:text-blue-600
            active:scale-[0.98]
          "
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <Settings size={18} />
          </span>

          <span className="flex-1">Settings</span>

          <ChevronRight size={16} className="text-slate-400" />
        </Link>

        <Link
          href="/dashboard/helpdesk"
          onClick={() => setIsProfileOpen(false)}
          className="
            flex items-center gap-3 rounded-xl px-3 py-3
            text-sm font-semibold text-slate-700
            transition-colors hover:bg-blue-50 hover:text-blue-600
            active:scale-[0.98]
          "
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <HelpCircle size={18} />
          </span>

          <span className="flex-1">Help & Support</span>

          <ChevronRight size={16} className="text-slate-400" />
        </Link>

      </div>

      {/* LOGOUT */}
      <div className="mt-2 border-t border-slate-100 pt-2">
        <button
          type="button"
          disabled={loggingOut}
          onClick={() => {
            setIsProfileOpen(false);
            handleCompleteSignOut();
          }}
          className="
            flex w-full items-center gap-3 rounded-xl px-3 py-3
            text-sm font-bold text-red-600
            transition-colors hover:bg-red-50
            active:scale-[0.98] disabled:opacity-50
          "
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50">
            <LogOut size={18} />
          </span>

          {loggingOut ? "Signing out..." : "Sign Out"}
        </button>
      </div>

    </div>
  </div>
</header>


      {/*CHanged by aditya salokhe for mobile header logo and profile dropdown */}
      {/* ======================================================
          MOBILE BACKDROP
      ====================================================== */}
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm md:hidden"
          onClick={closeSidebar}
          aria-label="Close navigation"
        />
      )}

{/* ======================================================
    MOBILE APP BOTTOM NAVIGATION
====================================================== */}




<nav
  aria-label="Mobile navigation"
  className="fixed inset-x-0 bottom-0 z-50 md:hidden"
>
  <div className="mx-auto w-full max-w-[560px] px-3 pb-[calc(12px+var(--safe-area-bottom,0px))]">

    <div className="
      relative grid grid-cols-5 items-end
      rounded-[28px]
      bg-white/65
      px-2 pt-3 pb-2
      shadow-[0_12px_40px_rgba(15,23,42,0.16)]
      backdrop-blur-3xl
      ring-1 ring-slate-900/[0.04]
    ">

      <BottomNavLink
        href="/dashboard"
        label="Overview"
        icon={<img src="/overview.png" alt="" />}
        active={isActive("/dashboard")}
        brandColor={themeColor}
      />
      
      <BottomNavLink
        href="/dashboard/reviews/qr-manager"
        label="QR Panel"
        icon={<img src="/qrpanel.png" alt="" />}
        active={isActive("/dashboard/reviews/qr-manager")}
        brandColor={themeColor}
      />

      <BottomNavLink
        href="/dashboard/brandpost"
        label="Brand Post"
        icon={<img src="/brandposts.png" alt="" />}
        active={isActive("/dashboard/brandpost")}
        brandColor={themeColor}
      />



      <BottomNavLink
        href="/dashboard/menu"
        label="Menu"
        icon={<img src="/digitalmenucard.png" alt="" />}
        active={isActive("/dashboard/menu")}
        brandColor={themeColor}
      />

      <BottomNavLink
        href="/dashboard/websitecard"
        label="Website"
        icon={<img src="/website.png" alt="" />}
        active={isActive("/dashboard/websitecard")}
        brandColor={themeColor}
      />

    </div>
  </div>
</nav>





      {/*Whatsapp like btn navigation changed by aditya salokhe */}
      <aside
        className={`fixed inset-y-0 left-0 z-[60] flex w-[86vw] max-w-[320px] flex-col overflow-hidden border-r border-slate-200/70 bg-white/95 font-sans shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-transform duration-300 ease-in-out md:sticky md:top-0 md:z-40 md:h-screen md:w-64 md:max-w-none md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ==================================================
            BRANDING
        ================================================== */}
        <div className="relative flex shrink-0 items-center justify-between border-b border-slate-100 px-5 pt-[calc(1rem+var(--safe-area-top))] pb-4 md:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-full w-46 shrink-0 items-center justify-center overflow-hidden">
              <img
                src="/whitebglogo.png"
                alt={businessName || "Business"}
                className="h-full w-full object-contain p-1.5"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700 md:hidden"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>
        {/* ==================================================
            NAVIGATION
        ================================================== */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-[var(--safe-area-bottom)] pt-5">
          {/* ------------------------------------------------
              CORE
          ------------------------------------------------ */}

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Core Terminal
          </p>

          <SidebarLink
            href="/dashboard"
            icon={<LayoutDashboard size={18} />}
            label="Overview"
            active={isActive("/dashboard")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          {/* ------------------------------------------------
              REPUTATION
          ------------------------------------------------ */}

          <p className="mb-2 mt-4 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Reputation
          </p>

          {/* <SidebarLink
          <SidebarLink
            href="/dashboard/reviews"
            icon={
              <Star size={18} />
            }
            label="AI Reviews"
            active={isActive(
              "/dashboard/reviews",
            )}
            brandColor={
              themeColor
            }
            onClose={
              closeSidebar
            }
          /> */}

          <SidebarLink
            href="/dashboard/reviews/qr-manager"
            icon={<QrCode size={18} />}
            label="QR Panel"
            active={isActive("/dashboard/reviews/qr-manager")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          {/* ------------------------------------------------
              DIVIDER
          ------------------------------------------------ */}

          <div className="mx-3 my-4 border-t border-slate-100" />

          {/* ------------------------------------------------
              ASSET NODES
          ------------------------------------------------ */}

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Asset Nodes
          </p>

          <SidebarLink
            href="/dashboard/brandpost"
            icon={<Megaphone size={18} />}
            label="Brand Post"
            active={isActive("/dashboard/brandpost")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          {/* =================================================
              DIGITAL MENU
          ================================================= */}

          <SidebarLink
            href="/dashboard/menu"
            icon={<IdCard size={18} />}
            label="Digital Menu Card"
            active={isActive("/dashboard/menu")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          {/* =================================================
              ORDERS

              IMPORTANT:
              This is shown ONLY when at least one order
              exists for the logged-in business.
          ================================================= */}

          {!ordersLoading && hasOrders && (
            <SidebarLink
              href="/dashboard/orders"
              icon={<ClipboardList size={18} />}
              label="Orders"
              active={isActive("/dashboard/orders")}
              brandColor={themeColor}
              onClose={closeSidebar}
            />
          )}

          {/* ------------------------------------------------
              WEBSITE
          ------------------------------------------------ */}

          <SidebarLink
            href="/dashboard/websitecard"
            icon={<Globe size={18} />}
            label="Website Builder"
            active={isActive("/dashboard/websitecard")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          {/* =================================================
              WEBSITE ORDERS

              Shown ONLY when at least one ACTIVE website order
              (pending, confirmed, processing, shipped) exists
              for the logged-in business.
          ================================================= */}

          {!websiteOrdersLoading && hasWebsiteOrders && (
            <SidebarLink
              href="/dashboard/website-orders"
              icon={<ShoppingBag size={18} />}
              label="Website Orders"
              badge={websiteOrdersCount > 0 ? websiteOrdersCount : null}
              active={isActive("/dashboard/website-orders")}
              brandColor={themeColor}
              onClose={closeSidebar}
            />
          )}

          {/* =================================================
              ENTERPRISE
          ================================================= */}

          {/* <div className="mx-3 my-4 border-t border-slate-100" />

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Enterprise
          </p>

          <SidebarLink
            href="/dashboard/ai-manager"
            icon={
              <AirVent size={18} />
            }
            label="AI Marketing Manager"
            active={
              pathname ===
              "/dashboard/ai-manager"
            }
            brandColor={
              themeColor
            }
            onClose={
              closeSidebar
            }
          />

          <SidebarLink
            href="/dashboard/whatsapp-hub"
            icon={
              <Globe size={18} />
            }
            label="WhatsApp Hub"
            active={isActive(
              "/dashboard/whatsapp-hub",
            )}
            brandColor={
              themeColor
            }
            onClose={
              closeSidebar
            }
          />
        */}
        </nav>
        {/* ====================================================
            FOOTER
        ==================================================== */}
        {/* ====================================================
        DESKTOP FOOTER (UPDATED: PROFILE DROPDOWN WRAPPER)==================================================== */}
        <div
          className="shrink-0 border-t border-slate-100 bg-white p-3 md:pb-5 relative"
          ref={dropdownRef}
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-2.5 text-left text-slate-700 shadow-2xs transition-all hover:bg-slate-100/80 active:scale-[0.98]"
              aria-label="User profile menu"
              aria-expanded={isProfileOpen}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200/70 text-slate-700 font-bold text-xs">
                {userEmail ? (
                  userEmail.charAt(0).toUpperCase()
                ) : (
                  <User size={16} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10px] font-bold text-slate-900">
                  {userEmail || "Account"}
                </p>
                <p className="text-[10px] text-slate-400 font-medium truncate">
                  Manage profile & exit
                </p>
              </div>
            </button>

            <div
              className={`absolute bottom-full left-0 right-0 mb-2 origin-bottom rounded-2xl border border-slate-200/70 bg-white p-2 shadow-xl ring-1 ring-black/5 z-50 transition-all duration-200 ease-out ${
                isProfileOpen
                  ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                  : "opacity-0 translate-y-2 scale-95 pointer-events-none"
              }`}
            >
              <div className="mb-1 border-b border-slate-100 px-3 py-2.5">
                <p className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
                  Signed In As
                </p>
                <p
                  className="mt-1 truncate text-xs font-bold text-slate-900"
                  title={userEmail || "Not available"}
                >
                  {userEmail || "Not available"}
                </p>
              </div>

              <Link
                href="/dashboard/settings"
                onClick={() => setIsProfileOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
              >
                <Settings size={15} className="text-slate-500" />
                Settings
              </Link>

              <Link
                href="/dashboard/helpdesk"
                onClick={() => setIsProfileOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
              >
                <HelpCircle size={15} className="text-slate-500" />
                Help Desk
              </Link>

              <div className="my-1 border-t border-slate-100" />

              <button
                type="button"
                onClick={handleCompleteSignOut}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold text-red-600 transition-all hover:bg-red-50 active:scale-[0.98]"
              >
                <LogOut size={15} />
                Exit System
              </button>
            </div>
          </div>
        </div>
        {/* <div className="shrink-0 border-t border-slate-100 bg-white p-3 pb-[calc(1.25rem+var(--safe-area-bottom))] md:pb-5">
          <SidebarLink
            href="/dashboard/settings"
            icon={<Settings size={18} />}
            label="Settings"
            active={isActive("/dashboard/settings")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          <SidebarLink
            href="/dashboard/helpdesk"
            icon={<HelpCircle size={18} />}
            label="Help Desk"
            active={isActive("/dashboard/helpdesk")}
            brandColor={themeColor}
            onClose={closeSidebar}
          />

          <button
            type="button"
            onClick={handleCompleteSignOut}
            className="group mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-400 transition-all hover:bg-red-50 hover:text-red-500 md:py-2.5 md:text-[12px]"
          >
            <LogOut
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />

            <span>Exit System</span>
          </button>
        </div> */}
      </aside>
    </>
  );
}


{/*whatsapp like btn navigation changed by aditya salokhe */}



function BottomNavLink({
  href,
  icon,
  label,
  active,
  brandColor,
}) {
  return (
    <Link
      href={href}
      prefetch={true}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={`
        relative flex min-w-0 flex-col
        items-center justify-end
        transition-all duration-300 ease-out
        active:scale-90
        ${active ? "-translate-y-3" : "translate-y-0"}
      `}
    >

      {/* Icon Glass Container */}
      <span
        className={`
          relative flex items-center justify-center
          rounded-[42px]
          transition-all duration-300 ease-out
          ${
            active
              ? "h-[66px] w-[66px] min-[380px]:h-[72px] min-[380px]:w-[72px] -mt-5 border border-white/80 shadow-[0_8px_25px_rgba(15,23,42,0.16)]"
              : "h-11 w-11 min-[380px]:h-12 min-[380px]:w-12 border border-transparent"
          }
        `}
        style={
          active
            ? {
                background: `linear-gradient(145deg, ${brandColor}20, rgba(255,255,255,0.96))`,
                boxShadow: `0 8px 25px ${brandColor}25, inset 0 1px 3px rgba(255,255,255,0.9)`,
              }
            : undefined
        }
      >

        <span
          className={`
            flex items-center justify-center
            transition-all duration-300
            ${
              active
                ? "h-12 w-12 min-[380px]:h-14 min-[380px]:w-14 scale-110"
                : "h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 opacity-75"
            }
          `}
        >
          {React.cloneElement(icon, {
            className: "h-full w-full object-contain",
          })}
        </span>

        {/* Active Glow */}
        {active && (
          <span
            className="absolute -inset-1 -z-10 rounded-[24px] blur-xl opacity-30"
            style={{ backgroundColor: brandColor }}
          />
        )}
      </span>

      {/* Navigation Label */}
      <span
        className={`
          mt-1.5 whitespace-nowrap
          transition-all duration-300
          ${
            active
              ? "text-[10px] font-extrabold"
              : "text-[9px] font-medium text-slate-500"
          }
        `}
        style={active ? { color: brandColor } : undefined}
      >
        {label}
      </span>



    </Link>
  );
}




{/*Whatsapp like btn navigation changed by aditya salokhe */}


/* ============================================================
   SIDEBAR LINK
============================================================ */

function SidebarLink({
  href,
  icon,
  label,
  badge,
  active,
  brandColor,
  available = true,
  onClose,
}) {
  /* ==========================================================
     DISABLED
  ========================================================== */

  if (!available) {
    return (
      <div className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-300 md:py-2.5 md:text-[12px]">
        <span className="shrink-0">
          {icon}
        </span>

        <span className="whitespace-nowrap">
          {label}
        </span>
      </div>
    );
  }

  /* ==========================================================
     ACTIVE LINK
  ========================================================== */

  return (
    <Link
      href={href}
      prefetch={true}
      onClick={
        onClose
      }
      className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold transition-all duration-150 active:scale-[0.98] md:py-2.5 md:text-[12px] ${
        active
          ? "shadow-sm"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
      style={
        active
          ? {
              backgroundColor: `${brandColor}12`,
              color:
                brandColor,
            }
          : undefined
      }
    >
      <span className="shrink-0">
        {icon}
      </span>

      <span className="whitespace-nowrap">
        {label}
      </span>

      {badge !== undefined && badge !== null && (
        <span
          className="ml-auto inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[10px] font-bold"
          style={{
            backgroundColor: `${brandColor}20`,
            color: brandColor,
          }}
        >
          {badge}
        </span>
      )}

      {active && !badge && (
        <span
          className="ml-auto h-4 w-1 rounded-full"
          style={{
            backgroundColor:
              brandColor,
          }}
        />
      )}
    </Link>
  );
}