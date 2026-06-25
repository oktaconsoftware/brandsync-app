"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown, LogOut, ExternalLink, Phone, Settings, Globe } from "lucide-react";
import { signOut } from "next-auth/react";

export default function ProfileDropdown({ businessName, email, whatsapp, googleUrl, brandColor }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timerRef = useRef(null);

  const themeColor = brandColor || "#3957BB";

  // 1. Click Outside Logic
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // 2. Auto-close Logic (Fixed Syntax Error)
  useEffect(() => {
    if (open) {
      timerRef.current = setTimeout(() => setOpen(false), 8000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [open]);

  return (
    <div className="relative font-['Poppins',sans-serif]" ref={dropdownRef}>
      {/* TRIGGER */}
      <div 
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-2 pr-3 rounded-2xl transition-all select-none group border border-transparent hover:border-slate-100"
      >
        {/* Modern Avatar */}
        <div 
          className="h-10 w-10 rounded-xl flex items-center justify-center text-white text-[18px] font-semibold  transition-transform group-hover:scale-105"
          style={{ 
            background: `linear-gradient(138deg, ${themeColor}, ${themeColor}dd)`,
            boxShadow: `0 4px 12px -2px ${themeColor}44` 
          }}
        >
          {businessName ? businessName[0].toUpperCase() : "B"}
        </div>

        <div className="text-left hidden sm:block">
          <p className="text-[13px] font-semibold text-slate-800 leading-tight">{businessName}</p>
          <p className="text-[10px] text-slate-400 font-medium">System Admin</p>
        </div>
        
        <ChevronDown 
          size={14} 
          className={`text-slate-300 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} 
        />
      </div>

      {/* DROPDOWN MENU */}
      {open && (
        <div className="absolute right-0 mt-3 w-72 bg-white rounded-[24px] shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-200 z-50 p-6 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header Profile Info */}
          <div className="flex items-center gap-3 pb-5 border-b border-slate-50 mb-5">
              <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: themeColor }} />
              <div className="min-w-0">
                 <p className="font-semibold text-slate-900 text-[14px] truncate">{businessName}</p>
                 <p className="text-[11px] font-medium text-slate-400 truncate">{email}</p>
              </div>
          </div>

          {/* Configuration Specs */}
          <div className="space-y-5">
            <div className="space-y-1.5">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest ml-1">Identity Node</span>
              <div className="flex items-center gap-2.5 text-[12px] font-medium text-slate-600 px-1">
                  <Phone size={13} style={{ color: themeColor }} />
                  {whatsapp || "Not linked"}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest ml-1">Live Endpoint</span>
              <div className="flex items-center gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100 overflow-hidden">
                 <Globe size={13} className="text-slate-300 shrink-0" />
                 <span className="text-[10px] font-medium text-slate-500 truncate">
                   {googleUrl || "Review URL pending"}
                 </span>
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-2 pt-2 border-t border-slate-50 flex flex-col gap-1.5">
              <a 
                href="/dashboard/settings" 
                className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-slate-50 group transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                    <Settings size={15} className="text-slate-400 group-hover:text-slate-600" />
                    <span className="text-[12px] font-semibold text-slate-500 group-hover:text-slate-800">Node Settings</span>
                </div>
                <ExternalLink size={12} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all" />
              </a>
          
              <button 
                onClick={() => signOut()}
                className="flex items-center justify-between w-full px-3 py-3 rounded-xl hover:bg-red-50 group transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                    <LogOut size={15} className="text-red-400 group-hover:text-red-500" />
                    <span className="text-[12px] font-semibold text-red-400 group-hover:text-red-600">Logout Session</span>
                </div>
              </button>
          </div>
        </div>
      )}
    </div>
  );
}