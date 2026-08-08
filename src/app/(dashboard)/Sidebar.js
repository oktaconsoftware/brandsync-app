// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { 
//   LayoutDashboard, Star, Users, Megaphone, 
//   BarChart3, QrCode, ShieldCheck, Settings, LogOut, 
//   SmartphoneNfc, Globe, ShieldAlert, Sparkles, 
//   Layers, Shield, Lock, MessageSquare, MousePointer2, 
//   Activity, BellRing , Fingerprint
// } from "lucide-react";

// export default function Sidebar({ brandColor, businessName, logoUrl, plan = "basic" }) {
//   const pathname = usePathname();
//   const themeColor = brandColor || "#10B981";

//   // --- Robust Feature Availability Logic ---
//   // Normalizing to lowercase to prevent "Pro" vs "pro" mismatches
//   const currentPlan = plan?.toLowerCase() || "basic";
  
//   const hasBasic = true; 
//   const hasPro = currentPlan === "pro" || currentPlan === "business" || currentPlan === "growth";
//   const hasBusiness = currentPlan === "business";

//   return (
//     <aside className="w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen z-50 overflow-hidden font-['Poppins',sans-serif]">
      
//       {/* Branding Section */}
//       <div className="py-6 px-6 border-b border-slate-50 flex flex-col shrink-0">
//         {logoUrl ? (
//           <div className="flex flex-col items-center">
//             <div className="w-full h-10 flex items-center justify-center">
//               <img src={logoUrl} alt="brand logo" className="max-w-[140px] max-h-[35px] object-contain" />
//             </div>
//             <div className="flex items-center gap-1.5 mt-3">
//               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//               <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
//                 {currentPlan} engine active
//               </span>
//             </div>
//           </div>
//         ) : (
//           <div className="flex items-center gap-3">
//             <div 
//               className="h-8 w-8 flex items-center justify-center rounded shadow-sm text-white font-bold uppercase" 
//               style={{ backgroundColor: themeColor }}
//             >
//               {businessName?.charAt(0) || "B"}
//             </div>
//             <div className="flex flex-col min-w-0">
//               <span className="text-[12px] font-semibold text-slate-900 truncate">{businessName || "Business"}</span>
//               <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{currentPlan} plan</span>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Navigation Section (Scrollable) */}
//       <nav className="flex-1 overflow-y-auto px-3 pt-4 pb-4 space-y-0.5 custom-scrollbar">
        
//         <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Core Terminal</p>
//         <SidebarLink href="/dashboard" icon={<LayoutDashboard size={16}/>} label="Overview" active={pathname === "/dashboard"} brandColor={themeColor} available={hasBasic} />
//         <SidebarLink href="/dashboard/reviews" icon={<Star size={16}/>} label="Reviews Hub" active={pathname === "/dashboard/reviews"} brandColor={themeColor} available={hasBasic} />
//         <SidebarLink href="/dashboard/intelligence" icon={<Fingerprint size={16}/>} label="Customer Intel" active={pathname === "/dashboard/intelligence"} brandColor={themeColor} available={hasBasic} />
//         <SidebarLink href="/dashboard/replies" icon={<MessageSquare size={16}/>} label="AI Replies" active={pathname === "/dashboard/replies"} brandColor={themeColor} available={hasPro} />
        
//         <div className="my-4 border-t border-slate-50 mx-2" />
        
//         <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Asset Nodes</p>
//         <SidebarLink href="/dashboard/qr-manager" icon={<QrCode size={16}/>} label="QR Panel" active={pathname === "/dashboard/qr-manager"} brandColor={themeColor} available={hasBasic} />
//         <SidebarLink href="/dashboard/fulfillment" icon={<SmartphoneNfc size={16}/>} label="Node Logistics" active={pathname === "/dashboard/fulfillment"} brandColor={themeColor} available={hasBasic} />
//         <SidebarLink href="/dashboard/customers" icon={<Users size={16}/>} label="AI Database" active={pathname === "/dashboard/customers"} brandColor={themeColor} available={hasPro} />
//         <SidebarLink href="/dashboard/segments" icon={<Layers size={16}/>} label="VIP Logic" active={pathname === "/dashboard/segments"} brandColor={themeColor} available={hasBusiness} />
          
//         <div className="my-4 border-t border-slate-50 mx-2" />
        
//         <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Growth Engine</p>
//         <SidebarLink href="/dashboard/campaigns" icon={<Megaphone size={16}/>} label="Smart Offers" active={pathname === "/dashboard/campaigns"} brandColor={themeColor} available={hasPro} />
//         <SidebarLink href="/dashboard/auto-greetings" icon={<Sparkles size={16}/>} label="AI Greetings" active={pathname === "/dashboard/auto-greetings"} brandColor={themeColor} available={hasPro} />
//         <SidebarLink href="/dashboard/autopilot" icon={<MousePointer2 size={16}/>} label="Autopilot" active={pathname === "/dashboard/autopilot"} brandColor={themeColor} available={hasBusiness} />
//         <SidebarLink href="/dashboard/analytics" icon={<BarChart3 size={16}/>} label="ROI Reports" active={pathname === "/dashboard/analytics"} brandColor={themeColor} available={hasBasic} />

//         <div className="my-4 border-t border-slate-50 mx-2" />
        
//         <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Enterprise</p>
//         <SidebarLink href="/dashboard/nodes" icon={<Globe size={16}/>} label="Multi-Outlet" active={pathname === "/dashboard/nodes"} brandColor={themeColor} available={hasBusiness} />
//         <SidebarLink href="/dashboard/brand-safety" icon={<Shield size={16}/>} label="Brand Safety" active={pathname === "/dashboard/brand-safety"} brandColor={themeColor} available={hasBusiness} />
//       </nav>

//       {/* Footer Section */}
//       <div className="p-4 border-t border-slate-50 bg-white shrink-0">
//         <SidebarLink href="/dashboard/settings" icon={<Settings size={16}/>} label="Settings" active={pathname === "/dashboard/settings"} brandColor={themeColor} available={hasBasic} />
//         <Link 
//           href="/api/auth/signout" 
//           className="flex items-center gap-3 px-4 py-2 mt-1 text-slate-400 hover:text-red-500 font-semibold text-[12px] transition-all group"
//         >
//           <LogOut size={16} className="group-hover:translate-x-1 transition-transform" />
//           <span>Exit System</span>
//         </Link>
//       </div>
//     </aside>
//   );
// }

// function SidebarLink({ href, icon, label, active, brandColor, available }) {
//   // Logic for Locked/Disabled Menus
//   if (!available) {
//     return (
//       <div className="flex items-center gap-3 px-4 py-2 rounded text-slate-300 cursor-not-allowed opacity-50 select-none group">
//         <span className="shrink-0">{icon}</span>
//         <span className="text-[12px] font-medium">{label}</span>
//         <Lock size={10} className="ml-auto opacity-40" />
//       </div>
//     );
//   }

//   return (
//     <Link 
//       href={href} 
//       className={`flex items-center gap-3 px-4 py-2 rounded transition-all duration-200 group ${
//         active ? "font-semibold shadow-sm" : "text-slate-600 hover:bg-slate-50"
//       }`}
//       style={active ? { 
//         backgroundColor: `${brandColor}12`, 
//         color: brandColor 
//       } : {}}
//     >
//       <span className={`shrink-0 ${active ? "" : "group-hover:text-slate-900 transition-colors"}`}>{icon}</span>
//       <span className="text-[12px] whitespace-nowrap">{label}</span>
//       {active && <div className="ml-auto w-1 h-3 rounded-full" style={{ backgroundColor: brandColor }} />}
//     </Link>
//   );
// }









// "use client";

// import { useState } from "react";

// import Link from "next/link";

// import { usePathname } from "next/navigation";

// import { 
//   LayoutDashboard, QrCode, BarChart3, Settings, LogOut, Menu, X, Globe, Megaphone
// } from "lucide-react";

// export default function Sidebar({ brandColor, businessName, logoUrl, plan = "basic" }) {
//   const pathname = usePathname();
//   const [isOpen, setIsOpen] = useState(false);
//   const themeColor = brandColor || "#10B981";

//   // --- Robust Feature Availability Logic ---
//   const currentPlan = plan?.toLowerCase() || "basic";
//   const hasBasic = true; 

//   const toggleSidebar = () => setIsOpen(!isOpen);

//   return (
//     <>
//       {/* Mobile Header Bar */}
//       <header className="md:hidden w-full bg-white border-b border-slate-200 h-16 px-4 flex items-center justify-between sticky top-0 z-40">
//         <div className="flex items-center gap-3">
//           {logoUrl ? (
//                 <img src="assets/logobrandsync.png" alt="logobrandsync" className="w-50 h-20" />
//           ) : (
//             <div 
//               className="h-8 w-8 flex items-center justify-center rounded shadow-sm text-white font-bold text-sm uppercase" 
//               style={{ backgroundColor: themeColor }}
//             >
//               {businessName?.charAt(0) || "B"}
//             </div>
//           )}
//         </div>
//         <button 
//           onClick={toggleSidebar}
//           className="p-2 text-slate-600 hover:bg-slate-50 rounded-md transition-colors"
//           aria-label="Toggle Navigation"
//         >
//           <Menu size={24} />
//         </button>
//       </header>

//       {/* Backdrop overlay for mobile */}
//       {isOpen && (
//         <div 
//           className="md:hidden fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity"
//           onClick={toggleSidebar}
//         />
//       )}

//       {/* Main Sidebar Component */}
//       <aside className={`
//         fixed inset-0 md:sticky md:top-0 md:h-screen w-full md:w-64 bg-white border-r border-slate-200 
//         flex flex-col z-50 md:z-40 overflow-hidden font-['Poppins',sans-serif] transform transition-transform duration-300 ease-in-out
//         ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
//       `}>
        
//         {/* Branding & Mobile Close Section */}
//         <div className="py-6 px-6 border-b border-slate-50 flex items-center justify-between shrink-0">
//           {logoUrl ? (
//             <div className="flex flex-col items-center mx-auto md:mx-0">
//               <div className="w-full h-10 flex items-center justify-center">
//                 <img src="assets/logobrandsync.png" alt="logobrandsync" className="w-60 h-20" />
//               </div>
//               <div className="flex items-center gap-1.5 mt-3">
//                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//                 <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
//                   {currentPlan} engine active
//                 </span>
//               </div>
//             </div>
//           ) : (
//             <div className="flex items-center gap-3">
//               <div 
//                 className="h-8 w-8 flex items-center justify-center rounded shadow-sm text-white font-bold uppercase" 
//                 style={{ backgroundColor: themeColor }}
//               >
//                 {businessName?.charAt(0) || "B"}
//               </div>
//               <div className="flex flex-col min-w-0">
//                 <span className="text-[12px] font-semibold text-slate-900 truncate">{businessName || "Business"}</span>
//                 <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{currentPlan} plan</span>
//               </div>
//             </div>
//           )}

//           {/* Close button specifically for Fullscreen Mobile App View */}
//           <button 
//             onClick={toggleSidebar}
//             className="md:hidden p-2 text-slate-400 hover:text-slate-600 rounded-md transition-colors absolute right-4 top-6"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Navigation Section (Scrollable) */}
//         <nav className="flex-1 overflow-y-auto px-4 md:px-3 pt-6 md:pt-4 pb-4 space-y-1 md:space-y-0.5 custom-scrollbar">
          
//           <p className="text-[10px] md:text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Core Terminal</p>
//           <SidebarLink href="/dashboard" icon={<LayoutDashboard size={18}/>} label="Overview" active={pathname === "/dashboard"} brandColor={themeColor} available={hasBasic} onClose={toggleSidebar} />
          
//           <div className="my-4 border-t border-slate-50 mx-2" />
          
//           <p className="text-[10px] md:text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Asset Nodes</p>
//           <SidebarLink href="/dashboard/qr-manager" icon={<QrCode size={18}/>} label="QR Panel" active={pathname === "/dashboard/qr-manager"} brandColor={themeColor} available={hasBasic} onClose={toggleSidebar} />
//           <SidebarLink href="/dashboard/brandpost" icon={<Megaphone size={18}/>} label="Brand Post" active={pathname === "/dashboard/brandpost"} brandColor={themeColor} available={hasBasic} onClose={toggleSidebar} />

//           <div className="my-4 border-t border-slate-50 mx-2" />
          
//           <p className="text-[10px] md:text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Growth Engine</p>
//           <SidebarLink href="/dashboard/websitecard" icon={<Globe size={18}/>} label="Website Card" active={pathname === "/dashboard/websitecard"} brandColor={themeColor} available={hasBasic} onClose={toggleSidebar} />
//           <SidebarLink href="/dashboard/analytics" icon={<BarChart3 size={18}/>} label="ROI Reports" active={pathname === "/dashboard/analytics"} brandColor={themeColor} available={hasBasic} onClose={toggleSidebar} />
//         </nav>

//         {/* Footer Section */}
//         <div className="p-4 border-t border-slate-50 bg-white shrink-0 mb-8 md:mb-0">
//           <SidebarLink href="/dashboard/settings" icon={<Settings size={18}/>} label="Settings" active={pathname === "/dashboard/settings"} brandColor={themeColor} available={hasBasic} onClose={toggleSidebar} />
//           <Link 
//             href="/api/auth/signout" 
//             className="flex items-center gap-3 px-4 py-3 md:py-2 mt-1 text-slate-400 hover:text-red-500 font-semibold text-[13px] md:text-[12px] transition-all group"
//           >
//             <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
//             <span>Exit System</span>
//           </Link>
//         </div>
//       </aside>
//     </>
//   );
// }

// function SidebarLink({ href, icon, label, active, brandColor, available, onClose }) {
//   return (
//     <Link 
//       href={href} 
//       onClick={onClose}
//       className={`flex items-center gap-3 px-4 py-3 md:py-2 rounded transition-all duration-200 group ${
//         active ? "font-semibold shadow-sm" : "text-slate-600 hover:bg-slate-50"
//       }`}
//       style={active ? { 
//         backgroundColor: `${brandColor}12`, 
//         color: brandColor 
//       } : {}}
//     >
//       <span className={`shrink-0 ${active ? "" : "group-hover:text-slate-900 transition-colors"}`}>{icon}</span>
//       <span className="text-[13px] md:text-[12px] whitespace-nowrap">{label}</span>
//       {active && <div className="ml-auto w-1 h-3 rounded-full" style={{ backgroundColor: brandColor }} />}
//     </Link>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Globe,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  QrCode,
  Star,
  Settings,
  X,
  AirVent,
} from "lucide-react";
import { signOut } from "next-auth/react";

export default function Sidebar({ brandColor, businessName, logoUrl, plan = "basic" }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const themeColor = brandColor || "#3b82f6";
  const currentPlan = plan?.toLowerCase() || "basic";
  const hasBasic = true;

  const openSidebar = () => setIsOpen(true);
  const closeSidebar = () => setIsOpen(false);
  const toggleSidebar = () => setIsOpen((prev) => !prev);

  // Close mobile sidebar after route changes.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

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
    <>
      {/* Mobile Header Bar */}
      <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200/60 bg-white/90 px-4 shadow-sm backdrop-blur-xl md:hidden">
        <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {logoUrl ? (
              <img src={logoUrl} alt={businessName || "Business"} className="h-full w-full object-contain p-1.5" />
            ) : (
              <div
                className="flex h-full w-full items-center justify-center text-sm font-bold uppercase text-white"
                style={{ backgroundColor: themeColor }}
              >
                {businessName?.charAt(0) || "B"}
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-[#3b82f6]">
              BrandSync
            </p>
            <p className="max-w-[180px] truncate text-[13px] font-semibold text-slate-900">
              {businessName || "Business"}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={toggleSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Backdrop overlay for mobile */}
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-50 bg-slate-900/25 backdrop-blur-sm md:hidden"
          onClick={closeSidebar}
          aria-label="Close navigation"
        />
      )}

      {/* Main Sidebar Component */}
      <aside
        className={`fixed inset-y-0 left-0 z-[60] flex w-[86vw] max-w-[320px] flex-col overflow-hidden border-r border-slate-200/70 bg-white/95 font-sans shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-transform duration-300 ease-in-out md:sticky md:top-0 md:z-40 md:h-screen md:w-64 md:max-w-none md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding & Mobile Close Section */}
        <div className="relative flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {logoUrl ? (
                <img src={logoUrl} alt={businessName || "Business"} className="h-full w-full object-contain p-1.5" />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center text-sm font-bold uppercase text-white"
                  style={{ backgroundColor: themeColor }}
                >
                  {businessName?.charAt(0) || "B"}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-[13px] font-bold text-slate-900">{businessName || "Business"}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  {currentPlan} engine active
                </span>
              </div>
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

        {/* Navigation Section */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4 pt-5">
          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Core Terminal
          </p>
          <SidebarLink
            href="/dashboard"
            icon={<LayoutDashboard size={18} />}
            label="Overview"
            active={pathname === "/dashboard"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mt-4">
            Reputation
          </p>
          <SidebarLink
            href="/dashboard/reviews"
            icon={<Star size={18} />}
            label="AI Reviews"
            active={pathname === "/dashboard/reviews"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />

             <SidebarLink
            href="/dashboard/reviews/qr-manager"
            icon={<QrCode size={18} />}
            label="QR Panel"
            active={pathname === "/dashboard/reviews/qr-manager"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />

          <div className="mx-3 my-4 border-t border-slate-100" />

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Asset Nodes
          </p>
       
          <SidebarLink
            href="/dashboard/brandpost"
            icon={<Megaphone size={18} />}
            label="Brand Post"
            active={pathname === "/dashboard/brandpost"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />

          <SidebarLink
            href="/dashboard/websitecard"
            icon={<Globe size={18} />}
            label="Website Card"
            active={pathname === "/dashboard/websitecard"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />

          <div className="mx-3 my-4 border-t border-slate-100" />

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Growth Engine
          </p>
    
          <SidebarLink
            href="/dashboard/analytics"
            icon={<BarChart3 size={18} />}
            label="ROI Reports"
            active={pathname === "/dashboard/analytics"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />
                    <div className="mx-3 my-4 border-t border-slate-100" />

          <p className="mb-2 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Enterprise
          </p>
    
          <SidebarLink
            href="/dashboard/ai-manager"
            icon={<><AirVent size={18} /></>}
            label="AI Marketing Manager"
            active={pathname === "/dashboard/ai-manager"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />

                  <SidebarLink
            href="/dashboard/whatsapp-hub"
            icon={<><Globe size={18} /></>}
            label="WhatsApp Hub"
            active={pathname === "/dashboard/whatsapp-hub"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />
        </nav>

        {/* Footer Section */}
        <div className="shrink-0 border-t border-slate-100 bg-white p-3 pb-5">
          <SidebarLink
            href="/dashboard/settings"
            icon={<Settings size={18} />}
            label="Settings"
            active={pathname === "/dashboard/settings"}
            brandColor={themeColor}
            available={hasBasic}
            onClose={closeSidebar}
          />


<button
  type="button"
  onClick={handleCompleteSignOut}
  className="group mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-400 transition-all hover:bg-red-50 hover:text-red-500 md:py-2.5 md:text-[12px]"
>
  <LogOut size={18} className="transition-transform group-hover:translate-x-1" />
  <span>Exit System</span>
</button>
        </div>
      </aside>
    </>
  );
}

function SidebarLink({ href, icon, label, active, brandColor, available = true, onClose }) {
  if (!available) {
    return (
      <div className="flex cursor-not-allowed items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold text-slate-300 md:py-2.5 md:text-[12px]">
        <span className="shrink-0">{icon}</span>
        <span className="whitespace-nowrap">{label}</span>
      </div>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClose}
      className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-semibold transition-all duration-200 md:py-2.5 md:text-[12px] ${
        active ? "shadow-sm" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
      style={
        active
          ? {
              backgroundColor: `${brandColor}12`,
              color: brandColor,
            }
          : undefined
      }
    >
      <span className="shrink-0 transition-colors">{icon}</span>
      <span className="whitespace-nowrap">{label}</span>
      {active && <span className="ml-auto h-4 w-1 rounded-full" style={{ backgroundColor: brandColor }} />}
    </Link>
  );
}
