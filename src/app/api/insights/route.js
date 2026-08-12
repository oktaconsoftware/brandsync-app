import { NextResponse } from "next/server";
import { db } from "@/db"; // Adjust this path to your Drizzle DB instance
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
// import { getServerSession } from "next-auth"; // Uncomment if using NextAuth

export async function GET(request) {
  try {
    // 1. Get the authenticated user
    // const session = await getServerSession();
    // if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    // const userId = session.user.id;

    // FOR TESTING: Grab businessId from URL (e.g., /api/dashboard/insights?businessId=1)
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get("businessId");

    if (!businessId) {
      return NextResponse.json({ error: "Business ID is required" }, { status: 400 });
    }

    // 2. Fetch the Business details
    const business = await db.query.businesses.findFirst({
      where: eq(businesses.id, Number(businessId)),
    });

    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    // 3. GENERATE INTELLIGENCE DATA
    // In the future, you will query your `competitor_metrics` and `keyword_rankings` tables here.
    // For now, we generate dynamic, realistic targets based on their actual industry.
    
    let baseReviewTarget = 150;
    if (business.category?.includes("Restaurant") || business.category?.includes("Food")) baseReviewTarget = 450;
    else if (business.category?.includes("Clinic") || business.category?.includes("Healthcare")) baseReviewTarget = 200;
    
    const marketData = {
      top3AvgReviews: baseReviewTarget,
      top3AvgRating: 4.7,
      top3Velocity30d: Math.floor(baseReviewTarget * 0.15), // Top competitors get ~15% of their total volume monthly
      top3ReplyRate: 88,
    };

    // 4. Generate Keyword Rankings based on their actual SEO keywords
    let keywordRanks = [];
    if (business.autoKeywords) {
      const keywords = business.autoKeywords.split(",").map(k => k.trim()).filter(Boolean);
      
      keywordRanks = keywords.map((kw, index) => {
        // Assign realistic mock ranks (e.g., 1st keyword ranks well, others struggle)
        const mockRank = index === 0 ? 3 : index === 1 ? 8 : (index * 5) + 12;
        const mockChange = index === 0 ? 1 : index === 1 ? -2 : 0; 

        return {
          term: kw,
          rank: mockRank,
          change: mockChange, 
        };
      });
    } else {
      // Fallback if they haven't set keywords yet
      const city = business.city || "Kolhapur";
      const type = business.category || "Service";
      keywordRanks = [
        { term: `best ${type} in ${city}`, rank: 14, change: 0 },
        { term: `top rated ${type} near me`, rank: 22, change: -1 },
      ];
    }

    // 5. Return the payload
    return NextResponse.json({
      success: true,
      data: {
        marketData,
        keywordRanks
      }
    });

  } catch (error) {
    console.error("Insights API Error:", error);
    return NextResponse.json({ error: "Failed to fetch market insights" }, { status: 500 });
  }
}