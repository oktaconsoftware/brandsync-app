
// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "@/auth";
// import { 
//   MapPin, Star, PlusCircle, ExternalLink, 
//   Bot, MessageCircle, BarChart3, Zap, Sparkles, QrCode, ShieldCheck
// } from "lucide-react";
// import Link from "next/link";
// import { revalidatePath } from "next/cache";
// import RecentReviewsManager from "./RecentReviewsManager";

// export default async function ReviewsDashboard() {
//   const session = await auth();
//   if (!session?.user?.id) return null;

//   // 1. Get the current user's business
//   const [userBusiness] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!userBusiness) {
//     return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
//   }

//   // 2. Fetch locations belonging ONLY to this business
//   const businessLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, userBusiness.id));

//   // Server Action to add a location quickly
  // async function addLocation(formData) {
  //   "use server";
  //   const name = formData.get("name");
  //   const googleReviewLink = formData.get("googleReviewLink");

  //   if (!name) return;

  //   const sessionCheck = await auth();
  //   if (!sessionCheck?.user?.id) return;

  //   const [currentBusiness] = await db
  //     .select()
  //     .from(businesses)
  //     .where(eq(businesses.userId, sessionCheck.user.id))
  //     .limit(1);

  //   if (!currentBusiness) return;

  //   await db.insert(locations).values({
  //     businessId: currentBusiness.id,
  //     name,
  //     googleReviewLink: googleReviewLink || currentBusiness.googleReviewUrl || "",
  //   });

  //   revalidatePath("/dashboard/reviews");
  // }

//   return (
//     <div className="space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto font-['Poppins',sans-serif]">
      
//       {/* Header */}
//       <div>
//         <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3956BC]/10 text-[#3956BC] rounded-full text-xs font-base uppercase tracking-wider mb-3">
//           <Star size={14} className="fill-[#3956BC]" /> Complete Review Platform
//         </div>
//         <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Review Management</h1>
//         <p className="text-sm text-slate-500 mt-1">Manage locations, QR codes, and automate your reputation growth.</p>
//       </div>

//       {/* FULL WIDTH: Locations */}
//       <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <h2 className="text-lg font-base text-slate-900 flex items-center gap-2">
//             <MapPin className="text-[#3956BC]" size={20} /> Active Locations ({businessLocations.length})
//           </h2>
//         </div>

//         {businessLocations.length === 0 ? (
//           <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center">
//             <p className="text-sm font-base text-slate-700 mb-2">No locations configured yet.</p>
//             <form action={addLocation} className="max-w-md mx-auto flex flex-col gap-3 mt-4">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="e.g., Main Branch / Store #1"
//                 required
//                 className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//               />
//               <input
//                 type="url"
//                 name="googleReviewLink"
//                 placeholder="Google Review URL (https://g.page/...)"
//                 className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//               />
//               <button
//                 type="submit"
//                 className="w-full px-5 py-2.5 bg-[#3956BC] text-white text-sm font-base rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
//               >
//                 <PlusCircle size={16} /> Add Location
//               </button>
//             </form>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             <form action={addLocation} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3 items-center">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Branch Name"
//                 required
//                 className="w-full sm:flex-1 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//               />
//               <input
//                 type="url"
//                 name="googleReviewLink"
//                 placeholder="Google Review URL"
//                 className="w-full sm:flex-1 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//               />
//               <button
//                 type="submit"
//                 className="w-full sm:w-auto px-4 py-2 bg-[#3956BC] text-white text-sm font-base rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shrink-0"
//               >
//                 <PlusCircle size={16} /> Add Location
//               </button>
//             </form>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {businessLocations.map((loc) => (
//                 <div key={loc.id} className="p-5 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
//                   <div>
//                     <h3 className="font-base text-slate-900 text-base">{loc.name}</h3>
//                     <p className="text-xs text-slate-400 mt-1 truncate">{loc.googleReviewLink || "No link provided"}</p>
//                   </div>

//                   <div className="mt-6 flex gap-2">
//                     <Link 
//                       href={`/dashboard/reviews/qr-manager?location=${loc.id}`}
//                       className="flex-1 text-center py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-base text-slate-700 hover:bg-[#3956BC] hover:text-white hover:border-[#3956BC] transition-colors shadow-sm flex items-center justify-center gap-1.5"
//                     >
//                       <QrCode size={14} /> Get QR Code
//                     </Link>
//                     <Link 
//                       href={`/review/${loc.id}`}
//                       target="_blank"
//                       className="py-2.5 px-3 bg-slate-900 text-white rounded-xl text-xs font-base hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
//                     >
//                       Test <ExternalLink size={12} />
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* SEO AI REPLY SECTION */}
//       <div>
//         <RecentReviewsManager 
//           shopName={userBusiness.businessName || "Our Business"} 
//           autoKeywords={userBusiness.autoKeywords} 
//         />
//       </div>

//       {/* BOTTOM SECTION: Full Platform Feature Grid */}
//       <div className="pt-8 border-t border-slate-200">
//         <h2 className="text-xl font-base text-slate-900 mb-6 flex items-center gap-2">
//           <Zap className="text-[#3956BC]" size={24} /> Platform Modules
//         </h2>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
//           {/* Feature 1: QR & NFC - NOW CLICKABLE */}
//           <Link 
//             href={businessLocations.length > 0 ? `/dashboard/qr-manager?location=${businessLocations[0].id}` : "#"} 
//             className="block p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC] hover:shadow-md transition-all group cursor-pointer relative"
//           >
//             <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
//               <QrCode size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm mb-1 group-hover:text-[#3956BC] transition-colors">QR & NFC Review System</h3>
//             <p className="text-xs text-slate-500">Tap-to-review tags and standees for instant in-store reviews.</p>
//             <div className="mt-4 text-xs font-base text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active Module</div>
//             <div className="absolute top-5 right-5 text-slate-300 group-hover:text-[#3956BC] transition-colors">
//               <ExternalLink size={16} />
//             </div>
//           </Link>

//           {/* Feature 2: AI Writer */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-blue-50 text-[#3956BC] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
//               <Sparkles size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm mb-1">AI Review Writer</h3>
//             <p className="text-xs text-slate-500">Empowers customers with instant AI-generated 5-star review drafts.</p>
//             <div className="mt-4 text-xs font-base text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Live on Gateway</div>
//           </div>

//           {/* Feature 3: Reputation Management */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
//               <ShieldCheck size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm mb-1">Reputation Management</h3>
//             <p className="text-xs text-slate-500">Intercepts negative feedback privately before it hits Google.</p>
//             <div className="mt-4 text-xs font-base text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active Shield</div>
//           </div>

//           {/* Feature 4: WhatsApp */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
//               <MessageCircle size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm mb-1">Smart WhatsApp Requests</h3>
//             <p className="text-xs text-slate-500">Send automated review invitations directly via WhatsApp API.</p>
//             <button className="mt-4 text-xs font-base text-[#3956BC] hover:underline">Connect WhatsApp →</button>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// }


// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "@/auth";
// import { 
//   MapPin, Star, ExternalLink, 
//   MessageCircle, Zap, Sparkles, QrCode, ShieldCheck, Settings, Share2, Smartphone
// } from "lucide-react";
// import Link from "next/link";
// import RecentReviewsManager from "./RecentReviewsManager";

// export default async function ReviewsDashboard() {
//   const session = await auth();
//   if (!session?.user?.id) return null;

//   // 1. Get the current user's business
//   const [userBusiness] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!userBusiness) {
//     return <div className="p-8 text-slate-500 font-medium">Please complete your business setup first.</div>;
//   }

//   // 2. Fetch locations belonging ONLY to this business
//   const businessLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, userBusiness.id));

//   // 3. Get the first location name to pass to the Reviews Manager
//   const activeLocationName = businessLocations.length > 0 ? businessLocations[0].name : null;

//   return (
//     <div className="space-y-8 md:space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto font-['Poppins',sans-serif]">
      
//       {/* Header */}
//       <div>
//         <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#4285F4] rounded-full text-xs font-base uppercase tracking-wider mb-2 md:mb-3">
//           <Star size={14} className="fill-[#4285F4]" /> Complete Review Platform
//         </div>
//         <h1 className="text-xl md:text-2xl font-base text-slate-900">Review Management</h1>
//         <p className="text-sm md:text-base text-slate-500 mt-1">Manage locations, QR codes, and automate your reputation growth.</p>
//       </div>

//       {/* NEW: BIO-LINK BANNER (AT THE TOP) */}
//       <div className="bg-gradient-to-r from-[#4285F4] to-indigo-600 rounded-2xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
//         {/* Background glow effect */}
//         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none"></div>
        
//         <div className="relative z-10 space-y-2.5">
//           <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-[10px] font-base uppercase tracking-widest mb-1 shadow-sm border border-white/20">
//             <Share2 size={12} /> New Feature
//           </div>
//           <h2 className="text-xl md:text-xl font-base tracking-tight">Your Smart Review Bio-Link</h2>
//           <p className="text-[8px] md:text-sm text-blue-100 max-w-xl font-base leading-relaxed">
//             Turn your Instagram and WhatsApp bio into a review generation machine. Showcase your 5-star ratings and collect reviews with one beautiful mobile link.
//           </p>
//         </div>
        
//         <Link 
//           href="/dashboard/websitecard"
//           className="relative z-10 bg-white text-[#4285F4] px-6 py-3.5 rounded-xl font-base text-sm hover:bg-slate-50 hover:scale-[1.02] active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2 shrink-0 w-full md:w-auto"
//         >
//           <Smartphone size={18} /> Configure Bio-Link (Digital Card)
//         </Link>
//       </div>

//       {/* FULL WIDTH: Locations List (No Forms) */}
//       <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm space-y-5 md:space-y-6">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <h2 className="text-lg md:text-xl font-base text-slate-900 flex items-center gap-2">
//             <MapPin className="text-[#4285F4]" size={20} /> Active Branches ({businessLocations.length})
//           </h2>
//           <Link 
//             href="/dashboard/settings" 
//             className="text-xs md:text-sm font-base text-[#4285F4] bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
//           >
//             <Settings size={14} /> Manage in Settings
//           </Link>
//         </div>

//         {businessLocations.length === 0 ? (
//           <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center flex flex-col items-center justify-center">
//             <MapPin size={32} className="text-slate-300 mb-3" />
//             <p className="text-sm md:text-base font-base text-slate-700 mb-2">No locations configured yet.</p>
//             <p className="text-xs md:text-sm text-slate-500 mb-5">Add your first branch in the settings to generate QR codes and collect reviews.</p>
//             <Link 
//               href="/dashboard/settings"
//               className="px-5 py-2.5 bg-[#4285F4] text-white text-sm font-base rounded-xl hover:bg-blue-600 transition-colors"
//             >
//               Go to Settings
//             </Link>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {businessLocations.map((loc) => (
//               <div key={loc.id} className="p-5 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
//                 <div>
//                   <h3 className="font-base text-slate-900 text-base">{loc.name}</h3>
//                   <p className="text-xs md:text-sm text-slate-400 mt-1 truncate">{loc.googleReviewLink || "No link provided"}</p>
//                 </div>

//                 <div className="mt-6 flex gap-2">
//                   <Link 
//                     href={`/dashboard/reviews/qr-manager?location=${loc.id}`}
//                     className="flex-1 text-center py-2.5 bg-white border border-slate-200 rounded-xl text-xs md:text-sm font-base text-slate-700 hover:bg-[#4285F4] hover:text-white hover:border-[#4285F4] transition-colors shadow-sm flex items-center justify-center gap-1.5"
//                   >
//                     <QrCode size={16} /> Get QR Code
//                   </Link>
//                   <Link 
//                     href={`/review/${loc.id}`}
//                     target="_blank"
//                     className="py-2.5 px-3 bg-slate-900 text-white rounded-xl text-xs md:text-sm font-base hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
//                   >
//                     Test <ExternalLink size={14} />
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* SEO AI REPLY SECTION */}
//       <div>
//         <RecentReviewsManager 
//           shopName={userBusiness.businessName || "Our Business"} 
//           autoKeywords={userBusiness.autoKeywords} 
//           activeLocationName={activeLocationName}
//         />
//       </div>

//       {/* BOTTOM SECTION: Full Platform Feature Grid */}
//       <div className="pt-6 md:pt-8 border-t border-slate-200">
//         <h2 className="text-lg md:text-xl font-base text-slate-900 mb-5 md:mb-6 flex items-center gap-2">
//           <Zap className="text-[#4285F4]" size={22} /> Platform Modules
//         </h2>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
//           {/* Feature 1: QR & NFC */}
//           <Link 
//             href={businessLocations.length > 0 ? `/dashboard/reviews/qr-manager?location=${businessLocations[0].id}` : "#"} 
//             className="block p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4] hover:shadow-md transition-all group cursor-pointer relative"
//           >
//             <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4285F4] group-hover:text-white transition-colors">
//               <QrCode size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm md:text-base mb-1 group-hover:text-[#4285F4] transition-colors">QR & NFC System</h3>
//             <p className="text-xs md:text-sm text-slate-500">Tap-to-review tags and standees for instant in-store reviews.</p>
//             <div className="mt-4 text-xs font-base text-emerald-600 flex items-center gap-1.5"><ShieldCheck size={14}/> Active Module</div>
//             <div className="absolute top-5 right-5 text-slate-300 group-hover:text-[#4285F4] transition-colors">
//               <ExternalLink size={16} />
//             </div>
//           </Link>

//           {/* Feature 2: AI Writer */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4]/50 transition-colors group">
//             <div className="w-10 h-10 bg-blue-50 text-[#4285F4] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4285F4] group-hover:text-white transition-colors">
//               <Sparkles size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm md:text-base mb-1">AI Review Writer</h3>
//             <p className="text-xs md:text-sm text-slate-500">Empowers customers with instant AI-generated 5-star review drafts.</p>
//             <div className="mt-4 text-xs font-base text-emerald-600 flex items-center gap-1.5"><ShieldCheck size={14}/> Live on Gateway</div>
//           </div>

//           {/* Feature 3: Reputation Management */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4]/50 transition-colors group">
//             <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
//               <ShieldCheck size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm md:text-base mb-1">Reputation Shield</h3>
//             <p className="text-xs md:text-sm text-slate-500">Intercepts negative feedback privately before it hits Google.</p>
//             <div className="mt-4 text-xs font-base text-emerald-600 flex items-center gap-1.5"><ShieldCheck size={14}/> Active Shield</div>
//           </div>

//           {/* Feature 4: WhatsApp */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4]/50 transition-colors group">
//             <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
//               <MessageCircle size={20} />
//             </div>
//             <h3 className="font-base text-slate-900 text-sm md:text-base mb-1">WhatsApp Requests</h3>
//             <p className="text-xs md:text-sm text-slate-500">Send automated review invitations directly via WhatsApp API.</p>
//             <button className="mt-4 text-xs font-base text-[#4285F4] hover:underline">Connect WhatsApp →</button>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// }
export const dynamic = "force-dynamic";

import { db } from "@/db";
import { locations, businesses, reviewSignals } from "@/db/schema"; // 🔥 Added reviewSignals
import { eq, desc } from "drizzle-orm";
import { auth } from "@/auth";
import {
  MapPin, ExternalLink, MessageCircle, Zap,
  Sparkles, QrCode, ShieldCheck, Settings, Share2,
  Smartphone, ChevronRight, Bot, ReplyAll, Globe, Activity
} from "lucide-react";
import Link from "next/link";
import { headers } from "next/headers";
import ReviewInbox from "./ReviewInbox";
import AutoReplyRules from "./AutoReplyRules";
import LocationAnalytics from "./LocationAnalytics";

// 📱 1. Mobile Header
function MobileHeader({ title, subtitle }) {
  return (
    <div className="md:hidden top-0 bg-[#f8fafc]/80 backdrop-blur-xl z-40 pb-3 pt-3 mb-4 -mx-5 px-5 border-b border-slate-200/50">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h1>
          {subtitle && <p className="text-xs font-medium text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

// 🎯 2. Feature Card
function FeatureCard({ icon, title, description, status, href }) {
  const content = (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative overflow-hidden group">
      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shrink-0">
        {icon}
      </div>
      <h3 className="font-bold text-slate-900 text-sm mb-1.5">{title}</h3>
      <p className="text-xs text-slate-500 mb-4 leading-relaxed flex-1">{description}</p>
      {status && (
        <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg w-fit mt-auto border border-emerald-100">
          <ShieldCheck size={12} />
          <span>{status}</span>
        </div>
      )}
    </div>
  );

  const wrapperClass = "min-w-[260px] sm:min-w-0 w-full shrink-0 snap-center h-full";

  if (href) {
    return (
      <Link href={href} className={`block active:scale-[0.98] transition-transform ${wrapperClass}`}>
        {content}
      </Link>
    );
  }
  return <div className={wrapperClass}>{content}</div>;
}

// ✨ 3. Bio Link Banner
function BioLinkBanner() {
  return (
    <div className="bg-gradient-to-br from-[#4285F4] via-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400 opacity-20 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 border border-white/20">
            <Share2 size={12} /> New Feature
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">Smart Bio-Link</h2>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-md font-medium">Turn your social media bio into a review generation machine. Showcase ratings and collect reviews with one beautiful mobile link.</p>
        </div>
        <Link href="/dashboard/websitecard" className="shrink-0 inline-flex items-center justify-center gap-2 bg-white text-[#4285F4] px-6 py-3.5 rounded-2xl font-bold text-sm hover:scale-105 hover:shadow-xl transition-all active:scale-95">
          <Smartphone size={18} /> Configure Link
        </Link>
      </div>
    </div>
  );
}

// 🧩 4. Section Heading
function SectionHeading({ icon, iconBg, title, count, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
        <div className={`p-1.5 rounded-lg ${iconBg}`}>{icon}</div>
        {title} {count !== undefined && count > 0 && <span className="text-slate-400 text-sm font-medium">({count})</span>}
      </h2>
      {action}
    </div>
  );
}

export default async function ReviewsDashboard() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return (
      <div className="h-[60vh] flex items-center justify-center px-5">
        <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-sm w-full">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5"><Settings size={32} className="text-[#4285F4]" /></div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Setup Required</h2>
          <p className="text-sm text-slate-500 mb-6 font-medium">Please complete your business setup first to unlock reviews.</p>
          <Link href="/dashboard/settings" className="w-full flex items-center justify-center gap-2 bg-[#4285F4] text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-95">
            Go to Settings <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id));

  const activeLocationName = businessLocations.length > 0 ? businessLocations[0].name : null;

  // 🔥 FETCH REAL DYNAMIC DATA FROM DATABASE
  const rawSignals = await db
    .select()
    .from(reviewSignals)
    .where(eq(reviewSignals.businessId, userBusiness.id))
    .orderBy(desc(reviewSignals.createdAt));

  const serializedSignals = rawSignals.map(sig => ({
    ...sig,
    createdAt: sig.createdAt?.toISOString(),
  }));

 // Format the signals into the structure the Inbox expects
  const serializedReviews = serializedSignals.map((sig) => {
    // 🔥 Check the database status first
    let currentStatus = sig.status || "pending"; 
    
    if (currentStatus === "pending" && sig.starRating && sig.starRating <= 3) {
      currentStatus = "shielded";
    }

    return {
      id: sig.id,
      customerName: sig.customerName || "Anonymous",
      starRating: sig.starRating || 0,
      reviewText: sig.reviewText || "",
      status: currentStatus, // 🔥 Pulls saved status from DB
      replyText: sig.replyText || null, // 🔥 Pulls saved AI reply from DB
      createdAt: sig.createdAt,
      locationId: sig.locationId
    };
  });

  const locationsById = {};
  businessLocations.forEach((l) => { locationsById[l.id] = l.name; });

  const seoPhrase = userBusiness.autoKeywords ? userBusiness.autoKeywords.split(",")[0].trim() : "local business";
  const keywordList = userBusiness.autoKeywords ? userBusiness.autoKeywords.split(",").map((k) => k.trim()).filter(Boolean) : [];

  // Generate Review URLs for Analytics Switcher
  const host = (await headers()).get("host") || "localhost:3000";
  const baseUrl = host.includes("localhost") ? `http://${host}` : `https://${host}`;

  const mappedLocations = businessLocations.map(loc => ({
    id: loc.id,
    name: loc.name,
    reviewUrl: `${baseUrl}/review/${loc.id}`
  }));

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-0 space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      <MobileHeader title="Review Center" subtitle="Manage your reputation across platforms" />
      <BioLinkBanner />

      <section>
        <SectionHeading
          icon={<Activity size={18} />}
          iconBg="bg-blue-100 text-[#4285F4]"
          title="Live Location Tracking"
          count={businessLocations.length}
          action={<Link href="/dashboard/settings" className="text-xs font-bold text-[#4285F4] hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">Manage <ChevronRight size={14} /></Link>}
        />
        
        {mappedLocations.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200/80 rounded-3xl p-10 text-center hover:bg-slate-50 transition-colors">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><MapPin size={28} className="text-slate-400" /></div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No Locations Yet</h3>
            <p className="text-sm text-slate-500 mb-6 font-medium max-w-xs mx-auto">Add your first physical branch or service area to start collecting reviews.</p>
            <Link href="/dashboard/settings" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-all active:scale-95 shadow-md">Add Location <ChevronRight size={16} /></Link>
          </div>
        ) : (
          <LocationAnalytics locations={mappedLocations} signals={serializedSignals} />
        )}
      </section>

      <section className="space-y-4">
        <SectionHeading icon={<Bot size={18} />} iconBg="bg-violet-100 text-violet-600" title="Reputation Autopilot" />
        <AutoReplyRules enabled={userBusiness.autoReplyEnabled !== false} keywords={keywordList} shopName={userBusiness.businessName || "Our Business"} />
        {/* Pass real database data here */}
        <ReviewInbox initialReviews={serializedReviews} shopName={userBusiness.businessName || "Our Business"} seoPhrase={seoPhrase} locationsById={locationsById} activeLocationName={activeLocationName} />
      </section>

      <section className="pb-12 overflow-hidden">
        <SectionHeading icon={<Zap size={18} />} iconBg="bg-amber-100 text-amber-500" title="Power-Ups" />
        <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <FeatureCard icon={<ReplyAll size={24} className="text-violet-500" />} title="AI Auto-Reply Engine" description="Automatically reply to all incoming Google Reviews using keyword-triggered AI responses." status="Active" href="/dashboard/reviews/auto-reply" />
          <FeatureCard icon={<QrCode size={24} className="text-[#4285F4]" />} title="QR & NFC Tags" description="Generate tap-to-review tags, printable standees, and custom QR codes for your front desk." status="Active" href={businessLocations.length > 0 ? `/dashboard/reviews/qr-manager?location=${businessLocations[0].id}` : "#"} />
          <FeatureCard icon={<Sparkles size={24} className="text-amber-500" />} title="AI Review Writer" description="Auto-generates perfect, keyword-rich 5-star review drafts for your customers to post." status="Live" />
          <FeatureCard icon={<ShieldCheck size={24} className="text-red-500" />} title="Reputation Shield" description="Intercepts negative 1-3 star feedback privately before it ever hits your public Google page." status="Active" />
          <FeatureCard icon={<MessageCircle size={24} className="text-emerald-500" />} title="WhatsApp Hub" description="Send automated, frictionless review requests directly via WhatsApp to recent customers." />
          <FeatureCard icon={<Globe size={24} className="text-cyan-500" />} title="Website Widgets" description="Embed a live stream of your best 5-star Google reviews directly onto your website." />
        </div>
      </section>
    </div>
  );
}