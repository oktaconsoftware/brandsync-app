// "use client";

// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import { 
//   LayoutDashboard, 
//   CreditCard, 
//   LogOut, 
//   ChevronDown, 
//   Settings,
//   ShieldCheck,
//   Activity
// } from "lucide-react";
// import { signOut } from "next-auth/react";

// export default function UserMenu({ email, avatar }) {
//   const [open, setOpen] = useState(false);
//   const menuRef = useRef(null);

//   // Close menu when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (menuRef.current && !menuRef.current.contains(event.target)) {
//         setOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <div className="relative inline-block text-left font-['Poppins',sans-serif]" ref={menuRef}>
//       {/* TRIGGER BUTTON: CONSOLE STYLE */}
//       <button
//         onClick={() => setOpen(!open)}
//         className={`flex items-center gap-2 rounded-md p-1 pr-2 transition-all duration-200 border ${
//           open 
//             ? "bg-slate-500 border-slate-500 shadow-lg shadow-slate-200" 
//             : "bg-white border-slate-200 hover:border-slate-300"
//         }`}
//       >
//         <div className="relative">
//           <img
//             src={avatar}
//             onError={(e) => { e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${email}&backgroundColor=3956bc`; }}
//             alt="User"
//             className="h-8 w-8 rounded-sm border border-slate-100 object-cover"
//           />
//           <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white bg-emerald-500 animate-pulse" />
//         </div>
        
//         <div className="hidden sm:flex items-center gap-2">
//           <span className={`max-w-[180px] truncate text-[10px] font-semibold ${open ? "text-white" : "text-slate-700"}`}>
//             {email.split('@')[0]}
//           </span>
//           <ChevronDown 
//             size={10} 
//             className={`transition-transform duration-300 ${open ? "rotate-180 text-[#2BD4E4]" : "text-slate-400"}`} 
//           />
//         </div>
//       </button>

//       {/* DROPDOWN MENU: DATA DENSE */}
//       {open && (
//         <div 
//           className="absolute right-0 mt-2 w-66 origin-top-right rounded-md border border-slate-200 bg-white p-1 shadow-xl z-[100] animate-in fade-in zoom-in-95 duration-150"
//         >
//           {/* USER INFO HEADER */}
//           <div className="px-3 py-2 mb-1 bg-slate-50 border-b border-slate-100 rounded-sm">
//             <div className="flex items-center gap-1.5 mb-1">
//                 <ShieldCheck size={10} className="text-[#3956BC]" />
//                 <p className="text-[9px] font-base text-[#3956BC]">Authorized_Merchant</p>
//             </div>
//             <p className="truncate text-[11px] font-base text-slate-500 tracking-tight">{email}</p>
//           </div>

//           <div className="space-y-0.5">
//             <MenuLink 
//               href="/dashboard" 
//               icon={<LayoutDashboard size={14} />} 
//               label="Dashboard" 
//               onClick={() => setOpen(false)}
//             />
//             <MenuLink 
//               href="/dashboard/billing" 
//               icon={<CreditCard size={14} />} 
//               label="Billing" 
//               onClick={() => setOpen(false)}
//             />
//             <MenuLink 
//               href="/settings" 
//               icon={<Settings size={14} />} 
//               label="Settings" 
//               onClick={() => setOpen(false)}
//             />
//           </div>

//           {/* LOGOUT ACTION */}
//           <div className="mt-1 border-t border-slate-100 pt-1">
//              <button
//                 onClick={() => signOut({ callbackUrl: "/" })}
//                 className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-[12px] font-semibold cursor-pointer text-red-500 transition-all hover:bg-red-50"
//               >
//                 <LogOut size={12} />
//                 Logout
//               </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function MenuLink({ href, icon, label, onClick }) {
//   return (
//     <Link
//       href={href}
//       onClick={onClick}
//       className="flex items-center gap-2 rounded-sm px-3 py-1.5 text-[12px] font-base   text-slate-500 transition-all hover:bg-slate-50 hover:text-slate-900 group"
//     >
//       <span className="text-slate-400 group-hover:text-[#3956BC] transition-colors">{icon}</span>
//       {label}
//     </Link>
//   );
// }


"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  CreditCard, 
  LogOut, 
  ChevronDown, 
  Settings
} from "lucide-react";
import { signOut } from "next-auth/react";

export default function UserMenu({ email, avatar }) {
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

  return (
    <div className="relative inline-block text-left font-sans" ref={menuRef}>
      
      {/* TRIGGER BUTTON: BLENDS INTO DARK HERO NAVBAR */}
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
            src={avatar}
            onError={(e) => { e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${email}&backgroundColor=00c2cc`; }}
            alt="User avatar"
            className="h-7 w-7 md:h-8 md:w-8 rounded-full border border-white/20 object-cover bg-[#0a1930]"
          />
          <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#0a1930] bg-emerald-500" />
        </div>
        
        <div className="hidden sm:flex items-center gap-1.5 md:gap-2">
          <span className="max-w-[120px] truncate text-[12px] md:text-[13px] font-medium text-slate-200">
            {email.split('@')[0]}
          </span>
          <ChevronDown 
            size={14} 
            className={`transition-transform duration-300 ${open ? "rotate-180 text-[#00c2cc]" : "text-slate-400"}`} 
          />
        </div>
      </button>

      {/* DROPDOWN MENU: DARK PREMIUM SAAS STYLE */}
      {open && (
        <div 
          className="absolute right-0 mt-2 w-56 md:w-60 origin-top-right rounded-2xl border border-white/10 bg-[#0d2044]/95 backdrop-blur-xl p-1.5 shadow-2xl shadow-black/50 z-[100] animate-in fade-in zoom-in-95 duration-150"
        >
          {/* USER INFO HEADER */}
          <div className="px-3 py-2.5 mb-1 border-b border-white/10 bg-white/5 rounded-xl">
            <p className="text-[10px] md:text-[11px] font-medium text-slate-400 mb-0.5">Signed in as</p>
            <p className="truncate text-[12px] md:text-[13px] font-semibold text-white tracking-tight">{email}</p>
          </div>

          <div className="space-y-0.5 py-1">
            <MenuLink 
              href="/dashboard" 
              icon={<LayoutDashboard size={14} />} 
              label="Dashboard" 
              onClick={() => setOpen(false)}
            />
            <MenuLink 
              href="/dashboard/billing" 
              icon={<CreditCard size={14} />} 
              label="Billing & Plans" 
              onClick={() => setOpen(false)}
            />
            <MenuLink 
              href="/settings" 
              icon={<Settings size={14} />} 
              label="Account Settings" 
              onClick={() => setOpen(false)}
            />
          </div>

          {/* LOGOUT ACTION */}
          <div className="mt-1 border-t border-white/10 pt-1">
             <button
                onClick={() => signOut({ callbackUrl: "/" })}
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