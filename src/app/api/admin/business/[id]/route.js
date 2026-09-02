//src\app\api\admin\business\[id]\route.js
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function PATCH(request, { params }) {
  const session = await auth();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: "Invalid Business ID" }, { status: 400 });
    }

    // Verify business exists
    const [existing] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, id))
      .limit(1);

    if (!existing) {
      return NextResponse.json({ message: "Business not found" }, { status: 404 });
    }

    const body = await request.json();

    // Whitelisted editable fields and their sanitizers/type checkers
    const whitelist = {
      businessName: (val) => typeof val === "string" ? val.trim() : null,
      ownerName: (val) => typeof val === "string" ? val.trim() : null,
      category: (val) => typeof val === "string" ? val.trim() : "Automotive",
      businessType: (val) => typeof val === "string" ? val.trim() : "Service Based",
      description: (val) => typeof val === "string" ? val.trim() : null,
      logoUrl: (val) => typeof val === "string" ? val.trim() : null,
      whatsappNumber: (val) => typeof val === "string" ? val.trim() : "",
      businessPhone: (val) => typeof val === "string" ? val.trim() : null,
      emailAddress: (val) => typeof val === "string" ? val.trim() : null,
      instagramUrl: (val) => typeof val === "string" ? val.trim() : null,
      facebookUrl: (val) => typeof val === "string" ? val.trim() : null,
      websiteUrl: (val) => typeof val === "string" ? val.trim() : null,
      shippingAddress: (val) => typeof val === "string" ? val.trim() : "",
      city: (val) => typeof val === "string" ? val.trim() : null,
      state: (val) => typeof val === "string" ? val.trim() : null,
      shippingPincode: (val) => typeof val === "string" ? val.trim() : null,
      googleMapsUrl: (val) => typeof val === "string" ? val.trim() : null,
      googleReviewUrl: (val) => typeof val === "string" ? val.trim() : null,
      autoKeywords: (val) => typeof val === "string" ? val.trim() : null,
      openTime: (val) => typeof val === "string" ? val.trim() : "10:00",
      closeTime: (val) => typeof val === "string" ? val.trim() : "21:00",
      aiLanguage: (val) => typeof val === "string" ? val.trim() : "English",
      revisitDays: (val) => val !== undefined && val !== null ? parseInt(val, 10) : 30,
      cooldownPeriod: (val) => val !== undefined && val !== null ? parseInt(val, 10) : 30,
      enableSmartReminders: (val) => typeof val === "boolean" ? val : true,
      enableFestivalGreetings: (val) => typeof val === "boolean" ? val : true,
      enableDrySpellProtection: (val) => typeof val === "boolean" ? val : true,
      usePersonalization: (val) => typeof val === "boolean" ? val : true,
      ownerPrivateWhatsapp: (val) => typeof val === "string" ? val.trim() : null,
      shippingStatus: (val) => typeof val === "string" ? val.trim() : "in-production",
      paymentStatus: (val) => typeof val === "string" ? val.trim() : "pending",
      isOnboarded: (val) => typeof val === "boolean" ? val : false,
    };

    const updateObj = {};
    for (const key of Object.keys(body)) {
      if (whitelist[key] !== undefined) {
        updateObj[key] = whitelist[key](body[key]);
      }
    }

    updateObj.updatedAt = new Date();

    const [updatedBusiness] = await db
      .update(businesses)
      .set(updateObj)
      .where(eq(businesses.id, id))
      .returning();

    return NextResponse.json(updatedBusiness);
  } catch (error) {
    console.error("Update Business Error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
