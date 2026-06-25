// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";
// import { db } from "@/db";
// import { businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export async function POST(req) {
//   try {
//     const cookieStore = await cookies();
//     const userId = Number(cookieStore.get("userId")?.value);

//     if (!userId || Number.isNaN(userId)) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const {
//       name,
//       ownerName,
//       whatsappNumber,
//       category,
//       googleReviewUrl,
//     } = await req.json();

//     if (!name || !whatsappNumber || !googleReviewUrl) {
//       return NextResponse.json(
//         { error: "Missing required fields" },
//         { status: 400 }
//       );
//     }

//     // Prevent duplicate onboarding
//     const existing = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, userId))
//       .limit(1);

//     if (existing.length > 0) {
//       return NextResponse.json({ success: true });
//     }

//     await db.insert(businesses).values({
//       userId,
//       name,
//       ownerName,
//       whatsappNumber,
//       category,
//       googleReviewUrl,
//     });

//     return NextResponse.json({ success: true });

//   } catch (err) {
//     console.error("ONBOARDING ERROR:", err);
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }



// import { NextResponse } from "next/server";
// import { auth } from "@/auth"; // Use Auth.js
// import { db } from "@/db";
// import { businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export async function POST(req) {
//   try {
//     const session = await auth();
//     const userId = session?.user?.id;

//     if (!userId) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const { name, ownerName, whatsappNumber, category, googleReviewUrl } = await req.json();

//     if (!name || !whatsappNumber || !googleReviewUrl) {
//       return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
//     }

//     // Check if business already exists
//     const existing = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, userId))
//       .limit(1);

//     if (existing.length > 0) {
//       // Update existing or just return success
//       return NextResponse.json({ success: true });
//     }

//     await db.insert(businesses).values({
//       userId,
//       name,
//       ownerName,
//       whatsappNumber,
//       category,
//       googleReviewUrl,
//     });

//     return NextResponse.json({ success: true });
//   } catch (err) {
//     console.error("ONBOARDING ERROR:", err);
//     return NextResponse.json({ error: "Internal server error" }, { status: 500 });
//   }
// }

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

    // Map all fields from the 4 sections
    await db.insert(businesses).values({
      userId: session.user.id,
      // Identity
      name: data.name,
      legalName: data.legalName,
      category: data.category,
      googleReviewUrl: data.googleReviewUrl,
      whatsappNumber: data.whatsappNumber,
      openTime: data.openTime,
      closeTime: data.closeTime,
      // AI Logic
      aiLanguage: data.aiLanguage,
      revisitDays: parseInt(data.revisitDays),
      usePersonalization: data.usePersonalization,
      ownerPrivateWhatsapp: data.ownerPrivateWhatsapp,
      // Logistics & Branding
      shippingAddress: data.shippingAddress,
      standTagline: data.standTagline,
      brandColor: data.brandColor,
      logoUrl: data.logoUrl,
      // Empire
      locationTwoName: data.locationTwoName,
      locationTwoUrl: data.locationTwoUrl,
      fullAutopilot: data.fullAutopilot,
    });

    // Mark user as onboarded
    await db.update(users).set({ onboarded: true }).where(eq(users.id, session.user.id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ONBOARDING_ERROR:", error);
    return NextResponse.json({ error: "Check if all required fields are present." }, { status: 500 });
  }
}