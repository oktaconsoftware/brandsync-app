
// export const dynamic = "force-dynamic";

// import { auth } from "@/auth"; // 1. Use the Auth.js helper
// import Link from "next/link";
// import Image from "next/image";
// import UserMenu from "./UserMenu.client";
// import { ArrowRight } from "lucide-react";

// export default async function Navbar() {
//   // 2. Get the secure session
//   const session = await auth();
//   const user = session?.user; // Contains email, name, image, and id

//   return (
//     <header className="sticky top-0 z-50 w-full bg-[#F8FAFC]/80 backdrop-blur-xl border-b border-slate-200/60">
//       {/* Glow Effects */}
//       <div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#3956BC]/10 blur-[80px] rounded-full -z-10" />

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
//         <div className="flex justify-between items-center h-20">
          
//           {/* LOGO AREA */}
//           <div className="flex-shrink-0">
//             <Link href="/" className="group flex items-center gap-2 transition-transform active:scale-95">
//               <Image
//                 src="/assets/logobrandsync.png"
//                 alt="BrandSync"
//                 width={200}
//                 height={120}
//                 className="object-contain"
//                 priority
//               />
//             </Link>
//           </div>

//           {/* CENTER NAV */}
//           {/* <nav className="hidden md:flex space-x-2">
//             <NavLink href="/#features">Features</NavLink>
//             <NavLink href="/#solutions">Solutions</NavLink>
//             <NavLink href="/#pricing">Pricing</NavLink>
//             {user && (
//                <NavLink href="/dashboard" className="text-[#3956BC]">
//                  Dashboard
//                </NavLink>
//             )}
//           </nav> */}

//           {/* RIGHT ACTION AREA */}
//           <div className="flex items-center gap-4">
//             {!user ? (
//               <div className="flex items-center gap-6">
               
//                 <Link
//                   href="/auth"
//                   className="group relative inline-flex items-center justify-center rounded-xl bg-[#3956BC] px-6 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-blue-200 hover:translate-y-[-1px] active:scale-95 transition-all overflow-hidden"
//                 >
//                   <span className="relative z-10 flex items-center gap-2">
//                     Get Started <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
//                   </span>
//                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
//                 </Link>
//               </div>
//             ) : (
//               <div className="flex items-center gap-4">
//                 <div className="hidden sm:block h-6 w-px bg-slate-200" />
//                 <UserMenu
//                   email={user.email}
//                   // Use Google profile image if available, else Dicebear avatar
//                   avatar={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// function NavLink({ href, children, className = "" }) {
//   return (
//     <Link
//       href={href}
//       className={`relative px-4 py-2 text-[11px] font-[700] uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-all rounded-lg hover:bg-white/50 group ${className}`}
//     >
//       {children}
//       <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#2BD4E4] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
//     </Link>
//   );
// }


// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import Link from "next/link";
// import Image from "next/image";
// import UserMenu from "./UserMenu.client";
// import { ArrowRight, Terminal, Activity } from "lucide-react";

// export default async function Navbar() {
//   const session = await auth();
//   const user = session?.user;

//   return (
//     <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/60 font-['Poppins',sans-serif]">
//       {/* Infrastructure Glow */}
//       <div className="absolute top-0 left-1/4 w-[300px] h-[100px] bg-[#3956BC]/5 blur-[60px] rounded-full -z-10" />

//       <div className="max-w-7xl mx-auto py-5 relative z-10">
//         <div className="flex justify-between items-center h-16">
          
//           {/* LEFT: LOGO & SYSTEM STATUS */}
//           <div className="flex items-center gap-8">
//             <Link href="/" className="transition-transform active:scale-95">
//               <Image
//                 src="/assets/logobrandsync.png"
//                 alt="BrandSync"
//                 width={180}
//                 height={70}
//                 className="object-contain"
//                 priority
//               />
//             </Link>

//             {/* Syncing with Hero Status Bar */}
//             <div className="hidden lg:flex items-center gap-4 pl-8 border-l border-slate-100">
//                <div className="flex items-center gap-2">
//                   <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
//                   <span className="text-[13px] font-bold  text-slate-400">Node_Stable</span>
//                </div>
//                <div className="flex items-center gap-2">
//                   <Activity size={10} className="text-slate-300" />
//                   <span className="text-[13px] font-bold text-slate-400">v2.6_Sync</span>
//                </div>
//             </div>
//           </div>

//           {/* CENTER: TECHNICAL NAV */}
        

//           {/* RIGHT: COMMAND AREA */}
//           <div className="flex items-center gap-4">
//             {!user ? (
//               <Link
//                 href="/auth"
//                 className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2 text-[14px] font-bold text-white shadow-xl hover:bg-[#3956BC] transition-all active:scale-95 group"
//               >
//                  Get Started
//                 <ArrowRight size={12} className="ml-2 group-hover:translate-x-1 transition-transform" />
//               </Link>
//             ) : (
//               <div className="flex items-center gap-4">
//                 <div className="h-6 w-px bg-slate-200" />
//                 <UserMenu
//                   email={user.email}
//                   avatar={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }





export const dynamic = "force-dynamic";

import { auth } from "../../../auth";
import Link from "next/link";
import Image from "next/image";
import UserMenu from "./UserMenu.client";
import { ArrowRight } from "lucide-react";

export default async function Navbar() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-slate-100 font-['Poppins',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* LEFT: LOGO */}
          <div className="flex items-center">
            <Link href="/" className="transition-transform active:scale-95 flex items-center">
              <Image
                src="/1.png"
                alt="BrandSync"
                width={150}
                height={40}
                className="object-contain w-[120px] md:w-[250px] h-auto"
                priority
              />
            </Link>
          </div>

     

          {/* RIGHT: COMMAND AREA */}
          <div className="flex items-center gap-4">
            {!user ? (
              <div className="flex items-center gap-4">
                <Link 
                  href="/auth" 
                  className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/auth"
                  className="inline-flex items-center justify-center rounded-xl bg-[#3956BC] px-4 md:px-5 py-2 md:py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-colors active:scale-95 group"
                >
                  Get started
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                  Dashboard
                </Link>
                <div className="h-5 w-px bg-slate-200 hidden sm:block" />
                <UserMenu
                  email={user.email}
                  avatar={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`}
                />
              </div>
            )}
          </div>
          
        </div>
      </div>
    </header>
  );
}