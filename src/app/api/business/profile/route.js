import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { businesses } from "../../../../db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const business = await db.query.businesses.findFirst({
      where: eq(businesses.userId, session.user.id),
      columns: {
        businessName: true,
        logoUrl: true,
        brandColor: true,
      },
    });

    if (!business) {
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      businessName: business.businessName,
      logoUrl: business.logoUrl,
      brandColor: business.brandColor,
    });

  } catch (error) {
    console.error("BUSINESS_PROFILE_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch business profile" },
      { status: 500 }
    );
  }
}