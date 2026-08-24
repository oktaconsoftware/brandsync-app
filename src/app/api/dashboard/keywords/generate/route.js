// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// const GEMINI_MODEL =
//   process.env.GEMINI_KEYWORD_MODEL ||
//   "gemini-2.0-flash";

// async function generateWithGemini(prompt) {
//   const apiKey = process.env.GEMINI_API_KEY;

//   if (!apiKey) {
//     throw new Error(
//       "GEMINI_API_KEY is not configured."
//     );
//   }

//   const response = await fetch(
//     `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         contents: [
//           {
//             role: "user",
//             parts: [
//               {
//                 text: prompt,
//               },
//             ],
//           },
//         ],
//         generationConfig: {
//           temperature: 0.6,
//           maxOutputTokens: 1200,
//           responseMimeType: "application/json",
//         },
//       }),
//     }
//   );

//   if (!response.ok) {
//     const errorText = await response.text();

//     throw new Error(
//       `Gemini request failed: ${errorText}`
//     );
//   }

//   const data = await response.json();

//   const text =
//     data?.candidates?.[0]?.content?.parts?.[0]
//       ?.text;

//   if (!text) {
//     throw new Error(
//       "Gemini returned an empty response."
//     );
//   }

//   return JSON.parse(text);
// }

// export async function POST() {
//   try {
//     // ==================================================
//     // 1. AUTH
//     // ==================================================
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           error: "Unauthorized",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     // ==================================================
//     // 2. BUSINESS
//     // ==================================================
//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName:
//           businesses.businessName,
//         name: businesses.name,
//         category: businesses.category,
//         businessType:
//           businesses.businessType,
//         description:
//           businesses.description,
//         city: businesses.city,
//         state: businesses.state,
//         pincode:
//           businesses.shippingPincode,
//         googleReviewUrl:
//           businesses.googleReviewUrl,
//         existingKeywords:
//           businesses.autoKeywords,
//       })
//       .from(businesses)
//       .where(
//         eq(
//           businesses.userId,
//           session.user.id
//         )
//       )
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     // ==================================================
//     // 3. EXISTING KEYWORDS
//     // ==================================================
//     const existingKeywords = String(
//       business.existingKeywords || ""
//     )
//       .split(",")
//       .map((item) => item.trim())
//       .filter(Boolean);

//     // ==================================================
//     // 4. AI PROMPT
//     // ==================================================
//     const prompt = `
// You are a local SEO keyword strategist.

// Generate exactly 15 HIGH-QUALITY local SEO keywords
// for the following business.

// BUSINESS DATA:
// Business name: ${
//       business.businessName ||
//       business.name ||
//       ""
//     }

// Category: ${business.category || ""}

// Business type: ${
//       business.businessType || ""
//     }

// Description: ${
//       business.description || ""
//     }

// City: ${business.city || ""}

// State: ${business.state || ""}

// Pincode: ${business.pincode || ""}

// Google review URL:
// ${business.googleReviewUrl || ""}

// Existing keywords:
// ${existingKeywords.join(", ")}

// REQUIREMENTS:

// 1. Use real local search intent.
// 2. Combine service/category + location naturally.
// 3. Include "near me" only where it makes SEO sense.
// 4. Do not create fake services.
// 5. Do not invent locations.
// 6. Avoid duplicate keywords.
// 7. Avoid keyword stuffing.
// 8. Prefer buyer-intent phrases.
// 9. Include a mix of:
//    - primary local keywords
//    - service keywords
//    - location keywords
//    - high-intent keywords
//    - natural conversational searches
// 10. Do not include the business name unless genuinely useful.
// 11. Do not include hashtags.
// 12. Each keyword should be concise.
// 13. Do not return keywords already present in Existing keywords.

// Return ONLY valid JSON in exactly this structure:

// {
//   "keywords": [
//     "keyword 1",
//     "keyword 2",
//     "keyword 3"
//   ]
// }
// `;

//     // ==================================================
//     // 5. GENERATE
//     // ==================================================
//     const result =
//       await generateWithGemini(prompt);

//     const generatedKeywords = Array.isArray(
//       result?.keywords
//     )
//       ? result.keywords
//       : [];

//     // ==================================================
//     // 6. CLEAN + DEDUPLICATE
//     // ==================================================
//     const existingSet = new Set(
//       existingKeywords.map((keyword) =>
//         keyword.toLowerCase()
//       )
//     );

//     const keywords = [
//       ...new Set(
//         generatedKeywords
//           .map((keyword) =>
//             String(keyword)
//               .replace(
//                 /["{}\[\]\\/]/g,
//                 ""
//               )
//               .replace(/\s+/g, " ")
//               .trim()
//           )
//           .filter(Boolean)
//           .filter(
//             (keyword) =>
//               !existingSet.has(
//                 keyword.toLowerCase()
//               )
//           )
//       ),
//     ].slice(0, 15);

//     return NextResponse.json({
//       success: true,
//       keywords,
//       business: {
//         name:
//           business.businessName ||
//           business.name ||
//           "",
//         category:
//           business.category || "",
//         city:
//           business.city || "",
//         state:
//           business.state || "",
//       },
//     });
//   } catch (error) {
//     console.error(
//       "KEYWORD_GENERATION_ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           error?.message ||
//           "Unable to generate SEO keywords.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }


// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, categories, subcategories } from "@/db/schema";
// import { eq, inArray } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// const GEMINI_MODEL = process.env.GEMINI_KEYWORD_MODEL || "gemini-2.0-flash";

// async function generateWithGemini(prompt) {
//   const apiKey = process.env.GEMINI_API_KEY;

//   if (!apiKey) {
//     throw new Error("GEMINI_API_KEY is not configured.");
//   }

//   const response = await fetch(
//     `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         contents: [
//           {
//             role: "user",
//             parts: [
//               {
//                 text: prompt,
//               },
//             ],
//           },
//         ],
//         generationConfig: {
//           temperature: 0.6,
//           maxOutputTokens: 1200,
//           responseMimeType: "application/json",
//         },
//       }),
//     }
//   );

//   if (!response.ok) {
//     const errorText = await response.text();
//     throw new Error(`Gemini request failed: ${errorText}`);
//   }

//   const data = await response.json();

//   const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

//   if (!text) {
//     throw new Error("Gemini returned an empty response.");
//   }

//   return JSON.parse(text);
// }

// export async function POST() {
//   try {
//     // ==================================================
//     // 1. AUTH
//     // ==================================================
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     // ==================================================
//     // 2. FETCH BUSINESS (Using new category/subcategory IDs)
//     // ==================================================
//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName: businesses.businessName,
//         name: businesses.name,
//         categoryId: businesses.categoryId,
//         subcategoryIds: businesses.subcategoryIds,
//         businessType: businesses.businessType,
//         description: businesses.description,
//         city: businesses.city,
//         state: businesses.state,
//         pincode: businesses.shippingPincode,
//         googleReviewUrl: businesses.googleReviewUrl,
//         existingKeywords: businesses.autoKeywords,
//       })
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business profile not found." },
//         { status: 404 }
//       );
//     }

//     // ==================================================
//     // 3. FETCH CATEGORY & SUBCATEGORY NAMES
//     // ==================================================
//     let categoryName = "";
//     let subcategoryNames = [];

//     if (business.categoryId) {
//       const catResult = await db
//         .select({ name: categories.name })
//         .from(categories)
//         .where(eq(categories.id, business.categoryId))
//         .limit(1);

//       if (catResult.length > 0) {
//         categoryName = catResult[0].name;
//       }
//     }

//     if (business.subcategoryIds && business.subcategoryIds.length > 0) {
//       const subResult = await db
//         .select({ name: subcategories.name })
//         .from(subcategories)
//         .where(inArray(subcategories.id, business.subcategoryIds));

//       subcategoryNames = subResult.map((sub) => sub.name);
//     }

//     // ==================================================
//     // 4. EXISTING KEYWORDS
//     // ==================================================
//     const existingKeywords = String(business.existingKeywords || "")
//       .split(",")
//       .map((item) => item.trim())
//       .filter(Boolean);

// // ==================================================
//     // 5. AI PROMPT (With Bulletproof Fallbacks)
//     // ==================================================
    
//     // Fallback logic so it never uses the generic word "business"
//     const safeCategory = categoryName || "Local Services";
//     const safeSubcategories = subcategoryNames.length > 0 
//       ? subcategoryNames.join(", ") 
//       : safeCategory;

//     const prompt = `
// You are an elite Local SEO Expert. Your goal is to generate exactly 15 high-converting local SEO keywords to help this business rank #1 on Google Maps and Search.

// BUSINESS DATA:
// Business Name: ${business.businessName || business.name || ""}
// Main Category: ${safeCategory}
// Core Services / Subcategories: ${safeSubcategories}
// City: ${business.city || "your city"}
// State: ${business.state || "your state"}

// Existing keywords to AVOID:
// ${existingKeywords.join(", ")}

// SEO GENERATION RULES:
// 1. PRIORITY #1 - DIRECT SERVICE MATCH: The majority of the keywords MUST include the exact Core Services (${safeSubcategories}).
// 2. Use these exact high-converting Local SEO formulas:
//    - "[Core Service]" 
//    - "[Core Service] [City]"
//    - "Best [Core Service] near me"
//    - "[Core Service] specialist [City]"
// 3. Do NOT invent services they don't offer. 
// 4. Do not include the business name. We are targeting customers who don't know the business yet.
// 5. Keep them punchy and exactly how a human types into Google (1 to 4 words maximum).
// 6. Return exactly 15 keywords.

// Return ONLY valid JSON in exactly this structure:
// {
//   "keywords": [
//     "keyword 1",
//     "keyword 2",
//     "keyword 3"
//   ]
// }
// `;

//     // ==================================================
//     // 6. GENERATE
//     // ==================================================
//     const result = await generateWithGemini(prompt);

//     const generatedKeywords = Array.isArray(result?.keywords)
//       ? result.keywords
//       : [];

//     // ==================================================
//     // 7. CLEAN + DEDUPLICATE
//     // ==================================================
//     const existingSet = new Set(
//       existingKeywords.map((keyword) => keyword.toLowerCase())
//     );

//     const keywords = [
//       ...new Set(
//         generatedKeywords
//           .map((keyword) =>
//             String(keyword)
//               .replace(/["{}\[\]\\/]/g, "")
//               .replace(/\s+/g, " ")
//               .trim()
//           )
//           .filter(Boolean)
//           .filter((keyword) => !existingSet.has(keyword.toLowerCase()))
//       ),
//     ].slice(0, 15);

//     return NextResponse.json({
//       success: true,
//       keywords,
//       business: {
//         name: business.businessName || business.name || "",
//         categoryName: categoryName,
//         subcategoryNames: subcategoryNames,
//         city: business.city || "",
//         state: business.state || "",
//       },
//     });
//   } catch (error) {
//     console.error("KEYWORD_GENERATION_ERROR:", error);

//     return NextResponse.json(
//       {
//         error: error?.message || "Unable to generate SEO keywords.",
//       },
//       {
//         status: 500,
//       }
//     );
// //   }

// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   categories,
//   subcategories,
// } from "@/db/schema";
// import { eq, inArray } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// // ============================================================
// // AI CONFIG
// // ============================================================

// const GEMINI_MODEL =
//   process.env.GEMINI_KEYWORD_MODEL || "gemini-3.6-flash";

// const GROQ_MODEL =
//   process.env.GROQ_MODEL || "openai/gpt-oss-120b";

// // ============================================================
// // JSON CLEANER
// // ============================================================

// function cleanJsonText(text) {
//   if (!text) return "";

//   return String(text)
//     .replace(/^```json\s*/i, "")
//     .replace(/^```\s*/i, "")
//     .replace(/\s*```$/i, "")
//     .trim();
// }

// // ============================================================
// // JSON PARSER
// // ============================================================

// function parseAiJson(text, provider) {
//   const cleaned = cleanJsonText(text);

//   if (!cleaned) {
//     throw new Error(
//       `${provider} returned an empty response.`
//     );
//   }

//   try {
//     return JSON.parse(cleaned);
//   } catch (error) {
//     console.error(
//       `${provider} invalid JSON:`,
//       cleaned
//     );

//     throw new Error(
//       `${provider} returned invalid JSON.`
//     );
//   }
// }

// // ============================================================
// // GEMINI
// // ============================================================

// async function generateWithGemini(prompt) {
//   const apiKey = process.env.GEMINI_API_KEY;

//   if (!apiKey) {
//     const error = new Error(
//       "GEMINI_API_KEY is not configured."
//     );

//     error.provider = "gemini";
//     error.status = 500;

//     throw error;
//   }

//   const response = await fetch(
//     `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
//       GEMINI_MODEL
//     )}:generateContent?key=${encodeURIComponent(apiKey)}`,
//     {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//       },

//       body: JSON.stringify({
//         contents: [
//           {
//             role: "user",

//             parts: [
//               {
//                 text: prompt,
//               },
//             ],
//           },
//         ],

//         generationConfig: {
//           temperature: 0.6,
//           maxOutputTokens: 1200,
//           responseMimeType: "application/json",
//         },
//       }),
//     }
//   );

//   const responseText = await response.text();

//   if (!response.ok) {
//     let errorData = null;

//     try {
//       errorData = JSON.parse(responseText);
//     } catch {
//       // Ignore
//     }

//     const error = new Error(
//       errorData?.error?.message ||
//         `Gemini request failed with status ${response.status}`
//     );

//     error.provider = "gemini";
//     error.status = response.status;
//     error.code = errorData?.error?.status;

//     console.error("GEMINI API ERROR:", {
//       status: response.status,
//       model: GEMINI_MODEL,
//       response: responseText,
//     });

//     throw error;
//   }

//   let data;

//   try {
//     data = JSON.parse(responseText);
//   } catch {
//     const error = new Error(
//       "Gemini returned an invalid API response."
//     );

//     error.provider = "gemini";
//     error.status = 502;

//     throw error;
//   }

//   const text = data?.candidates?.[0]?.content?.parts
//     ?.map((part) => part?.text || "")
//     .join("")
//     .trim();

//   if (!text) {
//     const error = new Error(
//       "Gemini returned an empty response."
//     );

//     error.provider = "gemini";
//     error.status = 502;

//     throw error;
//   }

//   return parseAiJson(text, "Gemini");
// }

// // ============================================================
// // GROQ
// // ============================================================

// async function generateWithGroq(prompt) {
//   const apiKey = process.env.GROQ_API_KEY;

//   if (!apiKey) {
//     const error = new Error(
//       "GROQ_API_KEY is not configured."
//     );

//     error.provider = "groq";
//     error.status = 500;

//     throw error;
//   }

//   const response = await fetch(
//     "https://api.groq.com/openai/v1/chat/completions",
//     {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${apiKey}`,
//       },

//       body: JSON.stringify({
//         model: GROQ_MODEL,

//         messages: [
//           {
//             role: "system",
//             content:
//               "Return only valid JSON. Do not return markdown, code fences, explanations, or additional text.",
//           },

//           {
//             role: "user",
//             content: prompt,
//           },
//         ],

//         temperature: 0.6,

//         max_tokens: 1200,

//         response_format: {
//           type: "json_object",
//         },
//       }),
//     }
//   );

//   const responseText = await response.text();

//   if (!response.ok) {
//     let errorData = null;

//     try {
//       errorData = JSON.parse(responseText);
//     } catch {
//       // Ignore
//     }

//     const error = new Error(
//       errorData?.error?.message ||
//         `Groq request failed with status ${response.status}`
//     );

//     error.provider = "groq";
//     error.status = response.status;
//     error.code = errorData?.error?.code;

//     console.error("GROQ API ERROR:", {
//       status: response.status,
//       model: GROQ_MODEL,
//       response: responseText,
//     });

//     throw error;
//   }

//   let data;

//   try {
//     data = JSON.parse(responseText);
//   } catch {
//     const error = new Error(
//       "Groq returned an invalid API response."
//     );

//     error.provider = "groq";
//     error.status = 502;

//     throw error;
//   }

//   const text =
//     data?.choices?.[0]?.message?.content?.trim();

//   if (!text) {
//     const error = new Error(
//       "Groq returned an empty response."
//     );

//     error.provider = "groq";
//     error.status = 502;

//     throw error;
//   }

//   return parseAiJson(text, "Groq");
// }

// // ============================================================
// // GEMINI → GROQ FALLBACK
// // ============================================================

// async function generateWithFallback(prompt) {
//   let geminiError = null;

//   // ==========================================================
//   // GEMINI FIRST
//   // ==========================================================

//   try {
//     console.log(
//       `Trying Gemini: ${GEMINI_MODEL}`
//     );

//     const result =
//       await generateWithGemini(prompt);

//     console.log(
//       `Gemini successful: ${GEMINI_MODEL}`
//     );

//     return {
//       provider: "gemini",
//       model: GEMINI_MODEL,
//       result,
//     };
//   } catch (error) {
//     geminiError = error;

//     console.error("Gemini failed:", {
//       status: error?.status,
//       code: error?.code,
//       message: error?.message,
//     });
//   }

//   // ==========================================================
//   // GROQ FALLBACK
//   // ==========================================================

//   try {
//     console.log(
//       `Falling back to Groq: ${GROQ_MODEL}`
//     );

//     const result =
//       await generateWithGroq(prompt);

//     console.log(
//       `Groq successful: ${GROQ_MODEL}`
//     );

//     return {
//       provider: "groq",
//       model: GROQ_MODEL,
//       result,
//     };
//   } catch (groqError) {
//     console.error("Groq failed:", {
//       status: groqError?.status,
//       code: groqError?.code,
//       message: groqError?.message,
//     });

//     const error = new Error(
//       `Both AI providers failed. Gemini: ${
//         geminiError?.message ||
//         "Unknown Gemini error"
//       }. Groq: ${
//         groqError?.message ||
//         "Unknown Groq error"
//       }.`
//     );

//     error.provider = "both";
//     error.status = 503;

//     throw error;
//   }
// }

// // ============================================================
// // POST
// // ============================================================

// export async function POST() {
//   try {
//     // ========================================================
//     // 1. AUTH
//     // ========================================================

//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Unauthorized",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     // ========================================================
//     // 2. FETCH BUSINESS
//     // ========================================================

//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName: businesses.businessName,
//         name: businesses.name,
//         categoryId: businesses.categoryId,
//         subcategoryIds:
//           businesses.subcategoryIds,
//         businessType:
//           businesses.businessType,
//         description:
//           businesses.description,
//         city: businesses.city,
//         state: businesses.state,
//         pincode:
//           businesses.shippingPincode,
//         googleReviewUrl:
//           businesses.googleReviewUrl,
//         existingKeywords:
//           businesses.autoKeywords,
//       })
//       .from(businesses)
//       .where(
//         eq(
//           businesses.userId,
//           session.user.id
//         )
//       )
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Business profile not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     // ========================================================
//     // 3. CHECK EXISTING GENERATED KEYWORDS
//     // ========================================================

//     const storedKeywords =
//       String(
//         business.existingKeywords || ""
//       )
//         .split(",")
//         .map((item) => item.trim())
//         .filter(Boolean);

//     // ========================================================
//     // IMPORTANT:
//     // IF KEYWORDS ALREADY EXIST, DO NOT GENERATE AGAIN
//     // ========================================================

//     if (storedKeywords.length > 0) {
//       console.log(
//         "Keywords already generated. Returning saved keywords."
//       );

//       return NextResponse.json({
//         success: true,

//         generated: false,

//         provider: "database",

//         model: null,

//         keywords: storedKeywords.slice(0, 15),

//         business: {
//           name:
//             business.businessName ||
//             business.name ||
//             "",

//           categoryName: "",

//           subcategoryNames: [],

//           city:
//             business.city || "",

//           state:
//             business.state || "",
//         },
//       });
//     }

//     // ========================================================
//     // 4. FETCH CATEGORY & SUBCATEGORY NAMES
//     // ========================================================

//     let categoryName = "";

//     let subcategoryNames = [];

//     if (business.categoryId) {
//       const catResult = await db
//         .select({
//           name: categories.name,
//         })
//         .from(categories)
//         .where(
//           eq(
//             categories.id,
//             business.categoryId
//           )
//         )
//         .limit(1);

//       if (catResult.length > 0) {
//         categoryName =
//           catResult[0]?.name || "";
//       }
//     }

//     if (
//       Array.isArray(
//         business.subcategoryIds
//       ) &&
//       business.subcategoryIds.length > 0
//     ) {
//       const subResult = await db
//         .select({
//           name: subcategories.name,
//         })
//         .from(subcategories)
//         .where(
//           inArray(
//             subcategories.id,
//             business.subcategoryIds
//           )
//         );

//       subcategoryNames = subResult
//         .map(
//           (sub) => sub?.name
//         )
//         .filter(Boolean);
//     }

//     // ========================================================
//     // 5. EXISTING KEYWORDS FOR PROMPT
//     // ========================================================

//     const existingKeywords =
//       storedKeywords;

//     // ========================================================
//     // 6. SAFE FALLBACKS
//     // ========================================================

//     const safeCategory =
//       categoryName ||
//       "Local Services";

//     const safeSubcategories =
//       subcategoryNames.length > 0
//         ? subcategoryNames.join(", ")
//         : safeCategory;

//     // ========================================================
//     // 7. YOUR EXACT PROMPT
//     // ========================================================

//     const prompt = `
// You are an elite Local SEO Expert. Your goal is to generate exactly 15 high-converting local SEO keywords to help this business rank #1 on Google Maps and Search. 
 
// BUSINESS DATA: 
// Business Name: ${business.businessName || business.name || ""} 
// Main Category: ${safeCategory} 
// Core Services / Subcategories: ${safeSubcategories} 
// City: ${business.city || "your city"} 
// State: ${business.state || "your state"} 
 
// Existing keywords to AVOID: 
// ${existingKeywords.join(", ")} 
 
// SEO GENERATION RULES: 
// 1. PRIORITY #1 - DIRECT SERVICE MATCH: The majority of the keywords MUST include the exact Core Services (${safeSubcategories}). 
// 2. Use these exact high-converting Local SEO formulas: 
//    - "[Core Service]"  
//    - "[Core Service] [City]" 
//    - "Best [Core Service] near me" 
//    - "[Core Service] specialist [City]" 
// 3. Do NOT invent services they don't offer.  
// 4. Do not include the business name. We are targeting customers who don't know the business yet. 
// 5. Keep them punchy and exactly how a human types into Google (1 to 4 words maximum). 
// 6. Return exactly 15 keywords. 
 
// Return ONLY valid JSON in exactly this structure: 
// { 
//   "keywords": [ 
//     "keyword 1", 
//     "keyword 2", 
//     "keyword 3" 
//   ] 
// } 
// `;

//     // ========================================================
//     // 8. GENERATE ONCE
//     // ========================================================

//     const aiResponse =
//       await generateWithFallback(
//         prompt
//       );

//     const result =
//       aiResponse?.result || {};

//     // ========================================================
//     // 9. GET GENERATED KEYWORDS
//     // ========================================================

//     const generatedKeywords =
//       Array.isArray(
//         result?.keywords
//       )
//         ? result.keywords
//         : [];

//     // ========================================================
//     // 10. CLEAN KEYWORDS
//     // ========================================================

//     const existingSet =
//       new Set(
//         existingKeywords.map(
//           (keyword) =>
//             keyword
//               .toLowerCase()
//               .trim()
//         )
//       );

//     const keywords = [
//       ...new Set(
//         generatedKeywords
//           .map((keyword) =>
//             String(keyword)
//               .replace(
//                 /["{}\[\]\\/]/g,
//                 ""
//               )
//               .replace(
//                 /\s+/g,
//                 " "
//               )
//               .trim()
//           )
//           .filter(Boolean)
//           .filter(
//             (keyword) =>
//               !existingSet.has(
//                 keyword
//                   .toLowerCase()
//                   .trim()
//               )
//           )
//       ),
//     ].slice(0, 15);

//     // ========================================================
//     // 11. VALIDATE
//     // ========================================================

//     if (keywords.length === 0) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "AI did not generate usable keywords.",
//         },
//         {
//           status: 502,
//         }
//       );
//     }

//     // ========================================================
//     // 12. SAVE KEYWORDS TO DATABASE
//     // ========================================================

//     const keywordsToStore =
//       keywords.join(", ");

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords:
//           keywordsToStore,
//       })
//       .where(
//         eq(
//           businesses.id,
//           business.id
//         )
//       );

//     console.log(
//       "Keywords saved successfully."
//     );

//     // ========================================================
//     // 13. RETURN NEWLY GENERATED KEYWORDS
//     // ========================================================

//     return NextResponse.json({
//       success: true,

//       generated: true,

//       provider:
//         aiResponse.provider,

//       model:
//         aiResponse.model,

//       keywords,

//       business: {
//         name:
//           business.businessName ||
//           business.name ||
//           "",

//         categoryName,

//         subcategoryNames,

//         city:
//           business.city || "",

//         state:
//           business.state || "",
//       },
//     });
//   } catch (error) {
//     console.error(
//       "KEYWORD_GENERATION_ERROR:",
//       error
//     );

//     // ========================================================
//     // BOTH PROVIDERS FAILED
//     // ========================================================

//     if (
//       error?.provider === "both"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,

//           error:
//             error?.message ||
//             "Gemini and Groq generation failed.",

//           code:
//             "AI_PROVIDERS_FAILED",
//         },
//         {
//           status: 503,
//         }
//       );
//     }

//     return NextResponse.json(
//       {
//         success: false,

//         error:
//           error?.message ||
//           "Unable to generate SEO keywords.",
//       },
//       {
//         status:
//           error?.status &&
//           Number.isInteger(
//             error.status
//           )
//             ? error.status
//             : 500,
//       }
//     );
//   }
// }

// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   categories,
//   subcategories,
// } from "@/db/schema";
// import { eq, inArray } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// // ============================================================
// // AI CONFIG
// // ============================================================

// const GEMINI_MODEL =
//   process.env.GEMINI_KEYWORD_MODEL ||
//   "gemini-3.6-flash";

// const GROQ_MODEL =
//   process.env.GROQ_MODEL ||
//   "openai/gpt-oss-120b";

// const MAX_AI_KEYWORDS = 15;

// // ============================================================
// // NORMALIZE KEYWORD
// // ============================================================

// function normalizeKeyword(value) {
//   return String(value || "")
//     // Remove HTML/SVG accidentally returned by AI/data
//     .replace(/<[^>]*>/g, " ")
//     .replace(/\bsvg\b/gi, " ")
//     .replace(/["{}\[\]\\/]/g, "")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// // ============================================================
// // UNIQUE KEYWORDS
// // ============================================================

// function uniqueKeywords(keywords) {
//   const seen = new Set();
//   const result = [];

//   for (const value of keywords || []) {
//     const keyword = normalizeKeyword(value);

//     if (!keyword) {
//       continue;
//     }

//     const key = keyword.toLowerCase();

//     if (seen.has(key)) {
//       continue;
//     }

//     seen.add(key);
//     result.push(keyword);
//   }

//   return result;
// }

// // ============================================================
// // PARSE STORED COMMA-SEPARATED KEYWORDS
// // ============================================================

// function parseStoredKeywords(value) {
//   if (
//     value === null ||
//     value === undefined ||
//     value === ""
//   ) {
//     return [];
//   }

//   // Already an array
//   if (Array.isArray(value)) {
//     return uniqueKeywords(
//       value
//         .map(normalizeKeyword)
//         .filter(Boolean)
//     );
//   }

//   const text =
//     String(value).trim();

//   if (!text) {
//     return [];
//   }

//   // Try JSON first
//   try {
//     const parsed =
//       JSON.parse(text);

//     if (Array.isArray(parsed)) {
//       return uniqueKeywords(
//         parsed
//           .map(normalizeKeyword)
//           .filter(Boolean)
//       );
//     }
//   } catch {
//     // Not JSON, continue as CSV
//   }

//   return uniqueKeywords(
//     text
//       .split(",")
//       .map(normalizeKeyword)
//       .filter(Boolean)
//   );
// }

// // ============================================================
// // CLEAN JSON TEXT
// // ============================================================

// function cleanJsonText(text) {
//   return String(text || "")
//     .replace(/^```json\s*/i, "")
//     .replace(/^```\s*/i, "")
//     .replace(/\s*```$/i, "")
//     .trim();
// }

// // ============================================================
// // PARSE AI JSON
// // ============================================================

// function parseAiJson(text, provider) {
//   const cleaned = cleanJsonText(text);

//   if (!cleaned) {
//     throw new Error(
//       `${provider} returned an empty response.`
//     );
//   }

//   try {
//     return JSON.parse(cleaned);
//   } catch (error) {
//     console.error(
//       `${provider} invalid JSON:`,
//       cleaned
//     );

//     throw new Error(
//       `${provider} returned invalid JSON.`
//     );
//   }
// }

// // ============================================================
// // CHECK WHETHER KEYWORD MATCHES REAL SUBCATEGORY
// // ============================================================

// function keywordMatchesSubcategory(
//   keyword,
//   subcategoryNames
// ) {
//   const lowerKeyword =
//     normalizeKeyword(keyword).toLowerCase();

//   if (!lowerKeyword) {
//     return false;
//   }

//   const normalizedServices =
//     subcategoryNames
//       .map((item) =>
//         normalizeKeyword(item).toLowerCase()
//       )
//       .filter(Boolean);

//   // If there are real subcategories,
//   // the keyword MUST contain at least one.
//   if (normalizedServices.length > 0) {
//     return normalizedServices.some(
//       (service) =>
//         lowerKeyword.includes(service)
//     );
//   }

//   return false;
// }

// // ============================================================
// // GENERIC / BAD KEYWORD CHECK
// // ============================================================

// function isGenericKeyword(keyword) {
//   const lower =
//     normalizeKeyword(keyword).toLowerCase();

//   if (!lower) {
//     return true;
//   }

//   const blockedPhrases = [
//     "business",
//     "businesses",
//     "company",
//     "companies",
//     "local business",
//     "trusted business",
//     "top rated business",
//     "affordable business",
//     "premium business",
//     "professional business",
//     "highly recommended business",
//     "local company",
//     "professional service",
//     "professional services",
//     "local service",
//     "local services",
//     "customer reviews",
//     "business customer reviews",
//   ];

//   return blockedPhrases.some(
//     (phrase) =>
//       lower === phrase ||
//       lower.includes(phrase)
//   );
// }

// // ============================================================
// // GEMINI
// // ============================================================

// async function generateWithGemini(prompt) {
//   const apiKey =
//     process.env.GEMINI_API_KEY;

//   if (!apiKey) {
//     const error = new Error(
//       "GEMINI_API_KEY is not configured."
//     );

//     error.provider = "gemini";
//     error.status = 500;

//     throw error;
//   }

//   const response = await fetch(
//     `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
//       GEMINI_MODEL
//     )}:generateContent?key=${encodeURIComponent(
//       apiKey
//     )}`,
//     {
//       method: "POST",
//       headers: {
//         "Content-Type":
//           "application/json",
//       },

//       body: JSON.stringify({
//         contents: [
//           {
//             role: "user",
//             parts: [
//               {
//                 text: prompt,
//               },
//             ],
//           },
//         ],

//         generationConfig: {
//           temperature: 0.6,
//           maxOutputTokens: 400,
//           responseMimeType:
//             "application/json",
//         },
//       }),
//     }
//   );

//   const responseText =
//     await response.text();

//   if (!response.ok) {
//     let errorData = null;

//     try {
//       errorData =
//         JSON.parse(responseText);
//     } catch {}

//     const error = new Error(
//       errorData?.error?.message ||
//         `Gemini request failed with status ${response.status}`
//     );

//     error.provider = "gemini";
//     error.status = response.status;
//     error.code =
//       errorData?.error?.status;

//     console.error(
//       "GEMINI API ERROR:",
//       {
//         status: response.status,
//         model: GEMINI_MODEL,
//         response: responseText,
//       }
//     );

//     throw error;
//   }

//   let data;

//   try {
//     data = JSON.parse(
//       responseText
//     );
//   } catch {
//     const error = new Error(
//       "Gemini returned an invalid API response."
//     );

//     error.provider = "gemini";
//     error.status = 502;

//     throw error;
//   }

//   const text =
//     data?.candidates?.[0]?.content?.parts
//       ?.map(
//         (part) => part?.text || ""
//       )
//       .join("")
//       .trim();

//   if (!text) {
//     const error = new Error(
//       "Gemini returned an empty response."
//     );

//     error.provider = "gemini";
//     error.status = 502;

//     throw error;
//   }

//   return parseAiJson(
//     text,
//     "Gemini"
//   );
// }

// // ============================================================
// // GROQ
// // ============================================================

// async function generateWithGroq(prompt) {
//   const apiKey = process.env.GROQ_API_KEY;

//   if (!apiKey) {
//     const error = new Error(
//       "GROQ_API_KEY is not configured."
//     );

//     error.provider = "groq";
//     error.status = 500;

//     throw error;
//   }

//   const response = await fetch(
//     "https://api.groq.com/openai/v1/chat/completions",
//     {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${apiKey}`,
//       },

//       body: JSON.stringify({
//         model: GROQ_MODEL,

//         messages: [
//           {
//             role: "system",
//             content:
//               "You are an expert Local SEO keyword generator. Return ONLY the requested JSON object. Never return markdown, code fences, HTML, SVG, explanations, or any text outside the JSON object.",
//           },
//           {
//             role: "user",
//             content: prompt,
//           },
//         ],

//         temperature: 0.6,

//         max_tokens: 400,
//       }),
//     }
//   );

//   const responseText = await response.text();

//   console.log("GROQ HTTP STATUS:", response.status);
//   console.log("GROQ RAW RESPONSE:", responseText);

//   if (!response.ok) {
//     let errorData = null;

//     try {
//       errorData = JSON.parse(responseText);
//     } catch {
//       // Ignore
//     }

//     const error = new Error(
//       errorData?.error?.message ||
//         `Groq request failed with status ${response.status}`
//     );

//     error.provider = "groq";
//     error.status = response.status;
//     error.code =
//       errorData?.error?.code;

//     throw error;
//   }

//   let data;

//   try {
//     data = JSON.parse(responseText);
//   } catch {
//     const error = new Error(
//       "Groq returned invalid JSON from the API."
//     );

//     error.provider = "groq";
//     error.status = 502;

//     throw error;
//   }

//   console.log(
//     "GROQ PARSED RESPONSE:",
//     JSON.stringify(data, null, 2)
//   );

//   const choice = data?.choices?.[0];

//   if (!choice) {
//     const error = new Error(
//       `Groq returned no choices: ${responseText}`
//     );

//     error.provider = "groq";
//     error.status = 502;

//     throw error;
//   }

//   // ----------------------------------------------------------
//   // GPT-OSS MAY RETURN CONTENT OR A REFUSAL / OTHER MESSAGE
//   // ----------------------------------------------------------

//   let text =
//     choice?.message?.content ||
//     choice?.message?.text ||
//     "";

//   text = String(text).trim();

//   // ----------------------------------------------------------
//   // CONTENT EMPTY
//   // ----------------------------------------------------------

//   if (!text) {
//     console.error(
//       "GROQ EMPTY CONTENT:",
//       {
//         finish_reason:
//           choice?.finish_reason,

//         message:
//           choice?.message,

//         choice,
//       }
//     );

//     const error = new Error(
//       `Groq returned an empty response. Finish reason: ${
//         choice?.finish_reason ||
//         "unknown"
//       }`
//     );

//     error.provider = "groq";
//     error.status = 502;

//     throw error;
//   }

//   console.log(
//     "GROQ AI TEXT:",
//     text
//   );

//   // ----------------------------------------------------------
//   // PARSE AI JSON
//   // ----------------------------------------------------------

//   return parseAiJson(
//     text,
//     "Groq"
//   );
// }

// // ============================================================
// // GEMINI → GROQ FALLBACK
// // ============================================================
// // ============================================================
// // LOCAL SUBCATEGORY FALLBACK
// // ============================================================

// function buildLocalKeywordFallback({
//   subcategoryNames,
//   city,
// }) {
//   const services = Array.isArray(
//     subcategoryNames
//   )
//     ? subcategoryNames
//         .map(normalizeKeyword)
//         .filter(Boolean)
//     : [];

//   const safeCity =
//     normalizeKeyword(city);

//   const keywords = [];

//   for (const service of services) {
//     // 1. Core service
//     keywords.push(service);

//     // 2. Service + city
//     if (safeCity) {
//       keywords.push(
//         `${service} ${safeCity}`
//       );
//     }

//     // 3. Best service near me
//     keywords.push(
//       `Best ${service} near me`
//     );

//     // 4. Service specialist city
//     if (safeCity) {
//       keywords.push(
//         `${service} specialist ${safeCity}`
//       );
//     }

//     // Additional local variations
//     if (safeCity) {
//       keywords.push(
//         `${service} in ${safeCity}`
//       );

//       keywords.push(
//         `${service} near me`
//       );
//     }
//   }

//   return uniqueKeywords(
//     keywords
//   ).slice(
//     0,
//     MAX_AI_KEYWORDS
//   );
// }
// // ============================================================
// // GEMINI → GROQ → LOCAL FALLBACK
// // ============================================================

// async function generateWithFallback(prompt) {
//   let geminiError = null;
//   let groqError = null;

//   // ==========================================================
//   // 1. GEMINI
//   // ==========================================================

//   try {
//     console.log(
//       `Trying Gemini: ${GEMINI_MODEL}`
//     );

//     const result =
//       await generateWithGemini(
//         prompt
//       );

//     console.log(
//       `Gemini successful: ${GEMINI_MODEL}`
//     );

//     return {
//       provider: "gemini",
//       model: GEMINI_MODEL,
//       result,
//     };
//   } catch (error) {
//     geminiError = error;

//     console.error(
//       "Gemini failed:",
//       {
//         status: error?.status,
//         code: error?.code,
//         message: error?.message,
//       }
//     );
//   }

//   // ==========================================================
//   // 2. GROQ
//   // ==========================================================

//   try {
//     console.log(
//       `Falling back to Groq: ${GROQ_MODEL}`
//     );

//     const result =
//       await generateWithGroq(
//         prompt
//       );

//     console.log(
//       `Groq successful: ${GROQ_MODEL}`
//     );

//     return {
//       provider: "groq",
//       model: GROQ_MODEL,
//       result,
//     };
//   } catch (error) {
//     groqError = error;

//     console.error(
//       "Groq failed:",
//       {
//         status: error?.status,
//         code: error?.code,
//         message: error?.message,
//       }
//     );
//   }

//   // ==========================================================
//   // 3. RETURN LOCAL FALLBACK SIGNAL
//   // ==========================================================

//   console.warn(
//     "Gemini and Groq both failed. Using local subcategory fallback."
//   );

//   return {
//     provider: "local-fallback",
//     model: "subcategory-template",
//     result: null,
//     geminiError,
//     groqError,
//   };
// }

// // ============================================================
// // BUILD DETERMINISTIC FALLBACK KEYWORDS
// // ============================================================

// function buildFallbackKeywords({
//   subcategoryNames,
//   city,
// }) {
//   const result = [];

//   for (const subcategory of subcategoryNames) {
//     const service =
//       normalizeKeyword(
//         subcategory
//       );

//     if (!service) {
//       continue;
//     }

//     const cleanCity =
//       normalizeKeyword(
//         city
//       );

//     result.push(service);

//     if (cleanCity) {
//       result.push(
//         `${service} ${cleanCity}`
//       );

//       result.push(
//         `${service} in ${cleanCity}`
//       );

//       result.push(
//         `${service} specialist ${cleanCity}`
//       );
//     }

//     result.push(
//       `best ${service} near me`
//     );
//   }

//   return uniqueKeywords(
//     result
//   );
// }

// // ============================================================
// // POST
// // ============================================================

// export async function POST() {
//   try {
//     // ========================================================
//     // 1. AUTH
//     // ========================================================

//     const session =
//       await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Unauthorized",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     // ========================================================
//     // 2. BUSINESS
//     // ========================================================

//     const [business] =
//       await db
//         .select({
//           id: businesses.id,

//           businessName:
//             businesses.businessName,

//           name:
//             businesses.name,

//           categoryId:
//             businesses.categoryId,

//           subcategoryIds:
//             businesses.subcategoryIds,

//           city:
//             businesses.city,

//           state:
//             businesses.state,

//           autoKeywords:
//             businesses.autoKeywords,

//           aiKeywordSuggestions:
//             businesses.aiKeywordSuggestions,
//         })

//         .from(
//           businesses
//         )

//         .where(
//           eq(
//             businesses.userId,
//             session.user.id
//           )
//         )

//         .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Business profile not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     // ========================================================
//     // 3. CATEGORY
//     // ========================================================

//     let categoryName = "";

//     if (
//       business.categoryId
//     ) {
//       const result =
//         await db
//           .select({
//             name:
//               categories.name,
//           })
//           .from(
//             categories
//           )
//           .where(
//             eq(
//               categories.id,
//               business.categoryId
//             )
//           )
//           .limit(1);

//       categoryName =
//         result?.[0]?.name ||
//         "";
//     }

//     // ========================================================
// // 4. SUBCATEGORIES
// // ========================================================

// let subcategoryNames = [];

// // Normalize PostgreSQL integer[] values safely.
// // Handles both:
// //   [3, 2, 5]
// // and, if older data/driver returns:
// //   ["3", "2", "5"]
// const safeSubcategoryIds =
//   Array.isArray(
//     business.subcategoryIds
//   )
//     ? business.subcategoryIds
//         .map((id) => Number(id))
//         .filter(
//           (id) =>
//             Number.isInteger(id) &&
//             id > 0
//         )
//     : [];

// if (
//   safeSubcategoryIds.length > 0
// ) {
//   const result =
//     await db
//       .select({
//         name:
//           subcategories.name,
//       })
//       .from(
//         subcategories
//       )
//       .where(
//         inArray(
//           subcategories.id,
//           safeSubcategoryIds
//         )
//       );

//   subcategoryNames =
//     result
//       .map((item) =>
//         normalizeKeyword(
//           item?.name
//         )
//       )
//       .filter(Boolean);
// }

// console.log(
//   "KEYWORD SUBCATEGORY DEBUG:",
//   {
//     raw:
//       business.subcategoryIds,

//     normalized:
//       safeSubcategoryIds,

//     rawTypes:
//       Array.isArray(
//         business.subcategoryIds
//       )
//         ? business.subcategoryIds.map(
//             (id) => typeof id
//           )
//         : [],
//   }
// );

//     // ========================================================
//     // 5. EXISTING ACTIVE KEYWORDS
//     // ========================================================

//     const existingKeywords =
//       parseStoredKeywords(
//         business.autoKeywords
//       );

//     const existingSet =
//       new Set(
//         existingKeywords.map(
//           (keyword) =>
//             keyword.toLowerCase()
//         )
//       );

//     // ========================================================
//     // 6. VALIDATE STORED AI SUGGESTIONS
//     // ========================================================

//     const storedAiSuggestions =
//       parseStoredKeywords(
//         business.aiKeywordSuggestions
//       );

//     const validStoredSuggestions =
//       storedAiSuggestions
//         .filter(
//           (keyword) =>
//             !isGenericKeyword(
//               keyword
//             )
//         )
//         .filter(
//           (keyword) => {
//             if (
//               subcategoryNames.length ===
//               0
//             ) {
//               return true;
//             }

//             return keywordMatchesSubcategory(
//               keyword,
//               subcategoryNames
//             );
//           }
//         )
//         .filter(
//           (keyword) =>
//             !existingSet.has(
//               keyword.toLowerCase()
//             )
//         )
//         .slice(
//           0,
//           MAX_AI_KEYWORDS
//         );

//     /*
//      * Return saved suggestions ONLY when they are
//      * still valid for the current business.
//      *
//      * This prevents old "business" suggestions
//      * from being returned forever.
//      */

//     if (
//       validStoredSuggestions.length >=
//       Math.min(
//         MAX_AI_KEYWORDS,
//         subcategoryNames.length > 0
//           ? 1
//           : MAX_AI_KEYWORDS
//       )
//     ) {
//       return NextResponse.json({
//         success: true,

//         generated: false,

//         provider: "database",

//         model: null,

//         keywords:
//           validStoredSuggestions,

//         business: {
//           id: business.id,

//           name:
//             business.businessName ||
//             business.name ||
//             "",

//           categoryName,

//           subcategoryNames,

//           city:
//             business.city || "",

//           state:
//             business.state || "",
//         },
//       });
//     }

//     // ========================================================
//     // 7. SAFE PROMPT VALUES
//     // ========================================================

//     const safeCategory =
//       categoryName ||
//       "Local Services";

//     const safeSubcategories =
//       subcategoryNames.length >
//       0
//         ? subcategoryNames.join(
//             ", "
//           )
//         : safeCategory;

//     // ========================================================
//     // 8. YOUR EXACT PROMPT
//     // ========================================================

//     const prompt = `
// You are an elite Local SEO Expert. Your goal is to generate exactly 15 high-converting local SEO keywords to help this business rank #1 on Google Maps and Search. 
 
// BUSINESS DATA: 
// Business Name: ${business.businessName || business.name || ""} 
// Main Category: ${safeCategory} 
// Core Services / Subcategories: ${safeSubcategories} 
// City: ${business.city || "your city"} 
// State: ${business.state || "your state"} 
 
// Existing keywords to AVOID: 
// ${existingKeywords.join(", ")} 
 
// SEO GENERATION RULES: 
// 1. PRIORITY #1 - DIRECT SERVICE MATCH: The majority of the keywords MUST include the exact Core Services (${safeSubcategories}). 
// 2. Use these exact high-converting Local SEO formulas: 
//    - "[Core Service]"  
//    - "[Core Service] [City]" 
//    - "Best [Core Service] near me" 
//    - "[Core Service] specialist [City]" 
// 3. Do NOT invent services they don't offer.  
// 4. Do not include the business name. We are targeting customers who don't know the business yet. 
// 5. Keep them punchy and exactly how a human types into Google (1 to 4 words maximum). 
// 6. Return exactly 15 keywords. 
 
// Return ONLY valid JSON in exactly this structure: 
// { 
//   "keywords": [ 
//     "keyword 1", 
//     "keyword 2", 
//     "keyword 3" 
//   ] 
// } 
// `;

//     // ========================================================
//     // 9. AI GENERATION
//     // ========================================================

// // ========================================================
// // AI GENERATION
// // GEMINI → GROQ → LOCAL FALLBACK
// // ========================================================

// const aiResponse =
//   await generateWithFallback(
//     prompt
//   );

// let rawKeywords = [];

// if (
//   aiResponse?.provider ===
//   "local-fallback"
// ) {
//   // ======================================================
//   // BOTH AI PROVIDERS FAILED
//   // USE SUBCATEGORY-BASED LOCAL GENERATION
//   // ======================================================

//   rawKeywords =
//     buildLocalKeywordFallback({
//       subcategoryNames,
//       city:
//         business.city ||
//         "",
//     });

//   console.log(
//     "LOCAL FALLBACK KEYWORDS:",
//     rawKeywords
//   );
// } else {
//   rawKeywords =
//     Array.isArray(
//       aiResponse?.result?.keywords
//     )
//       ? aiResponse.result.keywords
//       : [];
// }

//     // ========================================================
//     // 10. STRICT VALIDATION
//     // ========================================================

//     let keywords =
//       uniqueKeywords(
//         rawKeywords
//           .filter(Boolean)
//           .filter(
//             (keyword) =>
//               !isGenericKeyword(
//                 keyword
//               )
//           )
//           .filter(
//             (keyword) =>
//               !existingSet.has(
//                 normalizeKeyword(
//                   keyword
//                 ).toLowerCase()
//               )
//           )
//           .filter(
//             (keyword) => {
//               if (
//                 subcategoryNames.length ===
//                 0
//               ) {
//                 return true;
//               }

//               return keywordMatchesSubcategory(
//                 keyword,
//                 subcategoryNames
//               );
//             }
//           )
//       );

//     // ========================================================
//     // 11. DETERMINISTIC FALLBACK
//     // ========================================================

//     /*
//      * The user's primary requirement is:
//      *
//      * 15 useful keywords
//      * based on actual subcategories.
//      *
//      * Therefore, if Gemini/Groq returns generic
//      * keywords, we build valid service-based
//      * combinations ourselves.
//      */

//     if (
//       keywords.length <
//       MAX_AI_KEYWORDS
//     ) {
//       const fallbackKeywords =
//         buildFallbackKeywords({
//           subcategoryNames,
//           city:
//             business.city ||
//             "",
//         });

//       keywords =
//         uniqueKeywords([
//           ...keywords,
//           ...fallbackKeywords,
//         ])
//           .filter(
//             (keyword) =>
//               !isGenericKeyword(
//                 keyword
//               )
//           )
//           .filter(
//             (keyword) =>
//               !existingSet.has(
//                 keyword.toLowerCase()
//               )
//           )
//           .filter(
//             (keyword) => {
//               if (
//                 subcategoryNames.length ===
//                 0
//               ) {
//                 return true;
//               }

//               return keywordMatchesSubcategory(
//                 keyword,
//                 subcategoryNames
//               );
//             }
//           )
//           .slice(
//             0,
//             MAX_AI_KEYWORDS
//           );
//     }

//     // ========================================================
//     // 12. FINAL VALIDATION
//     // ========================================================

//     if (
//       keywords.length ===
//       0
//     ) {
//       return NextResponse.json(
//         {
//           success: false,

//           error:
//             "Unable to generate valid subcategory-based SEO keywords.",
//         },
//         {
//           status: 502,
//         }
//       );
//     }

//     // ========================================================
//     // 13. SAVE ONLY AI SUGGESTIONS
//     // ========================================================

//     await db
//       .update(
//         businesses
//       )
//       .set({
//         aiKeywordSuggestions:
//           keywords.join(
//             ", "
//           ),

//         updatedAt:
//           new Date(),
//       })
//       .where(
//         eq(
//           businesses.id,
//           business.id
//         )
//       );

//     // ========================================================
//     // 14. LOG
//     // ========================================================

//     console.log(
//       "AI SEO KEYWORDS GENERATED:",
//       {
//         provider:
//           aiResponse.provider,

//         model:
//           aiResponse.model,

//         category:
//           categoryName,

//         subcategories:
//           subcategoryNames,

//         city:
//           business.city,

//         keywords,
//       }
//     );

//     // ========================================================
//     // 15. RESPONSE
//     // ========================================================

//    return NextResponse.json({
//   success: true,

//   generated: true,

//   provider:
//     aiResponse.provider,

//   model:
//     aiResponse.model,

//   fallback:
//     aiResponse.provider ===
//     "local-fallback",

//   keywords,

//   business: {
//     id: business.id,

//     name:
//       business.businessName ||
//       business.name ||
//       "",

//     categoryName,

//     subcategoryNames,

//     city:
//       business.city || "",

//     state:
//       business.state || "",
//   },
// });
//   } catch (error) {
//     console.error(
//       "KEYWORD_GENERATION_ERROR:",
//       error
//     );

//     if (
//       error?.provider ===
//       "both"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,

//           error:
//             error?.message ||
//             "Gemini and Groq generation failed.",

//           code:
//             "AI_PROVIDERS_FAILED",
//         },
//         {
//           status: 503,
//         }
//       );
//     }

//     return NextResponse.json(
//       {
//         success: false,

//         error:
//           error?.message ||
//           "Unable to generate SEO keywords.",
//       },
//       {
//         status:
//           error?.status &&
//           Number.isInteger(
//             error.status
//           )
//             ? error.status
//             : 500,
//       }
//     );
//   }
// }

import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  categories,
  subcategories,
} from "@/db/schema";
import {
  eq,
  inArray,
  sql,
} from "drizzle-orm";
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

   Supports:
   - "keyword 1, keyword 2"
   - ["keyword 1", "keyword 2"]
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

  // Try JSON array first
  try {
    const parsed =
      JSON.parse(text);

    if (Array.isArray(parsed)) {
      return uniqueKeywords(parsed);
    }
  } catch {
    // Not JSON. Continue as CSV.
  }

  return uniqueKeywords(
    text
      .split(",")
      .map(normalizeKeyword)
      .filter(Boolean)
  );
}

/* ============================================================
   CLEAN AI JSON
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
   GENERIC KEYWORD BLOCKLIST
============================================================ */

function isGenericKeyword(
  keyword
) {
  const lower =
    normalizeKeyword(
      keyword
    ).toLowerCase();

  if (!lower) {
    return true;
  }

  const blocked = [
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
  ];

  return blocked.some(
    (phrase) =>
      lower === phrase ||
      lower.includes(phrase)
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

  if (!services.length) {
    return true;
  }

  return services.some(
    (service) =>
      lowerKeyword.includes(
        service
      )
  );
}

/* ============================================================
   NORMALIZE SUBCATEGORY IDs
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
      // Ignore malformed Google response.
    }

    const error =
      new Error(
        errorData?.error
          ?.message ||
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
        errorData?.error
          ?.message ||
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
    choice?.message?.content ||
      choice?.message?.text ||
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

   No AI request.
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
    }

    generated.push(
      `Best ${service} near me`
    );

    if (safeCity) {
      generated.push(
        `${service} specialist ${safeCity}`
      );

      generated.push(
        `${service} near me`
      );
    }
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
    "Gemini and Groq failed. Using local fallback."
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
   BUILD EXACT PROMPT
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
    subcategoryNames.length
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
4. Do not include the business name. We are targeting customers who don't know the business yet.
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
   FILTER GENERATED KEYWORDS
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
          keyword.toLowerCase()
      )
    );

  return uniqueKeywords(
    rawKeywords
      .filter(Boolean)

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
  ).slice(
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
        .select({
          id:
            businesses.id,

          businessName:
            businesses.businessName,

          name:
            businesses.name,

          categoryId:
            businesses.categoryId,

          subcategoryIds:
            businesses.subcategoryIds,

          city:
            businesses.city,

          state:
            businesses.state,

          autoKeywords:
            businesses.autoKeywords,

          aiKeywordSuggestions:
            businesses.aiKeywordSuggestions,
        })
        .from(
          businesses
        )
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
       ONE-TIME GENERATION LOCK
    ======================================================== */

    return await db.transaction(
      async (tx) => {
        /*
         * PostgreSQL advisory transaction lock.
         *
         * This prevents two simultaneous requests for the
         * same business from both spending AI tokens.
         *
         * No schema/database migration is required.
         */
        await tx.execute(
          sql`
            SELECT pg_advisory_xact_lock(
              hashtext(
                ${`brandSync-keyword-generation-${business.id}`}
              )
            )
          `
        );

        /* ====================================================
           RE-CHECK DB AFTER LOCK
        ==================================================== */

        const [lockedBusiness] =
          await tx
            .select({
              id:
                businesses.id,

              businessName:
                businesses.businessName,

              name:
                businesses.name,

              categoryId:
                businesses.categoryId,

              subcategoryIds:
                businesses.subcategoryIds,

              city:
                businesses.city,

              state:
                businesses.state,

              autoKeywords:
                businesses.autoKeywords,

              aiKeywordSuggestions:
                businesses.aiKeywordSuggestions,
            })
            .from(
              businesses
            )
            .where(
              eq(
                businesses.id,
                business.id
              )
            )
            .limit(1);

        if (!lockedBusiness) {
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

        /* ====================================================
           ALREADY GENERATED?
           =======================
           THIS IS THE CRITICAL PART.
           
           ANY saved value means:
           NEVER CALL GEMINI/GROQ AGAIN.
        ==================================================== */

        const storedSuggestions =
          parseStoredKeywords(
            lockedBusiness.aiKeywordSuggestions
          );

        if (
          storedSuggestions.length >
          0
        ) {
          const existingKeywords =
            parseStoredKeywords(
              lockedBusiness.autoKeywords
            );

          const existingSet =
            new Set(
              existingKeywords.map(
                (keyword) =>
                  keyword.toLowerCase()
              )
            );

          /*
           * Remove active keywords from the
           * display, but NEVER regenerate AI.
           */
          const displaySuggestions =
            storedSuggestions
              .filter(
                (keyword) =>
                  !existingSet.has(
                    keyword.toLowerCase()
                  )
              )
              .slice(
                0,
                MAX_KEYWORDS
              );

          return NextResponse.json({
            success: true,

            generated: false,

            provider:
              "database",

            model: null,

            fallback: false,

            keywords:
              displaySuggestions.length >
              0
                ? displaySuggestions
                : storedSuggestions.slice(
                    0,
                    MAX_KEYWORDS
                  ),

            business: {
              id:
                lockedBusiness.id,

              name:
                lockedBusiness.businessName ||
                lockedBusiness.name ||
                "",

              categoryName:
                "",
              
              subcategoryNames: [],

              city:
                lockedBusiness.city ||
                "",

              state:
                lockedBusiness.state ||
                "",
            },
          });
        }

        /* ====================================================
           CATEGORY
        ==================================================== */

        let categoryName =
          "";

        if (
          lockedBusiness.categoryId
        ) {
          const categoryResult =
            await tx
              .select({
                name:
                  categories.name,
              })
              .from(
                categories
              )
              .where(
                eq(
                  categories.id,
                  lockedBusiness.categoryId
                )
              )
              .limit(1);

          categoryName =
            categoryResult?.[0]
              ?.name || "";
        }

        /* ====================================================
           SUBCATEGORIES
        ==================================================== */

        const safeSubcategoryIds =
          normalizeSubcategoryIds(
            lockedBusiness.subcategoryIds
          );

        let subcategoryNames =
          [];

        if (
          safeSubcategoryIds.length >
          0
        ) {
          const subcategoryResult =
            await tx
              .select({
                name:
                  subcategories.name,
              })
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

        /* ====================================================
           ACTIVE KEYWORDS
        ==================================================== */

        const existingKeywords =
          parseStoredKeywords(
            lockedBusiness.autoKeywords
          );

        /* ====================================================
           PROMPT
        ==================================================== */

        const prompt =
          buildPrompt({
            business:
              lockedBusiness,

            categoryName,

            subcategoryNames,

            existingKeywords,
          });

        console.log(
          "KEYWORD AI GENERATION START:",
          {
            businessId:
              lockedBusiness.id,

            businessName:
              lockedBusiness.businessName,

            subcategories:
              subcategoryNames,

            city:
              lockedBusiness.city,
          }
        );

        /* ====================================================
           GEMINI → GROQ → LOCAL
        ==================================================== */

        const aiResponse =
          await generateOnce(
            prompt
          );

        let rawKeywords =
          [];

        if (
          aiResponse.provider ===
          "local-fallback"
        ) {
          rawKeywords =
            buildLocalFallback({
              subcategoryNames,

              categoryName,

              city:
                lockedBusiness.city ||
                "",
            });
        } else {
          rawKeywords =
            Array.isArray(
              aiResponse
                ?.result
                ?.keywords
            )
              ? aiResponse.result
                  .keywords
              : [];
        }

        /* ====================================================
           VALIDATE AI OUTPUT
        ==================================================== */

        let keywords =
          finalizeKeywords({
            rawKeywords,

            subcategoryNames,

            existingKeywords,
          });

        /* ====================================================
           IF AI OUTPUT IS INCOMPLETE
           
           Fill missing keywords locally.
           
           NO SECOND AI CALL.
        ==================================================== */

        if (
          keywords.length <
          MAX_KEYWORDS
        ) {
          const localKeywords =
            buildLocalFallback({
              subcategoryNames,

              categoryName,

              city:
                lockedBusiness.city ||
                "",
            });

          keywords =
            finalizeKeywords({
              rawKeywords: [
                ...keywords,
                ...localKeywords,
              ],

              subcategoryNames,

              existingKeywords,
            });
        }

        /* ====================================================
           FINAL SAFETY
        ==================================================== */

        if (
          keywords.length ===
          0
        ) {
          /*
           * This should only happen if the business has
           * no usable category/subcategory information.
           */
          return NextResponse.json(
            {
              success: false,

              error:
                "Unable to create valid SEO keywords. Please add at least one business subcategory.",
            },
            {
              status: 422,
            }
          );
        }

        /* ====================================================
           SAVE RESULT
           
           IMPORTANT:
           SAVE BOTH AI RESULTS AND LOCAL FALLBACK RESULTS.
           
           Therefore a fallback is also one-time.
        ==================================================== */

        await tx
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
              lockedBusiness.id
            )
          );

        console.log(
          "KEYWORD GENERATION SAVED:",
          {
            businessId:
              lockedBusiness.id,

            provider:
              aiResponse.provider,

            model:
              aiResponse.model,

            keywordCount:
              keywords.length,
          }
        );

        /* ====================================================
           RESPONSE
        ==================================================== */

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
              lockedBusiness.id,

            name:
              lockedBusiness.businessName ||
              lockedBusiness.name ||
              "",

            categoryName,

            subcategoryNames,

            city:
              lockedBusiness.city ||
              "",

            state:
              lockedBusiness.state ||
              "",
          },
        });
      }
    );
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

        provider:
          error?.provider,

        status:
          error?.status,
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