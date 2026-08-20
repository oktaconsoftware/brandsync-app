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
   HELPERS
========================================================= */

function cleanText(value, max = 1500) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

/*
 * Handles:
 *
 * 1. "keyword1, keyword2, keyword3"
 *
 * 2. ["keyword1", "keyword2"]
 *
 * 3. JSON strings nested inside JSON strings
 *
 * 4. Your currently malformed stored format
 */
function parseKeywords(value) {
  if (!value) {
    return [];
  }

  const results = [];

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

    /*
     * Repeatedly unwrap JSON-string / JSON-array values.
     */
    for (let i = 0; i < 4; i++) {
      const firstChar = text[0];

      const looksJson =
        firstChar === "[" ||
        firstChar === '"' ||
        firstChar === "{";

      if (!looksJson) {
        break;
      }

      try {
        const parsed =
          JSON.parse(text);

        if (
          Array.isArray(parsed)
        ) {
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

    /*
     * Clean escaped quotes/brackets left from
     * malformed old data.
     */
    text = text
      .replace(/^"+/, "")
      .replace(/"+$/, "")
      .replace(/^"+/, "")
      .replace(/"+$/, "")
      .replace(/\\"/g, '"')
      .replace(/\\+/g, "")
      .replace(/^[[\]"']+/, "")
      .replace(/[[\]"']+$/, "")
      .trim();

    /*
     * Split comma-separated values.
     */
    if (
      text.includes(",")
    ) {
      text
        .split(",")
        .map((part) =>
          part.trim()
        )
        .filter(Boolean)
        .forEach((part) => {
          const cleaned =
            part
              .replace(
                /^["[\]]+|["[\]]+$/g,
                ""
              )
              .trim();

          if (cleaned) {
            results.push(
              cleaned
            );
          }
        });

      return;
    }

    if (text) {
      results.push(text);
    }
  };

  addValue(value);

  /*
   * Final normalization + de-duplication.
   */
  return [
    ...new Map(
      results
        .map((item) => [
          item
            .toLowerCase()
            .trim(),
          item.trim(),
        ])
    ).values(),
  ].filter(
    (item) =>
      item.length >= 3
  );
}

/* =========================================================
   SELECT KEYWORD FOR THIS SCAN
========================================================= */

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
    Math.abs(hash) %
      keywords.length
  ];
}

/* =========================================================
   REVIEW VALIDATION
========================================================= */

function validateReview(
  text,
  requiredKeyword
) {
  const review =
    cleanText(text, 1200)
      .replace(
        /^["“]+|["”]+$/g,
        ""
      )
      .trim();

  if (
    !review ||
    review.length < 20
  ) {
    return {
      valid: false,
      reason:
        "AI returned an empty or very short response.",
    };
  }

  /*
   * Keyword validation.
   *
   * Don't fail the entire generation if the keyword
   * is slightly changed by the model. We mainly want
   * a natural review.
   */
  if (
    requiredKeyword &&
    !review
      .toLowerCase()
      .includes(
        requiredKeyword
          .toLowerCase()
          .trim()
      )
  ) {
    return {
      valid: false,
      reason:
        "Required keyword was not included.",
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
  category,
  rating,
  selectedKeyword,
  language,
  scanId,
}) {
  return `
Write one natural first-person customer review.

Business:
${cleanText(businessName, 150)}

Category:
${cleanText(category, 100)}

Rating:
${rating}/5

Required keyword:
${selectedKeyword || "No keyword available"}

Language:
${cleanText(language, 50) || "English"}

Generation ID:
${cleanText(scanId, 100)}

IMPORTANT:

- Write as a real customer.
- The customer gave a ${rating}-star rating.
- Keep the review natural and believable.
- Use the required keyword exactly once if provided.
- Never repeat the keyword.
- Never keyword-stuff.
- Do not write like an advertisement.
- Do not invent a specific purchase, employee name,
  exact service, price, result, or event.
- Do not mention AI or BrandSync.
- Do not use hashtags.
- Do not use bullet points.
- Use 35-70 words.
- Return ONLY the review.

There is no customer-written text for this request,
so keep the review general and natural rather than
inventing specific facts.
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

  const model =
    process.env.GEMINI_MODEL ||
    "gemini-3.6-flash";

  console.log(
    "BRANDSYNC_GEMINI_REQUEST",
    {
      model,
      keyword:
        requiredKeyword ||
        null,
    }
  );

  const response =
    await gemini.models.generateContent({
      model,

      contents: prompt,

      config: {
        temperature: 0.85,

        topP: 0.9,

        maxOutputTokens: 300,
      },
    });

  const text =
    String(
      response?.text ||
        ""
    ).trim();

  console.log(
    "BRANDSYNC_GEMINI_RAW_RESULT",
    {
      hasText:
        Boolean(text),

      length:
        text.length,
    }
  );

  const validation =
    validateReview(
      text,
      requiredKeyword
    );

  if (
    !validation.valid
  ) {
    throw new Error(
      validation.reason
    );
  }

  return validation.text;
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

  const model =
    process.env.GROQ_MODEL;

  if (!model) {
    throw new Error(
      "GROQ_MODEL is not configured."
    );
  }

  console.log(
    "BRANDSYNC_GROQ_REQUEST",
    {
      model,
      keyword:
        requiredKeyword ||
        null,
    }
  );

  for (
    let attempt = 1;
    attempt <= 2;
    attempt++
  ) {
    try {
      const completion =
        await groq.chat.completions.create(
          {
            model,

            temperature:
              attempt === 1
                ? 0.8
                : 0.65,

            top_p:
              0.9,

            /*
             * Much higher than 180 because
             * gpt-oss may consume output budget
             * before producing visible text.
             */
            max_tokens:
              500,

            messages: [
              {
                role:
                  "system",

                content: `
You are a customer review writer.

Return only one natural customer review.

Use the required keyword exactly once if provided.

Do not invent specific facts.
Do not use hashtags.
Do not mention AI.
Do not use bullet points.
Keep the final review between 35 and 70 words.

Required keyword:
${requiredKeyword || "None"}
`,
              },

              {
                role:
                  "user",

                content:
                  prompt,
              },
            ],
          }
        );

      const choice =
        completion?.choices?.[0];

      /*
       * For reasoning models, visible text may be
       * available in different places depending on
       * the response.
       */
      const text =
        String(
          choice?.message
            ?.content ||
            choice?.text ||
            ""
        ).trim();

      console.log(
        "BRANDSYNC_GROQ_RESULT",
        {
          attempt,

          choices:
            completion
              ?.choices?.length ||
            0,

          hasText:
            Boolean(text),

          length:
            text.length,

          finishReason:
            choice?.finish_reason ||
            null,

          usage:
            completion?.usage ||
            null,
        }
      );

      const validation =
        validateReview(
          text,
          requiredKeyword
        );

      if (
        validation.valid
      ) {
        return validation.text;
      }

      if (
        attempt === 2
      ) {
        throw new Error(
          validation.reason
        );
      }
    } catch (error) {
      console.error(
        "BRANDSYNC_GROQ_ATTEMPT_ERROR",
        {
          attempt,

          message:
            error?.message,

          status:
            error?.status,

          code:
            error?.code,
        }
      );

      if (
        attempt === 2
      ) {
        throw error;
      }
    }
  }

  throw new Error(
    "Groq failed to generate a review."
  );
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
}) {
  const keywords =
    parseKeywords(
      autoKeywords
    );

  console.log(
    "BRANDSYNC_PARSED_KEYWORDS",
    {
      raw:
        autoKeywords,

      parsed:
        keywords,
    }
  );

  const selectedKeyword =
    selectKeyword(
      keywords,
      scanId
    );

  console.log(
    "BRANDSYNC_SELECTED_KEYWORD",
    {
      selectedKeyword:
        selectedKeyword ||
        null,

      keywordCount:
        keywords.length,
    }
  );

  const prompt =
    buildPrompt({
      businessName,

      category,

      rating,

      selectedKeyword,

      language,

      scanId,
    });

  /*
   * Gemini primary.
   */
  if (
    (
      process.env
        .AI_PRIMARY_PROVIDER ||
      "gemini"
    ).toLowerCase() !==
    "groq"
  ) {
    try {
      const text =
        await generateWithGemini(
          prompt,
          selectedKeyword
        );

      return {
        text,

        provider:
          "gemini",

        model:
          process.env
            .GEMINI_MODEL ||
          "gemini-3.6-flash",

        keyword:
          selectedKeyword ||
          null,
      };
    } catch (error) {
      console.error(
        "GEMINI_FAILED_FALLING_BACK_TO_GROQ",
        {
          message:
            error?.message,
        }
      );
    }
  }

  /*
   * Groq fallback.
   */
  try {
    const text =
      await generateWithGroq(
        prompt,
        selectedKeyword
      );

    return {
      text,

      provider:
        "groq",

      model:
        process.env
          .GROQ_MODEL ||
        "",

      keyword:
        selectedKeyword ||
        null,
    };
  } catch (error) {
    console.error(
      "GROQ_FAILED",
      {
        message:
          error?.message,
      }
    );

    /*
     * If Groq was primary, try Gemini.
     */
    if (
      (
        process.env
          .AI_PRIMARY_PROVIDER ||
        "gemini"
      ).toLowerCase() ===
      "groq"
    ) {
      const text =
        await generateWithGemini(
          prompt,
          selectedKeyword
        );

      return {
        text,

        provider:
          "gemini",

        model:
          process.env
            .GEMINI_MODEL ||
          "gemini-3.6-flash",

        keyword:
          selectedKeyword ||
          null,
      };
    }

    throw error;
  }
}