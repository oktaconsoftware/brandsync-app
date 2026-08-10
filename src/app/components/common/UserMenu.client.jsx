"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  CreditCard, 
  LogOut, 
  ChevronDown, 
  Settings,
  Shield,     
  Megaphone   
} from "lucide-react";
import { signOut } from "next-auth/react";

export default function UserMenu({ email, avatar, role = "user" }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🧹 CUSTOM LOGOUT HANDLER
  const handleLogout = async () => {
    if (typeof window !== "undefined") {
      // 1. Clear Local Storage
      localStorage.clear();
      
      // 2. Clear Session Storage
      sessionStorage.clear();
      
      // 3. Clear all frontend-accessible Cookies
      document.cookie.split(";").forEach((cookie) => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      });
    }

    // 4. Finally, trigger NextAuth signout to destroy the secure HTTP-only session token
    await signOut({ callbackUrl: "/" });
  };

  // Check roles
  const isAdmin = role === process.env.NEXT_PUBLIC_ADMIN_ROLE || role === "admin";
  const isMarketing = role === "marketing";

  // Make the role display text look nice
  const displayRole = isAdmin ? "Admin" : role.charAt(0).toUpperCase() + role.slice(1);

  // 🚀 If avatar is null (like for Admins), generate one instantly based on their email!
  const safeEmail = email || "User";
  const fallbackAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${safeEmail}&backgroundColor=00c2cc`;
  const imageSrc = avatar || fallbackAvatar;

  return (
    <div className="relative inline-block text-left font-sans" ref={menuRef}>
      
      {/* TRIGGER BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 rounded-full p-1 pr-3 md:pr-4 transition-all duration-200 border ${
          open 
            ? "bg-white/10 border-white/20 shadow-sm" 
            : "bg-transparent border-white/10 hover:bg-white/5"
        }`}
      >
        <div className="relative">
          <img
            src={imageSrc}
            alt="User avatar"
            className="h-7 w-7 md:h-8 md:w-8 rounded-full border border-white/20 object-cover bg-[#0a1930]"
          />
          <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#0a1930] bg-emerald-500" />
        </div>
        
        <div className="hidden sm:flex items-center gap-1.5 md:gap-2">
          <span className="max-w-[120px] truncate text-[12px] md:text-[13px] font-medium text-slate-200">
            {safeEmail.split('@')[0]}
          </span>
          <ChevronDown 
            size={14} 
            className={`transition-transform duration-300 ${open ? "rotate-180 text-[#00c2cc]" : "text-slate-400"}`} 
          />
        </div>
      </button>

      {/* DROPDOWN MENU */}
      {open && (
        <div className="absolute right-0 mt-2 w-56 md:w-60 origin-top-right rounded-2xl border border-white/10 bg-[#0d2044]/95 backdrop-blur-xl p-1.5 shadow-2xl shadow-black/50 z-[100] animate-in fade-in zoom-in-95 duration-150">
          
          {/* USER INFO HEADER */}
          <div className="px-3 py-2.5 mb-1 border-b border-white/10 bg-white/5 rounded-xl">
            <div className="flex justify-between items-center mb-0.5">
              <p className="text-[10px] md:text-[11px] font-medium text-slate-400">Signed in as</p>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-white/10 text-slate-300">
                {displayRole}
              </span>
            </div>
            <p className="truncate text-[12px] md:text-[13px] font-semibold text-white tracking-tight">{safeEmail}</p>
          </div>

          <div className="space-y-0.5 py-1">
            
            {/* 🛑 STRICT ROLE SEPARATION 🛑 */}
            {isAdmin ? (
              // ADMIN SEES ONLY THIS
              <MenuLink 
                href="/admin" 
                icon={<Shield size={14} />} 
                label="Admin Panel" 
                onClick={() => setOpen(false)}
              />
            ) : isMarketing ? (
              // MARKETERS SEE ONLY THIS
              <MenuLink 
                href="/marketing-dashboard" 
                icon={<Megaphone size={14} />} 
                label="Marketing Hub" 
                onClick={() => setOpen(false)}
              />
            ) : (
              // REGULAR USERS / OWNERS SEE THIS
              <>
                <MenuLink 
                  href="/dashboard" 
                  icon={<LayoutDashboard size={14} />} 
                  label="Dashboard" 
                  onClick={() => setOpen(false)}
                />
                <MenuLink 
                  href="/dashboard/settings" 
                  icon={<Settings size={14} />} 
                  label="Account Settings" 
                  onClick={() => setOpen(false)}
                />
              </>
            )}

          </div>

          {/* LOGOUT ACTION */}
          <div className="mt-1 border-t border-white/10 pt-1">
             {/* 🚀 Updated to use handleLogout */}
             <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] md:text-[13px] font-medium cursor-pointer text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300"
              >
                <LogOut size={14} />
                Log out
              </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuLink({ href, icon, label, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] md:text-[13px] font-medium text-slate-300 transition-all hover:bg-white/5 hover:text-white group"
    >
      <span className="text-slate-400 group-hover:text-[#00c2cc] transition-colors">{icon}</span>
      {label}
    </Link>
  );
}