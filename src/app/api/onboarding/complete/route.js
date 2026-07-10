// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, users } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

//     const data = await req.json();

//     // 1. Data Mapping with logic for Google Verification Status
//     // If hasGoogle (from frontend) is true, we mark the business as verified.
//   const isVerified = data.hasGoogle === true && data.googleReviewUrl?.length > 10;

//     await db.insert(businesses).values({
//       userId: session.user.id,
//       name: data.name || data.legalName || "My Business", 
//       legalName: data.legalName || data.name || "My Business",
//       logoUrl: data.logoUrl,
//       whatsappNumber: data.whatsappNumber,
//       category: data.category || "Restaurant",
//       googleReviewUrl: data.googleReviewUrl || "",
//       isVerified: isVerified, // Flips DB to true if they provided a link

//       // --- NEW SOCIAL & MANAGER FIELDS ---
//       managerName: data.managerName || null,
//       instagramUrl: data.instagramUrl || null,
//       facebookUrl: data.facebookUrl || null,
//       websiteUrl: data.websiteUrl || null,
      
//       // System Logic
//       openTime: data.openTime || "10:00",
//       closeTime: data.closeTime || "21:00",
//       aiLanguage: data.aiLanguage || "English",
//       revisitDays: data.revisitDays ? parseInt(data.revisitDays) : 30,
//       usePersonalization: data.usePersonalization ?? true,
//       ownerPrivateWhatsapp: data.ownerPrivateWhatsapp || null,
      
//       // Logistics & Branding
//       shippingAddress: data.shippingAddress || "Pending",
//       standTagline: data.standTagline || "Tap to Rate our Service",
//       brandColor: data.brandColor || "#3956BC",
      
//       // Empire Expansion
//       locationTwoName: data.locationTwoName || null,
//       locationTwoUrl: data.locationTwoUrl || null,
//       fullAutopilot: data.fullAutopilot ?? false,
//     });

//     // 2. Mark User as Onboarded
//     await db.update(users)
//       .set({ onboarded: true })
//       .where(eq(users.id, session.user.id));

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("ONBOARDING_ERROR:", error);
//     return NextResponse.json({ error: "Failed to deploy infrastructure" }, { status: 500 });
//   }
// }


// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, users } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const data = await req.json();

//     // Google Verification Logic
//     const isVerified =
//       data.hasGoogle === true &&
//       data.googleReviewUrl &&
//       data.googleReviewUrl.length > 10;

//     await db.insert(businesses).values({
//       // =====================================================
//       // USER
//       // =====================================================
//       userId: session.user.id,

//       // =====================================================
//       // STEP 1 : BUSINESS IDENTITY
//       // =====================================================
//       businessName: data.businessName || data.name || "My Business",
//       ownerName: data.ownerName || null,

//       category: data.category || "Restaurant",
//       industry: data.industry || "Food & Beverage",
//       businessType: data.businessType || "Service Based",

//       description: data.description || null,

//       logoUrl: data.logoUrl || null,

//       whatsappNumber: data.whatsappNumber,

//       businessPhone: data.businessPhone || null,

//       emailAddress: data.emailAddress || null,

//       instagramUrl: data.instagramUrl || null,

//       facebookUrl: data.facebookUrl || null,

//       websiteUrl: data.websiteUrl || null,

//       // =====================================================
//       // STEP 2 : ADDRESS
//       // =====================================================

//       shippingAddress: data.shippingAddress || "Pending",

//       city: data.city || null,

//       state: data.state || null,

//       shippingPincode: data.shippingPincode || null,

//       googleMapsUrl: data.googleMapsUrl || null,

//       googleReviewUrl: data.googleReviewUrl || null,

//       brandColor: data.brandColor || "#3956BC",

//       standTagline:
//         data.standTagline || "Scan to Review",

//       // =====================================================
//       // STEP 3 : AI SETTINGS
//       // =====================================================

//       openTime: data.openTime || "10:00",

//       closeTime: data.closeTime || "21:00",

//       aiLanguage: data.aiLanguage || "English",

//       revisitDays:
//         data.revisitDays
//           ? Number(data.revisitDays)
//           : 30,

//       cooldownPeriod:
//         data.cooldownPeriod
//           ? Number(data.cooldownPeriod)
//           : 30,

//       enableSmartReminders:
//         data.enableSmartReminders ?? true,

//       enableFestivalGreetings:
//         data.enableFestivalGreetings ?? true,

//       enableDrySpellProtection:
//         data.enableDrySpellProtection ?? true,

//       usePersonalization:
//         data.usePersonalization ?? true,

//       ownerPrivateWhatsapp:
//         data.ownerPrivateWhatsapp || null,

//       // =====================================================
//       // STEP 4 : HARDWARE
//       // =====================================================

//       isPrinting: false,

//       isEncoded: false,

//       isOnboarded: true,

//       shippingStatus: "in-production",

//       // =====================================================
//       // GOOGLE
//       // =====================================================

//       isVerified,

//       googlePlaceId:
//         data.googlePlaceId || null,

//       isNewBusiness:
//         data.isNewBusiness ?? false,

//       // =====================================================
//       // LEGACY FIELDS
//       // =====================================================

//       name:
//         data.businessName ||
//         data.name ||
//         "My Business",

//       fullAutopilot:
//         data.fullAutopilot ?? false,

//       locationTwoName:
//         data.locationTwoName || null,

//       locationTwoUrl:
//         data.locationTwoUrl || null,
//     });

//     // =====================================================
//     // USER ONBOARDED
//     // =====================================================

//     await db
//       .update(users)
//       .set({
//         onboarded: true,
//       })
//       .where(eq(users.id, session.user.id));

//     return NextResponse.json({
//       success: true,
//     });
//   } catch (error) {
//     console.error("ONBOARDING_ERROR:", error);

//     return NextResponse.json(
//       {
//         error: "Failed to deploy infrastructure",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }

//This Code is commented by Aditya Salokhe
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const data = await req.json();

    // STRICT BOOLEAN FIX: Ensures this returns true or false, preventing Postgres 'empty string' errors
    const isVerified = Boolean(
      data.hasGoogle === true &&
      typeof data.googleReviewUrl === "string" &&
      data.googleReviewUrl.length > 10
    );

    await db.insert(businesses).values({
      // =====================================================
      // USER
      // =====================================================
      userId: session.user.id,

      // =====================================================
      // STEP 1 : BUSINESS IDENTITY
      // =====================================================
      businessName: data.businessName || data.name || "My Business",
      ownerName: data.ownerName || null,

      category: data.category || "Restaurant",
      industry: data.industry || "Food & Beverage",
      businessType: data.businessType || "Service Based",

      description: data.description || null,

      logoUrl: data.logoUrl || null,

      whatsappNumber: data.whatsappNumber,

      businessPhone: data.businessPhone || null,

      emailAddress: data.emailAddress || null,

      instagramUrl: data.instagramUrl || null,

      facebookUrl: data.facebookUrl || null,

      websiteUrl: data.websiteUrl || null,

      // =====================================================
      // STEP 2 : ADDRESS & BRANDING
      // =====================================================

      shippingAddress: data.shippingAddress || "Pending",

      city: data.city || null,

      state: data.state || null,

      shippingPincode: data.shippingPincode || null,

      googleMapsUrl: data.googleMapsUrl || null,

      googleReviewUrl: data.googleReviewUrl || null,
      
      // Auto Keywords
      autoKeywords: data.autoKeywords || null,

      brandColor: data.brandColor || "#3956BC",

      standTagline: data.standTagline || "Scan to Review",

      // =====================================================
      // STEP 3 : AI SETTINGS
      // =====================================================

      openTime: data.openTime || "10:00",

      closeTime: data.closeTime || "21:00",

      aiLanguage: data.aiLanguage || "English",

      revisitDays: data.revisitDays ? Number(data.revisitDays) : 30,

      cooldownPeriod: data.cooldownPeriod ? Number(data.cooldownPeriod) : 30,

      // Strict cast fallback for AI toggles to prevent DB crash
      enableSmartReminders: data.enableSmartReminders !== undefined ? Boolean(data.enableSmartReminders) : true,
      enableFestivalGreetings: data.enableFestivalGreetings !== undefined ? Boolean(data.enableFestivalGreetings) : true,
      enableDrySpellProtection: data.enableDrySpellProtection !== undefined ? Boolean(data.enableDrySpellProtection) : true,
      usePersonalization: data.usePersonalization !== undefined ? Boolean(data.usePersonalization) : true,

      ownerPrivateWhatsapp: data.ownerPrivateWhatsapp || null,

      // =====================================================
      // STEP 4 : HARDWARE
      // =====================================================

      isPrinting: false,

      isEncoded: false,

      isOnboarded: true,

      shippingStatus: "in-production",

      // =====================================================
      // GOOGLE
      // =====================================================

      isVerified,

      googlePlaceId: data.googlePlaceId || null,

      // STRICT BOOLEAN FIX
      isNewBusiness: Boolean(data.isNewBusiness),

      // =====================================================
      // LEGACY FIELDS
      // =====================================================

      name: data.businessName || data.name || "My Business",

      // STRICT BOOLEAN FIX
      fullAutopilot: Boolean(data.fullAutopilot),

      locationTwoName: data.locationTwoName || null,

      locationTwoUrl: data.locationTwoUrl || null,
    });

    // =====================================================
    // USER ONBOARDED
    // =====================================================

    await db
      .update(users)
      .set({
        onboarded: true,
      })
      .where(eq(users.id, session.user.id));

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("ONBOARDING_ERROR:", error);

    return NextResponse.json(
      {
        error: "Failed to deploy infrastructure",
      },
      {
        status: 500,
      }
    );
  }
}