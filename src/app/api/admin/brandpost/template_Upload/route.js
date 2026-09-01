import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
import sharp from "sharp";

import { db } from "../../../../../db/index";
import {
  brandPostTemplates,
  festivals,
} from "../../../../../db/schema";

import {
  uploadToR2,
  deleteFromR2,
  buildR2PublicUrl,
} from "../../../../../lib/brandpost/template/r2";

export const runtime = "nodejs";

/* ==========================================================================
   CONFIG
   ========================================================================== */

const MAX_UPLOAD_SIZE = 15 * 1024 * 1024; // 15 MB
const MAX_FINAL_SIZE = 250 * 1024; // 250 KB

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
]);

/* ==========================================================================
   ADMIN CHECK
   ========================================================================== */

async function requireAdmin() {
  /*
   * Keep your current admin authentication behavior here.
   * This function currently matches your existing route.
   */
  return true;
}

/* ==========================================================================
   HELPERS
   ========================================================================== */

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function cleanCode(value) {
  return String(value || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function parseInteger(value) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return null;
  }

  const number = Number(value);

  if (!Number.isInteger(number)) {
    return null;
  }

  return number;
}

/* ==========================================================================
   PROCESS TEMPLATE IMAGE
   ========================================================================== */

async function processTemplateImage(file) {
  if (
    !file ||
    typeof file.arrayBuffer !== "function"
  ) {
    throw new Error(
      "Template image is required."
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error(
      "Template must be PNG, JPG, or WEBP."
    );
  }

  if (file.size <= 0) {
    throw new Error(
      "Template image is empty."
    );
  }

  if (file.size > MAX_UPLOAD_SIZE) {
    throw new Error(
      "Maximum upload size is 15MB."
    );
  }

  const inputBuffer = Buffer.from(
    await file.arrayBuffer()
  );

  const metadata = await sharp(
    inputBuffer
  ).metadata();

  if (
    !metadata.width ||
    !metadata.height
  ) {
    throw new Error(
      "Unable to read image dimensions."
    );
  }

  /*
   * Final template:
   * 1080 × 1350
   * WebP
   * <= 250 KB
   */

  let quality = 82;
  let outputBuffer = null;

  while (quality >= 20) {
    outputBuffer = await sharp(
      inputBuffer
    )
      .resize(1080, 1350, {
        fit: "cover",
        position: "centre",
        withoutEnlargement: false,
      })
      .webp({
        quality,
        effort: 6,
        smartSubsample: true,
      })
      .toBuffer();

    if (
      outputBuffer.length <=
      MAX_FINAL_SIZE
    ) {
      break;
    }

    quality -= 5;
  }

  if (!outputBuffer) {
    throw new Error(
      "Unable to compress template image."
    );
  }

  if (
    outputBuffer.length >
    MAX_FINAL_SIZE
  ) {
    throw new Error(
      "This template cannot be compressed below 250 KB while maintaining acceptable quality."
    );
  }

  return {
    buffer: outputBuffer,

    width: 1080,

    height: 1350,

    finalSize:
      outputBuffer.length,

    finalSizeKB: Math.round(
      outputBuffer.length / 1024
    ),

    quality,

    originalWidth:
      metadata.width,

    originalHeight:
      metadata.height,

    originalSize:
      file.size,
  };
}

/* ==========================================================================
   GET
   ========================================================================== */

export async function GET(request) {
  try {
    await requireAdmin();

    const { searchParams } =
      new URL(request.url);

    const dataType =
      searchParams.get("data");

    /* -----------------------------------------------------------------------
       FESTIVALS
       ----------------------------------------------------------------------- */

    if (
      dataType === "festivals"
    ) {
      const festivalRows =
        await db
          .select({
            id: festivals.id,

            name: festivals.name,

            festivalDate:
              festivals.festivalDate,

            year: festivals.year,

            country:
              festivals.country,

            type: festivals.type,

            greeting:
              festivals.greeting,

            isActive:
              festivals.isActive,
          })
          .from(festivals)
          .where(
            eq(
              festivals.isActive,
              true
            )
          )
          .orderBy(
            desc(
              festivals.festivalDate
            )
          );

      return NextResponse.json({
        success: true,
        festivals:
          festivalRows,
      });
    }

    /* -----------------------------------------------------------------------
       TEMPLATES
       ----------------------------------------------------------------------- */

    const rows =
      await db
        .select({
          id:
            brandPostTemplates.id,

          name:
            brandPostTemplates.name,

          templateType:
            brandPostTemplates.templateType,

          festivalId:
            brandPostTemplates.festivalId,

          r2ObjectKey:
            brandPostTemplates.r2ObjectKey,

          layout:
            brandPostTemplates.layout,

          width:
            brandPostTemplates.width,

          height:
            brandPostTemplates.height,

          isActive:
            brandPostTemplates.isActive,

          createdAt:
            brandPostTemplates.createdAt,

          updatedAt:
            brandPostTemplates.updatedAt,

          festivalName:
            festivals.name,
        })
        .from(
          brandPostTemplates
        )
        .leftJoin(
          festivals,
          eq(
            brandPostTemplates.festivalId,
            festivals.id
          )
        )
        .orderBy(
          desc(
            brandPostTemplates.createdAt
          )
        );

    const templates =
      rows.map((template) => {
        const layout =
          template.layout &&
          typeof template.layout ===
            "object"
            ? template.layout
            : {};

        const templateCode =
          layout?.metadata
            ?.templateCode ||
          `TEMPLATE-${template.id}`;

        return {
          id:
            template.id,

          name:
            template.name,

          templateType:
            template.templateType,

          festivalId:
            template.festivalId,

          festivalName:
            template.festivalName ||
            null,

          width:
            template.width,

          height:
            template.height,

          isActive:
            template.isActive,

          r2ObjectKey:
            template.r2ObjectKey,

          templateCode,

          /*
           * Same image is used as:
           * - artwork
           * - preview
           */
          imageUrl:
            buildR2PublicUrl(
              template.r2ObjectKey
            ),

          previewUrl:
            buildR2PublicUrl(
              template.r2ObjectKey
            ),

          layout,
        };
      });

    return NextResponse.json({
      success: true,
      templates,
    });
  } catch (error) {
    console.error(
      "ADMIN BRANDPOST GET ERROR:",
      error
    );

    const message =
      error?.message ||
      "Unable to load BrandPost data.";

    const status =
      message === "Unauthorized."
        ? 401
        : message ===
            "Admin access required."
          ? 403
          : 500;

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      {
        status,
      }
    );
  }
}

/* ==========================================================================
   POST - UPLOAD TEMPLATE
   ========================================================================== */

export async function POST(
  request
) {
  let createdTemplateId = null;

  const uploadedKeys = [];

  try {
    await requireAdmin();

    const formData =
      await request.formData();

    const name = String(
      formData.get("name") || ""
    ).trim();

    const templateCode =
      cleanCode(
        formData.get(
          "templateCode"
        )
      );

    const category = String(
      formData.get("category") || ""
    ).trim();

    const templateType =
      String(
        formData.get(
          "templateType"
        ) ||
          category ||
          "business"
      )
        .trim()
        .toLowerCase();

    const festivalId =
      parseInteger(
        formData.get(
          "festivalId"
        )
      );

    const isActive =
      String(
        formData.get(
          "isActive"
        )
      ) === "true";

    const backgroundFile =
      formData.get("background");

    /* -----------------------------------------------------------------------
       VALIDATION
       ----------------------------------------------------------------------- */

    if (!name) {
      throw new Error(
        "Template name is required."
      );
    }

    if (!templateCode) {
      throw new Error(
        "Template ID / Code is required."
      );
    }

    if (!category) {
      throw new Error(
        "Category is required."
      );
    }

    if (
      category.toLowerCase() ===
        "festival" &&
      !festivalId
    ) {
      throw new Error(
        "Festival is required for Festival templates."
      );
    }

    /* -----------------------------------------------------------------------
       VERIFY FESTIVAL
       ----------------------------------------------------------------------- */

    if (festivalId) {
      const festivalRows =
        await db
          .select({
            id: festivals.id,
            name: festivals.name,
            isActive:
              festivals.isActive,
          })
          .from(festivals)
          .where(
            eq(
              festivals.id,
              festivalId
            )
          )
          .limit(1);

      if (
        festivalRows.length === 0
      ) {
        throw new Error(
          "Selected festival was not found."
        );
      }

      if (
        !festivalRows[0].isActive
      ) {
        throw new Error(
          "Selected festival is inactive."
        );
      }
    }

    /* -----------------------------------------------------------------------
       PROCESS IMAGE
       ----------------------------------------------------------------------- */

    const processed =
      await processTemplateImage(
        backgroundFile
      );

    /* -----------------------------------------------------------------------
       INITIAL LAYOUT
       ----------------------------------------------------------------------- */

    const initialLayout = {
      version: 1,

      metadata: {
        templateCode,

        category,

        createdFrom:
          "admin-upload",

        sourceImage: {
          width:
            processed.originalWidth,

          height:
            processed.originalHeight,
        },
      },

      assets: {
        backgroundR2Key: null,
      },

      fields: [],

      /*
       * Business information is not stored
       * in the template itself.
       *
       * It is attached later from businesses table.
       */
      businessBranding: {
        logo: {
          enabled: true,
          position: "top-left",
        },

        businessName: {
          enabled: true,
          position: "bottom-left",
        },

        phone: {
          enabled: true,
          position: "bottom-right",
        },

        website: {
          enabled: true,
          position: "bottom-right",
        },
      },

      /*
       * Keep footer disabled because the
       * business post uses the bottom branding wash.
       */
      footer: {
        enabled: false,
      },

      colorWash: {
        enabled: true,
        position: "bottom",
        color: "#000000",
        opacity: 0.32,
      },
    };

    /* -----------------------------------------------------------------------
       CREATE TEMPORARY DB RECORD
       ----------------------------------------------------------------------- */

    const inserted =
      await db
        .insert(
          brandPostTemplates
        )
        .values({
          name,

          templateType,

          festivalId,

          /*
           * Temporary value until
           * R2 upload succeeds.
           */
          r2ObjectKey:
            "__pending__",

          layout:
            initialLayout,

          width: 1080,

          height: 1350,

          /*
           * Do not publish until
           * R2 upload succeeds.
           */
          isActive: false,
        })
        .returning({
          id:
            brandPostTemplates.id,
        });

    if (
      !inserted?.[0]?.id
    ) {
      throw new Error(
        "Unable to create BrandPost template record."
      );
    }

    createdTemplateId =
      inserted[0].id;

    /* -----------------------------------------------------------------------
       R2 PATH
       ----------------------------------------------------------------------- */

    const categorySlug =
      slugify(category) ||
      "general";

    const nameSlug =
      slugify(name) ||
      `template-${createdTemplateId}`;

    const folder =
      `templates/${categorySlug}/${createdTemplateId}-${nameSlug}`;

    const backgroundKey =
      `${folder}/background.webp`;

    /* -----------------------------------------------------------------------
       UPLOAD TO R2
       ----------------------------------------------------------------------- */

    await uploadToR2({
      key: backgroundKey,

      body: processed.buffer,

      contentType:
        "image/webp",

      cacheControl:
        "public, max-age=31536000, immutable",
    });

    uploadedKeys.push(
      backgroundKey
    );

    /* -----------------------------------------------------------------------
       FINAL LAYOUT
       ----------------------------------------------------------------------- */

    const finalLayout = {
      ...initialLayout,

      assets: {
        backgroundR2Key:
          backgroundKey,
      },
    };

    /* -----------------------------------------------------------------------
       UPDATE DB AFTER SUCCESSFUL R2 UPLOAD
       ----------------------------------------------------------------------- */

    await db
      .update(
        brandPostTemplates
      )
      .set({
        r2ObjectKey:
          backgroundKey,

        layout:
          finalLayout,

        width: 1080,

        height: 1350,

        isActive,
      })
      .where(
        eq(
          brandPostTemplates.id,
          createdTemplateId
        )
      );

    /* -----------------------------------------------------------------------
       SUCCESS
       ----------------------------------------------------------------------- */

    return NextResponse.json(
      {
        success: true,

        message:
          isActive
            ? "Template uploaded and published successfully."
            : "Template uploaded as draft successfully.",

        template: {
          id:
            createdTemplateId,

          name,

          templateCode,

          category,

          templateType,

          festivalId,

          width: 1080,

          height: 1350,

          isActive,

          r2ObjectKey:
            backgroundKey,

          imageUrl:
            buildR2PublicUrl(
              backgroundKey
            ),

          previewUrl:
            buildR2PublicUrl(
              backgroundKey
            ),

          layout:
            finalLayout,

          sourceDimensions: {
            width:
              processed.originalWidth,

            height:
              processed.originalHeight,
          },
        },
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "ADMIN BRANDPOST POST ERROR:",
      error
    );

    /* -----------------------------------------------------------------------
       R2 ROLLBACK
       ----------------------------------------------------------------------- */

    for (
      const key of uploadedKeys
    ) {
      try {
        await deleteFromR2(
          key
        );
      } catch (rollbackError) {
        console.error(
          "R2 ROLLBACK FAILED:",
          rollbackError
        );
      }
    }

    /* -----------------------------------------------------------------------
       DB ROLLBACK
       ----------------------------------------------------------------------- */

    if (
      createdTemplateId
    ) {
      try {
        await db
          .delete(
            brandPostTemplates
          )
          .where(
            eq(
              brandPostTemplates.id,
              createdTemplateId
            )
          );
      } catch (rollbackDbError) {
        console.error(
          "DB ROLLBACK FAILED:",
          rollbackDbError
        );
      }
    }

    const message =
      error?.message ||
      "Unable to upload BrandPost template.";

    const status =
      message === "Unauthorized."
        ? 401
        : message ===
            "Admin access required."
          ? 403
          : 400;

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      {
        status,
      }
    );
  }
}

/* ==========================================================================
   DELETE - DELETE TEMPLATE FROM R2 + DATABASE
   ========================================================================== */

export async function DELETE(
  request
) {
  try {
    await requireAdmin();

    const { searchParams } =
      new URL(request.url);

    const id = Number(
      searchParams.get("id")
    );

    /* -----------------------------------------------------------------------
       VALIDATE ID
       ----------------------------------------------------------------------- */

    if (
      !id ||
      Number.isNaN(id)
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Template ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* -----------------------------------------------------------------------
       FIND TEMPLATE
       ----------------------------------------------------------------------- */

    const [template] =
      await db
        .select({
          id:
            brandPostTemplates.id,

          name:
            brandPostTemplates.name,

          r2ObjectKey:
            brandPostTemplates.r2ObjectKey,
        })
        .from(
          brandPostTemplates
        )
        .where(
          eq(
            brandPostTemplates.id,
            id
          )
        )
        .limit(1);

    if (!template) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Template not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* -----------------------------------------------------------------------
       R2 KEY
       ----------------------------------------------------------------------- */

    const r2ObjectKey =
      String(
        template.r2ObjectKey ||
          ""
      ).trim();

    /* -----------------------------------------------------------------------
       DELETE R2 IMAGE
       ----------------------------------------------------------------------- */

    if (
      r2ObjectKey &&
      r2ObjectKey !==
        "__pending__"
    ) {
      await deleteFromR2(
        r2ObjectKey
      );
    }

    /* -----------------------------------------------------------------------
       DELETE DATABASE RECORD
       ----------------------------------------------------------------------- */

    const deletedRows =
      await db
        .delete(
          brandPostTemplates
        )
        .where(
          eq(
            brandPostTemplates.id,
            id
          )
        )
        .returning({
          id:
            brandPostTemplates.id,
        });

    if (
      deletedRows.length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Template image was deleted from R2, but the database record could not be deleted.",
        },
        {
          status: 404,
        }
      );
    }

    /* -----------------------------------------------------------------------
       SUCCESS
       ----------------------------------------------------------------------- */

    return NextResponse.json({
      success: true,

      message:
        `${template.name} deleted successfully.`,

      deletedTemplateId:
        id,

      deletedR2Key:
        r2ObjectKey &&
        r2ObjectKey !==
          "__pending__"
          ? r2ObjectKey
          : null,
    });
  } catch (error) {
    console.error(
      "DELETE BRANDPOST TEMPLATE ERROR:",
      error
    );

    const message =
      error?.message ||
      "Unable to delete BrandPost template.";

    const status =
      message === "Unauthorized."
        ? 401
        : message ===
            "Admin access required."
          ? 403
          : 500;

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      {
        status,
      }
    );
  }
}