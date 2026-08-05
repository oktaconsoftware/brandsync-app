// import { db } from "@/db";
// import { businesses, reviewSignals } from "@/db/schema";
// import { eq, desc, sql } from "drizzle-orm";
// import { auth } from "@/auth";
// import ReviewsClientPage from "./ReviewsClientPage";

// export const dynamic = 'force-dynamic';

// export default async function Page() {
//   const session = await auth();
//   if (!session?.user?.id) return null;

//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!business) return null;

//   // 1. Fetch individual logs
//   const signals = await db
//     .select()
//     .from(reviewSignals)
//     .where(eq(reviewSignals.businessId, business.id))
//     .orderBy(desc(reviewSignals.createdAt));

//   // 2. Fetch Daily Aggregates for the Sparkline
//   const dailyStats = await db.execute(sql`
//     SELECT 
//       TO_CHAR(created_at, 'Dy') as day,
//       COUNT(*) as count
//     FROM review_signals 
//     WHERE business_id = ${business.id} 
//     AND created_at >= CURRENT_DATE - INTERVAL '7 days'
//     GROUP BY TO_CHAR(created_at, 'Dy'), DATE(created_at)
//     ORDER BY DATE(created_at) ASC
//   `);

//   // 3. Overall Summary
//   const summaryRes = await db.execute(sql`
//     SELECT 
//       COUNT(*) as total,
//       COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) as converted,
//       AVG(star_rating) as avg_vibe
//     FROM review_signals WHERE business_id = ${business.id}
//   `);

//   return (
//     <main className="min-h-screen bg-white">
//       <ReviewsClientPage 
//         signals={signals} 
//         business={business} 
//         summary={summaryRes.rows[0]} 
//         chartRows={dailyStats.rows}
//       />
//     </main>
//   );
// }


// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, shieldedFeedback, businesses } from "@/db/schema";
// import { eq, desc, inArray } from "drizzle-orm";
// import { auth } from "@/auth";
// import { 
//   ShieldCheck, MapPin, Star, PlusCircle, ExternalLink, 
//   Bot, MessageCircle, BarChart3, Smartphone, Zap, Sparkles, QrCode , CheckCircle2 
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

//   // 3. Fetch shielded feedback for these locations
//   const locationIds = businessLocations.map((l) => l.id);
  
//   let privateFeedback = [];
//   if (locationIds.length > 0) {
//     privateFeedback = await db
//       .select()
//       .from(shieldedFeedback)
//       .where(inArray(shieldedFeedback.locationId, locationIds))
//       .orderBy(desc(shieldedFeedback.createdAt))
//       .limit(10);
//   }

//   // Server Action to add a location quickly
//   async function addLocation(formData) {
//     "use server";
//     const name = formData.get("name");
//     const googleReviewLink = formData.get("googleReviewLink");

//     if (!name) return;

//     const sessionCheck = await auth();
//     if (!sessionCheck?.user?.id) return;

//     const [currentBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, sessionCheck.user.id))
//       .limit(1);

//     if (!currentBusiness) return;

//     await db.insert(locations).values({
//       businessId: currentBusiness.id,
//       name,
//       googleReviewLink: googleReviewLink || currentBusiness.googleReviewUrl || "",
//     });

//     revalidatePath("/dashboard/reviews");
//   }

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

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* LEFT COLUMN: Locations */}
//         <div className="lg:col-span-2 space-y-8">
//           <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//               <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
//                 <MapPin className="text-[#3956BC]" size={20} /> Active Locations ({businessLocations.length})
//               </h2>
//             </div>

//             {businessLocations.length === 0 ? (
//               <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center">
//                 <p className="text-sm font-semibold text-slate-700 mb-2">No locations configured yet.</p>
//                 <form action={addLocation} className="max-w-md mx-auto flex flex-col gap-3 mt-4">
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="e.g., Main Branch / Store #1"
//                     required
//                     className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//                   />
//                   <input
//                     type="url"
//                     name="googleReviewLink"
//                     placeholder="Google Review URL (https://g.page/...)"
//                     className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//                   />
//                   <button
//                     type="submit"
//                     className="w-full px-5 py-2.5 bg-[#3956BC] text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
//                   >
//                     <PlusCircle size={16} /> Add Location
//                   </button>
//                 </form>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 <form action={addLocation} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3 items-center">
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Branch Name"
//                     required
//                     className="w-full sm:flex-1 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//                   />
//                   <input
//                     type="url"
//                     name="googleReviewLink"
//                     placeholder="Google Review URL"
//                     className="w-full sm:flex-1 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//                   />
//                   <button
//                     type="submit"
//                     className="w-full sm:w-auto px-4 py-2 bg-[#3956BC] text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shrink-0"
//                   >
//                     <PlusCircle size={16} /> Add
//                   </button>
//                 </form>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   {businessLocations.map((loc) => (
//                     <div key={loc.id} className="p-5 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col justify-between">
//                       <div>
//                         <h3 className="font-bold text-slate-900 text-base">{loc.name}</h3>
//                         <p className="text-xs text-slate-400 mt-1 truncate">{loc.googleReviewLink || "No link provided"}</p>
//                       </div>

//                       <div className="mt-6 flex gap-2">
//                         <Link 
//                           href={`/dashboard/qr-manager?location=${loc.id}`}
//                           className="flex-1 text-center py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
//                         >
//                           QR Codes
//                         </Link>
//                         <Link 
//                           href={`/review/${loc.id}`}
//                           target="_blank"
//                           className="py-2.5 px-3 bg-[#3956BC] text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
//                         >
//                           Gateway <ExternalLink size={12} />
//                         </Link>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

        

//         {/* RIGHT COLUMN: Shielded Feedback */}
//         <div className="lg:col-span-1">
//           <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm h-full">
//             <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
//               <ShieldCheck className="text-emerald-500" size={20} /> Private Feedback
//             </h2>
            
//             <div className="space-y-4">
//               {privateFeedback.length === 0 ? (
//                 <div className="p-6 bg-slate-50 rounded-xl text-center">
//                   <p className="text-sm font-semibold text-slate-700">No negative feedback caught recently.</p>
//                 </div>
//               ) : (
//                 privateFeedback.map((feedback) => (
//                   <div key={feedback.id} className="p-4 border border-red-100 bg-red-50/50 rounded-xl">
//                     <div className="flex justify-between items-start mb-2">
//                       <div className="flex gap-1">
//                         {[...Array(feedback.rating)].map((_, i) => (
//                           <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
//                         ))}
//                       </div>
//                       <span className="text-xs text-slate-400 font-medium">
//                         {new Date(feedback.createdAt).toLocaleDateString()}
//                       </span>
//                     </div>
//                     <p className="text-sm text-slate-700 font-medium">"{feedback.feedback}"</p>
//                     {feedback.customerPhone && (
//                       <p className="text-xs font-bold text-[#3956BC] mt-3 flex items-center gap-1">
//                         <Smartphone size={14}/> {feedback.customerPhone}
//                       </p>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//  {/* 🚀 INJECT THE NEW AI REPLY SECTION HERE */}
//       <div className="mt-8">
//         <RecentReviewsManager 
//           shopName={userBusiness.businessName || "Our Business"} 
//           locationUrl={businessLocations[0]?.googleReviewLink || ""}
//         />
//       </div>

//       {/* BOTTOM SECTION: Full Platform Feature Grid */}
//       <div className="mt-8 pt-8 border-t border-slate-200">
//         <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
//           <Zap className="text-[#3956BC]" size={24} /> Platform Modules
//         </h2>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
//           {/* Feature 1: QR & NFC */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
//               <QrCode size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">QR & NFC Review System</h3>
//             <p className="text-xs text-slate-500">Tap-to-review tags and standees for instant in-store reviews.</p>
//             <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active</div>
//           </div>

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

//           {/* Feature 4: Multi-Location */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
//               <MapPin size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">Multi-Location Management</h3>
//             <p className="text-xs text-slate-500">Manage all branches, links, and locations from one single dashboard.</p>
//             <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Configured</div>
//           </div>

//           {/* Feature 5: AI Replies */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
//               <Bot size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">AI Review Reply Generator</h3>
//             <p className="text-xs text-slate-500">Draft professional, SEO-optimized responses to customer reviews.</p>
//             <button className="mt-4 text-xs font-bold text-[#3956BC] hover:underline">Set Up Automation →</button>
//           </div>

//           {/* Feature 6: WhatsApp */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
//               <MessageCircle size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">Smart WhatsApp Requests</h3>
//             <p className="text-xs text-slate-500">Send automated review invitations directly via WhatsApp API.</p>
//             <button className="mt-4 text-xs font-bold text-[#3956BC] hover:underline">Connect WhatsApp →</button>
//           </div>

//           {/* Feature 7: Analytics */}
//           <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
//             <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
//               <BarChart3 size={20} />
//             </div>
//             <h3 className="font-bold text-slate-900 text-sm mb-1">Review Analytics</h3>
//             <p className="text-xs text-slate-500">Track scan conversions, rating trends, and overall metrics.</p>
//             <button className="mt-4 text-xs font-bold text-[#3956BC] hover:underline">View Dashboard →</button>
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
  MapPin, Star, PlusCircle, ExternalLink, 
  Bot, MessageCircle, BarChart3, Zap, Sparkles, QrCode, ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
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
    return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
  }

  // 2. Fetch locations belonging ONLY to this business
  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id));

  // Server Action to add a location quickly
  async function addLocation(formData) {
    "use server";
    const name = formData.get("name");
    const googleReviewLink = formData.get("googleReviewLink");

    if (!name) return;

    const sessionCheck = await auth();
    if (!sessionCheck?.user?.id) return;

    const [currentBusiness] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, sessionCheck.user.id))
      .limit(1);

    if (!currentBusiness) return;

    await db.insert(locations).values({
      businessId: currentBusiness.id,
      name,
      googleReviewLink: googleReviewLink || currentBusiness.googleReviewUrl || "",
    });

    revalidatePath("/dashboard/reviews");
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto font-['Poppins',sans-serif]">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3956BC]/10 text-[#3956BC] rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <Star size={14} className="fill-[#3956BC]" /> Complete Review Platform
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Review Management</h1>
        <p className="text-sm text-slate-500 mt-1">Manage locations, QR codes, and automate your reputation growth.</p>
      </div>

      {/* FULL WIDTH: Locations */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="text-[#3956BC]" size={20} /> Active Locations ({businessLocations.length})
          </h2>
        </div>

        {businessLocations.length === 0 ? (
          <div className="p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-center">
            <p className="text-sm font-semibold text-slate-700 mb-2">No locations configured yet.</p>
            <form action={addLocation} className="max-w-md mx-auto flex flex-col gap-3 mt-4">
              <input
                type="text"
                name="name"
                placeholder="e.g., Main Branch / Store #1"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
              />
              <input
                type="url"
                name="googleReviewLink"
                placeholder="Google Review URL (https://g.page/...)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
              />
              <button
                type="submit"
                className="w-full px-5 py-2.5 bg-[#3956BC] text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <PlusCircle size={16} /> Add Location
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <form action={addLocation} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-3 items-center">
              <input
                type="text"
                name="name"
                placeholder="Branch Name"
                required
                className="w-full sm:flex-1 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
              />
              <input
                type="url"
                name="googleReviewLink"
                placeholder="Google Review URL"
                className="w-full sm:flex-1 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 bg-[#3956BC] text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 shrink-0"
              >
                <PlusCircle size={16} /> Add Location
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {businessLocations.map((loc) => (
                <div key={loc.id} className="p-5 border border-slate-100 bg-slate-50 rounded-2xl flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{loc.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 truncate">{loc.googleReviewLink || "No link provided"}</p>
                  </div>

                  <div className="mt-6 flex gap-2">
                    <Link 
                      href={`/dashboard/qr-manager?location=${loc.id}`}
                      className="flex-1 text-center py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-[#3956BC] hover:text-white hover:border-[#3956BC] transition-colors shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <QrCode size={14} /> Get QR Code
                    </Link>
                    <Link 
                      href={`/review/${loc.id}`}
                      target="_blank"
                      className="py-2.5 px-3 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      Test <ExternalLink size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SEO AI REPLY SECTION */}
      <div>
        <RecentReviewsManager 
          shopName={userBusiness.businessName || "Our Business"} 
          autoKeywords={userBusiness.autoKeywords} 
        />
      </div>

      {/* BOTTOM SECTION: Full Platform Feature Grid */}
      <div className="pt-8 border-t border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Zap className="text-[#3956BC]" size={24} /> Platform Modules
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Feature 1: QR & NFC - NOW CLICKABLE */}
          <Link 
            href={businessLocations.length > 0 ? `/dashboard/qr-manager?location=${businessLocations[0].id}` : "#"} 
            className="block p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC] hover:shadow-md transition-all group cursor-pointer relative"
          >
            <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
              <QrCode size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-[#3956BC] transition-colors">QR & NFC Review System</h3>
            <p className="text-xs text-slate-500">Tap-to-review tags and standees for instant in-store reviews.</p>
            <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active Module</div>
            <div className="absolute top-5 right-5 text-slate-300 group-hover:text-[#3956BC] transition-colors">
              <ExternalLink size={16} />
            </div>
          </Link>

          {/* Feature 2: AI Writer */}
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
            <div className="w-10 h-10 bg-blue-50 text-[#3956BC] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
              <Sparkles size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1">AI Review Writer</h3>
            <p className="text-xs text-slate-500">Empowers customers with instant AI-generated 5-star review drafts.</p>
            <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Live on Gateway</div>
          </div>

          {/* Feature 3: Reputation Management */}
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
            <div className="w-10 h-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Reputation Management</h3>
            <p className="text-xs text-slate-500">Intercepts negative feedback privately before it hits Google.</p>
            <div className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1"><ShieldCheck size={14}/> Active Shield</div>
          </div>

          {/* Feature 4: WhatsApp */}
          <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#3956BC]/50 transition-colors group">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
              <MessageCircle size={20} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Smart WhatsApp Requests</h3>
            <p className="text-xs text-slate-500">Send automated review invitations directly via WhatsApp API.</p>
            <button className="mt-4 text-xs font-bold text-[#3956BC] hover:underline">Connect WhatsApp →</button>
          </div>

        </div>
      </div>

    </div>
  );
}