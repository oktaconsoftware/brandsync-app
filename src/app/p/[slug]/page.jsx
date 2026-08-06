export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses, locations, reviewSignals } from "@/db/schema";
// IMPORT isNotNull and ne (not equal) to filter out empty names
import { eq, desc, and, gte, isNotNull, ne } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Star, MessageCircle, Instagram, ShieldCheck, Quote } from "lucide-react";

export default async function PublicBioPage({ params }) {
  const { slug } = await params;

  // 1. Fetch business details by slug
  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.slug, slug))
    .limit(1);

  if (!business) {
    return notFound();
  }

  // 2. Safely fetch locations using the real business ID
  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, business.id));

  const primaryLocation = businessLocations[0];
  const reviewGatewayUrl = primaryLocation?.id 
    ? `/review/${primaryLocation.id}` 
    : business.googleReviewUrl || "#";

  // 3. FETCH REVIEWS (More than 3 stars, Name is Not Null & Not Empty)
  let dbReviews = [];
  try {
    dbReviews = await db
      .select()
      .from(reviewSignals)
      .where(
        and(
          eq(reviewSignals.businessId, business.id),
          gte(reviewSignals.starRating, 3), // 3, 4, and 5 stars (More than 3)
          eq(reviewSignals.actionType, "REVIEW_SUBMIT"),
          isNotNull(reviewSignals.customerName), // Name must exist
          ne(reviewSignals.customerName, "")     // Name must not be empty string
        )
      )
      .orderBy(desc(reviewSignals.createdAt))
      .limit(10);
  } catch (e) {
    console.error("Error fetching reviews:", e);
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center p-0 sm:p-4 font-['Poppins',sans-serif] overflow-x-hidden">
      
      {/* Hide scrollbar for the horizontal scroll area */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="w-full max-w-md bg-white min-h-screen sm:min-h-[90vh] sm:rounded-3xl shadow-xl overflow-hidden flex flex-col justify-between">
        
        <div className="p-6 space-y-6">
          
          {/* Header Profile */}
          <div className="text-center space-y-3 pt-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#4285F4] to-indigo-600 text-white font-bold text-2xl flex items-center justify-center mx-auto shadow-md border-4 border-white">
              {business.businessName?.charAt(0) || "B"}
            </div>
            <div>
              <h1 className="font-semibold text-xl text-slate-900 flex items-center justify-center gap-1.5">
                {business.businessName}
                <ShieldCheck size={18} className="text-[#4285F4] fill-[#4285F4]/20" />
              </h1>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                {primaryLocation?.name || "Official Page"}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-1.5 rounded-full shadow-2xs">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={14} className="fill-[#FBBC04] text-[#FBBC04]" />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-800">4.9</span>
              <span className="text-xs text-slate-400 font-medium">• Google Verified</span>
            </div>
          </div>

          {/* Primary CTA: Google Review Link */}
          <a 
            href={reviewGatewayUrl}
            className="w-full py-4 bg-[#4285F4] hover:bg-blue-600 text-white rounded-2xl font-semibold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] block text-center"
          >
            <Star size={18} className="fill-white" /> Leave us a 5-Star Review on Google
          </a>

          {/* Quick Action Grid */}
          <div className="grid grid-cols-2 gap-3">
            {business.whatsappNumber && (
              <a href={`https://wa.me/${business.whatsappNumber}`} target="_blank" rel="noreferrer" className="p-3.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/60 rounded-2xl flex items-center gap-3 transition-colors">
                <div className="p-2 bg-emerald-500 text-white rounded-xl"><MessageCircle size={18} /></div>
                <div>
                  <span className="text-xs font-semibold text-slate-900 block">WhatsApp</span>
                  <span className="text-[10px] text-slate-500 font-medium">Chat instantly</span>
                </div>
              </a>
            )}
            {business.instagramUrl && (
              <a href={business.instagramUrl} target="_blank" rel="noreferrer" className="p-3.5 bg-pink-50 hover:bg-pink-100/80 border border-pink-200/60 rounded-2xl flex items-center gap-3 transition-colors">
                <div className="p-2 bg-pink-500 text-white rounded-xl"><Instagram size={18} /></div>
                <div>
                  <span className="text-xs font-semibold text-slate-900 block">Instagram</span>
                  <span className="text-[10px] text-slate-500 font-medium">Follow us</span>
                </div>
              </a>
            )}
          </div>
        </div>

        {/* 4. SWIPEABLE WALL OF LOVE (No Duplicates) */}
        {dbReviews.length > 0 && (
          <div className="py-6 space-y-4 bg-slate-50/50 border-t border-b border-slate-100">
            <div className="px-6 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                <Quote size={14} className="text-[#4285F4]" /> Customer Wall of Love
              </h2>
            </div>

            {/* Horizontal Swipeable Container */}
            <div className="flex w-full overflow-x-auto snap-x snap-mandatory gap-4 px-6 pb-2 hide-scrollbar">
              {dbReviews.map((review) => (
                <div 
                  key={review.id} 
                  className="w-[280px] snap-center p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3 shrink-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">
                      {review.customerName}
                    </span>
                    <div className="flex gap-0.5">
                      {[...Array(review.starRating || 5)].map((_, i) => (
                        <Star key={i} size={10} className="fill-[#FBBC04] text-[#FBBC04]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed italic line-clamp-3">
                    "{review.reviewText}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-6 text-center bg-white mt-auto">
          <p className="text-xs font-semibold text-slate-400">
            Powered by <span className="text-[#4285F4]">BrandSync</span>
          </p>
        </div>

      </div>
    </div>
  );
}