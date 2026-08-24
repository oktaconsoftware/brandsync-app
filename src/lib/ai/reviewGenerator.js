// import { GoogleGenAI } from "@google/genai";
// import Groq from "groq-sdk";

// /* =========================================================
//    AI CLIENTS
// ========================================================= */

// const gemini = process.env.GEMINI_API_KEY
//   ? new GoogleGenAI({
//       apiKey: process.env.GEMINI_API_KEY,
//     })
//   : null;

// const groq = process.env.GROQ_API_KEY
//   ? new Groq({
//       apiKey: process.env.GROQ_API_KEY,
//     })
//   : null;

// /* =========================================================
//    HELPERS
// ========================================================= */

// function cleanText(value, max = 1500) {
//   return String(value || "")
//     .trim()
//     .slice(0, max);
// }

// /*
//  * Handles:
//  *
//  * 1. "keyword1, keyword2, keyword3"
//  *
//  * 2. ["keyword1", "keyword2"]
//  *
//  * 3. JSON strings nested inside JSON strings
//  *
//  * 4. Your currently malformed stored format
//  */
// function parseKeywords(value) {
//   if (!value) {
//     return [];
//   }

//   const results = [];

//   const addValue = (item) => {
//     if (item == null) {
//       return;
//     }

//     if (Array.isArray(item)) {
//       item.forEach(addValue);
//       return;
//     }

//     let text = String(item).trim();

//     if (!text) {
//       return;
//     }

//     /*
//      * Repeatedly unwrap JSON-string / JSON-array values.
//      */
//     for (let i = 0; i < 4; i++) {
//       const firstChar = text[0];

//       const looksJson =
//         firstChar === "[" ||
//         firstChar === '"' ||
//         firstChar === "{";

//       if (!looksJson) {
//         break;
//       }

//       try {
//         const parsed =
//           JSON.parse(text);

//         if (
//           Array.isArray(parsed)
//         ) {
//           parsed.forEach(addValue);
//           return;
//         }

//         if (
//           typeof parsed === "string" &&
//           parsed !== text
//         ) {
//           text = parsed.trim();
//           continue;
//         }

//         break;
//       } catch {
//         break;
//       }
//     }

//     /*
//      * Clean escaped quotes/brackets left from
//      * malformed old data.
//      */
//     text = text
//       .replace(/^"+/, "")
//       .replace(/"+$/, "")
//       .replace(/^"+/, "")
//       .replace(/"+$/, "")
//       .replace(/\\"/g, '"')
//       .replace(/\\+/g, "")
//       .replace(/^[[\]"']+/, "")
//       .replace(/[[\]"']+$/, "")
//       .trim();

//     /*
//      * Split comma-separated values.
//      */
//     if (
//       text.includes(",")
//     ) {
//       text
//         .split(",")
//         .map((part) =>
//           part.trim()
//         )
//         .filter(Boolean)
//         .forEach((part) => {
//           const cleaned =
//             part
//               .replace(
//                 /^["[\]]+|["[\]]+$/g,
//                 ""
//               )
//               .trim();

//           if (cleaned) {
//             results.push(
//               cleaned
//             );
//           }
//         });

//       return;
//     }

//     if (text) {
//       results.push(text);
//     }
//   };

//   addValue(value);

//   /*
//    * Final normalization + de-duplication.
//    */
//   return [
//     ...new Map(
//       results
//         .map((item) => [
//           item
//             .toLowerCase()
//             .trim(),
//           item.trim(),
//         ])
//     ).values(),
//   ].filter(
//     (item) =>
//       item.length >= 3
//   );
// }

// /* =========================================================
//    SELECT KEYWORD FOR THIS SCAN
// ========================================================= */

// function selectKeyword(
//   keywords,
//   scanId
// ) {
//   if (!keywords.length) {
//     return "";
//   }

//   let hash = 0;

//   const seed =
//     `${scanId || ""}|${keywords.join("|")}`;

//   for (
//     let i = 0;
//     i < seed.length;
//     i++
//   ) {
//     hash =
//       (hash << 5) -
//       hash +
//       seed.charCodeAt(i);

//     hash |= 0;
//   }

//   return keywords[
//     Math.abs(hash) %
//       keywords.length
//   ];
// }

// /* =========================================================
//    REVIEW VALIDATION
// ========================================================= */

// function validateReview(
//   text,
//   requiredKeyword
// ) {
//   const review =
//     cleanText(text, 1200)
//       .replace(
//         /^["“]+|["”]+$/g,
//         ""
//       )
//       .trim();

//   if (
//     !review ||
//     review.length < 20
//   ) {
//     return {
//       valid: false,
//       reason:
//         "AI returned an empty or very short response.",
//     };
//   }

//   /*
//    * Keyword validation.
//    *
//    * Don't fail the entire generation if the keyword
//    * is slightly changed by the model. We mainly want
//    * a natural review.
//    */
//   if (
//     requiredKeyword &&
//     !review
//       .toLowerCase()
//       .includes(
//         requiredKeyword
//           .toLowerCase()
//           .trim()
//       )
//   ) {
//     return {
//       valid: false,
//       reason:
//         "Required keyword was not included.",
//     };
//   }

//   return {
//     valid: true,
//     text: review,
//   };
// }

// /* =========================================================
//    PROMPT
// ========================================================= */

// function buildPrompt({
//   businessName,
//   category,
//   rating,
//   selectedKeyword,
//   language,
//   scanId,
// }) {
//   return `
// Write one natural first-person customer review.

// Business:
// ${cleanText(businessName, 150)}

// Category:
// ${cleanText(category, 100)}

// Rating:
// ${rating}/5

// Required keyword:
// ${selectedKeyword || "No keyword available"}

// Language:
// ${cleanText(language, 50) || "English"}

// Generation ID:
// ${cleanText(scanId, 100)}

// IMPORTANT:

// - Write as a real customer.
// - The customer gave a ${rating}-star rating.
// - Keep the review natural and believable.
// - Use the required keyword exactly once if provided.
// - Never repeat the keyword.
// - Never keyword-stuff.
// - Do not write like an advertisement.
// - Do not invent a specific purchase, employee name,
//   exact service, price, result, or event.
// - Do not mention AI or BrandSync.
// - Do not use hashtags.
// - Do not use bullet points.
// - Use 35-70 words.
// - Return ONLY the review.

// There is no customer-written text for this request,
// so keep the review general and natural rather than
// inventing specific facts.
// `.trim();
// }

// /* =========================================================
//    GEMINI
// ========================================================= */

// async function generateWithGemini(
//   prompt,
//   requiredKeyword
// ) {
//   if (!gemini) {
//     throw new Error(
//       "GEMINI_API_KEY is not configured."
//     );
//   }

//   const model =
//     process.env.GEMINI_MODEL ||
//     "gemini-3.6-flash";

//   console.log(
//     "BRANDSYNC_GEMINI_REQUEST",
//     {
//       model,
//       keyword:
//         requiredKeyword ||
//         null,
//     }
//   );

//   const response =
//     await gemini.models.generateContent({
//       model,

//       contents: prompt,

//       config: {
//         temperature: 0.85,

//         topP: 0.9,

//         maxOutputTokens: 300,
//       },
//     });

//   const text =
//     String(
//       response?.text ||
//         ""
//     ).trim();

//   console.log(
//     "BRANDSYNC_GEMINI_RAW_RESULT",
//     {
//       hasText:
//         Boolean(text),

//       length:
//         text.length,
//     }
//   );

//   const validation =
//     validateReview(
//       text,
//       requiredKeyword
//     );

//   if (
//     !validation.valid
//   ) {
//     throw new Error(
//       validation.reason
//     );
//   }

//   return validation.text;
// }

// /* =========================================================
//    GROQ
// ========================================================= */

// async function generateWithGroq(
//   prompt,
//   requiredKeyword
// ) {
//   if (!groq) {
//     throw new Error(
//       "GROQ_API_KEY is not configured."
//     );
//   }

//   const model =
//     process.env.GROQ_MODEL;

//   if (!model) {
//     throw new Error(
//       "GROQ_MODEL is not configured."
//     );
//   }

//   console.log(
//     "BRANDSYNC_GROQ_REQUEST",
//     {
//       model,
//       keyword:
//         requiredKeyword ||
//         null,
//     }
//   );

//   for (
//     let attempt = 1;
//     attempt <= 2;
//     attempt++
//   ) {
//     try {
//       const completion =
//         await groq.chat.completions.create(
//           {
//             model,

//             temperature:
//               attempt === 1
//                 ? 0.8
//                 : 0.65,

//             top_p:
//               0.9,

//             /*
//              * Much higher than 180 because
//              * gpt-oss may consume output budget
//              * before producing visible text.
//              */
//             max_tokens:
//               500,

//             messages: [
//               {
//                 role:
//                   "system",

//                 content: `
// You are a customer review writer.

// Return only one natural customer review.

// Use the required keyword exactly once if provided.

// Do not invent specific facts.
// Do not use hashtags.
// Do not mention AI.
// Do not use bullet points.
// Keep the final review between 35 and 70 words.

// Required keyword:
// ${requiredKeyword || "None"}
// `,
//               },

//               {
//                 role:
//                   "user",

//                 content:
//                   prompt,
//               },
//             ],
//           }
//         );

//       const choice =
//         completion?.choices?.[0];

//       /*
//        * For reasoning models, visible text may be
//        * available in different places depending on
//        * the response.
//        */
//       const text =
//         String(
//           choice?.message
//             ?.content ||
//             choice?.text ||
//             ""
//         ).trim();

//       console.log(
//         "BRANDSYNC_GROQ_RESULT",
//         {
//           attempt,

//           choices:
//             completion
//               ?.choices?.length ||
//             0,

//           hasText:
//             Boolean(text),

//           length:
//             text.length,

//           finishReason:
//             choice?.finish_reason ||
//             null,

//           usage:
//             completion?.usage ||
//             null,
//         }
//       );

//       const validation =
//         validateReview(
//           text,
//           requiredKeyword
//         );

//       if (
//         validation.valid
//       ) {
//         return validation.text;
//       }

//       if (
//         attempt === 2
//       ) {
//         throw new Error(
//           validation.reason
//         );
//       }
//     } catch (error) {
//       console.error(
//         "BRANDSYNC_GROQ_ATTEMPT_ERROR",
//         {
//           attempt,

//           message:
//             error?.message,

//           status:
//             error?.status,

//           code:
//             error?.code,
//         }
//       );

//       if (
//         attempt === 2
//       ) {
//         throw error;
//       }
//     }
//   }

//   throw new Error(
//     "Groq failed to generate a review."
//   );
// }

// /* =========================================================
//    PUBLIC GENERATOR
// ========================================================= */

// export async function generateReview({
//   businessName,
//   category,
//   rating,
//   autoKeywords,
//   language,
//   scanId,
// }) {
//   const keywords =
//     parseKeywords(
//       autoKeywords
//     );

//   console.log(
//     "BRANDSYNC_PARSED_KEYWORDS",
//     {
//       raw:
//         autoKeywords,

//       parsed:
//         keywords,
//     }
//   );

//   const selectedKeyword =
//     selectKeyword(
//       keywords,
//       scanId
//     );

//   console.log(
//     "BRANDSYNC_SELECTED_KEYWORD",
//     {
//       selectedKeyword:
//         selectedKeyword ||
//         null,

//       keywordCount:
//         keywords.length,
//     }
//   );

//   const prompt =
//     buildPrompt({
//       businessName,

//       category,

//       rating,

//       selectedKeyword,

//       language,

//       scanId,
//     });

//   /*
//    * Gemini primary.
//    */
//   if (
//     (
//       process.env
//         .AI_PRIMARY_PROVIDER ||
//       "gemini"
//     ).toLowerCase() !==
//     "groq"
//   ) {
//     try {
//       const text =
//         await generateWithGemini(
//           prompt,
//           selectedKeyword
//         );

//       return {
//         text,

//         provider:
//           "gemini",

//         model:
//           process.env
//             .GEMINI_MODEL ||
//           "gemini-3.6-flash",

//         keyword:
//           selectedKeyword ||
//           null,
//       };
//     } catch (error) {
//       console.error(
//         "GEMINI_FAILED_FALLING_BACK_TO_GROQ",
//         {
//           message:
//             error?.message,
//         }
//       );
//     }
//   }

//   /*
//    * Groq fallback.
//    */
//   try {
//     const text =
//       await generateWithGroq(
//         prompt,
//         selectedKeyword
//       );

//     return {
//       text,

//       provider:
//         "groq",

//       model:
//         process.env
//           .GROQ_MODEL ||
//         "",

//       keyword:
//         selectedKeyword ||
//         null,
//     };
//   } catch (error) {
//     console.error(
//       "GROQ_FAILED",
//       {
//         message:
//           error?.message,
//       }
//     );

//     /*
//      * If Groq was primary, try Gemini.
//      */
//     if (
//       (
//         process.env
//           .AI_PRIMARY_PROVIDER ||
//         "gemini"
//       ).toLowerCase() ===
//       "groq"
//     ) {
//       const text =
//         await generateWithGemini(
//           prompt,
//           selectedKeyword
//         );

//       return {
//         text,

//         provider:
//           "gemini",

//         model:
//           process.env
//             .GEMINI_MODEL ||
//           "gemini-3.6-flash",

//         keyword:
//           selectedKeyword ||
//           null,
//       };
//     }

//     throw error;
//   }
// }


// import { GoogleGenAI } from "@google/genai";
// import Groq from "groq-sdk";

// /* =========================================================
//    AI CLIENTS
// ========================================================= */

// const gemini = process.env.GEMINI_API_KEY
//   ? new GoogleGenAI({
//       apiKey: process.env.GEMINI_API_KEY,
//     })
//   : null;

// const groq = process.env.GROQ_API_KEY
//   ? new Groq({
//       apiKey: process.env.GROQ_API_KEY,
//     })
//   : null;

// /* =========================================================
//    HELPERS
// ========================================================= */

// function cleanText(value, max = 1500) {
//   return String(value || "")
//     .trim()
//     .slice(0, max);
// }

// function parseKeywords(value) {
//   if (!value) {
//     return [];
//   }

//   const results = [];

//   const addValue = (item) => {
//     if (item == null) {
//       return;
//     }

//     if (Array.isArray(item)) {
//       item.forEach(addValue);
//       return;
//     }

//     let text = String(item).trim();

//     if (!text) {
//       return;
//     }

//     for (let i = 0; i < 4; i++) {
//       const firstChar = text[0];
//       const looksJson = firstChar === "[" || firstChar === '"' || firstChar === "{";

//       if (!looksJson) break;

//       try {
//         const parsed = JSON.parse(text);
//         if (Array.isArray(parsed)) {
//           parsed.forEach(addValue);
//           return;
//         }
//         if (typeof parsed === "string" && parsed !== text) {
//           text = parsed.trim();
//           continue;
//         }
//         break;
//       } catch {
//         break;
//       }
//     }

//     text = text
//       .replace(/^"+/, "")
//       .replace(/"+$/, "")
//       .replace(/\\"/g, '"')
//       .replace(/\\+/g, "")
//       .replace(/^[[\]"']+/, "")
//       .replace(/[[\]"']+$/, "")
//       .trim();

//     if (text.includes(",")) {
//       text
//         .split(",")
//         .map((part) => part.trim())
//         .filter(Boolean)
//         .forEach((part) => {
//           const cleaned = part.replace(/^["[\]]+|["[\]]+$/g, "").trim();
//           if (cleaned) results.push(cleaned);
//         });
//       return;
//     }

//     if (text) {
//       results.push(text);
//     }
//   };

//   addValue(value);

//   return [
//     ...new Map(
//       results.map((item) => [item.toLowerCase().trim(), item.trim()])
//     ).values(),
//   ].filter((item) => item.length >= 3);
// }

// /* =========================================================
//    DYNAMIC SEEDING (KEYWORDS & ANGLES)
// ========================================================= */

// function selectKeyword(keywords, scanId) {
//   if (!keywords.length) return "";

//   let hash = 0;
//   const seed = `${scanId || ""}|${keywords.join("|")}`;

//   for (let i = 0; i < seed.length; i++) {
//     hash = (hash << 5) - hash + seed.charCodeAt(i);
//     hash |= 0;
//   }

//   return keywords[Math.abs(hash) % keywords.length];
// }

// // This forces the AI to start every review completely differently!
// function selectReviewAngle(scanId) {
//   const angles = [
//     "Start by jumping straight to the final result (e.g., 'Really happy with how this turned out.').",
//     "Start by mentioning the specific problem or reason you needed this service.",
//     "Start with a direct compliment about the speed or efficiency of the service.",
//     "Start with a short, punchy summary sentence (e.g., 'Exactly what I was looking for.').",
//     "Start by mentioning that you're glad you finally found a reliable place for this.",
//     "Start by casually mentioning the staff or how helpful they were right away."
//   ];

//   let hash = 0;
//   const seed = `${scanId || "random"}|angle`;

//   for (let i = 0; i < seed.length; i++) {
//     hash = (hash << 5) - hash + seed.charCodeAt(i);
//     hash |= 0;
//   }

//   return angles[Math.abs(hash) % angles.length];
// }

// /* =========================================================
//    REVIEW VALIDATION
// ========================================================= */

// function validateReview(text, requiredKeyword) {
//   const review = cleanText(text, 1200)
//     .replace(/^["“]+|["”]+$/g, "")
//     .trim();

//   if (!review || review.length < 15) {
//     return {
//       valid: false,
//       reason: "AI returned an empty or very short response.",
//     };
//   }

//   if (
//     requiredKeyword &&
//     !review.toLowerCase().includes(requiredKeyword.toLowerCase().trim())
//   ) {
//     return {
//       valid: false,
//       reason: `Required keyword "${requiredKeyword}" was not included in the text.`,
//     };
//   }

//   return {
//     valid: true,
//     text: review,
//   };
// }

// /* =========================================================
//    PROMPT (HYPER-HUMANIZED & HIGH VARIANCE)
// ========================================================= */

// function buildPrompt({
//   businessName,
//   subcategories,
//   rating,
//   selectedKeyword,
//   language,
//   scanId,
// }) {
//   const keywordRule = selectedKeyword
//     ? `\nRequired SEO Keyword: "${selectedKeyword}"\n-> YOU MUST seamlessly weave the exact "Required SEO Keyword" into the review. This is mandatory.`
//     : "";

//   const serviceRule = subcategories && subcategories.toLowerCase() !== "local business"
//     ? `\nCore Services (Subcategories): ${cleanText(subcategories, 150)}\n-> Mention one or more of the "Core Services" naturally.`
//     : "";

//   // Get the random angle to force variety!
//   const reviewAngle = selectReviewAngle(scanId);

//   return `
// Write ONE highly realistic, human-sounding customer review for Google Maps.

// BUSINESS INFO:
// Business: ${cleanText(businessName, 150)}
// Customer Rating: ${rating}/5 stars
// Language: ${cleanText(language, 50) || "English"}${keywordRule}${serviceRule}

// STRICT RULES FOR HUMAN-LIKENESS & VARIETY:
// 1. Write exactly like a real, everyday local customer leaving a quick Google Review.
// 2. ABSOLUTELY FORBIDDEN PHRASES: NEVER start the review with "I stopped by", "I visited", "I went to", or "I recently visited".
// 3. FORCED OPENING STYLE: ${reviewAngle}
// 4. DO NOT sound robotic. NEVER use words like "delightful", "impeccable", "top-notch", "exceeded my expectations", "nestled", "highly recommend", "hidden gem", or "testament". 
// 5. Keep it conversational, casual, and straight to the point.
// 6. Length: 2 to 4 natural sentences (around 30-60 words max).
// 7. Return ONLY the review text. No quotation marks, no intro, no emojis.
// `.trim();
// }

// /* =========================================================
//    GEMINI
// ========================================================= */

// async function generateWithGemini(prompt, requiredKeyword) {
//   if (!gemini) throw new Error("GEMINI_API_KEY is not configured.");

//   const model = process.env.GEMINI_MODEL || "gemini-3.6-flash";

//   const response = await gemini.models.generateContent({
//     model,
//     contents: prompt,
//     config: {
//       temperature: 0.85, // Increased slightly to allow more varied vocabulary
//       topP: 0.9,
//       maxOutputTokens: 300,
//     },
//   });

//   const text = String(response?.text || "").trim();

//   const validation = validateReview(text, requiredKeyword);

//   if (!validation.valid) {
//     throw new Error(validation.reason);
//   }

//   return validation.text;
// }

// /* =========================================================
//    GROQ
// ========================================================= */

// async function generateWithGroq(prompt, requiredKeyword) {
//   if (!groq) throw new Error("GROQ_API_KEY is not configured.");

//   const model = process.env.GROQ_MODEL;
//   if (!model) throw new Error("GROQ_MODEL is not configured.");

//   for (let attempt = 1; attempt <= 2; attempt++) {
//     try {
//       const completion = await groq.chat.completions.create({
//         model,
//         temperature: attempt === 1 ? 0.85 : 0.65,
//         top_p: 0.9,
//         max_tokens: 400,
//         messages: [
//           {
//             role: "system",
//             content: `You are an everyday local customer writing a review. Return ONLY the review text. Do not use quotation marks. NEVER start with "I stopped by".${
//               requiredKeyword ? " You MUST include the exact required keyword." : ""
//             }`,
//           },
//           {
//             role: "user",
//             content: prompt,
//           },
//         ],
//       });

//       const choice = completion?.choices?.[0];
//       const text = String(choice?.message?.content || choice?.text || "").trim();

//       const validation = validateReview(text, requiredKeyword);

//       if (validation.valid) {
//         return validation.text;
//       }

//       if (attempt === 2) throw new Error(validation.reason);
//     } catch (error) {
//       if (attempt === 2) throw error;
//     }
//   }

//   throw new Error("Groq failed to generate a review.");
// }

// /* =========================================================
//    PUBLIC GENERATOR
// ========================================================= */

// export async function generateReview({
//   businessName,
//   category, 
//   rating,
//   autoKeywords,
//   language,
//   scanId,
// }) {
//   const keywords = parseKeywords(autoKeywords);
//   const selectedKeyword = selectKeyword(keywords, scanId);

//   const prompt = buildPrompt({
//     businessName,
//     subcategories: category,
//     rating,
//     selectedKeyword,
//     language,
//     scanId,
//   });

//   /*
//    * Gemini primary.
//    */
//   if ((process.env.AI_PRIMARY_PROVIDER || "gemini").toLowerCase() !== "groq") {
//     try {
//       const text = await generateWithGemini(prompt, selectedKeyword);

//       return {
//         text,
//         provider: "gemini",
//         model: process.env.GEMINI_MODEL || "gemini-3.6-flash",
//         keyword: selectedKeyword || null,
//       };
//     } catch (error) {
//       console.error("GEMINI_FAILED_FALLING_BACK_TO_GROQ", {
//         message: error?.message,
//       });
//     }
//   }

//   /*
//    * Groq fallback.
//    */
//   try {
//     const text = await generateWithGroq(prompt, selectedKeyword);

//     return {
//       text,
//       provider: "groq",
//       model: process.env.GROQ_MODEL || "",
//       keyword: selectedKeyword || null,
//     };
//   } catch (error) {
//     console.error("GROQ_FAILED", { message: error?.message });

//     if ((process.env.AI_PRIMARY_PROVIDER || "gemini").toLowerCase() === "groq") {
//       const text = await generateWithGemini(prompt, selectedKeyword);
//       return {
//         text,
//         provider: "gemini",
//         model: process.env.GEMINI_MODEL || "gemini-3.6-flash",
//         keyword: selectedKeyword || null,
//       };
//     }

//     throw error;
//   }
// }

import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";

/* =========================================================
   AI CLIENTS
========================================================= */

const gemini = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    })
  : null;

const groq = process.env.GROQ_API_KEY
  ? new Groq({
      apiKey: process.env.GROQ_API_KEY,
    })
  : null;

/* =========================================================
   CONFIG
========================================================= */

const GEMINI_MODEL =
  process.env.GEMINI_MODEL ||
  process.env.GEMINI_KEYWORD_MODEL ||
  "gemini-3.6-flash";

const GROQ_MODEL =
  process.env.GROQ_MODEL ||
  "openai/gpt-oss-120b";

const PRIMARY_PROVIDER = (
  process.env.AI_PRIMARY_PROVIDER ||
  "gemini"
).toLowerCase();

const MAX_OUTPUT_TOKENS = 800;

/*
 * Only one retry for a provider.
 *
 * Total maximum:
 * Primary = 2 attempts
 * Secondary = 2 attempts
 *
 * If you want the absolute lowest cost, set:
 *
 * REVIEW_AI_RETRIES=0
 */
const MAX_RETRIES = Math.max(
  0,
  Number(
    process.env.REVIEW_AI_RETRIES ?? 0
  )
);

/* =========================================================
   HELPERS
========================================================= */

const sleep = (ms) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms)
  );

function cleanText(
  value,
  maxLength = 500
) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/* =========================================================
   KEYWORDS
========================================================= */

function parseKeywords(value) {
  if (!value) {
    return [];
  }

  const values = Array.isArray(value)
    ? value
    : String(value).split(",");

  const seen = new Set();
  const result = [];

  const addValue = (item) => {
    if (item == null) {
      return;
    }

    if (Array.isArray(item)) {
      item.forEach(addValue);
      return;
    }

    let text = String(item).trim();

    if (!text) {
      return;
    }

    // Handle accidental JSON-like strings.
    for (let i = 0; i < 3; i++) {
      const firstChar = text[0];

      if (
        firstChar !== "[" &&
        firstChar !== '"' &&
        firstChar !== "{"
      ) {
        break;
      }

      try {
        const parsed =
          JSON.parse(text);

        if (Array.isArray(parsed)) {
          parsed.forEach(addValue);
          return;
        }

        if (
          typeof parsed === "string" &&
          parsed !== text
        ) {
          text = parsed.trim();
          continue;
        }

        break;
      } catch {
        break;
      }
    }

    text = text
      .replace(/^"+/, "")
      .replace(/"+$/, "")
      .replace(/\\"/g, '"')
      .replace(/\\+/g, "")
      .replace(
        /^[[\]"']+/,
        ""
      )
      .replace(
        /[[\]"']+$/,
        ""
      )
      .trim();

    if (text.includes(",")) {
      text
        .split(",")
        .map((item) =>
          item.trim()
        )
        .filter(Boolean)
        .forEach((item) => {
          const cleaned = item
            .replace(
              /^["[\]]+|["[\]]+$/g,
              ""
            )
            .trim();

          if (cleaned) {
            addValue(cleaned);
          }
        });

      return;
    }

    if (text) {
      const key =
        text.toLowerCase();

      if (
        !seen.has(key) &&
        text.length >= 3
      ) {
        seen.add(key);
        result.push(text);
      }
    }
  };

  values.forEach(addValue);

  return result.slice(0, 10);
}

function selectKeyword(
  keywords,
  scanId
) {
  if (!keywords.length) {
    return "";
  }

  let hash = 0;

  const seed =
    `${scanId || ""}|${keywords.join("|")}`;

  for (
    let i = 0;
    i < seed.length;
    i++
  ) {
    hash =
      (hash << 5) -
      hash +
      seed.charCodeAt(i);

    hash |= 0;
  }

  return keywords[
    Math.abs(hash) % keywords.length
  ];
}

/* =========================================================
   REVIEW VALIDATION
========================================================= */

function validateReview(value) {
  const review = cleanText(
    value,
    900
  )
    .replace(
      /^["“]+|["”]+$/g,
      ""
    )
    .trim();

  if (
    !review ||
    review.length < 28
  ) {
    return {
      valid: false,
      reason:
        "Generated review was too short.",
    };
  }

  return {
    valid: true,
    text: review,
  };
}

/* =========================================================
   PROMPT
========================================================= */

function buildPrompt({
  businessName,
  subcategories,
  rating,
  selectedKeyword,
  language,
  customerExperience,
}) {
  const safeBusinessName =
    cleanText(
      businessName,
      120
    );

  const safeService =
    cleanText(
      subcategories,
      150
    );

  const safeLanguage =
    cleanText(
      language || "English",
      40
    );

  const safeExperience =
    cleanText(
      customerExperience,
      450
    );

  const safeRating =
    Math.min(
      5,
      Math.max(
        1,
        Number(rating) || 5
      )
    );

  /*
   * Customer text is important.
   *
   * If it exists, AI rewrites the customer's
   * actual experience naturally.
   *
   * It must not invent details.
   */
  if (safeExperience) {
    return `
Write one natural Google review based ONLY on the customer's actual experience below.

Business: ${safeBusinessName}
Service: ${safeService}
Rating: ${safeRating}/5
Language: ${safeLanguage}

Customer's words:
${safeExperience}

Rules:
- Keep the customer's meaning.
- Make it sound like a normal person wrote it.
- Use simple everyday language.
- Do not invent facts.
- Do not add names, prices, timings, products, results, locations, or events that the customer did not mention.
- Do not use marketing phrases such as "best in town", "seamless experience", or "highly recommended".
- Do not mention AI.
- 25-50 words.
${selectedKeyword ? `- Naturally include "${cleanText(selectedKeyword, 70)}" only if it fits.` : ""}
- Return ONLY the review text.
`.trim();
  }

  /*
   * No customer text:
   *
   * Don't fabricate a first-person customer
   * experience.
   *
   * Return a short neutral editable draft.
   */
  return `
Create a short editable Google review draft for this business.

Business: ${safeBusinessName}
Service: ${safeService}
Rating: ${safeRating}/5
Language: ${safeLanguage}

Rules:
- Do not invent specific customer experiences.
- Do not claim a purchase, visit, result, staff interaction, price, product, or event that was not provided.
- Keep the wording natural and simple.
- Avoid marketing clichés.
- 20-40 words.
${selectedKeyword ? `- Naturally use "${cleanText(selectedKeyword, 70)}" if it fits.` : ""}
- Return ONLY the draft text.
`.trim();
}

/* =========================================================
   GEMINI
========================================================= */

async function generateWithGemini(
  prompt,
  requiredKeyword
) {
  if (!gemini) {
    throw new Error(
      "GEMINI_API_KEY is not configured."
    );
  }

  let lastError = null;

  for (
    let attempt = 0;
    attempt <= MAX_RETRIES;
    attempt++
  ) {
    try {
      const response =
        await gemini.models.generateContent(
          {
            model:
              GEMINI_MODEL,

            contents: prompt,

            config: {
              temperature: 0.75,
              maxOutputTokens:
                MAX_OUTPUT_TOKENS,
            },
          }
        );

      const text =
        String(
          response?.text || ""
        ).trim();

   const validation =
  validateReview(text);

      if (validation.valid) {
        return validation.text;
      }

      lastError =
        new Error(
          validation.reason
        );

      if (
        attempt < MAX_RETRIES
      ) {
        await sleep(400);
      }
    } catch (error) {
      lastError = error;

      if (
        attempt < MAX_RETRIES
      ) {
        await sleep(500);
      }
    }
  }

  throw (
    lastError ||
    new Error(
      "Gemini generation failed."
    )
  );
}

/* =========================================================
   GROQ
========================================================= */

async function generateWithGroq(
  prompt,
  requiredKeyword
) {
  if (!groq) {
    throw new Error(
      "GROQ_API_KEY is not configured."
    );
  }

  let lastError = null;

  for (
    let attempt = 0;
    attempt <= MAX_RETRIES;
    attempt++
  ) {
    try {
      const completion =
        await groq.chat.completions.create(
          {
            model:
              GROQ_MODEL,

            temperature: 0.7,

            max_tokens:
              MAX_OUTPUT_TOKENS,

            messages: [
              {
                role: "user",
                content: prompt,
              },
            ],
          }
        );

      const text =
        String(
          completion
            ?.choices?.[0]
            ?.message
            ?.content || ""
        ).trim();

      const validation =
        validateReview(
          text,
          requiredKeyword
        );

      if (validation.valid) {
        return validation.text;
      }

      lastError =
        new Error(
          validation.reason
        );

      if (
        attempt < MAX_RETRIES
      ) {
        await sleep(400);
      }
    } catch (error) {
      lastError = error;

      if (
        attempt < MAX_RETRIES
      ) {
        await sleep(500);
      }
    }
  }

  throw (
    lastError ||
    new Error(
      "Groq generation failed."
    )
  );
}

/* =========================================================
   LOCAL FALLBACK
========================================================= */

function hashString(value) {
  const input =
    String(value || "fallback");

  let hash = 0;

  for (
    let i = 0;
    i < input.length;
    i++
  ) {
    hash =
      (hash << 5) -
      hash +
      input.charCodeAt(i);

    hash |= 0;
  }

  return Math.abs(hash);
}

function pickByHash(
  items,
  seed,
  offset = 0
) {
  if (!items.length) {
    return "";
  }

  const hash =
    hashString(
      `${seed}|${offset}`
    );

  return items[
    hash % items.length
  ];
}

function generateUniqueFallback({
  businessName,
  rating,
  category,
  selectedKeyword,
  scanId,
}) {
  const safeName =
    cleanText(
      businessName,
      100
    ) || "this business";

  const safeCategory =
    cleanText(
      category,
      150
    );

  const safeKeyword =
    cleanText(
      selectedKeyword,
      90
    );

  const ratingNumber =
    Math.min(
      5,
      Math.max(
        1,
        Number(rating) || 5
      )
    );

  const seed =
    `${scanId || Date.now()}|${safeName}|${ratingNumber}`;

  /*
   * Different openings
   */
  const openings = [
    "Really liked the overall experience",
    "I had a good experience overall",
    "Quite happy with how everything went",
    "Overall, I was happy with the experience",
    "I liked the experience here",
    "Pretty happy with my overall experience",
    "A genuinely good experience overall",
    "I was pleasantly happy with the experience",
    "Overall this was a positive experience",
    "I came away quite satisfied with the experience",
    "Good experience overall and I liked the service",
    "I have to say, the experience was quite good",
  ];

  /*
   * Different middle statements
   */
  const positiveMiddles = [
    "The service felt straightforward and the overall experience was pleasant",
    "Everything felt simple and comfortable from my side",
    "I liked the way the service was handled and the overall experience felt smooth",
    "The overall service was pleasant and I liked the experience",
    "It was a comfortable experience and I was happy with the service",
    "The experience felt easy and the service met my expectations",
    "I found the overall experience positive and worth it",
    "The service was good and the experience felt genuine",
    "I liked the overall service and the way everything came together",
    "Nothing felt complicated and the experience was good overall",
    "The overall interaction was positive and left a good impression",
    "The service was pleasant and I came away feeling satisfied",
  ];

  /*
   * Different service/category statements
   */
  const categoryLines = safeCategory
    ? [
        `The ${safeCategory} offering matched what I was looking for`,
        `I liked the ${safeCategory} selection overall`,
        `The ${safeCategory} options were one of the better parts of the experience`,
        `The ${safeCategory} service was a good part of the overall experience`,
        `I was happy with the ${safeCategory} experience overall`,
        `The ${safeCategory} side of the business felt good to me`,
        `I liked what I saw from the ${safeCategory} side of the business`,
        `The ${safeCategory} options gave me a good overall impression`,
      ]
    : [
        "The overall service left a good impression",
        "I liked the service and the general experience",
        "The service was one of the better parts of the experience",
      ];

  /*
   * Different endings
   */
  const endings = [
    "Would consider using them again.",
    "Overall, a positive experience for me.",
    "Happy with the experience overall.",
    "I would be comfortable coming back again.",
    "Definitely left me with a good impression.",
    "Worth considering if you need this service.",
    "I would be happy to use them again.",
    "Overall, a good experience from my side.",
    "Left with a positive impression.",
    "I would recommend checking them out based on my experience.",
    "Quite satisfied with the overall experience.",
    "A good experience and one I would repeat.",
  ];

  const opening =
    pickByHash(
      openings,
      seed,
      1
    );

  const middle =
    pickByHash(
      positiveMiddles,
      seed,
      2
    );

  const categoryLine =
    pickByHash(
      categoryLines,
      seed,
      3
    );

  const ending =
    pickByHash(
      endings,
      seed,
      4
    );

  /*
   * Sometimes include the keyword,
   * sometimes naturally place the category.
   *
   * The variation is deterministic per scanId.
   */
  const includeKeyword =
    Boolean(safeKeyword) &&
    hashString(
      `${seed}|keyword`
    ) %
      3 !==
      0;

  let review;

  if (
    includeKeyword &&
    safeKeyword
  ) {
    const keywordTemplates = [
      `${opening}. ${middle}. I was particularly looking for ${safeKeyword}, and the overall experience was good. ${ending}`,

      `${opening}. ${safeKeyword} was one of the things I was looking for, and I liked the overall service. ${ending}`,

      `${opening}. I was looking for ${safeKeyword}, and the experience left a positive impression. ${ending}`,
    ];

    review =
      pickByHash(
        keywordTemplates,
        seed,
        5
      );
  } else {
    const normalTemplates = [
      `${opening}. ${middle}. ${categoryLine}. ${ending}`,

      `${opening}. ${categoryLine}. ${middle}. ${ending}`,

      `${opening}. ${middle}. ${ending}`,

      `${opening}. ${categoryLine}. ${ending}`,
    ];

    review =
      pickByHash(
        normalTemplates,
        seed,
        6
      );
  }

  /*
   * Slightly vary punctuation and sentence ending.
   */
  const punctuationVariants = [
    review,
    review.replace(
      "Overall,",
      "Honestly,"
    ),
    review.replace(
      "Really",
      "Quite"
    ),
  ];

  review =
    pickByHash(
      punctuationVariants,
      seed,
      7
    );

  return {
    text: review.trim(),
    editable: true,
  };
}

/* =========================================================
   PROVIDER ORDER
========================================================= */

function getProviders() {
  if (
    PRIMARY_PROVIDER ===
    "groq"
  ) {
    return [
      "groq",
      "gemini",
    ];
  }

  return [
    "gemini",
    "groq",
  ];
}

/* =========================================================
   PUBLIC GENERATOR
========================================================= */

export async function generateReview({
  businessName,
  category,
  rating,
  autoKeywords,
  language,
  scanId,

  /*
   * Your review API should pass the customer's
   * actual words here when available.
   */
  customerExperience = "",
  customerText = "",
}) {
  const actualCustomerText =
    cleanText(
      customerExperience ||
        customerText,
      450
    );

  const keywords =
    parseKeywords(
      autoKeywords
    );

  const selectedKeyword =
    selectKeyword(
      keywords,
      scanId
    );

  const prompt =
    buildPrompt({
      businessName,
      subcategories:
        category,
      rating,
      selectedKeyword,
      language,
      customerExperience:
        actualCustomerText,
    });

  /*
   * Never log the customer's private text.
   */
  console.log(
    "REVIEW_GENERATION:",
    {
      businessName:
        cleanText(
          businessName,
          100
        ),
      rating,
      provider:
        PRIMARY_PROVIDER,
      hasCustomerText:
        Boolean(
          actualCustomerText
        ),
      hasKeyword:
        Boolean(
          selectedKeyword
        ),
    }
  );

  const providers =
    getProviders();

  /*
   * ========================================================
   * PRIMARY PROVIDER
   * ========================================================
   */

  try {
    if (
      providers[0] ===
      "gemini"
    ) {
      const text =
        await generateWithGemini(
          prompt,
          selectedKeyword
        );

      return {
        ok: true,
        text,
        provider: "gemini",
        model:
          GEMINI_MODEL,
        keyword:
          selectedKeyword ||
          null,
        fallback: false,
        editable: true,
      };
    }

    const text =
      await generateWithGroq(
        prompt,
        selectedKeyword
      );

    return {
      ok: true,
      text,
      provider: "groq",
      model:
        GROQ_MODEL,
      keyword:
        selectedKeyword ||
        null,
      fallback: false,
      editable: true,
    };
  } catch (primaryError) {
    /*
     * Server-side logging only.
     * Never expose this error to customer.
     */
    console.warn(
      "Primary AI failed:",
      primaryError?.message
    );
  }

  /*
   * ========================================================
   * SECONDARY PROVIDER
   * ========================================================
   */

  try {
    if (
      providers[1] ===
      "gemini"
    ) {
      const text =
        await generateWithGemini(
          prompt,
          selectedKeyword
        );

      return {
        ok: true,
        text,
        provider: "gemini",
        model:
          GEMINI_MODEL,
        keyword:
          selectedKeyword ||
          null,
        fallback: false,
        editable: true,
      };
    }

    const text =
      await generateWithGroq(
        prompt,
        selectedKeyword
      );

    return {
      ok: true,
      text,
      provider: "groq",
      model:
        GROQ_MODEL,
      keyword:
        selectedKeyword ||
        null,
      fallback: false,
      editable: true,
    };
  } catch (secondaryError) {
    /*
     * Server-side only.
     */
    console.warn(
      "Secondary AI failed:",
      secondaryError?.message
    );
  }

  /*
   * ========================================================
   * LOCAL FALLBACK
   * ========================================================
   *
   * No third-party request.
   * No API error shown to customer.
   */

 const fallback =
  generateUniqueFallback({
    businessName,
    rating,
    category,
    selectedKeyword,
    scanId,
  });

return {
  ok: true,

  text:
    fallback.text,

  provider:
    "local-fallback",

  model: "local",

  keyword:
    selectedKeyword ||
    null,

  fallback: true,

  editable:
    fallback.editable,
};
}