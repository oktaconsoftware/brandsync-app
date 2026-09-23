import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, customers } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * Helper to validate email format
 */
function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Helper to clean and validate phone/WhatsApp number
 * Accepts 7 to 15 digits after removing formatting characters
 */
function cleanPhoneNumber(phone) {
  if (!phone) return null;
  const digits = String(phone).replace(/[^\d]/g, "");
  if (digits.length >= 7 && digits.length <= 15) {
    return digits;
  }
  return null;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      businessSlug,
      slug,
      businessId,
      name,
      whatsappNumber,
      email,
      message,
    } = body;

    // 1. Secure Server-Side Business Resolution
    let resolvedBusiness = null;
    const lookupSlug = (businessSlug || slug || "").trim();

    if (lookupSlug) {
      const [biz] = await db
        .select({ id: businesses.id, slug: businesses.slug })
        .from(businesses)
        .where(eq(businesses.slug, lookupSlug))
        .limit(1);
      resolvedBusiness = biz;
    }

    if (!resolvedBusiness && businessId && !isNaN(Number(businessId))) {
      const [biz] = await db
        .select({ id: businesses.id, slug: businesses.slug })
        .from(businesses)
        .where(eq(businesses.id, Number(businessId)))
        .limit(1);
      resolvedBusiness = biz;
    }

    if (!resolvedBusiness) {
      return NextResponse.json(
        {
          success: false,
          message: "Business not found.",
        },
        { status: 404 }
      );
    }

    // 2. Validate Name
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid name (at least 2 characters).",
        },
        { status: 400 }
      );
    }

    // 3. Validate WhatsApp Number
    const cleanedPhone = cleanPhoneNumber(whatsappNumber);
    if (!cleanedPhone) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid WhatsApp number (7 to 15 digits).",
        },
        { status: 400 }
      );
    }

    // 4. Validate Email (Optional)
    let cleanedEmail = null;
    if (email && typeof email === "string" && email.trim().length > 0) {
      const trimmedEmail = email.trim();
      if (!isValidEmail(trimmedEmail)) {
        return NextResponse.json(
          {
            success: false,
            message: "Please enter a valid email address.",
          },
          { status: 400 }
        );
      }
      cleanedEmail = trimmedEmail;
    }

    // 5. Validate Message
    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a message (at least 5 characters).",
        },
        { status: 400 }
      );
    }

    // 6. Insert Contact Us Enquiry into customers table
    await db.insert(customers).values({
      businessId: resolvedBusiness.id,
      name: name.trim(),
      whatsappNumber: cleanedPhone,
      email: cleanedEmail,
      message: message.trim(),
      source: "Website Contact Form",
      tags: ["Website Lead"],
      lastActive: new Date(),
      createdAt: new Date(),
    });

    // 7. Return Success Response
    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/public/contact]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit enquiry. Please try again later.",
      },
      { status: 500 }
    );
  }
}
