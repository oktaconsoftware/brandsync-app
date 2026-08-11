// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { businesses, locations, reviewSignals } from "@/db/schema";
// import { eq, desc, and, gte, isNotNull, ne } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import { 
//   Globe, Phone, Mail, MapPin, 
//   Instagram, Facebook, Youtube, MessageCircle, 
//   ShoppingBag, Sparkles, Star, Quote
// } from "lucide-react";

// export default async function PublicDigitalCardPage({ params }) {
//   const { slug } = await params;

//   // 1. Fetch business details by slug
//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.slug, slug))
//     .limit(1);

//   if (!business) {
//     return notFound();
//   }

//   // 2. Fetch locations to get the Location ID for the review button
//   const businessLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, business.id));

//   const primaryLocation = businessLocations[0];
//   const reviewGatewayUrl = primaryLocation?.id 
//     ? `/review/${primaryLocation.id}` 
//     : business.googleReviewUrl || "#";

//   // 3. FETCH REVIEWS
//   let dbReviews = [];
//   try {
//     dbReviews = await db
//       .select()
//       .from(reviewSignals)
//       .where(
//         and(
//           eq(reviewSignals.businessId, business.id),
//           gte(reviewSignals.starRating, 3), 
//           eq(reviewSignals.actionType, "REVIEW_SUBMIT"),
//           isNotNull(reviewSignals.customerName),
//           ne(reviewSignals.customerName, "")
//         )
//       )
//       .orderBy(desc(reviewSignals.createdAt))
//       .limit(10);
//   } catch (e) {
//     console.error("Error fetching reviews:", e);
//   }

//   // --- MAP DATABASE FIELDS TO EXACT MOCKUP VARIABLES ---
//   const themeColor = business.brandColor || "#3956BC";
//   const shopName = business.businessName || "Our Business";
//   const tagline = business.category ? `Premium ${business.category} Services` : "Welcome to our digital storefront!";
//   const aboutText = business.about || "Welcome to our digital storefront! We are dedicated to providing the best products and services to our community.";
//   const phoneNo = business.whatsappNumber || ""; 
//   const whatsappNo = business.whatsappNumber || "";
//   const address = primaryLocation?.address || "Visit us in store today!";
//   const email = business.email || "contact@ourbusiness.com";

//   const instagram = business.instagramUrl || "";
//   const facebook = business.facebookUrl || "";
//   const youtube = business.youtubeUrl || "";
//   const website = business.websiteUrl || "";

//   const services = [
//     { id: 1, name: "Premium Service", price: "Contact Us", desc: `High quality ${business.category || 'professional'} service.` },
//     { id: 2, name: "Standard Product", price: "Best Price", desc: "Our most popular offering." }
//   ];

//   return (
//     <div className="min-h-screen bg-slate-50 sm:bg-slate-200 flex justify-center items-center sm:p-8 font-['Poppins',sans-serif]">
      
//       {/* CSS to hide scrollbars exactly like the mockup */}
//       <style>{`
//         .hide-scrollbar::-webkit-scrollbar { display: none; }
//         .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>

//       {/* 📱 PHONE MOCKUP WRAPPER: Full screen on Mobile, Framed Phone on Desktop */}
//       <div className="relative w-full h-screen sm:w-[360px] sm:h-[750px] sm:bg-slate-900 sm:rounded-[2.5rem] sm:p-3 sm:shadow-2xl sm:border-[6px] sm:border-slate-800 flex flex-col overflow-hidden">
        
//         {/* Phone Notch (Only visible on desktop) */}
//         <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-50"></div>
        
//         {/* SCREEN CONTENT - Exactly matching the dashboard preview sizes */}
//         <div className="w-full h-full bg-slate-50 sm:rounded-[1.75rem] overflow-y-auto hide-scrollbar relative pb-10">
          
//           <div className="h-32 w-full relative" style={{ backgroundColor: themeColor }}>
//             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
//           </div>

//           <div className="px-5 -mt-12 relative z-10 text-center mb-6">
//             <div className="w-24 h-24 bg-white rounded-full mx-auto border-4 border-white shadow-md flex items-center justify-center text-3xl font-black" style={{ color: themeColor }}>
//               {shopName.charAt(0)}
//             </div>
//             <h2 className="text-lg font-bold text-slate-900 mt-2 leading-tight">{shopName}</h2>
//             <p className="text-xs font-semibold mt-1" style={{ color: themeColor }}>{tagline}</p>
//           </div>

//           <div className="px-5 grid grid-cols-2 gap-3 mb-6">
//             {whatsappNo ? (
//               <a href={`https://wa.me/${whatsappNo.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="py-2.5 rounded-xl text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md hover:opacity-90 transition" style={{ backgroundColor: '#25D366' }}>
//                 <MessageCircle size={14} /> WhatsApp
//               </a>
//             ) : (
//               <div className="py-2.5 rounded-xl text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md opacity-50 cursor-not-allowed" style={{ backgroundColor: '#25D366' }}>
//                 <MessageCircle size={14} /> WhatsApp
//               </div>
//             )}
            
//             {phoneNo ? (
//               <a href={`tel:${phoneNo.replace(/[^0-9+]/g, '')}`} className="py-2.5 rounded-xl text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md hover:opacity-90 transition" style={{ backgroundColor: themeColor }}>
//                 <Phone size={14} /> Call Now
//               </a>
//             ) : (
//                <div className="py-2.5 rounded-xl text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md opacity-50 cursor-not-allowed" style={{ backgroundColor: themeColor }}>
//                 <Phone size={14} /> Call Now
//               </div>
//             )}
//           </div>

//           {(instagram || facebook || youtube || website) && (
//             <div className="px-5 flex justify-center gap-3 mb-8">
//               {instagram && <SocialIcon color="#E1306C" icon={<Instagram size={16}/>} url={instagram} />}
//               {facebook && <SocialIcon color="#1877F2" icon={<Facebook size={16}/>} url={facebook} />}
//               {youtube && <SocialIcon color="#FF0000" icon={<Youtube size={16}/>} url={youtube} />}
//               {website && <SocialIcon color={themeColor} icon={<Globe size={16}/>} url={website} />}
//             </div>
//           )}

//           <div className="px-5 mb-8">
//             <a href={reviewGatewayUrl} className="w-full bg-white border border-yellow-300 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md transition group">
//               <div className="flex gap-0.5 text-yellow-400 group-hover:scale-110 transition-transform">
//                 {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} className="fill-current" />)}
//               </div>
//               <span className="text-[11px] font-bold text-slate-800">Rate your experience on Google</span>
//             </a>
//           </div>

//           <div className="px-5 mb-8">
//             <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
//               <Sparkles size={14} style={{ color: themeColor }} /> About Us
//             </h3>
//             <p className="text-xs text-slate-600 leading-relaxed bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
//               {aboutText}
//             </p>
//           </div>

//           <div className="px-5 mb-8">
//             <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
//               <ShoppingBag size={14} style={{ color: themeColor }} /> Our Services
//             </h3>
//             <div className="space-y-3">
//               {services.map(service => (
//                 <div key={service.id} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
//                   <div>
//                     <p className="text-[11px] font-bold text-slate-800">{service.name}</p>
//                     <p className="text-[9px] text-slate-500 mt-0.5">{service.desc}</p>
//                   </div>
//                   <span className="text-[11px] font-bold px-2 py-1 rounded-md" style={{ backgroundColor: `${themeColor}15`, color: themeColor }}>
//                     {service.price}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {dbReviews && dbReviews.length > 0 && (
//             <div className="mb-8">
//               <h3 className="px-5 text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
//                 <Quote size={14} style={{ color: themeColor }} /> Customer Reviews
//               </h3>
//               <div className="flex w-full overflow-x-auto snap-x snap-mandatory gap-3 px-5 pb-2 hide-scrollbar">
//                 {dbReviews.map((review) => (
//                   <div key={review.id} className="w-[220px] snap-center p-3 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2 shrink-0">
//                     <div className="flex items-center justify-between">
//                       <span className="text-[10px] font-bold text-slate-800 truncate pr-2">
//                         {review.customerName}
//                       </span>
//                       <div className="flex gap-0.5 shrink-0">
//                         {[...Array(review.starRating || 5)].map((_, i) => (
//                           <Star key={i} size={8} className="fill-[#FBBC04] text-[#FBBC04]" />
//                         ))}
//                       </div>
//                     </div>
//                     <p className="text-[10px] text-slate-600 font-medium leading-relaxed italic line-clamp-3">
//                       "{review.reviewText}"
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           <div className="px-5 mb-8">
//             <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
//               <div className="flex items-start gap-3">
//                 <div className="mt-0.5"><MapPin size={14} className="text-slate-400" /></div>
//                 <p className="text-[10px] text-slate-600 font-medium">{address}</p>
//               </div>
//               {email && (
//                 <div className="flex items-center gap-3">
//                   <Mail size={14} className="text-slate-400" />
//                   <p className="text-[10px] text-slate-600 font-medium">{email}</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="px-5 mb-10">
//             <h3 className="text-sm font-bold text-slate-900 mb-3">Send Inquiry</h3>
//             <form className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
//               <input type="text" placeholder="Your Name" required className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] outline-none" />
//               <input type="tel" placeholder="WhatsApp Number" required className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] outline-none" />
//               <textarea placeholder="How can we help?" rows="2" required className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] outline-none resize-none" />
//               <button type="button" className="w-full py-2.5 text-white font-bold text-[10px] rounded-lg shadow-sm transition hover:opacity-90" style={{ backgroundColor: themeColor }}>
//                 Submit Inquiry
//               </button>
//             </form>
//           </div>

//           <div className="pb-6 text-center">
//             <p className="text-[9px] font-bold text-slate-400">Powered by <span className="text-emerald-500">BrandSync</span></p>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// function SocialIcon({ color, icon, url }) {
//   const validUrl = url.startsWith('http') ? url : `https://${url}`;
//   return (
//     <a href={validUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md hover:scale-110 transition cursor-pointer" style={{ backgroundColor: color }}>
//       {icon}
//     </a>
//   );
// }

export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq, or } from "drizzle-orm";
import { notFound } from "next/navigation";
import { loadCardData } from "@/app/api/digital-card/route";
import PublicDigitalCard from "./PublicDigitalCard";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [biz] = await db
    .select({ businessName: businesses.businessName, description: businesses.description })
    .from(businesses)
    .where(or(eq(businesses.slug, slug), eq(businesses.id, Number(slug) || -1)))
    .limit(1);
  return {
    title: biz ? `${biz.businessName} — Digital Card` : "Digital Card",
    description: biz?.description || "",
  };
}

export default async function PublicCardPage({ params }) {
  const { slug } = await params;
  const [biz] = await db
    .select({ id: businesses.id })
    .from(businesses)
    .where(or(eq(businesses.slug, slug), eq(businesses.id, Number(slug) || -1)))
    .limit(1);

  if (!biz) notFound();

  const data = await loadCardData(biz.id);
  if (!data) notFound();

  return <PublicDigitalCard data={data} />;
}
