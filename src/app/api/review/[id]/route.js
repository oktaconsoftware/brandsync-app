import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { id } = params;

  const business = await db.query.businesses.findFirst({
    where: eq(businesses.id, id),
  });

  if (!business) return new NextResponse("Business Not Found", { status: 404 });

  // RECOGNITION LOGIC:
  // If verified, go to Google. If not, go to your Internal Shield page.
  if (business.isVerified && business.googleReviewUrl) {
    return NextResponse.redirect(business.googleReviewUrl);
  } else {
    // This is your internal feedback form page
    return NextResponse.redirect(new URL(`/feedback/${id}`, req.url));
  }
}