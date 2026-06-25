import { db } from "@/db"; // Use the @ alias for consistency
import { businesses } from "@/db/schema";
import { auth } from "@/auth"; // Use your v5 auth
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // 1. Get the authenticated session
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse the body
    const data = await req.json();

    // 3. Validation
    if (!data.name || !data.legalName) {
      return NextResponse.json({ error: "Name and Legal Name are required" }, { status: 400 });
    }

    // 4. Insert ALL fields (Ensuring nothing is left empty)
    await db.insert(businesses).values({
      userId: session.user.id,
      name: data.name,
      legalName: data.legalName,
      whatsappNumber: data.whatsappNumber || "",
      category: data.category || "Restaurant",
      
      // Socials
      instagramUrl: data.instagramUrl || null,
      facebookUrl: data.facebookUrl || null,
      websiteUrl: data.websiteUrl || null,
      
      // Logic
      googleReviewUrl: data.googleReviewUrl || "",
      isVerified: !!(data.googleReviewUrl && data.googleReviewUrl.length > 10),
      
      // Branding
      brandColor: data.brandColor || "#3956BC",
      logoUrl: data.logoUrl || null,
      standTagline: data.standTagline || "Tap to Rate our Service",
      
      // Operations
      openTime: data.openTime || "10:00",
      closeTime: data.closeTime || "21:00",
      shippingAddress: data.shippingAddress || "",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("BUSINESS_CREATE_ERROR:", error);
    return NextResponse.json({ error: "Failed to create business" }, { status: 500 });
  }
}