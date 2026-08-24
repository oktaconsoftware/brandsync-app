// import { auth } from "@/auth";
// import { db } from "@/db";
// import { businesses, categories, subcategories } from "@/db/schema"; // <-- Added categories and subcategories
// import { eq, inArray } from "drizzle-orm"; // <-- Added inArray
// import { NextResponse } from "next/server";;

// export const dynamic = "force-dynamic";

// const MAX_KEYWORDS = 10;

// function normalizeKeyword(value) {
//   return String(value || "")
//     .replace(/["{}\[\]\\/]/g, "")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function uniqueKeywords(keywords) {
//   const seen = new Set();

//   return keywords.filter((keyword) => {
//     const key = keyword.toLowerCase();

//     if (!key || seen.has(key)) {
//       return false;
//     }

//     seen.add(key);

//     return true;
//   });
// }

// async function getBusiness(userId) {
//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(
//       eq(
//         businesses.userId,
//         userId
//       )
//     )
//     .limit(1);

//   return business;
// }

// function parseKeywords(value) {
//   return uniqueKeywords(
//     String(value || "")
//       .split(",")
//       .map(normalizeKeyword)
//       .filter(Boolean)
//   );
// }

// /* =========================================================
//    GET
//    ========================================================= */

// export async function GET() {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const business = await getBusiness(session.user.id);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business profile not found." },
//         { status: 404 }
//       );
//     }

//     // --- FETCH CATEGORY & SUBCATEGORY NAMES ---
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

//     return NextResponse.json({
//       success: true,
//       keywords: parseKeywords(business.autoKeywords),
//       limit: MAX_KEYWORDS,
//       business: {
//         id: business.id,
//         name: business.businessName || business.name || "",
//         categoryName: categoryName, // Sending the real category name
//         subcategoryNames: subcategoryNames, // Sending the real subcategory names
//         city: business.city || "",
//         state: business.state || "",
//       },
//     });
//   } catch (error) {
//     console.error("KEYWORDS_GET_ERROR:", error);
//     return NextResponse.json(
//       { error: "Unable to load keywords." },
//       { status: 500 }
//     );
//   }
// }

// /* =========================================================
//    POST — ADD
//    ========================================================= */

// export async function POST(request) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     const keyword =
//       normalizeKeyword(
//         body?.keyword
//       );

//     if (!keyword) {
//       return NextResponse.json(
//         {
//           error:
//             "Keyword is required.",
//         },
//         { status: 400 }
//       );
//     }

//     const business =
//       await getBusiness(
//         session.user.id
//       );

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found.",
//         },
//         { status: 404 }
//       );
//     }

//     const keywords = parseKeywords(
//       business.autoKeywords
//     );

//     if (keywords.length >= MAX_KEYWORDS) {
//       return NextResponse.json(
//         {
//           error:
//             `You can add a maximum of ${MAX_KEYWORDS} keywords.`,
//           keywords,
//         },
//         { status: 400 }
//       );
//     }

//     const duplicate =
//       keywords.some(
//         (item) =>
//           item.toLowerCase() ===
//           keyword.toLowerCase()
//       );

//     if (duplicate) {
//       return NextResponse.json(
//         {
//           error:
//             "This keyword is already added.",
//           keywords,
//         },
//         { status: 409 }
//       );
//     }

//     const updatedKeywords = [
//       ...keywords,
//       keyword,
//     ];

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords:
//           updatedKeywords.join(", "),
//         updatedAt: new Date(),
//       })
//       .where(
//         eq(
//           businesses.id,
//           business.id
//         )
//       );

//     return NextResponse.json({
//       success: true,
//       keyword,
//       keywords: updatedKeywords,
//     });
//   } catch (error) {
//     console.error(
//       "KEYWORDS_ADD_ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           "Unable to add keyword.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }

// /* =========================================================
//    PATCH — EDIT
//    ========================================================= */

// export async function PATCH(request) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     const oldKeyword =
//       normalizeKeyword(
//         body?.oldKeyword
//       );

//     const newKeyword =
//       normalizeKeyword(
//         body?.newKeyword
//       );

//     if (
//       !oldKeyword ||
//       !newKeyword
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Both old and new keywords are required.",
//         },
//         { status: 400 }
//       );
//     }

//     const business =
//       await getBusiness(
//         session.user.id
//       );

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found.",
//         },
//         { status: 404 }
//       );
//     }

//     const keywords = parseKeywords(
//       business.autoKeywords
//     );

//     const oldIndex =
//       keywords.findIndex(
//         (item) =>
//           item.toLowerCase() ===
//           oldKeyword.toLowerCase()
//       );

//     if (oldIndex === -1) {
//       return NextResponse.json(
//         {
//           error:
//             "Keyword not found.",
//         },
//         { status: 404 }
//       );
//     }

//     const duplicate =
//       keywords.some(
//         (item, index) =>
//           index !== oldIndex &&
//           item.toLowerCase() ===
//             newKeyword.toLowerCase()
//       );

//     if (duplicate) {
//       return NextResponse.json(
//         {
//           error:
//             "Another keyword with this name already exists.",
//         },
//         { status: 409 }
//       );
//     }

//     const updatedKeywords = [
//       ...keywords,
//     ];

//     updatedKeywords[
//       oldIndex
//     ] = newKeyword;

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords:
//           updatedKeywords.join(", "),
//         updatedAt: new Date(),
//       })
//       .where(
//         eq(
//           businesses.id,
//           business.id
//         )
//       );

//     return NextResponse.json({
//       success: true,
//       keyword: newKeyword,
//       keywords: updatedKeywords,
//     });
//   } catch (error) {
//     console.error(
//       "KEYWORDS_EDIT_ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           "Unable to edit keyword.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }

// /* =========================================================
//    DELETE
//    ========================================================= */

// export async function DELETE(request) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body =
//       await request.json();

//     const keyword =
//       normalizeKeyword(
//         body?.keyword
//       );

//     if (!keyword) {
//       return NextResponse.json(
//         {
//           error:
//             "Keyword is required.",
//         },
//         { status: 400 }
//       );
//     }

//     const business =
//       await getBusiness(
//         session.user.id
//       );

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found.",
//         },
//         { status: 404 }
//       );
//     }

//     const keywords = parseKeywords(
//       business.autoKeywords
//     );

//     const updatedKeywords =
//       keywords.filter(
//         (item) =>
//           item.toLowerCase() !==
//           keyword.toLowerCase()
//       );

//     if (
//       updatedKeywords.length ===
//       keywords.length
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Keyword not found.",
//         },
//         { status: 404 }
//       );
//     }

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords:
//           updatedKeywords.length
//             ? updatedKeywords.join(", ")
//             : null,
//         updatedAt: new Date(),
//       })
//       .where(
//         eq(
//           businesses.id,
//           business.id
//         )
//       );

//     return NextResponse.json({
//       success: true,
//       deletedKeyword:
//         keyword,
//       keywords:
//         updatedKeywords,
//     });
//   } catch (error) {
//     console.error(
//       "KEYWORDS_DELETE_ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           "Unable to delete keyword.",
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

// const MAX_KEYWORDS = 10;

// function normalizeKeyword(value) {
//   return String(value || "")
//     .replace(/["{}\[\]\\/]/g, "")
//     .replace(/\s+/g, " ")
//     .trim();
// }

// function uniqueKeywords(keywords) {
//   const seen = new Set();

//   return keywords.filter((keyword) => {
//     const key = keyword.toLowerCase();

//     if (!key || seen.has(key)) {
//       return false;
//     }

//     seen.add(key);

//     return true;
//   });
// }

// async function getBusiness(userId) {
//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, userId))
//     .limit(1);

//   return business;
// }

// function parseKeywords(value) {
//   return uniqueKeywords(
//     String(value || "")
//       .split(",")
//       .map(normalizeKeyword)
//       .filter(Boolean)
//   );
// }

// /* =========================================================
//    GET
//    ========================================================= */

// export async function GET() {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const business = await getBusiness(session.user.id);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business profile not found." },
//         { status: 404 }
//       );
//     }

//     // --- FETCH CATEGORY & SUBCATEGORY NAMES ---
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

//     return NextResponse.json({
//       success: true,
//       keywords: parseKeywords(business.autoKeywords),
//       limit: MAX_KEYWORDS,
//       business: {
//         id: business.id,
//         name: business.businessName || business.name || "",
//         categoryName: categoryName, // Sending the real category name
//         subcategoryNames: subcategoryNames, // Sending the real subcategory names
//         city: business.city || "",
//         state: business.state || "",
//       },
//     });
//   } catch (error) {
//     console.error("KEYWORDS_GET_ERROR:", error);
//     return NextResponse.json(
//       { error: "Unable to load keywords." },
//       { status: 500 }
//     );
//   }
// }

// /* =========================================================
//    POST — ADD
//    ========================================================= */

// export async function POST(request) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     const keyword = normalizeKeyword(body?.keyword);

//     if (!keyword) {
//       return NextResponse.json(
//         { error: "Keyword is required." },
//         { status: 400 }
//       );
//     }

//     const business = await getBusiness(session.user.id);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business profile not found." },
//         { status: 404 }
//       );
//     }

//     const keywords = parseKeywords(business.autoKeywords);

//     if (keywords.length >= MAX_KEYWORDS) {
//       return NextResponse.json(
//         {
//           error: `You can add a maximum of ${MAX_KEYWORDS} keywords.`,
//           keywords,
//         },
//         { status: 400 }
//       );
//     }

//     const duplicate = keywords.some(
//       (item) => item.toLowerCase() === keyword.toLowerCase()
//     );

//     if (duplicate) {
//       return NextResponse.json(
//         {
//           error: "This keyword is already added.",
//           keywords,
//         },
//         { status: 409 }
//       );
//     }

//     const updatedKeywords = [...keywords, keyword];

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords: updatedKeywords.join(", "),
//         updatedAt: new Date(),
//       })
//       .where(eq(businesses.id, business.id));

//     return NextResponse.json({
//       success: true,
//       keyword,
//       keywords: updatedKeywords,
//     });
//   } catch (error) {
//     console.error("KEYWORDS_ADD_ERROR:", error);

//     return NextResponse.json(
//       { error: "Unable to add keyword." },
//       { status: 500 }
//     );
//   }
// }

// /* =========================================================
//    PATCH — EDIT
//    ========================================================= */

// export async function PATCH(request) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     const oldKeyword = normalizeKeyword(body?.oldKeyword);
//     const newKeyword = normalizeKeyword(body?.newKeyword);

//     if (!oldKeyword || !newKeyword) {
//       return NextResponse.json(
//         { error: "Both old and new keywords are required." },
//         { status: 400 }
//       );
//     }

//     const business = await getBusiness(session.user.id);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business profile not found." },
//         { status: 404 }
//       );
//     }

//     const keywords = parseKeywords(business.autoKeywords);

//     const oldIndex = keywords.findIndex(
//       (item) => item.toLowerCase() === oldKeyword.toLowerCase()
//     );

//     if (oldIndex === -1) {
//       return NextResponse.json(
//         { error: "Keyword not found." },
//         { status: 404 }
//       );
//     }

//     const duplicate = keywords.some(
//       (item, index) =>
//         index !== oldIndex &&
//         item.toLowerCase() === newKeyword.toLowerCase()
//     );

//     if (duplicate) {
//       return NextResponse.json(
//         { error: "Another keyword with this name already exists." },
//         { status: 409 }
//       );
//     }

//     const updatedKeywords = [...keywords];
//     updatedKeywords[oldIndex] = newKeyword;

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords: updatedKeywords.join(", "),
//         updatedAt: new Date(),
//       })
//       .where(eq(businesses.id, business.id));

//     return NextResponse.json({
//       success: true,
//       keyword: newKeyword,
//       keywords: updatedKeywords,
//     });
//   } catch (error) {
//     console.error("KEYWORDS_EDIT_ERROR:", error);

//     return NextResponse.json(
//       { error: "Unable to edit keyword." },
//       { status: 500 }
//     );
//   }
// }

// /* =========================================================
//    DELETE
//    ========================================================= */

// export async function DELETE(request) {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();
//     const keyword = normalizeKeyword(body?.keyword);

//     if (!keyword) {
//       return NextResponse.json(
//         { error: "Keyword is required." },
//         { status: 400 }
//       );
//     }

//     const business = await getBusiness(session.user.id);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business profile not found." },
//         { status: 404 }
//       );
//     }

//     const keywords = parseKeywords(business.autoKeywords);

//     const updatedKeywords = keywords.filter(
//       (item) => item.toLowerCase() !== keyword.toLowerCase()
//     );

//     if (updatedKeywords.length === keywords.length) {
//       return NextResponse.json(
//         { error: "Keyword not found." },
//         { status: 404 }
//       );
//     }

//     await db
//       .update(businesses)
//       .set({
//         autoKeywords: updatedKeywords.length
//           ? updatedKeywords.join(", ")
//           : null,
//         updatedAt: new Date(),
//       })
//       .where(eq(businesses.id, business.id));

//     return NextResponse.json({
//       success: true,
//       deletedKeyword: keyword,
//       keywords: updatedKeywords,
//     });
//   } catch (error) {
//     console.error("KEYWORDS_DELETE_ERROR:", error);

//     return NextResponse.json(
//       { error: "Unable to delete keyword." },
//       { status: 500 }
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
import { eq, inArray } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MAX_KEYWORDS = 10;

function normalizeKeyword(value) {
  return String(value || "")
    .replace(/["{}\[\]\\/]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function uniqueKeywords(keywords) {
  const seen = new Set();

  return keywords.filter((keyword) => {
    const normalized =
      normalizeKeyword(keyword);

    const key =
      normalized.toLowerCase();

    if (!key || seen.has(key)) {
      return false;
    }

    seen.add(key);

    return true;
  });
}

function parseKeywords(value) {
  return uniqueKeywords(
    String(value || "")
      .split(",")
      .map(normalizeKeyword)
      .filter(Boolean)
  );
}

async function getBusiness(userId) {
  const [business] = await db
    .select()
    .from(businesses)
    .where(
      eq(
        businesses.userId,
        userId
      )
    )
    .limit(1);

  return business;
}

// ============================================================
// GET
// ============================================================

export async function GET() {
  try {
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

    const business =
      await getBusiness(
        session.user.id
      );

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

    // ========================================================
    // CATEGORY
    // ========================================================

    let categoryName = "";

    if (business.categoryId) {
      const catResult =
        await db
          .select({
            name:
              categories.name,
          })
          .from(categories)
          .where(
            eq(
              categories.id,
              business.categoryId
            )
          )
          .limit(1);

      categoryName =
        catResult[0]?.name ||
        "";
    }

    // ========================================================
    // SUBCATEGORIES
    // ========================================================

    let subcategoryNames = [];

    if (
      Array.isArray(
        business.subcategoryIds
      ) &&
      business.subcategoryIds
        .length > 0
    ) {
      const subResult =
        await db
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
              business.subcategoryIds
            )
          );

      subcategoryNames =
        subResult
          .map(
            (sub) => sub?.name
          )
          .filter(Boolean);
    }

    // ========================================================
    // ACTIVE KEYWORDS
    // ========================================================

    const keywords =
      parseKeywords(
        business.autoKeywords
      );

    // ========================================================
    // AI SUGGESTIONS
    // ========================================================

    const aiSuggestions =
      parseKeywords(
        business.aiKeywordSuggestions
      );

    return NextResponse.json({
      success: true,

      keywords,

      aiSuggestions,

      limit:
        MAX_KEYWORDS,

      business: {
        id: business.id,

        name:
          business.businessName ||
          business.name ||
          "",

        categoryName,

        subcategoryNames,

        city:
          business.city || "",

        state:
          business.state || "",
      },
    });
  } catch (error) {
    console.error(
      "KEYWORDS_GET_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to load keywords.",
      },
      {
        status: 500,
      }
    );
  }
}

// ============================================================
// POST — ADD ACTIVE KEYWORD
// ============================================================

export async function POST(request) {
  try {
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

    const body =
      await request.json();

    const keyword =
      normalizeKeyword(
        body?.keyword
      );

    if (!keyword) {
      return NextResponse.json(
        {
          error:
            "Keyword is required.",
        },
        {
          status: 400,
        }
      );
    }

    const business =
      await getBusiness(
        session.user.id
      );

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

    const keywords =
      parseKeywords(
        business.autoKeywords
      );

    if (
      keywords.length >=
      MAX_KEYWORDS
    ) {
      return NextResponse.json(
        {
          error:
            `You can add a maximum of ${MAX_KEYWORDS} keywords.`,
          keywords,
        },
        {
          status: 400,
        }
      );
    }

    const duplicate =
      keywords.some(
        (item) =>
          item.toLowerCase() ===
          keyword.toLowerCase()
      );

    if (duplicate) {
      return NextResponse.json(
        {
          error:
            "This keyword is already added.",
          keywords,
        },
        {
          status: 409,
        }
      );
    }

    const updatedKeywords =
      [
        ...keywords,
        keyword,
      ];

    await db
      .update(businesses)
      .set({
        autoKeywords:
          updatedKeywords.join(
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

    return NextResponse.json({
      success: true,

      keyword,

      keywords:
        updatedKeywords,
    });
  } catch (error) {
    console.error(
      "KEYWORDS_ADD_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to add keyword.",
      },
      {
        status: 500,
      }
    );
  }
}

// ============================================================
// PATCH — EDIT ACTIVE KEYWORD
// ============================================================

export async function PATCH(request) {
  try {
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

    const body =
      await request.json();

    const oldKeyword =
      normalizeKeyword(
        body?.oldKeyword
      );

    const newKeyword =
      normalizeKeyword(
        body?.newKeyword
      );

    if (
      !oldKeyword ||
      !newKeyword
    ) {
      return NextResponse.json(
        {
          error:
            "Both old and new keywords are required.",
        },
        {
          status: 400,
        }
      );
    }

    const business =
      await getBusiness(
        session.user.id
      );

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

    const keywords =
      parseKeywords(
        business.autoKeywords
      );

    const oldIndex =
      keywords.findIndex(
        (item) =>
          item.toLowerCase() ===
          oldKeyword.toLowerCase()
      );

    if (oldIndex === -1) {
      return NextResponse.json(
        {
          error:
            "Keyword not found.",
        },
        {
          status: 404,
        }
      );
    }

    const duplicate =
      keywords.some(
        (item, index) =>
          index !== oldIndex &&
          item.toLowerCase() ===
            newKeyword.toLowerCase()
      );

    if (duplicate) {
      return NextResponse.json(
        {
          error:
            "Another keyword with this name already exists.",
        },
        {
          status: 409,
        }
      );
    }

    const updatedKeywords =
      [...keywords];

    updatedKeywords[
      oldIndex
    ] = newKeyword;

    await db
      .update(businesses)
      .set({
        autoKeywords:
          updatedKeywords.join(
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

    return NextResponse.json({
      success: true,

      keyword: newKeyword,

      keywords:
        updatedKeywords,
    });
  } catch (error) {
    console.error(
      "KEYWORDS_EDIT_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to edit keyword.",
      },
      {
        status: 500,
      }
    );
  }
}

// ============================================================
// DELETE — DELETE ACTIVE KEYWORD
// ============================================================

export async function DELETE(request) {
  try {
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

    const body =
      await request.json();

    const keyword =
      normalizeKeyword(
        body?.keyword
      );

    if (!keyword) {
      return NextResponse.json(
        {
          error:
            "Keyword is required.",
        },
        {
          status: 400,
        }
      );
    }

    const business =
      await getBusiness(
        session.user.id
      );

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

    const keywords =
      parseKeywords(
        business.autoKeywords
      );

    const updatedKeywords =
      keywords.filter(
        (item) =>
          item.toLowerCase() !==
          keyword.toLowerCase()
      );

    if (
      updatedKeywords.length ===
      keywords.length
    ) {
      return NextResponse.json(
        {
          error:
            "Keyword not found.",
        },
        {
          status: 404,
        }
      );
    }

    await db
      .update(businesses)
      .set({
        autoKeywords:
          updatedKeywords.length
            ? updatedKeywords.join(
                ", "
              )
            : null,

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          businesses.id,
          business.id
        )
      );

    return NextResponse.json({
      success: true,

      deletedKeyword:
        keyword,

      keywords:
        updatedKeywords,
    });
  } catch (error) {
    console.error(
      "KEYWORDS_DELETE_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to delete keyword.",
      },
      {
        status: 500,
      }
    );
  }
}