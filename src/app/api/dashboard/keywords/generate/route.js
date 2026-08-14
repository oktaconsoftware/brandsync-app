import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const GEMINI_MODEL =
  process.env.GEMINI_KEYWORD_MODEL ||
  "gemini-2.0-flash";

async function generateWithGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured."
    );
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 1200,
          responseMimeType: "application/json",
        },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(
      `Gemini request failed: ${errorText}`
    );
  }

  const data = await response.json();

  const text =
    data?.candidates?.[0]?.content?.parts?.[0]
      ?.text;

  if (!text) {
    throw new Error(
      "Gemini returned an empty response."
    );
  }

  return JSON.parse(text);
}

export async function POST() {
  try {
    // ==================================================
    // 1. AUTH
    // ==================================================
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // ==================================================
    // 2. BUSINESS
    // ==================================================
    const [business] = await db
      .select({
        id: businesses.id,
        businessName:
          businesses.businessName,
        name: businesses.name,
        category: businesses.category,
        businessType:
          businesses.businessType,
        description:
          businesses.description,
        city: businesses.city,
        state: businesses.state,
        pincode:
          businesses.shippingPincode,
        googleReviewUrl:
          businesses.googleReviewUrl,
        existingKeywords:
          businesses.autoKeywords,
      })
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          session.user.id
        )
      )
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error:
            "Business profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    // ==================================================
    // 3. EXISTING KEYWORDS
    // ==================================================
    const existingKeywords = String(
      business.existingKeywords || ""
    )
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    // ==================================================
    // 4. AI PROMPT
    // ==================================================
    const prompt = `
You are a local SEO keyword strategist.

Generate exactly 15 HIGH-QUALITY local SEO keywords
for the following business.

BUSINESS DATA:
Business name: ${
      business.businessName ||
      business.name ||
      ""
    }

Category: ${business.category || ""}

Business type: ${
      business.businessType || ""
    }

Description: ${
      business.description || ""
    }

City: ${business.city || ""}

State: ${business.state || ""}

Pincode: ${business.pincode || ""}

Google review URL:
${business.googleReviewUrl || ""}

Existing keywords:
${existingKeywords.join(", ")}

REQUIREMENTS:

1. Use real local search intent.
2. Combine service/category + location naturally.
3. Include "near me" only where it makes SEO sense.
4. Do not create fake services.
5. Do not invent locations.
6. Avoid duplicate keywords.
7. Avoid keyword stuffing.
8. Prefer buyer-intent phrases.
9. Include a mix of:
   - primary local keywords
   - service keywords
   - location keywords
   - high-intent keywords
   - natural conversational searches
10. Do not include the business name unless genuinely useful.
11. Do not include hashtags.
12. Each keyword should be concise.
13. Do not return keywords already present in Existing keywords.

Return ONLY valid JSON in exactly this structure:

{
  "keywords": [
    "keyword 1",
    "keyword 2",
    "keyword 3"
  ]
}
`;

    // ==================================================
    // 5. GENERATE
    // ==================================================
    const result =
      await generateWithGemini(prompt);

    const generatedKeywords = Array.isArray(
      result?.keywords
    )
      ? result.keywords
      : [];

    // ==================================================
    // 6. CLEAN + DEDUPLICATE
    // ==================================================
    const existingSet = new Set(
      existingKeywords.map((keyword) =>
        keyword.toLowerCase()
      )
    );

    const keywords = [
      ...new Set(
        generatedKeywords
          .map((keyword) =>
            String(keyword)
              .replace(
                /["{}\[\]\\/]/g,
                ""
              )
              .replace(/\s+/g, " ")
              .trim()
          )
          .filter(Boolean)
          .filter(
            (keyword) =>
              !existingSet.has(
                keyword.toLowerCase()
              )
          )
      ),
    ].slice(0, 15);

    return NextResponse.json({
      success: true,
      keywords,
      business: {
        name:
          business.businessName ||
          business.name ||
          "",
        category:
          business.category || "",
        city:
          business.city || "",
        state:
          business.state || "",
      },
    });
  } catch (error) {
    console.error(
      "KEYWORD_GENERATION_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Unable to generate SEO keywords.",
      },
      {
        status: 500,
      }
    );
  }
}