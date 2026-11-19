// "use client";

// import {
//   useState,
//   useRef,
//   useEffect,
// } from "react";

// import Link from "next/link";

// import { usePathname } from "next/navigation";

// import {
//   HelpCircle,
//   Globe,
//   LayoutDashboard,
//   LogOut,
//   Megaphone,
//   Menu,
//   QrCode,
//   MessageSquare ,
//   Star,
//   Settings,
//   X,
//   AirVent,
//   User,
//   IdCard,
// } from "lucide-react";

// import {
//   signOut,
// } from "next-auth/react";

// export default function Sidebar({
//   brandColor,
//   businessName,
//   logoUrl,
//   userEmail,
// }) {
//   const pathname = usePathname();

// const isActive = (path) => {
//   // Dashboard should only match exactly
//   if (path === "/dashboard") {
//     return pathname === "/dashboard";
//   }

//   // AI Reviews should only be active on its own page,
//   // not on QR Manager or other nested pages.
//   if (path === "/dashboard/reviews") {
//     return pathname === "/dashboard/reviews";
//   }

//   // Everything else can support nested routes.
//   return (
//     pathname === path ||
//     pathname.startsWith(`${path}/`)
//   );
// };

//   const [isOpen, setIsOpen] =
//     useState(false);

//   const themeColor =
//     brandColor || "#3b82f6";

//   const closeSidebar = () =>
//     setIsOpen(false);

//   const toggleSidebar = () =>
//     setIsOpen((prev) => !prev);

//   const [
//     isProfileOpen,
//     setIsProfileOpen,
//   ] = useState(false);

//   const dropdownRef =
//     useRef(null);
// useEffect(() => {
//   const handleClickOutside = (event) => {
//     if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//       setIsProfileOpen(false);
//     }
//   };

//   if (isProfileOpen) {
//     document.addEventListener("mousedown", handleClickOutside);
//   }

//   return () => {
//     document.removeEventListener("mousedown", handleClickOutside);
//   };
// }, [isProfileOpen])
//   useEffect(() => {
//     setIsOpen(false);
//   }, [pathname]);
//   useEffect(() => {
//     if (!isOpen) return;

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [isOpen]);

//   const handleCompleteSignOut = async () => {
//   // 1. Clear local & session storage
//   try {
//     localStorage.clear();
//     sessionStorage.clear();
//   } catch (e) {
//     console.error("Storage clear error:", e);
//   }

//   // 2. Clear all browser cookies explicitly
//   try {
//     document.cookie.split(";").forEach((c) => {
//       document.cookie = c
//         .replace(/^ +/, "")
//         .replace(/=.*/, "=;expires=" + new Date(0).toUTCString() + ";path=/");
//     });
//   } catch (e) {
//     console.error("Cookie clear error:", e);
//   }

//   // 3. Trigger NextAuth client sign out and redirect to auth
//   await signOut({ callbackUrl: "/auth" });
// };

//   return (
//     <>

// {/* Mobile Header Bar */}
//       <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-slate-200/60 bg-white/90 px-4 shadow-sm backdrop-blur-xl md:hidden">
//         <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
//           <div className="flex h-full w-40 sm:w-48 shrink-0 items-center justify-center">
//             <img 
//               src={'/whitebglogo.png'} 
//               alt={businessName || "Business"} 
//               className="h-full w-full object-contain p-1.5" 
//             />
//           </div>
//         </Link>

//         {/* Right Side Actions */}
//         <div className="flex items-center gap-2.5">
          
//           {/* User Profile Dropdown (Added ref here) */}
//           <div className="relative" ref={dropdownRef}>
//             <button
//               type="button"
//               onClick={() => setIsProfileOpen(!isProfileOpen)}
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 shadow-sm transition-all hover:bg-slate-100 active:scale-[0.95]"
//               aria-label="User profile"
//             >
//               <User size={18} />
//             </button>

// {isProfileOpen && (
//   <div className="absolute right-0 mt-3 w-56 origin-top-right rounded-2xl border border-slate-200/70 bg-white p-2 shadow-xl ring-1 ring-black/5">

//     <div className="px-3 py-2.5 border-b border-slate-100 mb-1">
//       <p className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
//         Signed In As
//       </p>

//       <p
//         className="mt-1 truncate text-xs font-bold text-slate-900"
//         title={userEmail || "Not available"}
//       >
//         {userEmail || "Not available"}
//       </p>
//     </div>

//     <button
//       type="button"
//       onClick={() =>
//         signOut({
//           callbackUrl: "/",
//         })
//       }
//       className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-red-600 transition-all hover:bg-red-50 active:scale-[0.98]"
//     >
//       <LogOut size={14} />
//       Log Out
//     </button>
//   </div>
// )}
//           </div>

//     {/* Custom Hamburger Menu */}
//           <button
//             type="button"
//             onClick={toggleSidebar}
//             className="flex h-11 w-11 items-center justify-center rounded-xl  bg-white shadow-sm transition-all hover:bg-slate-50 active:scale-[0.95]"
//             aria-label="Toggle navigation"
//             aria-expanded={isOpen}
//           >
//             <svg 
//               width="34" 
//               height="34" 
//               viewBox="0 0 24 24" 
//               fill="none" 
//               xmlns="http://www.w3.org/2000/svg"
//               className={`transition-all duration-300 ${isOpen ? "-rotate-180 scale-90 opacity-80" : "rotate-0 scale-100"}`}
//             >
//               {/* Top Bar - Blue, Right-aligned */}
//               <rect x="11" y="5" width="11" height="3.5" rx="1.75" className="fill-[#0C7DFD]" />
              
//               {/* Middle Bar - Blue, Full-width */}
//               <rect x="2" y="10.25" width="20" height="3.5" rx="1.75" className="fill-[#0C7DFD]" />
              
//               {/* Bottom Bar - Yellow, Centered */}
//               <rect x="7" y="15.5" width="10" height="3.5" rx="1.75" className="fill-[#FEC60B]" />
//             </svg>
//           </button>
//         </div>
//       </header>

//       {/* Backdrop overlay for mobile */}
//       {isOpen && (
//         <button
//           type="button"
//           className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm md:hidden"
//           onClick={closeSidebar}
//           aria-label="Close navigation"
//         />
//       )}

//       {/* Main Sidebar Component */}
//       <aside
//         className={`fixed inset-y-0 left-0 z-[60] flex w-[86vw] max-w-[320px] flex-col overflow-hidden border-r border-slate-200/70 bg-white/95 font-sans shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-transform duration-300 ease-in-out md:sticky md:top-0 md:z-40 md:h-screen md:w-64 md:max-w-none md:translate-x-0 md:shadow-none ${
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* Branding & Mobile Close Section */}
//         <div className="relative flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
//           <div className="flex min-w-0 items-center gap-3">
//             <div className="flex h-full w-46 shrink-0 items-center justify-center overflow-hidden ">
           
//                 <img src={'/whitebglogo.png'} alt={businessName || "Business"} className="h-full w-full object-contain p-1.5" />
             
//             </div>

           
//           </div>

//           <button
//             type="button"
//             onClick={closeSidebar}
//             className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700 md:hidden"
//             aria-label="Close navigation"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Navigation Section */}
//         <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4 pt-5">
//           <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
//             Core Terminal
//           </p>
//           <SidebarLink
//             href="/dashboard"
//             icon={<LayoutDashboard size={18} />}
//             label="Overview"
//             active={isActive ("/dashboard")}
//             brandColor={themeColor}
//             onClose={closeSidebar}
//           />

//           <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mt-4">
//             Reputation
//           </p>
//       <SidebarLink
//   href="/dashboard/reviews"
//   icon={<Star size={18} />}
//   label="AI Reviews"
//   active={isActive("/dashboard/reviews")}
//   brandColor={themeColor}
//   onClose={closeSidebar}
// />

//              <SidebarLink
//             href="/dashboard/reviews/qr-manager"
//             icon={<QrCode size={18} />}
//             label="QR Panel"
//               active={isActive("/dashboard/reviews/qr-manager")}
            
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />
// {/* 
//     <SidebarLink
//   href="/dashboard/google"
//   icon={<MessageSquare size={18} />}
//   label="Google Reviews"
//   active={isActive("/dashboard/google")}
//   brandColor={themeColor}
//   onClose={closeSidebar}
// /> */}

//           <div className="mx-3 my-4 border-t border-slate-100" />

//           <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
//             Asset Nodes
//           </p>
       
//           <SidebarLink
//             href="/dashboard/brandpost"
//             icon={<Megaphone size={18} />}
//             label="Brand Post"
//             active={isActive("/dashboard/brandpost")}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />

//           {/* //changes tp add menu card logic  */}
//           <SidebarLink
//             href="/dashboard/menu"
//             icon={<IdCard size={18} />}
//             label="Digital Menu Card"
//             active={isActive("/dashboard/menu")}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />

//           <SidebarLink
//             href="/dashboard/websitecard"
//             icon={<Globe size={18} />}
//             label="Website Builder"
//             active={isActive("/dashboard/websitecard")}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />

    
//                     <div className="mx-3 my-4 border-t border-slate-100" />

//           <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
//             Enterprise
//           </p>
    
//           <SidebarLink
//             href="/dashboard/ai-manager"
//             icon={<><AirVent size={18} /></>}
//             label="AI Marketing Manager"
//             active={pathname ==="/dashboard/ai-manager"}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />

//                   <SidebarLink
//             href="/dashboard/whatsapp-hub"
//             icon={<><Globe size={18} /></>}
//             label="WhatsApp Hub"
//             active={isActive("/dashboard/whatsapp-hub")}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />
//         </nav>

//         {/* Footer Section */}
//         <div className="shrink-0 border-t border-slate-100 bg-white p-3 pb-5">
//           <SidebarLink
//             href="/dashboard/settings"
//             icon={<Settings size={18} />}
//             label="Settings"
//             active={isActive("/dashboard/settings")}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />

// <SidebarLink
//             href="/dashboard/helpdesk"
//             icon={<HelpCircle size={18} />}
//             label="Help Desk"
//             active={isActive("/dashboard/helpdesk")}
//             brandColor={themeColor}
   
//             onClose={closeSidebar}
//           />
// <button
//   type="button"
//   onClick={handleCompleteSignOut}
//   className="group mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-400 transition-all hover:bg-red-50 hover:text-red-500 md:py-2.5 md:text-[12px]"
// >
//   <LogOut size={18} className="transition-transform group-hover:translate-x-1" />
//   <span>Exit System</span>
// </button>
//         </div>
//       </aside>
//     </>
//   );
// }

// function SidebarLink({
//   href,
//   icon,
//   label,
//   active,
//   brandColor,
//   available = true,
//   onClose,
// }) {
//   if (!available) {
//     return (
//       <div className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-300 md:py-2.5 md:text-[12px]">
//         <span className="shrink-0">{icon}</span>
//         <span className="whitespace-nowrap">
//           {label}
//         </span>
//       </div>
//     );
//   }

//   return (
//     <Link
//       href={href}
//       prefetch={true}
//       onClick={onClose}
//       className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold transition-all duration-150 active:scale-[0.98] md:py-2.5 md:text-[12px] ${
//         active
//           ? "shadow-sm"
//           : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
//       }`}
//       style={
//         active
//           ? {
//               backgroundColor: `${brandColor}12`,
//               color: brandColor,
//             }
//           : undefined
//       }
//     >
//       <span className="shrink-0">
//         {icon}
//       </span>

//       <span className="whitespace-nowrap">
//         {label}
//       </span>

//       {active && (
//         <span
//           className="ml-auto h-4 w-1 rounded-full"
//           style={{
//             backgroundColor: brandColor,
//           }}
//         />
//       )}
//     </Link>
//   );
// }




"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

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
  AirVent,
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

  /* ==========================================================
     SIGN OUT
  ========================================================== */

  // const handleCompleteSignOut =
  //   async () => {
  //     /* -------------------------------------------------------
  //        1. Clear local/session storage
  //     ------------------------------------------------------- */

  //     try {
  //       localStorage.clear();
  //       sessionStorage.clear();
  //     } catch (error) {
  //       console.error(
  //         "Storage clear error:",
  //         error,
  //       );
  //     }

  //     /* -------------------------------------------------------
  //        2. Clear browser cookies
  //     ------------------------------------------------------- */

  //     try {
  //       document.cookie
  //         .split(";")
  //         .forEach(
  //           (cookie) => {
  //             document.cookie =
  //               cookie
  //                 .replace(
  //                   /^ +/,
  //                   "",
  //                 )
  //                 .replace(
  //                   /=.*/,
  //                   "=;expires=" +
  //                     new Date(
  //                       0,
  //                     ).toUTCString() +
  //                     ";path=/",
  //                 );
  //           },
  //         );
  //     } catch (error) {
  //       console.error(
  //         "Cookie clear error:",
  //         error,
  //       );
  //     }

  //     /* -------------------------------------------------------
  //        3. NextAuth sign out
  //     ------------------------------------------------------- */

  //     await signOut({
  //       callbackUrl:
  //         "/auth",
  //     });
  //   };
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

  return (
    <>
      {/* ======================================================
          MOBILE HEADER
      ====================================================== */}
      {/*Changed by aditya salokhe for mobile header logo and profile dropdown */}
      <header className="sticky top-0 z-50 flex min-h-[calc(4rem+var(--safe-area-top))] w-full items-center justify-between border-b border-slate-200/60 bg-white/90 px-4 pt-[var(--safe-area-top)] shadow-sm backdrop-blur-xl md:hidden">
        <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
          <div className="flex h-full w-36 shrink-0 items-center justify-center sm:w-44">
            <img
              src="/whitebglogo.png"
              alt={businessName || "Business"}
              className="h-full w-full object-contain p-1.5"
            />
          </div>
        </Link>

        {/* Right Actions: Profile Dropdown Only */}
        <div className="flex items-center gap-2.5">
          {/* Updated for the Review reply and sync by aditya salokhe */}
          <div
            className="relative"
            id="mobile-profile-dropdown"
            ref={mobileDropdownRef}
          >
            <button
              type="button"
              onClick={() => setIsProfileOpen((previous) => !previous)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 shadow-sm transition-all hover:bg-slate-100 active:scale-[0.95]"
              aria-label="User profile"
              aria-expanded={isProfileOpen}
            >
              <User size={18} />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-56 origin-top-right rounded-2xl border border-slate-200/70 bg-white p-2 shadow-xl ring-1 ring-black/5 z-50">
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
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
                >
                  <Settings size={14} />
                  Settings
                </Link>

                <Link
                  href="/dashboard/helpdesk"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
                >
                  <HelpCircle size={14} />
                  Helpdesk
                </Link>

                <div className="my-1 border-t border-slate-100" />

                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen(false);
                    handleCompleteSignOut();
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-red-600 transition-all hover:bg-red-50 active:scale-[0.98]"
                >
                  <LogOut size={14} />
                  Exit System
                </button>
              </div>
            )}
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
          MAIN SIDEBAR
      ====================================================== */}
      {/*Whatsapp like btn navigation changed by aditya salokhe */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-0 z-40 mx-auto max-w-md md:hidden pb-[max(0.375rem,var(--safe-area-bottom))]"
      >
        <div className="flex items-stretch justify-between gap-1 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.12),0_2px_6px_-1px_rgba(15,23,42,0.05),inset_0_1px_0_0_rgba(255,255,255,0.9)] backdrop-blur-2xl ring-1 ring-slate-950/[0.04]">
          <BottomNavLink
            href="/dashboard"
            icon={<LayoutGrid size={17} strokeWidth={2} />}
            label="Dashboard"
            active={isActive("/dashboard")}
            brandColor={themeColor}
          />
          <BottomNavLink
            href="/dashboard/reviews/qr-manager"
            icon={<QrCode size={17} strokeWidth={2} />}
            label="QR Panel"
            active={isActive("/dashboard/reviews/qr-manager")}
            brandColor={themeColor}
          />
          <BottomNavLink
            href="/dashboard/brandpost"
            icon={<Sparkles size={17} strokeWidth={2} />}
            label="Brand Post"
            active={isActive("/dashboard/brandpost")}
            brandColor={themeColor}
          />
          <BottomNavLink
            href="/dashboard/menu"
            icon={<BookMarked size={17} strokeWidth={2} />}
            label="Menu Card"
            active={isActive("/dashboard/menu")}
            brandColor={themeColor}
          />
          <BottomNavLink
            href="/dashboard/websitecard"
            icon={<Globe2 size={17} strokeWidth={2} />}
            label="Website"
            active={isActive("/dashboard/websitecard")}
            brandColor={themeColor}
          />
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
  wrapperClassName = "",
}) {
  return (
    <Link
      href={href}
      prefetch={true}
      aria-current={active ? "page" : undefined}
      className={`group relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl py-1.5 px-1 transition-all duration-200 ease-out active:scale-[0.96] ${
        active
          ? "font-semibold shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
          : "font-medium text-slate-400 hover:bg-slate-50/80 hover:text-slate-600"
      } ${wrapperClassName}`}
      style={
        active
          ? {
              backgroundColor: `${brandColor}10`,
              color: brandColor,
            }
          : undefined
      }
    >
      {/* Subtle top-edge inner highlight when active */}
      {active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset"
          style={{
            boxShadow: `inset 0 0 0 1px ${brandColor}25`,
          }}
        />
      )}

      <div className="flex h-5 w-6 items-center justify-center transition-transform duration-200 ease-out group-hover:-translate-y-[1px]">
        <span className="shrink-0">{icon}</span>
      </div>

      <span className="mt-1 max-w-full truncate text-[9.5px] leading-none tracking-[-0.01em]">
        {label}
      </span>

      {/* Precision bottom accent bar */}
      <span
        aria-hidden="true"
        className={`mt-1 h-[2px] rounded-full transition-all duration-200 ease-out ${
          active ? "w-4 opacity-100" : "w-0 opacity-0"
        }`}
        style={active ? { backgroundColor: brandColor } : undefined}
      />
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