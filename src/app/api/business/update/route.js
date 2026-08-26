// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "@/auth";

// export const dynamic = "force-dynamic";

// const bool = (value, fallback = false) => {
//   if (value === undefined || value === null || value === "") return fallback;
//   return value === true || value === "true" || value === "on" || value === 1 || value === "1";
// };
// const intOr = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
// const clean = (value, fallback = null) => {
//   if (value === undefined || value === null) return fallback;
//   const str = String(value).trim();
//   return str.length ? str : fallback;
// };
// const hexOr = (value, fallback) => /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback;
// const allowed = (value, list, fallback) => list.includes(value) ? value : fallback;

// export async function PATCH(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

//     const body = await req.json();

//     const fullAutopilot = bool(body.fullAutopilot) || body.automationMode === "autopilot";

//     const values = {
//       // Identity
//       slug: clean(body.slug),
//       marketingCode: clean(body.marketingCode),
//       businessName: clean(body.businessName || body.name),
//       ownerName: clean(body.ownerName || body.managerName),
//       category: clean(body.category, "Service"),
//       industry: clean(body.industry, "General"),
//       businessType: allowed(body.businessType, ["Service Based", "Product Based", "Both"], "Service Based"),
//       description: clean(body.description),
//       logoUrl: clean(body.logoUrl),

//       businessPhone: clean(body.businessPhone || body.whatsappNumber),
//       emailAddress: clean(body.emailAddress),
//       instagramUrl: clean(body.instagramUrl),
//       facebookUrl: clean(body.facebookUrl),
//       websiteUrl: clean(body.websiteUrl),

//       // Location & review
//       shippingAddress: clean(body.shippingAddress, ""),
//       city: clean(body.city),
//       state: clean(body.state),
//       shippingPincode: clean(body.shippingPincode),
//       googleMapsUrl: clean(body.googleMapsUrl),
//       googleReviewUrl: clean(body.googleReviewUrl),
//       autoKeywords: clean(body.autoKeywords),

//       // Branding
//       brandColor: hexOr(body.brandColor, "#3956BC"),
//       standTagline: clean(body.standTagline, "Scan to Review"),

//       // AI + automation
//       openTime: clean(body.openTime, "10:00"),
//       closeTime: clean(body.closeTime, "21:00"),
//       aiLanguage: clean(body.aiLanguage, "English"),
//       automationMode: allowed(body.automationMode, ["manual", "assisted", "autopilot"], fullAutopilot ? "autopilot" : "assisted"),
//       autoReplyMinRating: intOr(body.autoReplyMinRating, 3),
//       revisitDays: intOr(body.revisitDays, 30),
//       cooldownPeriod: intOr(body.cooldownPeriod, 30),
//       enableSmartReminders: bool(body.enableSmartReminders, true),
//       enableFestivalGreetings: bool(body.enableFestivalGreetings, true),
//       enableDrySpellProtection: bool(body.enableDrySpellProtection, true),
//       usePersonalization: bool(body.usePersonalization, true),
//       ownerPrivateWhatsapp: clean(body.ownerPrivateWhatsapp),

//       // Hardware/state
//       isPrinting: bool(body.isPrinting),
//       isEncoded: bool(body.isEncoded),
//       isOnboarded: bool(body.isOnboarded),
//       shippingStatus: clean(body.shippingStatus, "in-production"),
//       isVerified: bool(body.isVerified),
//       googlePlaceId: clean(body.googlePlaceId),
//       isNewBusiness: bool(body.isNewBusiness),

//       // Legacy / preserved
//       name: clean(body.legalName || body.name || body.businessName),
//       fullAutopilot,
//       locationTwoName: clean(body.locationTwoName),
//       locationTwoUrl: clean(body.locationTwoUrl),
//       paymentStatus: clean(body.paymentStatus, "pending"),
//       updatedAt: new Date(),
//     };

//     if (!values.businessName) return NextResponse.json({ error: "Business name is required" }, { status: 400 });
//     if (!values.whatsappNumber) return NextResponse.json({ error: "WhatsApp number is required" }, { status: 400 });
//     if (!values.shippingAddress) return NextResponse.json({ error: "Shipping address is required" }, { status: 400 });

//     const [updated] = await db
//       .update(businesses)
//       .set(values)
//       .where(eq(businesses.userId, session.user.id))
//       .returning();

//     if (!updated) return NextResponse.json({ error: "Business not found" }, { status: 404 });

//     return NextResponse.json({ ok: true, business: updated });
//   } catch (error) {
//     console.error("[PATCH /api/business/update]", error);
//     return NextResponse.json({ error: "Failed to update business" }, { status: 500 });
//   }
// }

// business/update/route.js
import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

const bool = (value, fallback = false) => {
  if (value === undefined || value === null || value === "") return fallback;
  return (
    value === true ||
    value === "true" ||
    value === "on" ||
    value === 1 ||
    value === "1"
  );
};
const intOr = (value, fallback) =>
  Number.isFinite(Number(value)) ? Number(value) : fallback;
const clean = (value, fallback = null) => {
  if (value === undefined || value === null) return fallback;
  const str = String(value).trim();
  return str.length ? str : fallback;
};
const hexOr = (value, fallback) =>
  /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback;
const allowed = (value, list, fallback) =>
  list.includes(value) ? value : fallback;

export async function PATCH(req) {
  try {
    const session = await auth();
    if (!session?.user?.id)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    const [existingBusiness] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!existingBusiness) {
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 },
      );
    }

    const normalizeIds = (ids) => {
      if (!Array.isArray(ids)) return [];

      return ids
        .map(Number)
        .filter(Number.isFinite)
        .sort((a, b) => a - b);
    };

    const newCategoryId =
      body.categoryId === undefined
        ? existingBusiness.categoryId
        : body.categoryId
          ? Number(body.categoryId)
          : null;

    const newSubcategoryIds =
      body.subcategoryIds === undefined
        ? normalizeIds(existingBusiness.subcategoryIds)
        : normalizeIds(body.subcategoryIds);

    const oldSubcategoryIds = normalizeIds(existingBusiness.subcategoryIds);

    const categoryChanged =
      Number(existingBusiness.categoryId) !== newCategoryId;

    const subcategoriesChanged =
      JSON.stringify(oldSubcategoryIds) !== JSON.stringify(newSubcategoryIds);

    const categoryDataChanged = categoryChanged || subcategoriesChanged;

    const values = {
      slug: clean(body.slug),
      marketingCode: clean(body.marketingCode),
      brandColor: hexOr(body.brandColor, "#3956BC"),
      businessName: clean(body.businessName),
      ownerName: clean(body.ownerName),
      categoryId: newCategoryId,
      subcategoryIds: newSubcategoryIds,
      businessType: allowed(
        body.businessType,
        ["Service Based", "Product Based", "Both"],
        "Service Based",
      ),
      description: clean(body.description),
      logoUrl: clean(body.logoUrl),
      businessPhone: clean(body.businessPhone),
      emailAddress: clean(body.emailAddress),
      instagramUrl: clean(body.instagramUrl),
      facebookUrl: clean(body.facebookUrl),
      websiteUrl: clean(body.websiteUrl),
      shippingAddress: clean(body.shippingAddress, ""),
      city: clean(body.city),
      state: clean(body.state),
      shippingPincode: clean(body.shippingPincode),
      googleMapsUrl: clean(body.googleMapsUrl),
      googleReviewUrl: clean(body.googleReviewUrl),
      autoKeywords: categoryDataChanged ? null : clean(body.autoKeywords),

      aiKeywordSuggestions: categoryDataChanged
        ? null
        : clean(body.aiKeywordSuggestions),
      openTime: clean(body.openTime, "10:00"),
      closeTime: clean(body.closeTime, "21:00"),
      updatedAt: new Date(),
    };

    if (!values.businessName)
      return NextResponse.json(
        { error: "Business name is required" },
        { status: 400 },
      );
    if (!values.shippingAddress)
      return NextResponse.json(
        { error: "Shipping address is required" },
        { status: 400 },
      );

    const [updated] = await db
      .update(businesses)
      .set(values)
      .where(eq(businesses.userId, session.user.id))
      .returning();

    if (!updated)
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 },
      );

    return NextResponse.json({ ok: true, business: updated });
  } catch (error) {
    console.error("[PATCH /api/business/update]", error);
    return NextResponse.json(
      { error: "Failed to update business" },
      { status: 500 },
    );
  }
}
