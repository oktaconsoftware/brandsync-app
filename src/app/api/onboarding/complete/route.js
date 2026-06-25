import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await req.json();

    // 1. Data Mapping with logic for Google Verification Status
    // If hasGoogle (from frontend) is true, we mark the business as verified.
  const isVerified = data.hasGoogle === true && data.googleReviewUrl?.length > 10;

    await db.insert(businesses).values({
      userId: session.user.id,
      name: data.name || data.legalName || "My Business", 
      legalName: data.legalName || data.name || "My Business",
      logoUrl: data.logoUrl,
      whatsappNumber: data.whatsappNumber,
      category: data.category || "Restaurant",
      googleReviewUrl: data.googleReviewUrl || "",
      isVerified: isVerified, // Flips DB to true if they provided a link

      // --- NEW SOCIAL & MANAGER FIELDS ---
      managerName: data.managerName || null,
      instagramUrl: data.instagramUrl || null,
      facebookUrl: data.facebookUrl || null,
      websiteUrl: data.websiteUrl || null,
      
      // System Logic
      openTime: data.openTime || "10:00",
      closeTime: data.closeTime || "21:00",
      aiLanguage: data.aiLanguage || "English",
      revisitDays: data.revisitDays ? parseInt(data.revisitDays) : 30,
      usePersonalization: data.usePersonalization ?? true,
      ownerPrivateWhatsapp: data.ownerPrivateWhatsapp || null,
      
      // Logistics & Branding
      shippingAddress: data.shippingAddress || "Pending",
      standTagline: data.standTagline || "Tap to Rate our Service",
      brandColor: data.brandColor || "#3956BC",
      
      // Empire Expansion
      locationTwoName: data.locationTwoName || null,
      locationTwoUrl: data.locationTwoUrl || null,
      fullAutopilot: data.fullAutopilot ?? false,
    });

    // 2. Mark User as Onboarded
    await db.update(users)
      .set({ onboarded: true })
      .where(eq(users.id, session.user.id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ONBOARDING_ERROR:", error);
    return NextResponse.json({ error: "Failed to deploy infrastructure" }, { status: 500 });
  }
}

