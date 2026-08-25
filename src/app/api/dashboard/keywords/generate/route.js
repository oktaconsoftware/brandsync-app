
import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  categories,
  subcategories,
} from "@/db/schema";
import { eq, inArray } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* ============================================================
   CONFIG
============================================================ */

const GEMINI_MODEL =
  process.env.GEMINI_KEYWORD_MODEL ||
  "gemini-3.6-flash";

const GROQ_MODEL =
  process.env.GROQ_MODEL ||
  "openai/gpt-oss-120b";

const MAX_KEYWORDS = 15;

/* ============================================================
   NORMALIZE
============================================================ */

function normalizeKeyword(value) {
  return String(value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\bsvg\b/gi, " ")
    .replace(/["{}\[\]\\/]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* ============================================================
   UNIQUE
============================================================ */

function uniqueKeywords(values) {
  const seen = new Set();
  const result = [];

  for (const value of values || []) {
    const keyword =
      normalizeKeyword(value);

    if (!keyword) {
      continue;
    }

    const key =
      keyword.toLowerCase();

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    result.push(keyword);
  }

  return result;
}

/* ============================================================
   PARSE STORED KEYWORDS
============================================================ */

function parseStoredKeywords(value) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return [];
  }

  if (Array.isArray(value)) {
    return uniqueKeywords(value);
  }

  const text =
    String(value).trim();

  if (!text) {
    return [];
  }

  try {
    const parsed =
      JSON.parse(text);

    if (Array.isArray(parsed)) {
      return uniqueKeywords(parsed);
    }
  } catch {
    // Not JSON. Treat as comma-separated text.
  }

  return uniqueKeywords(
    text
      .split(",")
      .map(normalizeKeyword)
      .filter(Boolean)
  );
}

/* ============================================================
   CLEAN JSON
============================================================ */

function cleanJsonText(text) {
  return String(text || "")
    .replace(
      /^```json\s*/i,
      ""
    )
    .replace(
      /^```\s*/i,
      ""
    )
    .replace(
      /\s*```$/i,
      ""
    )
    .trim();
}

/* ============================================================
   PARSE AI JSON
============================================================ */

function parseAiJson(
  text,
  provider
) {
  const cleaned =
    cleanJsonText(text);

  if (!cleaned) {
    throw new Error(
      `${provider} returned an empty response.`
    );
  }

  try {
    const parsed =
      JSON.parse(cleaned);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      !Array.isArray(
        parsed.keywords
      )
    ) {
      throw new Error(
        "Missing keywords array."
      );
    }

    return parsed;
  } catch {
    throw new Error(
      `${provider} returned invalid keyword JSON.`
    );
  }
}

/* ============================================================
   GENERIC KEYWORD FILTER
============================================================ */

function isGenericKeyword(keyword) {
  const lower =
    normalizeKeyword(
      keyword
    ).toLowerCase();

  if (!lower) {
    return true;
  }

  /*
   * Block only generic SEO phrases.
   *
   * IMPORTANT:
   * Do NOT block words like "company" or "business"
   * when they are part of a real service/subcategory.
   *
   * Example:
   * ✅ software company
   * ✅ web development company
   * ✅ IT company
   *
   * But:
   * ❌ company
   * ❌ businesses
   * ❌ local business
   */
  const blockedExactPhrases = new Set([
    "business",
    "businesses",
    "company",
    "companies",
    "local business",
    "trusted business",
    "top rated business",
    "affordable business",
    "premium business",
    "professional business",
    "highly recommended business",
    "local company",
    "professional service",
    "professional services",
    "local service",
    "local services",
    "customer reviews",
    "business customer reviews",
  ]);

  return blockedExactPhrases.has(
    lower
  );
}
/* ============================================================
   SUBCATEGORY MATCH
============================================================ */

function keywordMatchesSubcategory(
  keyword,
  subcategoryNames
) {
  const lowerKeyword =
    normalizeKeyword(
      keyword
    ).toLowerCase();

  if (!lowerKeyword) {
    return false;
  }

  const services =
    Array.isArray(
      subcategoryNames
    )
      ? subcategoryNames
          .map((item) =>
            normalizeKeyword(
              item
            ).toLowerCase()
          )
          .filter(Boolean)
      : [];

  /*
   * If the business has real subcategories,
   * every generated keyword must contain
   * at least one real service.
   */
  if (services.length > 0) {
    return services.some(
      (service) =>
        lowerKeyword.includes(
          service
        )
    );
  }

  /*
   * No subcategories means category-based
   * generation is allowed.
   */
  return true;
}

/* ============================================================
   SUBCATEGORY IDS
============================================================ */

function normalizeSubcategoryIds(
  value
) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((id) => Number(id))
    .filter(
      (id) =>
        Number.isInteger(id) &&
        id > 0
    );
}

/* ============================================================
   GEMINI
============================================================ */

async function generateWithGemini(
  prompt
) {
  const apiKey =
    process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const error = new Error(
      "GEMINI_API_KEY is not configured."
    );

    error.provider =
      "gemini";

    error.status = 500;

    throw error;
  }

  const response =
    await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        GEMINI_MODEL
      )}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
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

            maxOutputTokens: 400,

            responseMimeType:
              "application/json",
          },
        }),
      }
    );

  const responseText =
    await response.text();

  if (!response.ok) {
    let errorData = null;

    try {
      errorData =
        JSON.parse(
          responseText
        );
    } catch {
      // Ignore malformed response.
    }

    const error =
      new Error(
        errorData?.error?.message ||
          `Gemini request failed with status ${response.status}`
      );

    error.provider =
      "gemini";

    error.status =
      response.status;

    error.code =
      errorData?.error?.status;

    console.error(
      "GEMINI API ERROR:",
      {
        status:
          response.status,

        model:
          GEMINI_MODEL,

        message:
          error.message,
      }
    );

    throw error;
  }

  let data;

  try {
    data =
      JSON.parse(
        responseText
      );
  } catch {
    const error =
      new Error(
        "Gemini returned an invalid API response."
      );

    error.provider =
      "gemini";

    error.status = 502;

    throw error;
  }

  const text =
    data?.candidates?.[0]
      ?.content?.parts
      ?.map(
        (part) =>
          part?.text || ""
      )
      .join("")
      .trim();

  if (!text) {
    const error =
      new Error(
        "Gemini returned an empty response."
      );

    error.provider =
      "gemini";

    error.status = 502;

    throw error;
  }

  return parseAiJson(
    text,
    "Gemini"
  );
}

/* ============================================================
   GROQ
============================================================ */

async function generateWithGroq(
  prompt
) {
  const apiKey =
    process.env.GROQ_API_KEY;

  if (!apiKey) {
    const error = new Error(
      "GROQ_API_KEY is not configured."
    );

    error.provider =
      "groq";

    error.status = 500;

    throw error;
  }

  const response =
    await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",

          Authorization:
            `Bearer ${apiKey}`,
        },

        body: JSON.stringify({
          model:
            GROQ_MODEL,

          messages: [
            {
              role: "system",

              content:
                "You are an expert Local SEO keyword generator. Return ONLY valid JSON with a keywords array. Never return markdown, code fences, HTML, SVG, explanations, or text outside JSON.",
            },

            {
              role: "user",

              content:
                prompt,
            },
          ],

          temperature: 0.6,

          max_tokens: 400,
        }),
      }
    );

  const responseText =
    await response.text();

  if (!response.ok) {
    let errorData = null;

    try {
      errorData =
        JSON.parse(
          responseText
        );
    } catch {
      // Ignore malformed response.
    }

    const error =
      new Error(
        errorData?.error?.message ||
          `Groq request failed with status ${response.status}`
      );

    error.provider =
      "groq";

    error.status =
      response.status;

    error.code =
      errorData?.error?.code;

    console.error(
      "GROQ API ERROR:",
      {
        status:
          response.status,

        model:
          GROQ_MODEL,

        message:
          error.message,
      }
    );

    throw error;
  }

  let data;

  try {
    data =
      JSON.parse(
        responseText
      );
  } catch {
    const error =
      new Error(
        "Groq returned invalid API JSON."
      );

    error.provider =
      "groq";

    error.status = 502;

    throw error;
  }

  const choice =
    data?.choices?.[0];

  if (!choice) {
    const error =
      new Error(
        "Groq returned no choices."
      );

    error.provider =
      "groq";

    error.status = 502;

    throw error;
  }

  const text = String(
    choice?.message
      ?.content ||
      choice?.message
        ?.text ||
      ""
  ).trim();

  if (!text) {
    const error =
      new Error(
        "Groq returned an empty response."
      );

    error.provider =
      "groq";

    error.status = 502;

    throw error;
  }

  return parseAiJson(
    text,
    "Groq"
  );
}

/* ============================================================
   LOCAL FALLBACK
============================================================ */

function buildLocalFallback({
  subcategoryNames,
  categoryName,
  city,
}) {
  const services =
    Array.isArray(
      subcategoryNames
    ) &&
    subcategoryNames.length
      ? subcategoryNames
          .map(normalizeKeyword)
          .filter(Boolean)
      : [
          normalizeKeyword(
            categoryName
          ),
        ].filter(Boolean);

  const safeCity =
    normalizeKeyword(city);

  const generated = [];

  for (
    const service of services
  ) {
    generated.push(
      service
    );

    if (safeCity) {
      generated.push(
        `${service} ${safeCity}`
      );

      generated.push(
        `${service} in ${safeCity}`
      );

      generated.push(
        `${service} near me`
      );

      generated.push(
        `${service} specialist ${safeCity}`
      );
    }

    generated.push(
      `Best ${service} near me`
    );
  }

  return uniqueKeywords(
    generated
  )
    .filter(
      (keyword) =>
        !isGenericKeyword(
          keyword
        )
    )
    .filter(
      (keyword) =>
        keywordMatchesSubcategory(
          keyword,
          subcategoryNames
        )
    )
    .slice(
      0,
      MAX_KEYWORDS
    );
}

/* ============================================================
   GEMINI → GROQ → LOCAL
============================================================ */

async function generateOnce(
  prompt
) {
  try {
    console.log(
      `Trying Gemini: ${GEMINI_MODEL}`
    );

    const result =
      await generateWithGemini(
        prompt
      );

    console.log(
      `Gemini successful: ${GEMINI_MODEL}`
    );

    return {
      provider:
        "gemini",

      model:
        GEMINI_MODEL,

      result,
    };
  } catch (geminiError) {
    console.error(
      "Gemini failed:",
      {
        status:
          geminiError?.status,

        code:
          geminiError?.code,

        message:
          geminiError?.message,
      }
    );
  }

  try {
    console.log(
      `Falling back to Groq: ${GROQ_MODEL}`
    );

    const result =
      await generateWithGroq(
        prompt
      );

    console.log(
      `Groq successful: ${GROQ_MODEL}`
    );

    return {
      provider:
        "groq",

      model:
        GROQ_MODEL,

      result,
    };
  } catch (groqError) {
    console.error(
      "Groq failed:",
      {
        status:
          groqError?.status,

        code:
          groqError?.code,

        message:
          groqError?.message,
      }
    );
  }

  console.warn(
    "Both AI providers failed. Using local fallback."
  );

  return {
    provider:
      "local-fallback",

    model:
      "subcategory-template",

    result: null,
  };
}

/* ============================================================
   PROMPT
============================================================ */

function buildPrompt({
  business,
  categoryName,
  subcategoryNames,
  existingKeywords,
}) {
  const safeCategory =
    categoryName ||
    "Local Services";

  const safeSubcategories =
    subcategoryNames.length > 0
      ? subcategoryNames.join(
          ", "
        )
      : safeCategory;

  return `
You are an elite Local SEO Expert. Your goal is to generate exactly 15 high-converting local SEO keywords to help this business rank #1 on Google Maps and Search.

BUSINESS DATA:
Business Name: ${
    business.businessName ||
    business.name ||
    ""
  }
Main Category: ${safeCategory}
Core Services / Subcategories: ${safeSubcategories}
City: ${business.city || "your city"}
State: ${business.state || "your state"}

Existing keywords to AVOID:
${existingKeywords.join(", ")}

SEO GENERATION RULES:
1. PRIORITY #1 - DIRECT SERVICE MATCH: The majority of the keywords MUST include the exact Core Services (${safeSubcategories}).
2. Use these exact high-converting Local SEO formulas:
   - "[Core Service]"
   - "[Core Service] [City]"
   - "Best [Core Service] near me"
   - "[Core Service] specialist [City]"
3. Do NOT invent services they don't offer.
4. Do not include the business name.
5. Keep them punchy and exactly how a human types into Google (1 to 4 words maximum).
6. Return exactly 15 keywords.

Return ONLY valid JSON in exactly this structure:
{
  "keywords": [
    "keyword 1",
    "keyword 2",
    "keyword 3"
  ]
}
`.trim();
}

/* ============================================================
   FINAL KEYWORD FILTER
============================================================ */

function finalizeKeywords({
  rawKeywords,
  subcategoryNames,
  existingKeywords,
}) {
  const existingSet =
    new Set(
      existingKeywords.map(
        (keyword) =>
          normalizeKeyword(
            keyword
          ).toLowerCase()
      )
    );

  return uniqueKeywords(
    rawKeywords
  )
    .filter(
      (keyword) =>
        !isGenericKeyword(
          keyword
        )
    )
    .filter(
      (keyword) =>
        !existingSet.has(
          normalizeKeyword(
            keyword
          ).toLowerCase()
        )
    )
    .filter(
      (keyword) =>
        keywordMatchesSubcategory(
          keyword,
          subcategoryNames
        )
    )
    .slice(
      0,
      MAX_KEYWORDS
    );
}

/* ============================================================
   POST
============================================================ */

export async function POST() {
  try {
    /* ========================================================
       AUTH
    ======================================================== */

    const session =
      await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    /* ========================================================
       BUSINESS
    ======================================================== */

const [business] =
  await db
    .select()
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
          success: false,
          error:
            "Business profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* ========================================================
       IMPORTANT:
       CHECK SAVED AI KEYWORDS BEFORE DOING ANYTHING ELSE.
       
       If they already exist:
       - NO Gemini
       - NO Groq
       - NO fallback generation
       - NO prompt
    ======================================================== */

    const storedSuggestions =
      parseStoredKeywords(
        business.aiKeywordSuggestions
      );

    if (
      storedSuggestions.length >
      0
    ) {
      const activeKeywords =
        parseStoredKeywords(
          business.autoKeywords
        );

      const activeSet =
        new Set(
          activeKeywords.map(
            (keyword) =>
              keyword.toLowerCase()
          )
        );

      const suggestions =
        storedSuggestions
          .filter(
            (keyword) =>
              !activeSet.has(
                keyword.toLowerCase()
              )
          )
          .slice(
            0,
            MAX_KEYWORDS
          );

      console.log(
        "KEYWORD_GENERATION_SKIPPED:",
        {
          businessId:
            business.id,

          reason:
            "AI suggestions already exist",

          savedCount:
            storedSuggestions.length,
        }
      );

      return NextResponse.json({
        success: true,

        generated: false,

        provider:
          "database",

        model: null,

        fallback: false,

        keywords:
          suggestions.length > 0
            ? suggestions
            : storedSuggestions.slice(
                0,
                MAX_KEYWORDS
              ),

        business: {
          id:
            business.id,

          name:
            business.businessName ||
            business.name ||
            "",

          city:
            business.city ||
            "",

          state:
            business.state ||
            "",
        },
      });
    }

    /* ========================================================
       CATEGORY
    ======================================================== */

    let categoryName =
      "";

    if (
      business.categoryId
    ) {
     const categoryResult =
  await db
    .select()
    .from(categories)
    .where(
      eq(
        categories.id,
        business.categoryId
      )
    )
    .limit(1);

categoryName =
  categoryResult?.[0]?.name || "";
    }

    /* ========================================================
       SUBCATEGORIES
    ======================================================== */

    const safeSubcategoryIds =
      normalizeSubcategoryIds(
        business.subcategoryIds
      );

    let subcategoryNames =
      [];

    if (
      safeSubcategoryIds.length >
      0
    ) {
     
      const subcategoryResult =
  await db
    .select()
    .from(
      subcategories
    )
    .where(
      inArray(
        subcategories.id,
        safeSubcategoryIds
      )
    );

subcategoryNames =
  subcategoryResult
    .map(
      (item) =>
        normalizeKeyword(
          item?.name
        )
    )
    .filter(Boolean);

   
    }

    console.log(
      "KEYWORD_SUBCATEGORY_DATA:",
      {
        businessId:
          business.id,

        raw:
          business.subcategoryIds,

        normalized:
          safeSubcategoryIds,

        names:
          subcategoryNames,
      }
    );

    /* ========================================================
       EXISTING ACTIVE KEYWORDS
    ======================================================== */

    const existingKeywords =
      parseStoredKeywords(
        business.autoKeywords
      );

    /* ========================================================
       PROMPT
    ======================================================== */

    const prompt =
      buildPrompt({
        business,

        categoryName,

        subcategoryNames,

        existingKeywords,
      });

    /* ========================================================
       GEMINI → GROQ → LOCAL
       
       EXACTLY ONE AI CHAIN.
       
       There is NO retry of Gemini.
       There is NO retry of Groq.
       ======================================================== */

    const aiResponse =
      await generateOnce(
        prompt
      );

    let keywords = [];

    if (
      aiResponse.provider ===
      "local-fallback"
    ) {
      keywords =
        buildLocalFallback({
          subcategoryNames,

          categoryName,

          city:
            business.city ||
            "",
        });
    } else {
      const aiKeywords =
        Array.isArray(
          aiResponse?.result
            ?.keywords
        )
          ? aiResponse.result
              .keywords
          : [];

      keywords =
        finalizeKeywords({
          rawKeywords:
            aiKeywords,

          subcategoryNames,

          existingKeywords,
        });
    }

    /* ========================================================
       FILL MISSING KEYWORDS LOCALLY
       
       IMPORTANT:
       We do NOT call another AI model.
    ======================================================== */

    if (
      keywords.length <
      MAX_KEYWORDS
    ) {
      const fallbackKeywords =
        buildLocalFallback({
          subcategoryNames,

          categoryName,

          city:
            business.city ||
            "",
        });

      keywords =
        finalizeKeywords({
          rawKeywords: [
            ...keywords,
            ...fallbackKeywords,
          ],

          subcategoryNames,

          existingKeywords,
        });
    }

    /* ========================================================
       FINAL SAFETY
    ======================================================== */

    if (
      keywords.length ===
      0
    ) {
      return NextResponse.json(
        {
          success: false,

          error:
            "Unable to generate valid subcategory-based SEO keywords.",
        },
        {
          status: 422,
        }
      );
    }

    /* ========================================================
       SAVE RESULT
       
       IMPORTANT:
       This saves BOTH:
       - Gemini result
       - Groq result
       - Local fallback result
       
       So even a fallback generation becomes
       one-time for this business.
    ======================================================== */

    await db
      .update(
        businesses
      )
      .set({
        aiKeywordSuggestions:
          keywords.join(
            ", "
          ),

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          businesses.id,
          business.id
        )
      );

    console.log(
      "KEYWORD_GENERATION_SAVED:",
      {
        businessId:
          business.id,

        provider:
          aiResponse.provider,

        model:
          aiResponse.model,

        count:
          keywords.length,
      }
    );

    /* ========================================================
       RESPONSE
    ======================================================== */

    return NextResponse.json({
      success: true,

      generated: true,

      provider:
        aiResponse.provider,

      model:
        aiResponse.model,

      fallback:
        aiResponse.provider ===
        "local-fallback",

      keywords,

      business: {
        id:
          business.id,

        name:
          business.businessName ||
          business.name ||
          "",

        categoryName,

        subcategoryNames,

        city:
          business.city ||
          "",

        state:
          business.state ||
          "",
      },
    });
  } catch (error) {
    console.error(
      "KEYWORD_GENERATION_ERROR:",
      {
        name:
          error?.name,

        message:
          error?.message,

        stack:
          error?.stack,
      }
    );

    return NextResponse.json(
      {
        success: false,

        error:
          "Unable to generate SEO keywords.",
      },
      {
        status: 500,
      }
    );
  }
}