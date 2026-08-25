import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  categories,
  subcategories,
} from "@/db/schema";
import {
  eq,
  and,
  sql,
} from "drizzle-orm";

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

export async function POST(request) {
  try {
    /* =====================================================
       1. REQUEST
    ===================================================== */

    const body =
      await request.json();

    const categoryId =
      Number(body?.categoryId);

    const name =
      normalizeName(body?.name);

    const isActive =
      body?.isActive !== false;

    /* =====================================================
       2. VALIDATION
    ===================================================== */

    if (
      !Number.isInteger(categoryId) ||
      categoryId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Category is required.",
        },
        { status: 400 }
      );
    }

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subcategory name is required.",
        },
        { status: 400 }
      );
    }

    /* =====================================================
       3. CHECK PARENT CATEGORY
    ===================================================== */

    const [parentCategory] =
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

    if (!parentCategory) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Selected category does not exist.",
        },
        { status: 404 }
      );
    }

    /* =====================================================
       4. CHECK DUPLICATE SUBCATEGORY
    ===================================================== */

    const [existing] =
      await db
        .select({
          id:
            subcategories.id,

          name:
            subcategories.name,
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

    if (existing) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This subcategory already exists under the selected category.",
        },
        { status: 409 }
      );
    }

    /* =====================================================
       5. REPAIR IDENTITY SEQUENCE BEFORE INSERT
       
       This is the important fix.

       PostgreSQL's identity sequence is currently behind
       the actual MAX(id), so it generates IDs that already
       exist.
    ===================================================== */

    await db.execute(sql`
      SELECT setval(
        pg_get_serial_sequence(
          'public.subcategories',
          'id'
        ),
        COALESCE(
          (
            SELECT MAX(id)
            FROM public.subcategories
          ),
          1
        ),
        true
      );
    `);

    /* =====================================================
       6. INSERT
       
       ID is NOT supplied.
       PostgreSQL generates it automatically.
    ===================================================== */

    let inserted;

    try {
      inserted =
        await db
          .insert(subcategories)
          .values({
            categoryId,
            name,
            isActive,
          })
          .returning();
    } catch (error) {
      /* ===================================================
         7. DRIZZLE WRAPPED POSTGRES ERROR
      =================================================== */

      const pgError =
        error?.cause || error;

      console.error(
        "SUBCATEGORY INSERT ERROR:",
        {
          code:
            pgError?.code,

          constraint:
            pgError?.constraint,

          detail:
            pgError?.detail,

          message:
            pgError?.message,
        }
      );

      /*
       * Handle identity sequence drift again if another
       * process changed the sequence between our repair
       * and insert.
       */
      if (
        pgError?.code ===
          "23505" &&
        pgError?.constraint ===
          "subcategories_pkey"
      ) {
        await db.execute(sql`
          SELECT setval(
            pg_get_serial_sequence(
              'public.subcategories',
              'id'
            ),
            COALESCE(
              (
                SELECT MAX(id)
                FROM public.subcategories
              ),
              1
            ),
            true
          );
        `);

        try {
          inserted =
            await db
              .insert(subcategories)
              .values({
                categoryId,
                name,
                isActive,
              })
              .returning();
        } catch (retryError) {
          const retryPgError =
            retryError?.cause ||
            retryError;

          console.error(
            "SUBCATEGORY RETRY ERROR:",
            {
              code:
                retryPgError?.code,

              constraint:
                retryPgError?.constraint,

              detail:
                retryPgError?.detail,

              message:
                retryPgError?.message,
            }
          );

          /*
           * If another request created the same
           * subcategory concurrently, return 409.
           */
          if (
            retryPgError?.code ===
            "23505"
          ) {
            const [
              duplicate,
            ] = await db
              .select({
                id:
                  subcategories.id,

                name:
                  subcategories.name,
              })
              .from(
                subcategories
              )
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

            if (duplicate) {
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
          }

          throw retryError;
        }
      } else {
        throw error;
      }
    }

    /* =====================================================
       8. VERIFY INSERT RESULT
    ===================================================== */

    const created =
      inserted?.[0];

    if (!created) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Failed to create subcategory.",
        },
        { status: 500 }
      );
    }

    /* =====================================================
       9. SUCCESS
    ===================================================== */

    return NextResponse.json(
      {
        success: true,
        subcategory:
          created,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    const pgError =
      error?.cause || error;

    console.error(
      "CREATE SUBCATEGORY ERROR:",
      {
        code:
          pgError?.code,

        constraint:
          pgError?.constraint,

        detail:
          pgError?.detail,

        message:
          pgError?.message,

        stack:
          error?.stack,
      }
    );

    if (
      pgError?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This subcategory already exists or conflicts with an existing record.",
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
          process.env.NODE_ENV ===
          "development"
            ? pgError?.message ||
              "Failed to create subcategory."
            : "Failed to create subcategory.",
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