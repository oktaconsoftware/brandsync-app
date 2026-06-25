import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function PATCH(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await req.json();

    await db.update(businesses)
      .set({
        // 1. Identity
        name: data.name,
        legalName: data.legalName,
        whatsappNumber: data.whatsappNumber,
        category: data.category,
        managerName: data.managerName,

        // 2. Socials
        instagramUrl: data.instagramUrl,
        facebookUrl: data.facebookUrl,
        websiteUrl: data.websiteUrl,

        // 3. Google Sync
        googleReviewUrl: data.googleReviewUrl,
        isVerified: !!(data.googleReviewUrl && data.googleReviewUrl.length > 10),
        isNewBusiness: data.isNewBusiness,

        // 4. Logistics
        shippingAddress: data.shippingAddress,
        standTagline: data.standTagline,

        // 5. Branding
        brandColor: data.brandColor,
        logoUrl: data.logoUrl,

        // 6. System & AI
        openTime: data.openTime,
        closeTime: data.closeTime,
        aiLanguage: data.aiLanguage,
        revisitDays: parseInt(data.revisitDays) || 30,
        usePersonalization: data.usePersonalization,
        ownerPrivateWhatsapp: data.ownerPrivateWhatsapp,

        // 7. Enterprise
        fullAutopilot: data.fullAutopilot,
        locationTwoName: data.locationTwoName,
        locationTwoUrl: data.locationTwoUrl,
      })
      .where(eq(businesses.userId, session.user.id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}