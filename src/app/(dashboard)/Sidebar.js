"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Star, Users, Megaphone, 
  BarChart3, QrCode, ShieldCheck, Settings, LogOut, 
  SmartphoneNfc, Globe, ShieldAlert, Sparkles, 
  Layers, Shield, Lock, MessageSquare, MousePointer2, 
  Activity, BellRing , Fingerprint
} from "lucide-react";

export default function Sidebar({ brandColor, businessName, logoUrl, plan = "basic" }) {
  const pathname = usePathname();
  const themeColor = brandColor || "#10B981";

  // --- Robust Feature Availability Logic ---
  // Normalizing to lowercase to prevent "Pro" vs "pro" mismatches
  const currentPlan = plan?.toLowerCase() || "basic";
  
  const hasBasic = true; 
  const hasPro = currentPlan === "pro" || currentPlan === "business" || currentPlan === "growth";
  const hasBusiness = currentPlan === "business";

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen z-50 overflow-hidden font-['Poppins',sans-serif]">
      
      {/* Branding Section */}
      <div className="py-6 px-6 border-b border-slate-50 flex flex-col shrink-0">
        {logoUrl ? (
          <div className="flex flex-col items-center">
            <div className="w-full h-10 flex items-center justify-center">
              <img src={logoUrl} alt="brand logo" className="max-w-[140px] max-h-[35px] object-contain" />
            </div>
            <div className="flex items-center gap-1.5 mt-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                {currentPlan} engine active
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div 
              className="h-8 w-8 flex items-center justify-center rounded shadow-sm text-white font-bold uppercase" 
              style={{ backgroundColor: themeColor }}
            >
              {businessName?.charAt(0) || "B"}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[12px] font-semibold text-slate-900 truncate">{businessName || "Business"}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{currentPlan} plan</span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Section (Scrollable) */}
      <nav className="flex-1 overflow-y-auto px-3 pt-4 pb-4 space-y-0.5 custom-scrollbar">
        
        <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Core Terminal</p>
        <SidebarLink href="/dashboard" icon={<LayoutDashboard size={16}/>} label="Overview" active={pathname === "/dashboard"} brandColor={themeColor} available={hasBasic} />
        <SidebarLink href="/dashboard/reviews" icon={<Star size={16}/>} label="Reviews Hub" active={pathname === "/dashboard/reviews"} brandColor={themeColor} available={hasBasic} />
        <SidebarLink href="/dashboard/intelligence" icon={<Fingerprint size={16}/>} label="Customer Intel" active={pathname === "/dashboard/intelligence"} brandColor={themeColor} available={hasBasic} />
        <SidebarLink href="/dashboard/replies" icon={<MessageSquare size={16}/>} label="AI Replies" active={pathname === "/dashboard/replies"} brandColor={themeColor} available={hasPro} />
        
        <div className="my-4 border-t border-slate-50 mx-2" />
        
        <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Asset Nodes</p>
        <SidebarLink href="/dashboard/qr-manager" icon={<QrCode size={16}/>} label="QR Panel" active={pathname === "/dashboard/qr-manager"} brandColor={themeColor} available={hasBasic} />
        <SidebarLink href="/dashboard/fulfillment" icon={<SmartphoneNfc size={16}/>} label="Node Logistics" active={pathname === "/dashboard/fulfillment"} brandColor={themeColor} available={hasBasic} />
        <SidebarLink href="/dashboard/customers" icon={<Users size={16}/>} label="AI Database" active={pathname === "/dashboard/customers"} brandColor={themeColor} available={hasPro} />
        <SidebarLink href="/dashboard/segments" icon={<Layers size={16}/>} label="VIP Logic" active={pathname === "/dashboard/segments"} brandColor={themeColor} available={hasBusiness} />

        <div className="my-4 border-t border-slate-50 mx-2" />
        
        <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Growth Engine</p>
        <SidebarLink href="/dashboard/campaigns" icon={<Megaphone size={16}/>} label="Smart Offers" active={pathname === "/dashboard/campaigns"} brandColor={themeColor} available={hasPro} />
        <SidebarLink href="/dashboard/auto-greetings" icon={<Sparkles size={16}/>} label="AI Greetings" active={pathname === "/dashboard/auto-greetings"} brandColor={themeColor} available={hasPro} />
        <SidebarLink href="/dashboard/autopilot" icon={<MousePointer2 size={16}/>} label="Autopilot" active={pathname === "/dashboard/autopilot"} brandColor={themeColor} available={hasBusiness} />
        <SidebarLink href="/dashboard/analytics" icon={<BarChart3 size={16}/>} label="ROI Reports" active={pathname === "/dashboard/analytics"} brandColor={themeColor} available={hasBasic} />

        <div className="my-4 border-t border-slate-50 mx-2" />
        
        <p className="text-[9px] font-bold text-slate-300 mb-2 px-3 uppercase tracking-widest">Enterprise</p>
        <SidebarLink href="/dashboard/nodes" icon={<Globe size={16}/>} label="Multi-Outlet" active={pathname === "/dashboard/nodes"} brandColor={themeColor} available={hasBusiness} />
        <SidebarLink href="/dashboard/brand-safety" icon={<Shield size={16}/>} label="Brand Safety" active={pathname === "/dashboard/brand-safety"} brandColor={themeColor} available={hasBusiness} />
      </nav>

      {/* Footer Section */}
      <div className="p-4 border-t border-slate-50 bg-white shrink-0">
        <SidebarLink href="/dashboard/settings" icon={<Settings size={16}/>} label="Settings" active={pathname === "/dashboard/settings"} brandColor={themeColor} available={hasBasic} />
        <Link 
          href="/api/auth/signout" 
          className="flex items-center gap-3 px-4 py-2 mt-1 text-slate-400 hover:text-red-500 font-semibold text-[12px] transition-all group"
        >
          <LogOut size={16} className="group-hover:translate-x-1 transition-transform" />
          <span>Exit System</span>
        </Link>
      </div>
    </aside>
  );
}

function SidebarLink({ href, icon, label, active, brandColor, available }) {
  // Logic for Locked/Disabled Menus
  if (!available) {
    return (
      <div className="flex items-center gap-3 px-4 py-2 rounded text-slate-300 cursor-not-allowed opacity-50 select-none group">
        <span className="shrink-0">{icon}</span>
        <span className="text-[12px] font-medium">{label}</span>
        <Lock size={10} className="ml-auto opacity-40" />
      </div>
    );
  }

  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 px-4 py-2 rounded transition-all duration-200 group ${
        active ? "font-semibold shadow-sm" : "text-slate-600 hover:bg-slate-50"
      }`}
      style={active ? { 
        backgroundColor: `${brandColor}12`, 
        color: brandColor 
      } : {}}
    >
      <span className={`shrink-0 ${active ? "" : "group-hover:text-slate-900 transition-colors"}`}>{icon}</span>
      <span className="text-[12px] whitespace-nowrap">{label}</span>
      {active && <div className="ml-auto w-1 h-3 rounded-full" style={{ backgroundColor: brandColor }} />}
    </Link>
  );
}