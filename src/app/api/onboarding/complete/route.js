
// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, users, locations } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import bcrypt from "bcryptjs";

// function createSlug(name) {
//   return name
//     .toString()
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, '-')        
//     .replace(/[^\w\-]+/g, '')   
//     .replace(/\-\-+/g, '-');    
// }

// export async function POST(req) {
//   try {
//     // 1. Safe JSON Parsing
//     let data;
//     try {
//       data = await req.json();
//     } catch (e) {
//       return NextResponse.json({ error: "Malformed JSON payload" }, { status: 400 });
//     }

//     let targetUserId = null;

//     // 2. Resolve User Identification (Deferred Signup vs Active Session)
//     if (data.signupData) {
//       // Scenario A: Deferred Email Sign-up (User doesn't exist yet)
//       const existingUsers = await db
//         .select()
//         .from(users)
//         .where(eq(users.email, data.signupData.email))
//         .limit(1);

//       if (existingUsers.length > 0) {
//         return NextResponse.json({ error: "Email already registered." }, { status: 400 });
//       }

//       const hashedPassword = await bcrypt.hash(data.signupData.password, 10);

//       // Securely create the user inside a transaction block
//       const userResult = await db.transaction(async (tx) => {
//         const [newUser] = await tx.insert(users).values({
//           name: data.signupData.ownerName || data.signupData.name || data.businessName,
//           email: data.signupData.email,
//           passwordHash: hashedPassword,
//           onboarded: true,
//         }).returning();

//         return newUser;
//       });

//       targetUserId = userResult.id;
//     } else {
//       // Scenario B: Google Auth / Existing Active Session
//       const session = await auth();
//       if (!session?.user?.id) {
//         return NextResponse.json({ error: "Unauthorized session. Please log in again." }, { status: 401 });
//       }
//       targetUserId = session.user.id;
//     }

//     // 3. Verification Check
//     const isVerified = Boolean(
//       data.hasGoogle === true &&
//       data.googleReviewUrl &&
//       data.googleReviewUrl.length > 10
//     );

//     // 4. Strip HTML tags from visible text to prevent XSS
//     const safeBusinessName = (data.businessName || "").replace(/[<>]/g, '').trim();
//     const safeDescription = data.description ? data.description.replace(/[<>]/g, '').trim() : null;
//     const safeAutoKeywords = data.autoKeywords ? data.autoKeywords.replace(/[<>]/g, '').trim() : null;

//     // 5. Generate Unique Slug
//     const baseSlug = createSlug(safeBusinessName);
//     const randomString = Math.random().toString(36).substring(2, 6);
//     const finalSlug = `${baseSlug}-${randomString}`;

//     // Helper to replace empty strings with null for the database
//     const nullIfEmpty = (val) => (val === '' ? null : val);

//     // 6. Secure Database Insert (Drizzle automatically parameterizes to prevent SQL injection)
//     const [newBusiness] = await db.insert(businesses).values({
//       userId: targetUserId,
//       slug: finalSlug,
//       planTier: data.plan || "smart",
      
//       marketingCode: data.marketingCode || data.signupData?.marketingCode || null, 
      
//       businessName: safeBusinessName,
//       ownerName: data.ownerName || data.signupData?.ownerName, 
//       category: data.category || "Automotive",
//       industry: data.industry || "Food & Beverage",
//       businessType: data.businessType || "Service Based",
//       description: safeDescription,
//       logoUrl: data.logoUrl,
      
//       whatsappNumber: data.whatsappNumber,
//       businessPhone: nullIfEmpty(data.businessPhone),
//       emailAddress: nullIfEmpty(data.emailAddress),
      
//       instagramUrl: nullIfEmpty(data.instagramUrl),
//       facebookUrl: nullIfEmpty(data.facebookUrl),
//       websiteUrl: nullIfEmpty(data.websiteUrl),

//       shippingAddress: data.shippingAddress,
//       city: data.city,
//       state: data.state,
//       shippingPincode: data.shippingPincode,
//       googleMapsUrl: nullIfEmpty(data.googleMapsUrl),
//       googleReviewUrl: nullIfEmpty(data.googleReviewUrl),
      
     
//       brandColor: data.brandColor || "#3956BC",
//       standTagline: data.standTagline || "Scan to Review",

//       openTime: data.openTime || "10:00",
//       closeTime: data.closeTime || "21:00",
//       aiLanguage: data.aiLanguage || "English",
//       revisitDays: data.revisitDays || 30,
//       cooldownPeriod: data.cooldownPeriod || 30,

//       enableSmartReminders: data.enableSmartReminders ?? true,
//       enableFestivalGreetings: data.enableFestivalGreetings ?? true,
//       enableDrySpellProtection: data.enableDrySpellProtection ?? true,
//       usePersonalization: data.usePersonalization ?? true,
      
//       ownerPrivateWhatsapp: nullIfEmpty(data.ownerPrivateWhatsapp),

//       isPrinting: false,
//       isEncoded: false,
//       isOnboarded: true,
//       shippingStatus: "in-production",

//       isVerified,
//       googlePlaceId: data.googlePlaceId,
//       isNewBusiness: data.isNewBusiness || false,

//       name: safeBusinessName,
//       fullAutopilot: data.fullAutopilot || false,
//       locationTwoName: data.locationTwoName,
//       locationTwoUrl: nullIfEmpty(data.locationTwoUrl),
//     }).returning(); 

//     // 7. Update User Status
//     await db
//       .update(users)
//       .set({ onboarded: true })
//       .where(eq(users.id, targetUserId));

//     // 🚀 8. AUTOMATICALLY CREATE DEFAULT "Main Branch" LOCATION
//     await db.insert(locations).values({
//       businessId: newBusiness.id,
//       name: safeBusinessName || "Main Branch",
//       googlePlaceId: data.googlePlaceId || null,
//       googleReviewLink: data.googleReviewUrl || "",
//     });

//     return NextResponse.json({
//       ok: true,
//       submission: newBusiness,
//     });

//   } catch (error) {
//     console.error("ONBOARDING_ERROR:", error);
//     return NextResponse.json(
//       { error: "Failed to set up business profile. Please try again." },
//       { status: 500 }
//     );
//   }
// }

export const dynamic = "force-dynamic";

import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, users, locations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

function createSlug(name) {
  return name
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        
    .replace(/[^\w\-]+/g, '')   
    .replace(/\-\-+/g, '-');    
}

export async function POST(req) {
  try {
    let data;
    try {
      data = await req.json();
    } catch (e) {
      return NextResponse.json({ error: "Malformed JSON payload" }, { status: 400 });
    }

    let targetUserId = null;

    // Resolve User Authentication / Signup
    if (data.signupData && data.signupData.email) {
      const existingUsers = await db
        .select()
        .from(users)
        .where(eq(users.email, data.signupData.email))
        .limit(1);

      if (existingUsers.length > 0) {
        targetUserId = existingUsers[0].id;
      } else {
        const hashedPassword = await bcrypt.hash(data.signupData.password || "temporarypassword123", 10);
        const [newUser] = await db.insert(users).values({
          name: data.signupData.ownerName || data.businessName,
          email: data.signupData.email,
          passwordHash: hashedPassword,
          onboarded: true,
        }).returning();
        targetUserId = newUser.id;
      }
    } else {
      const session = await auth();
      if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized session. Please log in or restart signup." }, { status: 401 });
      }
      targetUserId = session.user.id;
    }

    const isVerified = Boolean(data.hasGoogle && data.googleReviewUrl && data.googleReviewUrl.length > 10);
    const safeBusinessName = (data.businessName || "").replace(/[<>]/g, '').trim();
    const safeDescription = data.description ? data.description.replace(/[<>]/g, '').trim() : null;

    const baseSlug = createSlug(safeBusinessName || "business");
    const randomString = Math.random().toString(36).substring(2, 6);
    const finalSlug = `${baseSlug}-${randomString}`;

    const nullIfEmpty = (val) => (val === '' || val === undefined ? null : val);

    // Insert matching your exact DB Schema
    const [newBusiness] = await db.insert(businesses).values({
      userId: targetUserId,
      slug: finalSlug,
      businessName: safeBusinessName,
      ownerName: nullIfEmpty(data.ownerName),
      category: data.category || "Automotive",
      businessType: data.businessType || "Service Based",
      description: safeDescription,
      logoUrl: nullIfEmpty(data.logoUrl),
      
      whatsappNumber: data.whatsappNumber || "0000000000",
      emailAddress: nullIfEmpty(data.emailAddress),
      
      instagramUrl: nullIfEmpty(data.instagramUrl),
      facebookUrl: nullIfEmpty(data.facebookUrl),
      websiteUrl: nullIfEmpty(data.websiteUrl),

      shippingAddress: data.shippingAddress || "Not provided",
      city: nullIfEmpty(data.city),
      state: nullIfEmpty(data.state),
      shippingPincode: nullIfEmpty(data.shippingPincode),
      googleMapsUrl: nullIfEmpty(data.googleMapsUrl),
      googleReviewUrl: nullIfEmpty(data.googleReviewUrl),
      
      openTime: data.openTime || "10:00",
      closeTime: data.closeTime || "21:00",

      isPrinting: false,
      isEncoded: false,
      isOnboarded: true,
      shippingStatus: "in-production",
      isVerified,
      name: safeBusinessName,
    }).returning(); 

    await db
      .update(users)
      .set({ onboarded: true })
      .where(eq(users.id, targetUserId));

    await db.insert(locations).values({
      businessId: newBusiness.id,
      name: safeBusinessName || "Main Branch",
      googleReviewLink: data.googleReviewUrl || "",
    });

    return NextResponse.json({
      ok: true,
      submission: newBusiness,
    });

  } catch (error) {
    console.error("ONBOARDING_ERROR:", error);
    return NextResponse.json(
      { error: "Failed to set up business profile. Please try again." },
      { status: 500 }
    );
  }
}