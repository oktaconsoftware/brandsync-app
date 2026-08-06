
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
//         <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3956BC]/10 text-[#3956BC] rounded-full text-xs font-bold uppercase tracking-wider mb-3">
//           <Star size={14} className="fill-[#3956BC]" /> Complete Review Platform
//         </div>
//         <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Review Management</h1>
//         <p className="text-sm text-slate-500 mt-1">Manage locations, QR codes, and automate your reputation growth.</p>
//       </div>

//       {/* FULL WIDTH: Locations */}
//       <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
//             <MapPin className="text-[#3956BC]" size={20} /> Active Locations ({businessLocations.length})
//           </h2>
//         </div>

//         {businessLocations.length === 0 ? (
//           <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center">
//             <p className="text-sm font-semibold text-slate-700 mb-2">No locations configured yet.</p>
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
//                 className="w-full px-5 py-2.5 bg-[#3956BC] text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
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
//                 className="w-full sm:w-auto px-4 py-2 bg-[#3956BC] text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shrink-0"
//               >
//                 <PlusCircle size={16} /> Add Location
//               </button>
//             </form>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {businessLocations.map((loc) => (
//                 <div key={loc.id} className="p-5 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
//                   <div>
//                     <h3 className="font-bold text-slate-900 text-base">{loc.name}</h3>
//                     <p className="text-xs text-slate-400 mt-1 truncate">{loc.googleReviewLink || "No link provided"}</p>
//                   </div>

//                   <div className="mt-6 flex gap-2">
//                     <Link 
//                       href={`/dashboard/reviews/qr-manager?location=${loc.id}`}
//                       className="flex-1 text-center py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-[#3956BC] hover:text-white hover:border-[#3956BC] transition-colors shadow-sm flex items-center justify-center gap-1.5"
//                     >
//                       <QrCode size={14} /> Get QR Code
//                     </Link>
//                     <Link 
//                       href={`/review/${loc.id}`}
//                       target="_blank"
//                       className="py-2.5 px-3 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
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
//         <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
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
//             <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-[#3956BC] transition-colors">QR & NFC Review System</h3>
//             <p className="text-xs text-slate-500">Tap-to-review tags and standees for instant in-store reviews.</p>
//             <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active Module</div>
//             <div className="absolute top-5 right-5 text-slate-300 group-hover:text-[#3956BC] transition-colors">
//               <ExternalLink size={16} />
//             </div>
//           </Link>

//           {/* Feature 2: AI Writer */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-blue-50 text-[#3956BC] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
//               <Sparkles size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">AI Review Writer</h3>
//             <p className="text-xs text-slate-500">Empowers customers with instant AI-generated 5-star review drafts.</p>
//             <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Live on Gateway</div>
//           </div>

//           {/* Feature 3: Reputation Management */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
//               <ShieldCheck size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">Reputation Management</h3>
//             <p className="text-xs text-slate-500">Intercepts negative feedback privately before it hits Google.</p>
//             <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active Shield</div>
//           </div>

//           {/* Feature 4: WhatsApp */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
//               <MessageCircle size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">Smart WhatsApp Requests</h3>
//             <p className="text-xs text-slate-500">Send automated review invitations directly via WhatsApp API.</p>
//             <button className="mt-4 text-xs font-bold text-[#3956BC] hover:underline">Connect WhatsApp →</button>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// }
export const dynamic = "force-dynamic";

import { db } from "@/db";
import { locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { 
  MapPin, Star, ExternalLink, 
  MessageCircle, Zap, Sparkles, QrCode, ShieldCheck, Settings, Share2, Smartphone
} from "lucide-react";
import Link from "next/link";
import RecentReviewsManager from "./RecentReviewsManager";

export default async function ReviewsDashboard() {
  const session = await auth();
  if (!session?.user?.id) return null;

  // 1. Get the current user's business
  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return <div className="p-8 text-slate-500 font-medium">Please complete your business setup first.</div>;
  }

  // 2. Fetch locations belonging ONLY to this business
  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id));

  // 3. Get the first location name to pass to the Reviews Manager
  const activeLocationName = businessLocations.length > 0 ? businessLocations[0].name : null;

  return (
    <div className="space-y-8 md:space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto font-['Poppins',sans-serif]">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#4285F4] rounded-full text-xs font-semibold uppercase tracking-wider mb-2 md:mb-3">
          <Star size={14} className="fill-[#4285F4]" /> Complete Review Platform
        </div>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-900">Review Management</h1>
        <p className="text-sm md:text-base text-slate-500 mt-1">Manage locations, QR codes, and automate your reputation growth.</p>
      </div>

      {/* NEW: BIO-LINK BANNER (AT THE TOP) */}
      <div className="bg-gradient-to-r from-[#4285F4] to-indigo-600 rounded-2xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest mb-1 shadow-sm border border-white/20">
            <Share2 size={12} /> New Feature
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">Your Smart Review Bio-Link</h2>
          <p className="text-sm md:text-base text-blue-100 max-w-xl font-medium leading-relaxed">
            Turn your Instagram and WhatsApp bio into a review generation machine. Showcase your 5-star ratings and collect reviews with one beautiful mobile link.
          </p>
        </div>
        
        <Link 
          href="/dashboard/reviews/bio-link"
          className="relative z-10 bg-white text-[#4285F4] px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-50 hover:scale-[1.02] active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2 shrink-0 w-full md:w-auto"
        >
          <Smartphone size={18} /> Configure Bio-Link
        </Link>
      </div>

      {/* FULL WIDTH: Locations List (No Forms) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm space-y-5 md:space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-lg md:text-xl font-semibold text-slate-900 flex items-center gap-2">
            <MapPin className="text-[#4285F4]" size={20} /> Active Branches ({businessLocations.length})
          </h2>
          <Link 
            href="/dashboard/settings" 
            className="text-xs md:text-sm font-semibold text-[#4285F4] bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Settings size={14} /> Manage in Settings
          </Link>
        </div>

        {businessLocations.length === 0 ? (
          <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center flex flex-col items-center justify-center">
            <MapPin size={32} className="text-slate-300 mb-3" />
            <p className="text-sm md:text-base font-semibold text-slate-700 mb-2">No locations configured yet.</p>
            <p className="text-xs md:text-sm text-slate-500 mb-5">Add your first branch in the settings to generate QR codes and collect reviews.</p>
            <Link 
              href="/dashboard/settings"
              className="px-5 py-2.5 bg-[#4285F4] text-white text-sm font-semibold rounded-xl hover:bg-blue-600 transition-colors"
            >
              Go to Settings
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {businessLocations.map((loc) => (
              <div key={loc.id} className="p-5 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">{loc.name}</h3>
                  <p className="text-xs md:text-sm text-slate-400 mt-1 truncate">{loc.googleReviewLink || "No link provided"}</p>
                </div>

                <div className="mt-6 flex gap-2">
                  <Link 
                    href={`/dashboard/reviews/qr-manager?location=${loc.id}`}
                    className="flex-1 text-center py-2.5 bg-white border border-slate-200 rounded-xl text-xs md:text-sm font-semibold text-slate-700 hover:bg-[#4285F4] hover:text-white hover:border-[#4285F4] transition-colors shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <QrCode size={16} /> Get QR Code
                  </Link>
                  <Link 
                    href={`/review/${loc.id}`}
                    target="_blank"
                    className="py-2.5 px-3 bg-slate-900 text-white rounded-xl text-xs md:text-sm font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
                  >
                    Test <ExternalLink size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SEO AI REPLY SECTION */}
      <div>
        <RecentReviewsManager 
          shopName={userBusiness.businessName || "Our Business"} 
          autoKeywords={userBusiness.autoKeywords} 
          activeLocationName={activeLocationName}
        />
      </div>

      {/* BOTTOM SECTION: Full Platform Feature Grid */}
      <div className="pt-6 md:pt-8 border-t border-slate-200">
        <h2 className="text-lg md:text-xl font-semibold text-slate-900 mb-5 md:mb-6 flex items-center gap-2">
          <Zap className="text-[#4285F4]" size={22} /> Platform Modules
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Feature 1: QR & NFC */}
          <Link 
            href={businessLocations.length > 0 ? `/dashboard/reviews/qr-manager?location=${businessLocations[0].id}` : "#"} 
            className="block p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4] hover:shadow-md transition-all group cursor-pointer relative"
          >
            <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4285F4] group-hover:text-white transition-colors">
              <QrCode size={20} />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm md:text-base mb-1 group-hover:text-[#4285F4] transition-colors">QR & NFC System</h3>
            <p className="text-xs md:text-sm text-slate-500">Tap-to-review tags and standees for instant in-store reviews.</p>
            <div className="mt-4 text-xs font-semibold text-emerald-600 flex items-center gap-1.5"><ShieldCheck size={14}/> Active Module</div>
            <div className="absolute top-5 right-5 text-slate-300 group-hover:text-[#4285F4] transition-colors">
              <ExternalLink size={16} />
            </div>
          </Link>

          {/* Feature 2: AI Writer */}
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4]/50 transition-colors group">
            <div className="w-10 h-10 bg-blue-50 text-[#4285F4] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4285F4] group-hover:text-white transition-colors">
              <Sparkles size={20} />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm md:text-base mb-1">AI Review Writer</h3>
            <p className="text-xs md:text-sm text-slate-500">Empowers customers with instant AI-generated 5-star review drafts.</p>
            <div className="mt-4 text-xs font-semibold text-emerald-600 flex items-center gap-1.5"><ShieldCheck size={14}/> Live on Gateway</div>
          </div>

          {/* Feature 3: Reputation Management */}
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4]/50 transition-colors group">
            <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm md:text-base mb-1">Reputation Shield</h3>
            <p className="text-xs md:text-sm text-slate-500">Intercepts negative feedback privately before it hits Google.</p>
            <div className="mt-4 text-xs font-semibold text-emerald-600 flex items-center gap-1.5"><ShieldCheck size={14}/> Active Shield</div>
          </div>

          {/* Feature 4: WhatsApp */}
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4285F4]/50 transition-colors group">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
              <MessageCircle size={20} />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm md:text-base mb-1">WhatsApp Requests</h3>
            <p className="text-xs md:text-sm text-slate-500">Send automated review invitations directly via WhatsApp API.</p>
            <button className="mt-4 text-xs font-semibold text-[#4285F4] hover:underline">Connect WhatsApp →</button>
          </div>

        </div>
      </div>

    </div>
  );
}