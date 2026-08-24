import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";

import { db } from "@/db";

import {
  categories,
  subcategories,
} from "@/db/schema";

export const runtime = "nodejs";

/*
|--------------------------------------------------------------------------
| Normalize Category Name
|--------------------------------------------------------------------------
|
| Example:
| "Automotive"        -> "automotive"
| "AUTO SERVICES"     -> "auto services"
| "  Dental Clinic "  -> "dental clinic"
|
*/

function normalizeName(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

/*
|--------------------------------------------------------------------------
| GET
|--------------------------------------------------------------------------
| Returns all categories and subcategories.
|--------------------------------------------------------------------------
*/

export async function GET() {
  try {
    const categoryRows = await db
      .select()
      .from(categories)
      .orderBy(
        asc(categories.name)
      );

    const subcategoryRows =
      await db
        .select()
        .from(subcategories)
        .orderBy(
          asc(subcategories.name)
        );

    return NextResponse.json({
      success: true,
      categories: categoryRows,
      subcategories:
        subcategoryRows,
    });
  } catch (error) {
    console.error(
      "GET CATEGORIES ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to load categories.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
|--------------------------------------------------------------------------
| POST
|--------------------------------------------------------------------------
| Create Category
|--------------------------------------------------------------------------
*/

export async function POST(
  request
) {
  try {
    const body =
      await request.json();

    const name =
      normalizeName(
        body?.name
      );

    const isActive =
      body?.isActive !== false;

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Category name is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Check duplicate before insert.
     * Your DB also has UNIQUE(name).
     */
    const existing =
      await db
        .select({
          id: categories.id,
        })
        .from(categories)
        .where(
          eq(
            categories.name,
            name
          )
        )
        .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This category already exists.",
        },
        {
          status: 409,
        }
      );
    }

    const inserted =
      await db
        .insert(categories)
        .values({
          name,
          isActive,
        })
        .returning();

    return NextResponse.json(
      {
        success: true,
        category: inserted[0],
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "CREATE CATEGORY ERROR:",
      error
    );

    /*
     * Handle PostgreSQL unique constraint
     * gracefully as an extra safety layer.
     */
    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This category already exists.",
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
          "Failed to create category.",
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
| Update Category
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
            "Category id is required.",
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
            "Category name is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Make sure another category
     * does not already use this name.
     */
    const existing =
      await db
        .select({
          id: categories.id,
        })
        .from(categories)
        .where(
          eq(
            categories.name,
            name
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
            "Another category with this name already exists.",
        },
        {
          status: 409,
        }
      );
    }

    const updated =
      await db
        .update(categories)
        .set({
          name,
          isActive,
          updatedAt:
            new Date(),
        })
        .where(
          eq(
            categories.id,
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
            "Category not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      category: updated[0],
    });
  } catch (error) {
    console.error(
      "UPDATE CATEGORY ERROR:",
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
            "Another category with this name already exists.",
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
          "Failed to update category.",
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
| Delete Category
|
| IMPORTANT:
| Your schema has:
|
| subcategories.categoryId
| -> onDelete: "cascade"
|
| Therefore deleting a category also
| deletes its subcategories.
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
            "Category id is required.",
        },
        {
          status: 400,
        }
      );
    }

    const deleted =
      await db
        .delete(categories)
        .where(
          eq(
            categories.id,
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
            "Category not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      category: deleted[0],
    });
  } catch (error) {
    console.error(
      "DELETE CATEGORY ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to delete category.",
      },
      {
        status: 500,
      }
    );
  }
}