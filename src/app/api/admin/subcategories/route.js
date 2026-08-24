import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";

import {
  categories,
  subcategories,
} from "@/db/schema";

export const runtime = "nodejs";

/*
|--------------------------------------------------------------------------
| Normalize Subcategory Name
|--------------------------------------------------------------------------
*/

function normalizeName(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/*
|--------------------------------------------------------------------------
| POST
|--------------------------------------------------------------------------
| Create Subcategory
|--------------------------------------------------------------------------
*/

export async function POST(
  request
) {
  try {
    const body =
      await request.json();

    const categoryId =
      Number(
        body?.categoryId
      );

    const name =
      normalizeName(
        body?.name
      );

    const isActive =
      body?.isActive !== false;

    if (!categoryId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Category is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory name is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Make sure parent category exists.
     */
    const parentCategory =
      await db
        .select({
          id: categories.id,
        })
        .from(categories)
        .where(
          eq(
            categories.id,
            categoryId
          )
        )
        .limit(1);

    if (
      parentCategory.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Selected category does not exist.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * Prevent duplicate subcategory
     * under the same category.
     */
    const existing =
      await db
        .select({
          id: subcategories.id,
        })
        .from(subcategories)
        .where(
          and(
            eq(
              subcategories.categoryId,
              categoryId
            ),
            eq(
              subcategories.name,
              name
            )
          )
        )
        .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This subcategory already exists under the selected category.",
        },
        {
          status: 409,
        }
      );
    }

    const inserted =
      await db
        .insert(subcategories)
        .values({
          categoryId,
          name,
          isActive,
        })
        .returning();

    return NextResponse.json(
      {
        success: true,
        subcategory:
          inserted[0],
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "CREATE SUBCATEGORY ERROR:",
      error
    );

    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This subcategory already exists under the selected category.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to create subcategory.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
|--------------------------------------------------------------------------
| PUT
|--------------------------------------------------------------------------
| Update Subcategory
|--------------------------------------------------------------------------
*/

export async function PUT(
  request
) {
  try {
    const body =
      await request.json();

    const id =
      Number(body?.id);

    const categoryId =
      Number(
        body?.categoryId
      );

    const name =
      normalizeName(
        body?.name
      );

    const isActive =
      body?.isActive !== false;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory id is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!categoryId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Category is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory name is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Make sure parent category exists.
     */
    const parentCategory =
      await db
        .select({
          id: categories.id,
        })
        .from(categories)
        .where(
          eq(
            categories.id,
            categoryId
          )
        )
        .limit(1);

    if (
      parentCategory.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Selected category does not exist.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * Check duplicate name under
     * the selected category.
     */
    const existing =
      await db
        .select({
          id: subcategories.id,
        })
        .from(subcategories)
        .where(
          and(
            eq(
              subcategories.categoryId,
              categoryId
            ),
            eq(
              subcategories.name,
              name
            )
          )
        )
        .limit(1);

    if (
      existing.length > 0 &&
      Number(
        existing[0].id
      ) !== id
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Another subcategory with this name already exists under the selected category.",
        },
        {
          status: 409,
        }
      );
    }

    const updated =
      await db
        .update(subcategories)
        .set({
          categoryId,
          name,
          isActive,
          updatedAt:
            new Date(),
        })
        .where(
          eq(
            subcategories.id,
            id
          )
        )
        .returning();

    if (
      updated.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      subcategory:
        updated[0],
    });
  } catch (error) {
    console.error(
      "UPDATE SUBCATEGORY ERROR:",
      error
    );

    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Another subcategory with this name already exists under the selected category.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to update subcategory.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
|--------------------------------------------------------------------------
| DELETE
|--------------------------------------------------------------------------
| Delete Subcategory
|--------------------------------------------------------------------------
*/

export async function DELETE(
  request
) {
  try {
    const { searchParams } =
      new URL(
        request.url
      );

    const id =
      Number(
        searchParams.get(
          "id"
        )
      );

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory id is required.",
        },
        {
          status: 400,
        }
      );
    }

    const deleted =
      await db
        .delete(subcategories)
        .where(
          eq(
            subcategories.id,
            id
          )
        )
        .returning();

    if (
      deleted.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      subcategory:
        deleted[0],
    });
  } catch (error) {
    console.error(
      "DELETE SUBCATEGORY ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to delete subcategory.",
      },
      {
        status: 500,
      }
    );
  }
}