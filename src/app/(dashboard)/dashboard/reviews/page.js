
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



// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses, reviewSignals } from "@/db/schema"; // 🔥 Added reviewSignals
// import { eq, desc } from "drizzle-orm";
// import { auth } from "@/auth";
// import {
//   MapPin, ExternalLink, MessageCircle, Zap,
//   Sparkles, QrCode, ShieldCheck, Settings, Share2,
//   Smartphone, ChevronRight, Bot, ReplyAll, Globe, Activity
// } from "lucide-react";
// import Link from "next/link";
// import { headers } from "next/headers";
// import ReviewInbox from "./ReviewInbox";
// import AutoReplyRules from "./AutoReplyRules";
// import LocationAnalytics from "./LocationAnalytics";

// // 📱 1. Mobile Header
// function MobileHeader({ title, subtitle }) {
//   return (
//     <div className="md:hidden top-0 bg-[#f8fafc]/80 backdrop-blur-xl z-40 pb-3 pt-3 mb-4 -mx-5 px-5 border-b border-slate-200/50">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h1>
//           {subtitle && <p className="text-xs font-medium text-slate-500 mt-0.5">{subtitle}</p>}
//         </div>
//       </div>
//     </div>
//   );
// }

// // 🎯 2. Feature Card
// function FeatureCard({ icon, title, description, status, href }) {
//   const content = (
//     <div className="bg-white p-5 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative overflow-hidden group">
//       <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shrink-0">
//         {icon}
//       </div>
//       <h3 className="font-bold text-slate-900 text-sm mb-1.5">{title}</h3>
//       <p className="text-xs text-slate-500 mb-4 leading-relaxed flex-1">{description}</p>
//       {status && (
//         <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg w-fit mt-auto border border-emerald-100">
//           <ShieldCheck size={12} />
//           <span>{status}</span>
//         </div>
//       )}
//     </div>
//   );

//   const wrapperClass = "min-w-[260px] sm:min-w-0 w-full shrink-0 snap-center h-full";

//   if (href) {
//     return (
//       <Link href={href} className={`block active:scale-[0.98] transition-transform ${wrapperClass}`}>
//         {content}
//       </Link>
//     );
//   }
//   return <div className={wrapperClass}>{content}</div>;
// }

// // ✨ 3. Bio Link Banner
// function BioLinkBanner() {
//   return (
//     <div className="bg-gradient-to-br from-[#4285F4] via-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden group">
//       <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
//       <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400 opacity-20 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>
//       <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
//         <div>
//           <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 border border-white/20">
//             <Share2 size={12} /> New Feature
//           </div>
//           <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">Smart Bio-Link</h2>
//           <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-md font-medium">Turn your social media bio into a review generation machine. Showcase ratings and collect reviews with one beautiful mobile link.</p>
//         </div>
//         <Link href="/dashboard/websitecard" className="shrink-0 inline-flex items-center justify-center gap-2 bg-white text-[#4285F4] px-6 py-3.5 rounded-2xl font-bold text-sm hover:scale-105 hover:shadow-xl transition-all active:scale-95">
//           <Smartphone size={18} /> Configure Link
//         </Link>
//       </div>
//     </div>
//   );
// }

// // 🧩 4. Section Heading
// function SectionHeading({ icon, iconBg, title, count, action }) {
//   return (
//     <div className="flex items-center justify-between mb-4">
//       <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
//         <div className={`p-1.5 rounded-lg ${iconBg}`}>{icon}</div>
//         {title} {count !== undefined && count > 0 && <span className="text-slate-400 text-sm font-medium">({count})</span>}
//       </h2>
//       {action}
//     </div>
//   );
// }

// export default async function ReviewsDashboard() {
//   const session = await auth();
//   if (!session?.user?.id) return null;

//   const [userBusiness] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!userBusiness) {
//     return (
//       <div className="h-[60vh] flex items-center justify-center px-5">
//         <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-sm w-full">
//           <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5"><Settings size={32} className="text-[#4285F4]" /></div>
//           <h2 className="text-xl font-bold text-slate-900 mb-2">Setup Required</h2>
//           <p className="text-sm text-slate-500 mb-6 font-medium">Please complete your business setup first to unlock reviews.</p>
//           <Link href="/dashboard/settings" className="w-full flex items-center justify-center gap-2 bg-[#4285F4] text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-95">
//             Go to Settings <ChevronRight size={18} />
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const businessLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, userBusiness.id));

//   const activeLocationName = businessLocations.length > 0 ? businessLocations[0].name : null;

//   // 🔥 FETCH REAL DYNAMIC DATA FROM DATABASE
//   const rawSignals = await db
//     .select()
//     .from(reviewSignals)
//     .where(eq(reviewSignals.businessId, userBusiness.id))
//     .orderBy(desc(reviewSignals.createdAt));

//   const serializedSignals = rawSignals.map(sig => ({
//     ...sig,
//     createdAt: sig.createdAt?.toISOString(),
//   }));

//  // Format the signals into the structure the Inbox expects
//   const serializedReviews = serializedSignals.map((sig) => {
//     // 🔥 Check the database status first
//     let currentStatus = sig.status || "pending"; 
    
//     if (currentStatus === "pending" && sig.starRating && sig.starRating <= 3) {
//       currentStatus = "shielded";
//     }

//     return {
//       id: sig.id,
//       customerName: sig.customerName || "Anonymous",
//       starRating: sig.starRating || 0,
//       reviewText: sig.reviewText || "",
//       status: currentStatus, // 🔥 Pulls saved status from DB
//       replyText: sig.replyText || null, // 🔥 Pulls saved AI reply from DB
//       createdAt: sig.createdAt,
//       locationId: sig.locationId
//     };
//   });

//   const locationsById = {};
//   businessLocations.forEach((l) => { locationsById[l.id] = l.name; });

//   const seoPhrase = userBusiness.autoKeywords ? userBusiness.autoKeywords.split(",")[0].trim() : "local business";
//   const keywordList = userBusiness.autoKeywords ? userBusiness.autoKeywords.split(",").map((k) => k.trim()).filter(Boolean) : [];

//   // Generate Review URLs for Analytics Switcher
//   const host = (await headers()).get("host") || "localhost:3000";
//   const baseUrl = host.includes("localhost") ? `http://${host}` : `https://${host}`;

//   const mappedLocations = businessLocations.map(loc => ({
//     id: loc.id,
//     name: loc.name,
//     reviewUrl: `${baseUrl}/review/${loc.id}`
//   }));

//   return (
//     <div className="w-full max-w-6xl mx-auto px-5 sm:px-0 space-y-6 lg:space-y-8 animate-in fade-in duration-500">
//       <MobileHeader title="Review Center" subtitle="Manage your reputation across platforms" />
//       <BioLinkBanner />

//       <section>
//         <SectionHeading
//           icon={<Activity size={18} />}
//           iconBg="bg-blue-100 text-[#4285F4]"
//           title="Live Location Tracking"
//           count={businessLocations.length}
//           action={<Link href="/dashboard/settings" className="text-xs font-bold text-[#4285F4] hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">Manage <ChevronRight size={14} /></Link>}
//         />
        
//         {mappedLocations.length === 0 ? (
//           <div className="bg-white border-2 border-dashed border-slate-200/80 rounded-3xl p-10 text-center hover:bg-slate-50 transition-colors">
//             <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><MapPin size={28} className="text-slate-400" /></div>
//             <h3 className="text-lg font-bold text-slate-900 mb-2">No Locations Yet</h3>
//             <p className="text-sm text-slate-500 mb-6 font-medium max-w-xs mx-auto">Add your first physical branch or service area to start collecting reviews.</p>
//             <Link href="/dashboard/settings" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-all active:scale-95 shadow-md">Add Location <ChevronRight size={16} /></Link>
//           </div>
//         ) : (
//           <LocationAnalytics locations={mappedLocations} signals={serializedSignals} />
//         )}
//       </section>

//       <section className="space-y-4">
//         <SectionHeading icon={<Bot size={18} />} iconBg="bg-violet-100 text-violet-600" title="Reputation Autopilot" />
//         <AutoReplyRules enabled={userBusiness.autoReplyEnabled !== false} keywords={keywordList} shopName={userBusiness.businessName || "Our Business"} />
//         {/* Pass real database data here */}
//         <ReviewInbox initialReviews={serializedReviews} shopName={userBusiness.businessName || "Our Business"} seoPhrase={seoPhrase} locationsById={locationsById} activeLocationName={activeLocationName} />
//       </section>

//       <section className="pb-12 overflow-hidden">
//         <SectionHeading icon={<Zap size={18} />} iconBg="bg-amber-100 text-amber-500" title="Power-Ups" />
//         <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
//           <FeatureCard icon={<ReplyAll size={24} className="text-violet-500" />} title="AI Auto-Reply Engine" description="Automatically reply to all incoming Google Reviews using keyword-triggered AI responses." status="Active" href="/dashboard/reviews/auto-reply" />
//           <FeatureCard icon={<QrCode size={24} className="text-[#4285F4]" />} title="QR & NFC Tags" description="Generate tap-to-review tags, printable standees, and custom QR codes for your front desk." status="Active" href={businessLocations.length > 0 ? `/dashboard/reviews/qr-manager?location=${businessLocations[0].id}` : "#"} />
//           <FeatureCard icon={<Sparkles size={24} className="text-amber-500" />} title="AI Review Writer" description="Auto-generates perfect, keyword-rich 5-star review drafts for your customers to post." status="Live" />
//           <FeatureCard icon={<ShieldCheck size={24} className="text-red-500" />} title="Reputation Shield" description="Intercepts negative 1-3 star feedback privately before it ever hits your public Google page." status="Active" />
//           <FeatureCard icon={<MessageCircle size={24} className="text-emerald-500" />} title="WhatsApp Hub" description="Send automated, frictionless review requests directly via WhatsApp to recent customers." />
//           <FeatureCard icon={<Globe size={24} className="text-cyan-500" />} title="Website Widgets" description="Embed a live stream of your best 5-star Google reviews directly onto your website." />
//         </div>
//       </section>
//     </div>
//   );
// }

"use client";

/* ============================================================================
   REVIEW COMMAND CENTER — single-file dashboard
   Everything lives here: AI insights, QR, automation, inbox, shield, growth.
   Data comes from GET /api/dashboard
   ========================================================================== */

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MapPin, ExternalLink, MessageCircle, Zap, Sparkles, QrCode, ShieldCheck,
  Settings, Share2, Smartphone, ChevronRight, Bot, TrendingUp, TrendingDown,
  Minus, Star, Copy, CheckCircle2, Inbox, RefreshCw, MessageSquareReply, Clock,
  Radio, Wand2, Brain, Activity, AlertTriangle, CircleCheck, Lightbulb, Bell,
  PartyPopper, ShieldAlert, UserCheck, Loader2, Languages, CalendarClock, Route,
  History, Play, Siren, FileText, MinusCircle, Search, Command, CornerDownLeft,
  Download, Phone, RotateCcw, MessageCircleWarning, Users, Tag, Send,
} from "lucide-react";

/* ═══════════════════════════════ helpers ══════════════════════════════════ */

const LANGUAGES = ["English", "Hindi", "Marathi", "Hinglish"];

function timeAgo(iso) {
  if (!iso) return "";
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function RichText({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**")
      ? <strong key={i} className="font-extrabold text-slate-900">{p.slice(2, -2)}</strong>
      : <span key={i}>{p}</span>
  );
}

function Section({ icon, iconBg, title, count, action, children }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-900 tracking-tight text-base sm:text-lg flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${iconBg}`}>{icon}</div>
          {title}
          {count !== undefined && count > 0 && (
            <span className="text-slate-400 text-sm font-medium">({count})</span>
          )}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Stars({ rating, size = 13 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size}
          className={i <= rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"} />
      ))}
    </div>
  );
}

/* ═════════════════════════════ 1. COMMAND PALETTE ═════════════════════════ */

function CommandPalette({ locations, pendingCount, onRefresh }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [busy, setBusy] = useState(null);

  const run = useCallback(async (endpoint, key) => {
    setBusy(key);
    try { await fetch(endpoint, { method: "POST" }); await onRefresh(); setOpen(false); }
    finally { setBusy(null); }
  }, [onRefresh]);

  const commands = useMemo(() => [
    { id: "reply-all", group: "AI Actions", icon: <Sparkles size={15} />, title: "AI Reply to all pending", hint: `${pendingCount} waiting`, action: () => run("/api/reviews/reply-all", "reply-all") },
    { id: "run-engine", group: "AI Actions", icon: <Play size={15} />, title: "Run automation engine", hint: "apply all rules", action: () => run("/api/automation/run", "run-engine") },
    { id: "digest", group: "AI Actions", icon: <Brain size={15} />, title: "Regenerate AI report", hint: "fresh insights", action: () => run("/api/insights/digest", "digest") },
    { id: "simulate", group: "AI Actions", icon: <Bot size={15} />, title: "Simulate incoming review", hint: "demo autopilot", action: () => run("/api/reviews/simulate", "simulate") },
    { id: "qr", group: "Navigate", icon: <QrCode size={15} />, title: "Open Standee Studio", action: () => { router.push("/dashboard/reviews/qr-manager"); setOpen(false); } },
    { id: "settings", group: "Navigate", icon: <Settings size={15} />, title: "Business settings", action: () => { router.push("/dashboard/settings"); setOpen(false); } },
    ...locations.flatMap((l) => ([
      { id: `qr-${l.id}`, group: "Locations", icon: <QrCode size={15} />, title: `QR for ${l.name}`, action: () => { router.push(`/dashboard/reviews/qr-manager?location=${l.id}`); setOpen(false); } },
      { id: `open-${l.id}`, group: "Locations", icon: <ExternalLink size={15} />, title: `Preview gateway · ${l.name}`, action: () => { window.open(`/review/${l.id}`, "_blank"); setOpen(false); } },
    ])),
  ], [locations, pendingCount, router, run]);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter((c) => c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
  }, [commands, query]);

  const grouped = useMemo(() => {
    const g = {};
    filtered.forEach((c) => { (g[c.group] = g[c.group] || []).push(c); });
    return g;
  }, [filtered]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); setOpen((o) => !o); setQuery(""); setCursor(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onNav = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
      if (e.key === "Enter") { e.preventDefault(); filtered[cursor]?.action?.(); }
    };
    window.addEventListener("keydown", onNav);
    return () => window.removeEventListener("keydown", onNav);
  }, [open, filtered, cursor]);

  let flat = -1;
  return (
    <>
      <button
        onClick={() => { setOpen(true); setQuery(""); setCursor(0); }}
        className="w-full flex items-center gap-2.5 bg-white border border-slate-200/60 rounded-2xl px-4 py-3 text-left hover:border-[#4285F4]/40 hover:shadow-sm transition-all active:scale-[0.99] group shadow-sm"
      >
        <Search size={15} className="text-slate-400 group-hover:text-[#4285F4] transition-colors shrink-0" />
        <span className="text-xs font-semibold text-slate-400 flex-1 truncate">
          Search actions — reply to all, run automation, open QR studio…
        </span>
        <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-1 rounded-md shrink-0">
          <Command size={9} />K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-start justify-center p-4 pt-[12vh] animate-in fade-in"
             onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4"
               onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-4 border-b border-slate-100">
              <Search size={17} className="text-slate-400 shrink-0" />
              <input autoFocus value={query}
                onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
                placeholder="Type a command…"
                className="flex-1 py-4 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent" />
              <kbd className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-1 rounded shrink-0">ESC</kbd>
            </div>
            <div className="max-h-[52vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="text-center text-xs font-semibold text-slate-400 py-10">No commands match “{query}”</p>
              ) : Object.entries(grouped).map(([group, items]) => (
                <div key={group} className="px-2 pb-1">
                  <div className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 px-3 py-2">{group}</div>
                  {items.map((c) => {
                    flat++; const idx = flat; const active = idx === cursor;
                    return (
                      <button key={c.id} onMouseEnter={() => setCursor(idx)} onClick={c.action}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors active:scale-[0.98] ${active ? "bg-[#4285F4] text-white shadow-md" : "text-slate-700 hover:bg-slate-50"}`}>
                        <span className={active ? "text-white" : "text-slate-400"}>
                          {busy === c.id ? <Loader2 size={15} className="animate-spin" /> : c.icon}
                        </span>
                        <span className="text-xs font-bold flex-1 truncate">{c.title}</span>
                        {c.hint && <span className={`text-[10px] font-bold ${active ? "text-white/70" : "text-slate-400"}`}>{c.hint}</span>}
                        {active && <CornerDownLeft size={12} className="text-white/70 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center gap-4 text-[9px] font-bold text-slate-400">
              <span>↑↓ navigate</span>
              <span className="flex items-center gap-1"><CornerDownLeft size={9} /> run</span>
              <span className="ml-auto flex items-center gap-1"><MapPin size={9} /> {locations.length} locations</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ═════════════════════════════ 2. AI INSIGHTS ═════════════════════════════ */

function Sparkline({ trend }) {
  const w = 260, h = 52, pad = 3;
  const max = Math.max(...trend.map((t) => t.count), 1);
  const step = trend.length > 1 ? (w - pad * 2) / (trend.length - 1) : 0;
  const pts = trend.map((t, i) => [pad + i * step, h - pad - (t.count / max) * (h - pad * 2)]);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4285F4" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`} fill="url(#sf)" />
      <path d={line} fill="none" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => trend[i].count > 0 ? <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill="#4285F4" /> : null)}
    </svg>
  );
}

function SentimentDonut({ sentiment }) {
  const R = 32, C = 2 * Math.PI * R;
  const segs = [
    { pct: sentiment.positivePct, color: "#10B981" },
    { pct: sentiment.neutralPct, color: "#CBD5E1" },
    { pct: sentiment.negativePct, color: "#F43F5E" },
  ];
  let off = 0;
  return (
    <div className="relative w-[88px] h-[88px] shrink-0">
      <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
        <circle cx="40" cy="40" r={R} fill="none" stroke="#F1F5F9" strokeWidth="12" />
        {segs.map((s, i) => {
          const len = (s.pct / 100) * C;
          const el = <circle key={i} cx="40" cy="40" r={R} fill="none" stroke={s.color} strokeWidth="12"
            strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-off} />;
          off += len; return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-extrabold text-slate-900 leading-none">{sentiment.positivePct}%</span>
        <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">positive</span>
      </div>
    </div>
  );
}

const PRIORITY = {
  high: { cls: "bg-rose-50 text-rose-600 border-rose-100", icon: <AlertTriangle size={13} /> },
  medium: { cls: "bg-amber-50 text-amber-600 border-amber-100", icon: <Lightbulb size={13} /> },
  low: { cls: "bg-emerald-50 text-emerald-600 border-emerald-100", icon: <CircleCheck size={13} /> },
};

function AiInsights({ digest, onRefresh }) {
  const [loading, setLoading] = useState(false);
  const { stats, sentiment, distribution, topics, trend, recommendations } = digest;
  const maxDist = Math.max(...distribution.map((d) => d.count), 1);
  const TrendIcon = stats.ratingDelta > 0.05 ? TrendingUp : stats.ratingDelta < -0.05 ? TrendingDown : Minus;
  const tc = stats.ratingDelta > 0.05 ? "text-emerald-600" : stats.ratingDelta < -0.05 ? "text-rose-500" : "text-slate-400";

  const regen = async () => {
    setLoading(true);
    try { await fetch("/api/insights/digest", { method: "POST" }); await onRefresh(); }
    finally { setLoading(false); }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="p-5 sm:p-6 pb-4 bg-gradient-to-br from-violet-50 via-white to-blue-50/40 border-b border-slate-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-violet-500/25 shrink-0 group">
              <div className="group-hover:scale-110 transition-transform duration-300"><Brain size={20} /></div>
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-slate-900 tracking-tight text-sm flex items-center gap-2 flex-wrap">
                {digest.headline}
                <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-violet-600 bg-violet-100 border border-violet-200 px-2 py-0.5 rounded-md">
                  <Sparkles size={9} /> AI Report
                </span>
              </h3>
              <p className="text-[11px] font-medium text-slate-500 leading-relaxed mt-1.5">
                <RichText text={digest.narrative} />
              </p>
            </div>
          </div>
          <button onClick={regen} disabled={loading} title="Regenerate report"
            className="shrink-0 w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-500 flex items-center justify-center hover:border-violet-400 hover:text-violet-600 transition-colors active:scale-95 disabled:opacity-50">
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-slate-100 border-b border-slate-100">
        {[
          { label: "This week", value: stats.thisWeek, suffix: "reviews" },
          { label: "Avg rating", value: stats.avgNow || "—", suffix: `${stats.ratingDelta >= 0 ? "+" : ""}${stats.ratingDelta}`, trend: true },
          { label: "Response rate", value: `${stats.responseRate}%`, suffix: "answered" },
          { label: "Open issues", value: stats.unresolved, suffix: "to resolve", danger: stats.unresolved > 0 },
        ].map((m, i) => (
          <div key={i} className="px-3 py-3.5 text-center">
            <div className={`text-lg font-extrabold ${m.danger ? "text-rose-500" : "text-slate-900"} flex items-center justify-center gap-1`}>
              {m.value}{m.trend && <TrendIcon size={13} className={tc} />}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">{m.label}</div>
            <div className={`text-[9px] font-bold mt-0.5 ${m.trend ? tc : "text-slate-300"}`}>{m.suffix}</div>
          </div>
        ))}
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 border-b border-slate-100">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Activity size={11} /> 14-day review flow
            </span>
            <span className="text-[10px] font-bold text-slate-400">{trend.reduce((s, t) => s + t.count, 0)} total</span>
          </div>
          <Sparkline trend={trend} />
          <div className="flex justify-between text-[9px] font-bold text-slate-300 mt-1">
            <span>{trend[0]?.date}</span><span>{trend[trend.length - 1]?.date}</span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <SentimentDonut sentiment={sentiment} />
          <div className="flex-1 min-w-0 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Rating spread</span>
            {distribution.map((d) => (
              <div key={d.star} className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 w-6 flex items-center gap-0.5 shrink-0">
                  {d.star}<Star size={8} className="fill-amber-400 text-amber-400" />
                </span>
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full animate-grow-bar ${d.star >= 4 ? "bg-[#4285F4]" : d.star === 3 ? "bg-amber-400" : "bg-rose-400"}`}
                    style={{ width: `${(d.count / maxDist) * 100}%` }} />
                </div>
                <span className="text-[9px] font-bold text-slate-400 w-4 text-right shrink-0">{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {topics.length > 0 && (
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">What people talk about</span>
          <div className="flex flex-wrap gap-1.5">
            {topics.map((t) => {
              const good = t.praise >= t.concern;
              return (
                <span key={t.topic} className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border ${good ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-rose-50 text-rose-600 border-rose-100"}`}>
                  {t.topic}<span className="opacity-60">{good ? `+${t.praise}` : `−${t.concern}`}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="p-5 sm:p-6">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-3">
          <Lightbulb size={11} /> AI recommendations
        </span>
        <div className="space-y-2">
          {recommendations.map((r, i) => {
            const p = PRIORITY[r.priority] || PRIORITY.low;
            return (
              <div key={i} className="flex items-start gap-3 p-3 rounded-2xl border border-slate-100 bg-slate-50/60 animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                <span className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${p.cls}`}>{p.icon}</span>
                <div className="min-w-0">
                  <div className="text-xs font-bold tracking-tight text-slate-900">{r.title}</div>
                  <div className="text-[11px] font-medium text-slate-500 leading-snug mt-0.5">{r.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════ 3. QR SWITCHER + SCAN FUNNEL ═════════════════════ */

function QrSwitcher({ locations, standTagline }) {
  const [activeId, setActiveId] = useState(locations[0]?.id ?? null);
  const [copied, setCopied] = useState(false);
  const active = locations.find((l) => l.id === activeId) || locations[0];
  if (!active) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {locations.map((loc) => (
          <button key={loc.id} onClick={() => setActiveId(loc.id)}
            className={`shrink-0 snap-center px-4 py-2 rounded-xl text-[11px] font-bold transition-all active:scale-95 ${loc.id === activeId ? "bg-[#4285F4] text-white shadow-lg shadow-blue-500/25" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
            {loc.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="relative shrink-0 group">
          <div className="absolute -inset-1.5 bg-gradient-to-br from-[#4285F4] to-indigo-500 rounded-3xl opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-500"></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={active.id} src={active.qrDataUrl} alt={`QR for ${active.name}`}
            className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg animate-fade-up" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md whitespace-nowrap">
            {standTagline || "Scan → Review"}
          </div>
        </div>
        <div className="flex-1 w-full text-center sm:text-left">
          <h3 className="font-bold text-slate-900 text-sm tracking-tight">{active.name}</h3>
          <p className="text-[11px] font-medium text-slate-400 mt-1 break-all">{active.reviewUrl}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
            <Link href={`/dashboard/reviews/qr-manager?location=${active.id}`}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-[11px] font-bold hover:bg-black transition-all active:scale-95">
              <Download size={14} /> Standee Studio
            </Link>
            <a href={active.reviewUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#4285F4] text-white px-4 py-2.5 rounded-xl text-[11px] font-bold hover:bg-blue-600 transition-all active:scale-95">
              <ExternalLink size={14} /> Test Page
            </a>
            <button onClick={() => { navigator.clipboard.writeText(active.reviewUrl); setCopied(true); setTimeout(() => setCopied(false), 2200); }}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[11px] font-bold border transition-all active:scale-95 ${copied ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-white text-slate-600 border-slate-200 hover:border-[#4285F4]"}`}>
              {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}{copied ? "Copied!" : "Copy Link"}
            </button>
          </div>
          <p className="text-[10px] font-medium text-slate-400 mt-4 leading-relaxed">
            4–5★ flow straight to Google · 1–3★ are captured privately by your Reputation Shield.
          </p>
        </div>
      </div>
    </div>
  );
}

function ScanFunnel({ funnel }) {
  const stages = [
    { key: "taps", label: "QR Taps", sub: "ratings started", ...funnel.taps, bar: "bg-[#4285F4]", text: "text-[#4285F4]", chip: "bg-blue-50 text-[#4285F4] border-blue-100" },
    { key: "submitted", label: "Reviews Captured", sub: "copied → Google", ...funnel.submitted, bar: "bg-emerald-500", text: "text-emerald-600", chip: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    { key: "shielded", label: "Shielded", sub: "kept off Google", ...funnel.shielded, bar: "bg-rose-500", text: "text-rose-500", chip: "bg-rose-50 text-rose-500 border-rose-100" },
  ];
  const max = Math.max(funnel.taps.total, funnel.submitted.total, funnel.shielded.total, 1);
  const conv = funnel.taps.total > 0 ? Math.round((funnel.submitted.total / funnel.taps.total) * 100) : 0;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="font-bold text-slate-900 tracking-tight text-sm flex items-center gap-2">
            Scan Performance
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </h3>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">Every standee tap, measured live</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xl font-bold tracking-tight text-slate-900">{conv}%</div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">tap → review</div>
        </div>
      </div>
      <div className="space-y-4">
        {stages.map((s, i) => (
          <div key={s.key}>
            <div className="flex items-baseline justify-between mb-1.5">
              <div className="flex items-baseline gap-2">
                <span className={`text-lg font-bold tracking-tight ${s.text}`}>{s.total}</span>
                <span className="text-xs font-bold text-slate-700">{s.label}</span>
                <span className="text-[10px] font-medium text-slate-400 hidden sm:inline">{s.sub}</span>
              </div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${s.chip}`}>today +{s.today}</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${s.bar} animate-grow-bar`}
                style={{ width: `${Math.max((s.total / max) * 100, 3)}%`, animationDelay: `${i * 120}ms` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════ 4. AUTOMATION CENTER ═════════════════════════ */

const RULES = [
  { key: "enableSmartReminders", icon: <Bell size={17} />, tone: "bg-blue-50 text-[#4285F4] border-blue-100", title: "Smart Reminders", desc: "Nudges customers who scanned but never posted their review." },
  { key: "enableFestivalGreetings", icon: <PartyPopper size={17} />, tone: "bg-amber-50 text-amber-600 border-amber-100", title: "Festival Greetings", desc: "Auto-sends festive wishes so your name stays top of mind." },
  { key: "enableDrySpellProtection", icon: <ShieldAlert size={17} />, tone: "bg-rose-50 text-rose-500 border-rose-100", title: "Dry-Spell Protection", desc: "Detects a drop in new reviews and triggers a fresh request wave." },
  { key: "usePersonalization", icon: <UserCheck size={17} />, tone: "bg-emerald-50 text-emerald-600 border-emerald-100", title: "Personalization", desc: "Uses the customer's name and their tapped tags in every reply." },
];

const FLOW = [
  { icon: <QrCode size={14} />, title: "Scan", sub: "QR standee" },
  { icon: <Star size={14} />, title: "Rate", sub: "1 tap" },
  { icon: <Route size={14} />, title: "Route", sub: "4–5★ Google · 1–3★ private" },
  { icon: <Sparkles size={14} />, title: "Reply", sub: "AI + SEO keyword" },
];

function AutomationCenter({ settings, keywords, shopName }) {
  const [state, setState] = useState(settings);
  const [savingKey, setSavingKey] = useState(null);

  const save = async (patch, key) => {
    setSavingKey(key);
    const prev = state;
    setState((s) => ({ ...s, ...patch }));
    try {
      const res = await fetch("/api/business/automation", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState((s) => ({ ...s, ...data.settings }));
    } catch { setState(prev); }
    finally { setTimeout(() => setSavingKey(null), 350); }
  };

  const active = RULES.filter((r) => state[r.key]).length + (state.fullAutopilot ? 1 : 0);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className={`p-5 sm:p-6 transition-colors duration-500 ${state.fullAutopilot ? "bg-gradient-to-br from-[#4285F4] to-indigo-700" : "bg-slate-900"}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center text-white shrink-0 group">
              <div className="group-hover:scale-110 transition-transform duration-300"><Bot size={22} /></div>
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-white tracking-tight text-sm flex items-center gap-2">
                Full Autopilot
                {state.fullAutopilot && (
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-400/15 border border-emerald-300/30 px-2 py-0.5 rounded-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-300"></span>
                    </span>Running
                  </span>
                )}
              </h3>
              <p className="text-[11px] font-medium text-white/70 mt-0.5 truncate">
                {state.fullAutopilot ? `Replying for ${shopName} without you lifting a finger` : "Paused — reviews wait for your manual reply"}
              </p>
            </div>
          </div>
          <button onClick={() => save({ fullAutopilot: !state.fullAutopilot }, "fullAutopilot")} aria-label="Toggle autopilot"
            className={`relative w-14 h-8 rounded-full transition-colors duration-300 shrink-0 ${state.fullAutopilot ? "bg-emerald-400" : "bg-white/20"}`}>
            <span className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center ${state.fullAutopilot ? "left-7" : "left-1"}`}>
              {savingKey === "fullAutopilot" && <Loader2 size={12} className="animate-spin text-slate-400" />}
            </span>
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2 mt-5">
          {FLOW.map((f, i) => (
            <div key={i} className="bg-white/10 backdrop-blur border border-white/10 rounded-xl px-2 py-2.5 text-center">
              <div className="text-white/90 flex justify-center mb-1">{f.icon}</div>
              <div className="text-[10px] font-bold text-white">{f.title}</div>
              <div className="text-[8px] font-medium text-white/60 leading-tight mt-0.5">{f.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-1">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Zap size={13} /> Automation Rules</h4>
          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">{active}/5 active</span>
        </div>
        <div className="divide-y divide-slate-100">
          {RULES.map((rule) => (
            <div key={rule.key} className="flex items-center gap-3 py-3">
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${rule.tone}`}>{rule.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold tracking-tight text-slate-900">{rule.title}</div>
                <div className="text-[10px] font-medium text-slate-400 leading-snug">{rule.desc}</div>
              </div>
              <button onClick={() => save({ [rule.key]: !state[rule.key] }, rule.key)}
                className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${state[rule.key] ? "bg-emerald-500" : "bg-slate-200"}`}>
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all flex items-center justify-center ${state[rule.key] ? "left-[1.375rem]" : "left-0.5"}`}>
                  {savingKey === rule.key && <Loader2 size={10} className="animate-spin text-slate-400" />}
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="pt-4 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1.5"><Languages size={11} /> Reply Language</span>
            <select value={state.aiLanguage || "English"} onChange={(e) => save({ aiLanguage: e.target.value }, "aiLanguage")}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#4285F4]">
              {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          {[{ k: "revisitDays", label: "Revisit After" }, { k: "cooldownPeriod", label: "Cooldown" }].map((f) => (
            <div key={f.k}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1.5"><CalendarClock size={11} /> {f.label}</span>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <input type="number" min="1" value={state[f.k] ?? 30}
                  onChange={(e) => setState((s) => ({ ...s, [f.k]: e.target.value }))}
                  onBlur={(e) => save({ [f.k]: e.target.value }, f.k)}
                  className="w-full bg-transparent text-xs font-bold text-slate-700 focus:outline-none" />
                <span className="text-[10px] font-bold text-slate-400 shrink-0">days</span>
              </div>
            </div>
          ))}
        </div>

        {keywords.length > 0 && (
          <div className="pt-4 mt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">SEO keywords injected into every reply</span>
            <div className="flex flex-wrap gap-1.5">
              {keywords.map((k, i) => (
                <span key={i} className={`text-[11px] font-bold px-3 py-1.5 rounded-lg border ${i === 0 ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-slate-50 text-slate-600 border-slate-200"}`}>
                  {i === 0 && <Sparkles size={10} className="inline mr-1 -mt-0.5" />}{k}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═════════════════════════════ 5. REVIEW INBOX ════════════════════════════ */

function StatusBadge({ status }) {
  const map = {
    pending: { label: "Needs Reply", cls: "bg-amber-50 text-amber-600 border-amber-100", icon: <Clock size={10} /> },
    replied: { label: "AI Replied", cls: "bg-emerald-50 text-emerald-600 border-emerald-100", icon: <Bot size={10} /> },
    shielded: { label: "Shielded · Private", cls: "bg-rose-50 text-rose-500 border-rose-100", icon: <ShieldCheck size={10} /> },
    sent_to_google: { label: "On Google", cls: "bg-blue-50 text-[#4285F4] border-blue-100", icon: <ExternalLink size={10} /> },
  };
  const s = map[status] || map.pending;
  return (
    <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${s.cls}`}>
      {s.icon} {s.label}
    </span>
  );
}

function HighlightedReply({ text, seoPhrase }) {
  if (!seoPhrase) return <p className="text-xs text-slate-700 leading-relaxed">{text}</p>;
  const idx = text.toLowerCase().indexOf(seoPhrase.toLowerCase());
  if (idx === -1) return <p className="text-xs text-slate-700 leading-relaxed">{text}</p>;
  return (
    <p className="text-xs text-slate-700 leading-relaxed">
      {text.slice(0, idx)}
      <mark className="bg-amber-100 text-amber-800 font-semibold rounded px-0.5">{text.slice(idx, idx + seoPhrase.length)}</mark>
      {text.slice(idx + seoPhrase.length)}
    </p>
  );
}

const AVATARS = ["bg-blue-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-indigo-500", "bg-teal-500"];

function ReviewInbox({ initialReviews, seoPhrase, locationsById, onToast }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [simBusy, setSimBusy] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [variants, setVariants] = useState({});
  const [variantBusy, setVariantBusy] = useState(null);

  useEffect(() => { setReviews(initialReviews); }, [initialReviews]);

  const stats = useMemo(() => {
    const pending = reviews.filter((r) => r.status === "pending").length;
    const replied = reviews.filter((r) => r.status === "replied").length;
    const shielded = reviews.filter((r) => r.status === "shielded").length;
    const rated = reviews.filter((r) => r.status !== "shielded" && r.status !== "sent_to_google");
    const avg = rated.length ? (rated.reduce((s, r) => s + r.rating, 0) / rated.length).toFixed(1) : "—";
    return { total: reviews.length, pending, replied, shielded, avg };
  }, [reviews]);

  const visible = useMemo(() => {
    if (filter === "all") return reviews;
    return reviews.filter((r) => r.status === filter);
  }, [reviews, filter]);

  const generateReply = async (reviewId) => {
    setBusyId(reviewId);
    try {
      const res = await fetch("/api/reviews/reply", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reviewId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? data.review : r)));
      onToast("AI reply generated ✓");
    } catch { onToast("Something went wrong — try again"); }
    finally { setBusyId(null); }
  };

  const replyAll = async () => {
    setBulkBusy(true);
    try {
      const res = await fetch("/api/reviews/reply-all", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews(data.reviews);
      onToast(`AI replied to ${data.count} review${data.count === 1 ? "" : "s"} ✓`);
    } catch { onToast("Something went wrong — try again"); }
    finally { setBulkBusy(false); }
  };

  const simulate = async () => {
    setSimBusy(true);
    try {
      const res = await fetch("/api/reviews/simulate", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews((prev) => [data.review, ...prev]);
      onToast(data.autoReplied ? "New Google review — AI replied automatically ✓" : "New Google review landed (autopilot off)");
    } catch { onToast("Something went wrong — try again"); }
    finally { setSimBusy(false); }
  };

  const loadVariants = async (reviewId) => {
    if (variants[reviewId]) { setVariants((v) => ({ ...v, [reviewId]: null })); return; }
    setVariantBusy(reviewId);
    try {
      const res = await fetch("/api/reviews/variants", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reviewId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setVariants((v) => ({ ...v, [reviewId]: data.variants }));
    } catch { onToast("Couldn't load variants"); }
    finally { setVariantBusy(null); }
  };

  const applyVariant = async (reviewId, text) => {
    setBusyId(reviewId);
    try {
      const res = await fetch("/api/reviews/reply", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, replyText: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? data.review : r)));
      setVariants((v) => ({ ...v, [reviewId]: null }));
      onToast("Reply applied ✓");
    } catch { onToast("Something went wrong — try again"); }
    finally { setBusyId(null); }
  };

  const copyReply = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
    onToast("Reply copied — paste it on Google ✓");
  };

  const tabs = [
    { id: "all", label: "All", count: stats.total },
    { id: "pending", label: "Pending", count: stats.pending },
    { id: "replied", label: "Replied", count: stats.replied },
    { id: "shielded", label: "Shielded", count: stats.shielded },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="p-5 sm:p-6 pb-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
          <div>
            <h2 className="font-bold text-slate-900 tracking-tight text-base sm:text-lg flex items-center gap-2">
              <div className="p-1.5 bg-violet-100 text-violet-600 rounded-lg"><MessageSquareReply size={18} /></div>
              AI Reply Center
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1.5">Every review answered with your SEO keywords — in one tap.</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={simulate} disabled={simBusy}
              className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-3 rounded-2xl text-xs font-bold hover:border-[#4285F4] hover:text-[#4285F4] transition-all active:scale-95 disabled:opacity-40">
              {simBusy ? <RefreshCw size={15} className="animate-spin" /> : <Radio size={15} />} Simulate
            </button>
            <button onClick={replyAll} disabled={bulkBusy || stats.pending === 0}
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs font-bold hover:bg-black transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed">
              {bulkBusy ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} className="text-amber-300" />}
              {bulkBusy ? "Replying…" : `AI Reply All (${stats.pending})`}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-5">
          {[
            { label: "Avg Rating", value: stats.avg, icon: <Star size={13} className="text-amber-400 fill-amber-400" /> },
            { label: "Pending", value: stats.pending, icon: <Clock size={13} className="text-amber-500" /> },
            { label: "AI Replied", value: stats.replied, icon: <Bot size={13} className="text-emerald-500" /> },
            { label: "Shielded", value: stats.shielded, icon: <ShieldCheck size={13} className="text-rose-500" /> },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-2xl px-2 py-3 text-center">
              <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-extrabold text-slate-900">{s.icon} {s.value}</div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Swipeable Tabs for Mobile */}
        <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setFilter(t.id)}
              className={`shrink-0 snap-center px-4 py-2 rounded-xl text-[11px] font-bold transition-all active:scale-95 ${filter === t.id ? "bg-slate-900 text-white shadow-md" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
              {t.label} <span className={filter === t.id ? "text-slate-300" : "text-slate-400"}>{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-6 space-y-3">
        {visible.length === 0 ? (
          <div className="text-center py-10">
            <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Inbox size={24} className="text-slate-300" /></div>
            <p className="text-sm font-bold text-slate-700">All clear here 🎉</p>
            <p className="text-xs text-slate-400 font-medium mt-1">No reviews in this bucket right now.</p>
          </div>
        ) : visible.map((review) => (
          <div key={review.id} className="border border-slate-100 bg-slate-50/60 rounded-2xl p-4 hover:border-slate-200 hover:bg-white transition-all duration-300 animate-fade-up">
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-full ${AVATARS[review.reviewerName.length % AVATARS.length]} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}>
                {review.reviewerName.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center flex-wrap gap-y-1">
                    <span className="text-xs font-bold text-slate-900">{review.reviewerName}</span>
                    <span className="text-[10px] font-medium text-slate-400 ml-2">{timeAgo(review.createdAt)}</span>
                    {locationsById?.[review.locationId] && (
                      <span className="hidden sm:inline text-[10px] font-medium text-slate-400 ml-2">· {locationsById[review.locationId]}</span>
                    )}
                    {review.sourceTag && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded ml-2">via {review.sourceTag}</span>
                    )}
                  </div>
                  <StatusBadge status={review.status} />
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <Stars rating={review.rating} />
                  <span className="text-[10px] font-bold text-slate-400">{review.rating}.0</span>
                </div>

                {review.content && <p className="text-xs text-slate-600 leading-relaxed mt-2">{review.content}</p>}

                {review.chips?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {review.chips.map((chip, i) => (
                      <span key={i} className="text-[9px] font-bold text-slate-500 bg-white border border-slate-200 rounded-md px-1.5 py-0.5">#{chip}</span>
                    ))}
                  </div>
                )}

                {review.replyText && (
                  <div className="mt-3 bg-white border border-emerald-100 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-600 mb-1.5">
                      <Bot size={11} /> AI Draft Reply {review.status === "shielded" && "· Private"}
                    </div>
                    <HighlightedReply text={review.replyText} seoPhrase={seoPhrase} />

                    {(review.status === "replied" || (review.status === "shielded" && review.replyText)) && (
                      <div className="flex gap-1.5 mt-2.5 flex-wrap">
                        <button onClick={() => copyReply(review.id, review.replyText)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all active:scale-95 ${copiedId === review.id ? "bg-emerald-500 text-white" : "bg-slate-900 text-white hover:bg-black"}`}>
                          {copiedId === review.id ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                          {copiedId === review.id ? "Copied!" : "Copy Reply"}
                        </button>
                        {review.status === "shielded" ? (
                          <a href={`https://wa.me/?text=${encodeURIComponent(review.replyText)}`} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-all active:scale-95">
                            Send on WhatsApp <ExternalLink size={11} />
                          </a>
                        ) : (
                          <a href="https://business.google.com/reviews" target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-slate-200 text-slate-600 hover:border-[#4285F4] hover:text-[#4285F4] transition-all active:scale-95">
                            Open Google <ExternalLink size={11} />
                          </a>
                        )}
                        <button onClick={() => loadVariants(review.id)} disabled={variantBusy === review.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-violet-200 text-violet-600 hover:bg-violet-50 transition-all active:scale-95 disabled:opacity-50">
                          {variantBusy === review.id ? <RefreshCw size={11} className="animate-spin" /> : <Wand2 size={11} />}
                          {variants[review.id] ? "Hide tones" : "Rewrite"}
                        </button>
                      </div>
                    )}

                    {variants[review.id] && (
                      <div className="mt-2.5 space-y-1.5 animate-fade-up">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-violet-500">Pick a tone</span>
                        {variants[review.id].map((v) => (
                          <button key={v.tone} onClick={() => applyVariant(review.id, v.text)} disabled={busyId === review.id}
                            className="w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:border-violet-400 hover:bg-violet-50/40 transition-all active:scale-[0.99] disabled:opacity-50">
                            <span className="text-[9px] font-extrabold uppercase tracking-wider text-violet-600 flex items-center gap-1 mb-1">{v.emoji} {v.label}</span>
                            <span className="text-[11px] text-slate-600 leading-snug block">{v.text}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {review.status === "pending" && (
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-400" /> Uses keyword:
                  <span className="text-slate-600 truncate max-w-[140px] sm:max-w-none">&ldquo;{seoPhrase}&rdquo;</span>
                </span>
                <button onClick={() => generateReply(review.id)} disabled={busyId === review.id}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-[#4285F4] text-white px-4 py-2 rounded-xl text-[11px] font-bold hover:bg-blue-600 transition-all active:scale-95 disabled:opacity-50">
                  {busyId === review.id ? <RefreshCw size={13} className="animate-spin" /> : <Bot size={13} />}
                  {busyId === review.id ? "Writing…" : "AI Reply"}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════ 6. AUTOMATION LOG ═════════════════════════════ */

const TYPE_META = {
  AI_REPLY: { icon: <Bot size={14} />, cls: "bg-violet-50 text-violet-600 border-violet-100" },
  REMINDER: { icon: <Bell size={14} />, cls: "bg-blue-50 text-[#4285F4] border-blue-100" },
  DRY_SPELL: { icon: <ShieldAlert size={14} />, cls: "bg-amber-50 text-amber-600 border-amber-100" },
  FESTIVAL: { icon: <PartyPopper size={14} />, cls: "bg-pink-50 text-pink-600 border-pink-100" },
  SHIELD_ALERT: { icon: <Siren size={14} />, cls: "bg-rose-50 text-rose-500 border-rose-100" },
  DIGEST: { icon: <FileText size={14} />, cls: "bg-slate-100 text-slate-600 border-slate-200" },
};
const STATUS_META = {
  done: { icon: <CheckCircle2 size={11} />, cls: "text-emerald-600", label: "done" },
  queued: { icon: <Clock size={11} />, cls: "text-amber-600", label: "queued" },
  skipped: { icon: <MinusCircle size={11} />, cls: "text-slate-400", label: "skipped" },
};

function AutomationLog({ initialEvents, onRefresh }) {
  const [events, setEvents] = useState(initialEvents);
  const [running, setRunning] = useState(false);
  const [summary, setSummary] = useState(null);

  useEffect(() => { setEvents(initialEvents); }, [initialEvents]);

  const runEngine = async () => {
    setRunning(true); setSummary(null);
    try {
      const res = await fetch("/api/automation/run", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setEvents(data.events);
        setSummary(data.replied > 0
          ? `Engine replied to ${data.replied} review${data.replied === 1 ? "" : "s"} · ${data.actions} rules applied`
          : `${data.actions} rules applied — nothing needed a reply`);
        setTimeout(() => setSummary(null), 5000);
        await onRefresh();
      }
    } finally { setRunning(false); }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 group">
            <div className="group-hover:scale-110 transition-transform duration-300"><History size={19} /></div>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 tracking-tight text-sm">Automation Activity</h3>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">Everything the engine did for you</p>
          </div>
        </div>
        <button onClick={runEngine} disabled={running}
          className="shrink-0 inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-2xl text-xs font-bold hover:bg-black transition-all active:scale-95 disabled:opacity-50">
          {running ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}{running ? "Running…" : "Run Engine"}
        </button>
      </div>

      {summary && (
        <div className="mb-3 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-2 animate-fade-up">
          <CheckCircle2 size={13} /> {summary}
        </div>
      )}

      {events.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Bot size={20} className="text-slate-300" /></div>
          <p className="text-xs font-bold text-slate-600">No activity yet</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">Hit <span className="font-bold text-slate-600">Run Engine</span> to see automation work.</p>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-slate-100" />
          <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
            {events.map((e, i) => {
              const meta = TYPE_META[e.type] || TYPE_META.DIGEST;
              const st = STATUS_META[e.status] || STATUS_META.done;
              return (
                <div key={e.id ?? i} className="relative flex items-start gap-3 py-2.5 animate-fade-up" style={{ animationDelay: `${Math.min(i * 40, 300)}ms` }}>
                  <div className={`relative z-10 w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 bg-white ${meta.cls}`}>{meta.icon}</div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold tracking-tight text-slate-900">{e.title}</span>
                      <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${st.cls}`}>{st.icon} {st.label}</span>
                    </div>
                    {e.detail && <p className="text-[11px] font-medium text-slate-400 leading-snug mt-0.5">{e.detail}</p>}
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 shrink-0 pt-1">{timeAgo(e.createdAt)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════ 7. PRIVATE FEEDBACK VAULT ════════════════════════ */

function PrivateFeedbackPanel({ initialFeedback, locationsById }) {
  const [items, setItems] = useState(initialFeedback);
  const [busyId, setBusyId] = useState(null);
  useEffect(() => { setItems(initialFeedback); }, [initialFeedback]);

  const openCount = items.filter((f) => !f.resolved).length;

  const toggle = async (item) => {
    setBusyId(item.id);
    const next = !item.resolved;
    try {
      const res = await fetch("/api/feedback/resolve", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, resolved: next }),
      });
      if (!res.ok) throw new Error();
      setItems((prev) => prev.map((f) => (f.id === item.id ? { ...f, resolved: next } : f)));
    } catch {} finally { setBusyId(null); }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center shrink-0 group">
          <div className="group-hover:scale-110 transition-transform duration-300"><ShieldCheck size={20} /></div>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 tracking-tight text-sm flex items-center gap-2">
            Private Feedback Vault
            {openCount > 0 && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md">{openCount} open</span>
            )}
          </h3>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">1–3★ complaints intercepted before Google</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Inbox size={20} className="text-slate-300" /></div>
          <p className="text-xs font-bold text-slate-600">No private complaints 🛡️</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">Your shield is up and nothing slipped through.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((f) => (
            <div key={f.id} className={`border rounded-2xl p-4 transition-all duration-300 animate-fade-up ${f.resolved ? "border-slate-100 bg-slate-50/50 opacity-70" : "border-rose-100 bg-rose-50/40"}`}>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${f.resolved ? "bg-slate-200 text-slate-500" : "bg-rose-100 text-rose-500"}`}>
                  {f.resolved ? <CheckCircle2 size={15} /> : <MessageCircleWarning size={15} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Stars rating={f.rating} size={11} />
                    <span className="text-[10px] font-bold text-slate-400">{timeAgo(f.createdAt)}</span>
                    <span className="text-[10px] font-semibold text-slate-400 truncate">· {locationsById[f.locationId] || "Branch"}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed mt-1.5">{f.feedback}</p>
                  {f.customerPhone && (
                    <a href={`https://wa.me/${f.customerPhone.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-colors active:scale-95">
                      <Phone size={11} /> {f.customerPhone}
                    </a>
                  )}
                </div>
                <button onClick={() => toggle(f)} disabled={busyId === f.id}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold transition-all active:scale-95 disabled:opacity-50 ${f.resolved ? "bg-white border border-slate-200 text-slate-500" : "bg-slate-900 text-white hover:bg-black"}`}>
                  {f.resolved ? <><RotateCcw size={12} /> Reopen</> : <><CheckCircle2 size={12} /> Resolve</>}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═════════════════════════════ 8. GROWTH ENGINE ═══════════════════════════ */

function GrowthPanel({ customers, insights, reviewLink, shopName }) {
  const [sent, setSent] = useState([]);
  const msg = (name) => encodeURIComponent(
    `Hi ${name.split(" ")[0]}! 🙏 Thanks for visiting ${shopName}. If you enjoyed your visit, would you mind leaving us a quick Google review? It takes 10 seconds and means the world to our small team:\n\n${reviewLink}`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 group">
            <div className="group-hover:scale-110 transition-transform duration-300"><MessageCircle size={20} /></div>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 tracking-tight text-sm">WhatsApp Requests</h3>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">One tap sends a personalised review invite</p>
          </div>
        </div>
        {customers.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Users size={20} className="text-slate-300" /></div>
            <p className="text-xs font-bold text-slate-600">No customers captured yet</p>
            <p className="text-[11px] font-medium text-slate-400 mt-1">Numbers collected at the gateway appear here.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {customers.map((c) => {
              const isSent = sent.includes(c.id);
              const tags = Array.isArray(c.tags) ? c.tags : [];
              return (
                <div key={c.id} className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 bg-slate-50/60">
                  <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[11px] font-extrabold text-slate-600 shrink-0">
                    {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-slate-900 truncate">{c.name}</span>
                      {tags.map((t) => (
                        <span key={t} className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${t === "VIP" ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-rose-50 text-rose-500 border border-rose-100"}`}>{t}</span>
                      ))}
                    </div>
                    <div className="text-[10px] font-medium text-slate-400 truncate">{c.whatsappNumber} · {c.source} · {timeAgo(c.lastActive)}</div>
                  </div>
                  <a href={`https://wa.me/${c.whatsappNumber.replace(/[^\d]/g, "")}?text=${msg(c.name)}`} target="_blank" rel="noreferrer"
                    onClick={() => setSent((p) => [...p, c.id])}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-extrabold transition-all active:scale-95 ${isSent ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "bg-emerald-500 text-white hover:bg-emerald-600"}`}>
                    {isSent ? <><CheckCircle2 size={12} /> Sent</> : <><Send size={12} /> Ask</>}
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-violet-50 border border-violet-100 text-violet-600 flex items-center justify-center shrink-0 group">
            <div className="group-hover:scale-110 transition-transform duration-300"><TrendingUp size={20} /></div>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 tracking-tight text-sm">What Drives Your Reviews</h3>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">Learned from what customers actually tap</p>
          </div>
        </div>

        <div className="mb-5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-2"><MapPin size={11} /> Best performing standees</span>
          {insights.placements.length === 0 ? (
            <p className="text-[11px] font-medium text-slate-400">Add a placement tag in the Standee Studio to start tracking.</p>
          ) : (
            <div className="space-y-2">
              {insights.placements.map((p, i) => (
                <div key={p.tag}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-extrabold text-slate-700 flex items-center gap-1.5">{i === 0 && <span className="text-amber-500">🏆</span>}{p.tag}</span>
                    <span className="text-[10px] font-bold text-slate-400">{p.count} scans</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#4285F4] to-indigo-500 animate-grow-bar"
                      style={{ width: `${Math.max((p.count / insights.placements[0].count) * 100, 6)}%`, animationDelay: `${i * 100}ms` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-2"><Tag size={11} /> Most-loved about you</span>
          {insights.chips.length === 0 ? (
            <p className="text-[11px] font-medium text-slate-400">No tags captured yet.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {insights.chips.map((c, i) => (
                <span key={c.tag} className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg border ${i === 0 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-600 border-slate-200"}`}>
                  {i === 0 && <Sparkles size={10} className="inline mr-1 -mt-0.5" />}{c.tag} <span className="opacity-50">×{c.count}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {insights.chips.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100 bg-slate-50/60 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 px-5 sm:px-6 py-4 rounded-b-3xl">
            <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
              <span className="font-extrabold text-slate-800">AI tip:</span> customers mention{" "}
              <span className="font-bold text-emerald-600">{insights.chips[0].tag.toLowerCase()}</span> most — lead with it in your marketing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════ 9. STATIC SECTIONS ═══════════════════════════ */

function BioLinkBanner() {
  return (
    <div className="bg-gradient-to-br from-[#4285F4] via-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden group hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300">
      <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400 opacity-20 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 border border-white/20">
            <Share2 size={12} /> New Feature
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">Smart Bio-Link</h2>
          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-md font-medium">
            Turn your social media bio into a review generation machine. Showcase ratings and collect reviews with one beautiful mobile link.
          </p>
        </div>
        <Link href="/dashboard/websitecard"
          className="shrink-0 inline-flex items-center justify-center gap-2 bg-white text-[#4285F4] px-6 py-3.5 rounded-2xl font-bold text-sm hover:scale-105 hover:shadow-xl transition-all active:scale-95">
          <Smartphone size={18} /> Configure Link
        </Link>
      </div>
    </div>
  );
}

function LocationCard({ loc }) {
  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="flex items-start gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
          <MapPin size={18} className="text-[#4285F4]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-900 tracking-tight text-sm truncate">{loc.name}</h3>
          <p className="text-[11px] font-medium text-slate-400 truncate mt-0.5">
            {loc.googleReviewLink ? "Google Link Connected" : "No link connected"}
          </p>
        </div>
      </div>
      <div className="flex gap-1.5">
        <Link href={`/dashboard/reviews/qr-manager?location=${loc.id}`}
          className="flex-1 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#4285F4] hover:border-[#4285F4] hover:text-white transition-all active:scale-95 flex items-center justify-center gap-1.5">
          <QrCode size={14} /> Get QR
        </Link>
        <Link href={`/review/${loc.id}`} target="_blank"
          className="py-2.5 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-1.5">
          Test <ExternalLink size={14} />
        </Link>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, status, href }) {
  const inner = (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col group">
      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shrink-0">{icon}</div>
      <h3 className="font-bold text-slate-900 tracking-tight text-sm mb-1.5">{title}</h3>
      <p className="text-xs text-slate-500 mb-4 leading-relaxed font-medium flex-1">{description}</p>
      {status && (
        <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg w-fit mt-auto border border-emerald-100">
          <ShieldCheck size={12} /> {status}
        </div>
      )}
    </div>
  );
  const cls = "min-w-[260px] sm:min-w-0 w-full shrink-0 snap-center h-full";
  return href
    ? <Link href={href} className={`block active:scale-[0.98] transition-transform ${cls}`}>{inner}</Link>
    : <div className={cls}>{inner}</div>;
}

/* ══════════════════════════════ 10. SKELETON ══════════════════════════════ */

function Skeleton() {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-0 space-y-6 animate-pulse font-['Poppins',sans-serif]">
      <div className="h-12 bg-white rounded-2xl border border-slate-200" />
      <div className="h-64 bg-white rounded-3xl border border-slate-200" />
      <div className="h-36 bg-slate-200/70 rounded-3xl" />
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 h-60 bg-white rounded-3xl border border-slate-200" />
        <div className="xl:col-span-5 h-60 bg-white rounded-3xl border border-slate-200" />
      </div>
      <div className="h-80 bg-white rounded-3xl border border-slate-200" />
    </div>
  );
}

/* ══════════════════════════════ 11. THE PAGE ══════════════════════════════ */

export default function ReviewsDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch("/api/dashboard", { cache: "no-store" });

      if (res.status === 401) { window.location.href = "/login"; return; }

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          res.status === 404
            ? "MISSING_ROUTE"
            : `Server returned ${res.status} (${contentType || "unknown type"}) instead of JSON.`
        );
      }

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
      setData(json);
    } catch (e) {
      setError(e.message === "Failed to fetch" ? "Can't reach the server — is it running?" : e.message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  if (error) {
    const missingRoute = error === "MISSING_ROUTE";
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-5 py-10 font-['Poppins',sans-serif]">
        <div className="p-7 bg-white rounded-3xl border border-slate-200/60 shadow-sm max-w-lg w-full">
          <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-4">
            <AlertTriangle size={26} className="text-rose-500" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-1.5">
            {missingRoute ? "Missing API route" : "Couldn't load dashboard"}
          </h2>

          {missingRoute ? (
            <>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                This page loads its data from <span className="font-bold text-slate-700">/api/dashboard</span>, which
                returned a 404. Create this file and reload:
              </p>
              <pre className="mt-3 bg-slate-900 text-slate-100 text-[11px] font-mono px-4 py-3 rounded-xl overflow-x-auto">
src/app/api/dashboard/route.js
              </pre>
              <p className="text-[11px] text-slate-400 font-medium mt-3 leading-relaxed">
                It&apos;s the only file this dashboard needs besides itself — it returns the business, locations,
                QR codes, reviews, funnel, insights and AI digest in one JSON payload.
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-500 font-medium leading-relaxed">{error}</p>
          )}

          <button onClick={load} className="mt-5 inline-flex items-center gap-2 bg-[#4285F4] text-white px-5 py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform hover:bg-blue-600">
            <RefreshCw size={15} /> Try again
          </button>
        </div>
      </div>
    );
  }

  if (!data) return <Skeleton />;

  if (!data.business) {
    return (
      <div className="h-[60vh] flex items-center justify-center px-5 font-['Poppins',sans-serif]">
        <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-sm w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5"><Settings size={32} className="text-[#4285F4]" /></div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-2">Setup Required</h2>
          <p className="text-sm text-slate-500 mb-6 font-medium">Please complete your business setup first to unlock reviews.</p>
          <Link href="/dashboard/settings" className="w-full flex items-center justify-center gap-2 bg-[#4285F4] text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-95">
            Go to Settings <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const { business, locations, locationsById, qrLocations, reviews, feedback, funnel, insights, crm, events, digest, keywords } = data;
  const shopName = business.businessName || "Our Business";
  const seoPhrase = keywords[0] || "local business";
  const pendingCount = reviews.filter((r) => r.status === "pending").length;

  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-0 space-y-6 lg:space-y-8 animate-in fade-in duration-500 font-['Poppins',sans-serif]">

      {/* Toast */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[110] bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl animate-in slide-in-from-top-4 flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-400" /> {toast}
        </div>
      )}

      {/* MOBILE HEADER */}
      <div className="md:hidden sticky top-0 bg-[#f8fafc]/80 backdrop-blur-xl z-40 pb-3 pt-3 mb-4 -mx-5 px-5 border-b border-slate-200/50">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Command Center</h1>
        <p className="text-xs font-medium text-slate-500 mt-0.5">Manage your reputation across platforms</p>
      </div>

      <CommandPalette locations={locations} pendingCount={pendingCount} onRefresh={load} />

      <AiInsights digest={digest} onRefresh={load} />

      <BioLinkBanner />

      {/* QR + funnel */}
      {qrLocations.length > 0 && (
        <Section icon={<QrCode size={18} />} iconBg="bg-slate-900 text-white" title="Tap-to-Review QR">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div className="xl:col-span-7"><QrSwitcher locations={qrLocations} standTagline={business.standTagline} /></div>
            <div className="xl:col-span-5"><ScanFunnel funnel={funnel} /></div>
          </div>
        </Section>
      )}

      {/* Locations */}
      <Section
        icon={<MapPin size={18} />} iconBg="bg-blue-100 text-[#4285F4]"
        title="Active Branches" count={locations.length}
        action={
          <Link href="/dashboard/settings" className="text-xs font-bold text-[#4285F4] hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors active:scale-95">
            Manage <ChevronRight size={14} />
          </Link>
        }
      >
        {locations.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200/80 rounded-3xl p-10 text-center hover:bg-slate-50 transition-colors">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><MapPin size={28} className="text-slate-400" /></div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No Locations Yet</h3>
            <p className="text-sm text-slate-500 mb-6 font-medium max-w-xs mx-auto">Add your first branch to start collecting reviews.</p>
            <Link href="/dashboard/settings" className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-all active:scale-95">
              Add Location <ChevronRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {locations.map((loc) => (
              <div key={loc.id} className="min-w-[260px] sm:min-w-0 w-full shrink-0 snap-center h-full">
                <LocationCard loc={loc} />
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* Autopilot */}
      <Section icon={<Bot size={18} />} iconBg="bg-violet-100 text-violet-600" title="Reputation Autopilot">
        <div className="space-y-4">
          <AutomationCenter settings={business.settings} keywords={keywords} shopName={shopName} />
          <ReviewInbox initialReviews={reviews} seoPhrase={seoPhrase} locationsById={locationsById} onToast={showToast} />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
            <AutomationLog initialEvents={events} onRefresh={load} />
            <PrivateFeedbackPanel initialFeedback={feedback} locationsById={locationsById} />
          </div>
        </div>
      </Section>

      {/* Growth */}
      <Section icon={<TrendingUp size={18} />} iconBg="bg-emerald-100 text-emerald-600" title="Growth Engine">
        <GrowthPanel customers={crm} insights={insights} reviewLink={qrLocations[0]?.reviewUrl || data.baseUrl} shopName={shopName} />
      </Section>

      {/* Modules */}
      <Section icon={<Zap size={18} />} iconBg="bg-amber-100 text-amber-500" title="Power-Ups">
        <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <FeatureCard icon={<QrCode size={24} className="text-[#4285F4]" />} title="QR & NFC Tags"
            description="Print-ready standees and tap-to-review tags for your front desk." status="Active"
            href={locations.length > 0 ? `/dashboard/reviews/qr-manager?location=${locations[0].id}` : "/dashboard/reviews/qr-manager"} />
          <FeatureCard icon={<Sparkles size={24} className="text-amber-500" />} title="AI Review Writer"
            description="Writes the customer's review from the tags they tap." status="Live" />
          <FeatureCard icon={<ShieldCheck size={24} className="text-rose-500" />} title="Reputation Shield"
            description="Intercepts 1–3★ feedback privately before it hits Google." status="Active" />
          <FeatureCard icon={<MessageCircle size={24} className="text-emerald-500" />} title="WhatsApp Hub"
            description="Send automated review requests directly via WhatsApp." status="Active" />
        </div>
      </Section>

      <div className="pb-12" />
    </div>
  );
}