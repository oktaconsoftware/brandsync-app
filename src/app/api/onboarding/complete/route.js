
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

//     // STRICT BOOLEAN FIX: Ensures this returns true or false, preventing Postgres 'empty string' errors
//     const isVerified = Boolean(
//       data.hasGoogle === true &&
//       typeof data.googleReviewUrl === "string" &&
//       data.googleReviewUrl.length > 10
//     );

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
//       // STEP 2 : ADDRESS & BRANDING
//       // =====================================================

//       shippingAddress: data.shippingAddress || "Pending",

//       city: data.city || null,

//       state: data.state || null,

//       shippingPincode: data.shippingPincode || null,

//       googleMapsUrl: data.googleMapsUrl || null,

//       googleReviewUrl: data.googleReviewUrl || null,
      
//       // Auto Keywords
//       autoKeywords: data.autoKeywords || null,

//       brandColor: data.brandColor || "#3956BC",

//       standTagline: data.standTagline || "Scan to Review",

//       // =====================================================
//       // STEP 3 : AI SETTINGS
//       // =====================================================

//       openTime: data.openTime || "10:00",

//       closeTime: data.closeTime || "21:00",

//       aiLanguage: data.aiLanguage || "English",

//       revisitDays: data.revisitDays ? Number(data.revisitDays) : 30,

//       cooldownPeriod: data.cooldownPeriod ? Number(data.cooldownPeriod) : 30,

//       // Strict cast fallback for AI toggles to prevent DB crash
//       enableSmartReminders: data.enableSmartReminders !== undefined ? Boolean(data.enableSmartReminders) : true,
//       enableFestivalGreetings: data.enableFestivalGreetings !== undefined ? Boolean(data.enableFestivalGreetings) : true,
//       enableDrySpellProtection: data.enableDrySpellProtection !== undefined ? Boolean(data.enableDrySpellProtection) : true,
//       usePersonalization: data.usePersonalization !== undefined ? Boolean(data.usePersonalization) : true,

//       ownerPrivateWhatsapp: data.ownerPrivateWhatsapp || null,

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

//       googlePlaceId: data.googlePlaceId || null,

//       // STRICT BOOLEAN FIX
//       isNewBusiness: Boolean(data.isNewBusiness),

//       // =====================================================
//       // LEGACY FIELDS
//       // =====================================================

//       name: data.businessName || data.name || "My Business",

//       // STRICT BOOLEAN FIX
//       fullAutopilot: Boolean(data.fullAutopilot),

//       locationTwoName: data.locationTwoName || null,

//       locationTwoUrl: data.locationTwoUrl || null,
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

// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, users } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import { z } from "zod";
// import bcrypt from "bcryptjs";

// // =====================================================
// // HELPER: Generate URL-safe slug
// // =====================================================
// function createSlug(name) {
//   return name
//     .toString()
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, '-')        
//     .replace(/[^\w\-]+/g, '')    
//     .replace(/\-\-+/g, '-');     
// }

// // =====================================================
// // SECURITY: Strict Schema Validation & Sanitization
// // =====================================================
// const phoneRegex = /^\+?[0-9\s-]{7,15}$/;

// // Anti-XSS URL Sanitizer: Blocks javascript: URIs, forces https
// const safeUrl = z.string().trim().max(50000).optional().nullable().transform(val => {
//   if (!val) return null;
//   const t = val.trim();
//   if (/^javascript:/i.test(t)) return null; 
//   // Allow data URIs for Base64 images, or force https for standard URLs
//   if (t.startsWith("data:image/")) return t; 
//   if (!/^https?:\/\//i.test(t)) return `https://${t}`;
//   return t;
// });
// // Zod Schema matches your Drizzle DB constraints perfectly to prevent DB crashes
// const onboardingSchema = z.object({
//   signupData: z.object({
//     name: z.string().trim().max(100),
//     email: z.string().trim().email(),
//     password: z.string().min(8)
//   }).optional().nullable(),
  
//   plan: z.enum(["smart", "pro"]).default("smart"),
//   hasGoogle: z.boolean().default(false),
  
//   // Step 1: Identity (Strict max lengths prevent DB bloat/crashes)
//   businessName: z.string().trim().min(1).max(250),
//   ownerName: z.string().trim().max(250).optional().nullable(),
//   category: z.string().trim().max(100).default("Automotive"),
//   industry: z.string().trim().max(100).default("Food & Beverage"),
//   businessType: z.string().trim().max(30).default("Service Based"),
//   description: z.string().trim().max(2000).optional().nullable(),
//   // 🚀 Allow any length for Base64 image data URIs
// logoUrl: z.string().trim().optional().nullable().transform(val => {
//   if (!val) return null;
//   const t = val.trim();
//   if (/^javascript:/i.test(t)) return null; 
//   if (t.startsWith("data:image/")) return t; // Allow Base64 strings directly
//   if (!/^https?:\/\//i.test(t)) return `https://${t}`;
//   return t;
// }),
  
//   // Step 1: Contact
//   whatsappNumber: z.string().trim().regex(phoneRegex).max(20),
//   businessPhone: z.string().trim().max(20).optional().nullable().or(z.literal('')),
//   emailAddress: z.string().trim().email().max(250).optional().nullable().or(z.literal('')),
  
//   // Step 1: Socials
//   instagramUrl: safeUrl,
//   facebookUrl: safeUrl,
//   websiteUrl: safeUrl,
  
//   // Step 2: Location
//   shippingAddress: z.string().trim().min(5).max(500),
//   city: z.string().trim().max(100).optional().nullable(),
//   state: z.string().trim().max(100).optional().nullable(),
//   shippingPincode: z.string().trim().regex(/^\d{4,8}$/).max(10).optional().nullable(),
//   googleMapsUrl: safeUrl,
//   googleReviewUrl: safeUrl,
  
//   // Step 2: Branding
//   autoKeywords: z.string().trim().max(500).optional().nullable(),
//   brandColor: z.string().trim().regex(/^#([0-9A-F]{3}){1,2}$/i).max(10).default("#3956BC"),
//   standTagline: z.string().trim().max(100).default("Scan to Review"),
  
//   // Step 3: AI Settings
//   openTime: z.string().trim().max(10).default("10:00"),
//   closeTime: z.string().trim().max(10).default("21:00"),
//   aiLanguage: z.string().trim().max(50).default("English"),
//   revisitDays: z.coerce.number().min(1).max(365).default(30),
//   cooldownPeriod: z.coerce.number().min(1).max(365).default(30),
  
//   // Toggles
//   enableSmartReminders: z.boolean().default(true),
//   enableFestivalGreetings: z.boolean().default(true),
//   enableDrySpellProtection: z.boolean().default(true),
//   usePersonalization: z.boolean().default(true),
  
//   ownerPrivateWhatsapp: z.string().trim().max(20).optional().nullable().or(z.literal('')),
  
//   // Google / Legacy
//   googlePlaceId: z.string().trim().max(250).optional().nullable(),
//   isNewBusiness: z.boolean().default(false),
//   name: z.string().trim().max(250).optional().nullable(),
//   fullAutopilot: z.boolean().default(false),
//   locationTwoName: z.string().trim().max(250).optional().nullable(),
//   locationTwoUrl: safeUrl,
// });

// export async function POST(req) {
//   try {
//     // 1. Safe JSON Parsing
//     let rawData;
//     try {
//       rawData = await req.json();
//     } catch (e) {
//       return NextResponse.json({ error: "Malformed JSON payload" }, { status: 400 });
//     }

//     // 2. Zod Validation & Sanitization (Strips out unrecognized fields)
//     const validationResult = onboardingSchema.safeParse(rawData);
//     if (!validationResult.success) {
//       console.warn("Validation failed:", validationResult.error.format());
//       return NextResponse.json(
//         { error: "Invalid payload data provided" }, 
//         { status: 400 }
//       );
//     }

//     const data = validationResult.data;
//     let targetUserId = null;

// // 3. Resolve User Identification (Deferred Signup vs Active Session)
//     if (data.signupData) {
//       // Scenario A: Deferred Email Sign-up (User doesn't exist yet)
//       const existingUsers = await db
//         .select()
//         .from(users)
//         .where(eq(users.email, data.signupData.email))
//         .limit(1);

//       const existingUser = existingUsers[0];

//       if (existingUser) {
//         return NextResponse.json({ error: "Email already registered." }, { status: 400 });
//       }

//       const hashedPassword = await bcrypt.hash(data.signupData.password, 10);

//       // Securely create the user inside a transaction block
//       const userResult = await db.transaction(async (tx) => {
//         const [newUser] = await tx.insert(users).values({
//           name: data.signupData.name || data.businessName,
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
//         return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
//       }
//       targetUserId = session.user.id;
//     }

//     // 4. Verification Check
//     const isVerified = Boolean(
//       data.hasGoogle === true &&
//       data.googleReviewUrl &&
//       data.googleReviewUrl.length > 10
//     );

//     // 5. Strip HTML tags from visible text to prevent XSS
//     const safeBusinessName = data.businessName.replace(/[<>]/g, '').trim();
//     const safeDescription = data.description ? data.description.replace(/[<>]/g, '').trim() : null;
//     const safeAutoKeywords = data.autoKeywords ? data.autoKeywords.replace(/[<>]/g, '').trim() : null;

//     // 6. Generate Unique Slug
//     const baseSlug = createSlug(safeBusinessName);
//     const randomString = Math.random().toString(36).substring(2, 6);
//     const finalSlug = `${baseSlug}-${randomString}`;

//     // 7. Secure Database Insert (Drizzle automatically parameterizes to prevent SQLi)
//     const [newBusiness] = await db.insert(businesses).values({
//       userId: targetUserId,
//       slug: finalSlug,
//       planTier: data.plan,

//       businessName: safeBusinessName,
//       ownerName: data.ownerName,
//       category: data.category,
//       industry: data.industry,
//       businessType: data.businessType,
//       description: safeDescription,
//       logoUrl: data.logoUrl,
//       whatsappNumber: data.whatsappNumber,
//       businessPhone: data.businessPhone === '' ? null : data.businessPhone,
//       emailAddress: data.emailAddress === '' ? null : data.emailAddress,
//       instagramUrl: data.instagramUrl,
//       facebookUrl: data.facebookUrl,
//       websiteUrl: data.websiteUrl,

//       shippingAddress: data.shippingAddress,
//       city: data.city,
//       state: data.state,
//       shippingPincode: data.shippingPincode,
//       googleMapsUrl: data.googleMapsUrl,
//       googleReviewUrl: data.googleReviewUrl,
//       autoKeywords: safeAutoKeywords,
//       brandColor: data.brandColor,
//       standTagline: data.standTagline,

//       openTime: data.openTime,
//       closeTime: data.closeTime,
//       aiLanguage: data.aiLanguage,
//       revisitDays: data.revisitDays,
//       cooldownPeriod: data.cooldownPeriod,

//       enableSmartReminders: data.enableSmartReminders,
//       enableFestivalGreetings: data.enableFestivalGreetings,
//       enableDrySpellProtection: data.enableDrySpellProtection,
//       usePersonalization: data.usePersonalization,
//       ownerPrivateWhatsapp: data.ownerPrivateWhatsapp === '' ? null : data.ownerPrivateWhatsapp,

//       isPrinting: false,
//       isEncoded: false,
//       isOnboarded: true,
//       shippingStatus: "in-production",

//       isVerified,
//       googlePlaceId: data.googlePlaceId,
//       isNewBusiness: data.isNewBusiness,

//       name: safeBusinessName,
//       fullAutopilot: data.fullAutopilot,
//       locationTwoName: data.locationTwoName,
//       locationTwoUrl: data.locationTwoUrl,
//     }).returning(); 

//     // 8. Update User Status
//     await db
//       .update(users)
//       .set({ onboarded: true })
//       .where(eq(users.id, targetUserId));

//     return NextResponse.json({
//       ok: true,
//       submission: newBusiness,
//     });

//   } catch (error) {
//     // 9. Error obscuration (Don't leak DB errors to the client)
//     console.error("ONBOARDING_ERROR:", error);
//     return NextResponse.json(
//       { error: "Failed to deploy infrastructure" },
//       { status: 500 }
//     );
//   }
// }

// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, users } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import bcrypt from "bcryptjs";

// // =====================================================
// // HELPER: Generate URL-safe slug
// // =====================================================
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

//       const existingUser = existingUsers[0];

//       if (existingUser) {
//         return NextResponse.json({ error: "Email already registered." }, { status: 400 });
//       }

//       const hashedPassword = await bcrypt.hash(data.signupData.password, 10);

//       // Securely create the user inside a transaction block
//       const userResult = await db.transaction(async (tx) => {
//         const [newUser] = await tx.insert(users).values({
//           name: data.signupData.name || data.businessName,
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
//         return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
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

//     // 6. Secure Database Insert (Drizzle automatically parameterizes to prevent SQLi)
//     const [newBusiness] = await db.insert(businesses).values({
//       userId: targetUserId,
//       slug: finalSlug,
//       planTier: data.plan || "smart",

//       businessName: safeBusinessName,
//       ownerName: data.ownerName,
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
      
//       autoKeywords: safeAutoKeywords,
//       brandColor: data.brandColor || "#3956BC",
//       standTagline: data.standTagline || "Scan to Review",

//       openTime: data.openTime || "10:00",
//       closeTime: data.closeTime || "21:00",
//       aiLanguage: data.aiLanguage || "English",
//       revisitDays: data.revisitDays || 30,
//       cooldownPeriod: data.cooldownPeriod || 30,

//       // Use nullish coalescing (??) so false values aren't overwritten by defaults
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

//     return NextResponse.json({
//       ok: true,
//       submission: newBusiness,
//     });

//   } catch (error) {
//     // 8. Error obscuration
//     console.error("ONBOARDING_ERROR:", error);
//     return NextResponse.json(
//       { error: "Failed to deploy infrastructure" },
//       { status: 500 }
//     );
//   }
// }


import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

// =====================================================
// HELPER: Generate URL-safe slug
// =====================================================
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
    // 1. Safe JSON Parsing
    let data;
    try {
      data = await req.json();
    } catch (e) {
      return NextResponse.json({ error: "Malformed JSON payload" }, { status: 400 });
    }

    let targetUserId = null;

    // 2. Resolve User Identification (Deferred Signup vs Active Session)
    if (data.signupData) {
      // Scenario A: Deferred Email Sign-up (User doesn't exist yet)
      const existingUsers = await db
        .select()
        .from(users)
        .where(eq(users.email, data.signupData.email))
        .limit(1);

      if (existingUsers.length > 0) {
        return NextResponse.json({ error: "Email already registered." }, { status: 400 });
      }

      const hashedPassword = await bcrypt.hash(data.signupData.password, 10);

      // Securely create the user inside a transaction block
      const userResult = await db.transaction(async (tx) => {
        const [newUser] = await tx.insert(users).values({
          // Favor the explicit ownerName from our new flow, fallback to business name
          name: data.signupData.ownerName || data.signupData.name || data.businessName,
          email: data.signupData.email,
          passwordHash: hashedPassword,
          onboarded: true,
        }).returning();

        return newUser;
      });

      targetUserId = userResult.id;
    } else {
      // Scenario B: Google Auth / Existing Active Session
      const session = await auth();
      if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized session. Please log in again." }, { status: 401 });
      }
      targetUserId = session.user.id;
    }

    // 3. Verification Check
    const isVerified = Boolean(
      data.hasGoogle === true &&
      data.googleReviewUrl &&
      data.googleReviewUrl.length > 10
    );

    // 4. Strip HTML tags from visible text to prevent XSS
    const safeBusinessName = (data.businessName || "").replace(/[<>]/g, '').trim();
    const safeDescription = data.description ? data.description.replace(/[<>]/g, '').trim() : null;
    const safeAutoKeywords = data.autoKeywords ? data.autoKeywords.replace(/[<>]/g, '').trim() : null;

    // 5. Generate Unique Slug
    const baseSlug = createSlug(safeBusinessName);
    const randomString = Math.random().toString(36).substring(2, 6);
    const finalSlug = `${baseSlug}-${randomString}`;

    // Helper to replace empty strings with null for the database
    const nullIfEmpty = (val) => (val === '' ? null : val);

    // 6. Secure Database Insert (Drizzle automatically parameterizes to prevent SQL injection)
    const [newBusiness] = await db.insert(businesses).values({
      userId: targetUserId,
      slug: finalSlug,
      planTier: data.plan || "smart",

      businessName: safeBusinessName,
      ownerName: data.ownerName || data.signupData?.ownerName, // Fills from either source
      category: data.category || "Automotive",
      industry: data.industry || "Food & Beverage",
      businessType: data.businessType || "Service Based",
      description: safeDescription,
      logoUrl: data.logoUrl,
      
      whatsappNumber: data.whatsappNumber,
      businessPhone: nullIfEmpty(data.businessPhone),
      emailAddress: nullIfEmpty(data.emailAddress),
      
      instagramUrl: nullIfEmpty(data.instagramUrl),
      facebookUrl: nullIfEmpty(data.facebookUrl),
      websiteUrl: nullIfEmpty(data.websiteUrl),

      shippingAddress: data.shippingAddress,
      city: data.city,
      state: data.state,
      shippingPincode: data.shippingPincode,
      googleMapsUrl: nullIfEmpty(data.googleMapsUrl),
      googleReviewUrl: nullIfEmpty(data.googleReviewUrl),
      
      autoKeywords: safeAutoKeywords,
      brandColor: data.brandColor || "#3b82f6",
      standTagline: data.standTagline || "Scan to Review",

      // These defaults catch the hidden UI fields from our 2-step flow
      openTime: data.openTime || "10:00",
      closeTime: data.closeTime || "21:00",
      aiLanguage: data.aiLanguage || "English",
      revisitDays: data.revisitDays || 30,
      cooldownPeriod: data.cooldownPeriod || 30,

      enableSmartReminders: data.enableSmartReminders ?? true,
      enableFestivalGreetings: data.enableFestivalGreetings ?? true,
      enableDrySpellProtection: data.enableDrySpellProtection ?? true,
      usePersonalization: data.usePersonalization ?? true,
      
      // Successfully captures the moved Reputation Shield field
      ownerPrivateWhatsapp: nullIfEmpty(data.ownerPrivateWhatsapp),

      isPrinting: false,
      isEncoded: false,
      isOnboarded: true,
      shippingStatus: "in-production",

      isVerified,
      googlePlaceId: data.googlePlaceId,
      isNewBusiness: data.isNewBusiness || false,

      name: safeBusinessName,
      fullAutopilot: data.fullAutopilot || false,
      locationTwoName: data.locationTwoName,
      locationTwoUrl: nullIfEmpty(data.locationTwoUrl),
    }).returning(); 

    // 7. Update User Status
    await db
      .update(users)
      .set({ onboarded: true })
      .where(eq(users.id, targetUserId));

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