import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { users, marketers } from "@/db/schema";
import { eq, and, ne } from "drizzle-orm";
import {
  createMarketingProfileKey,
  uploadMarketingProfileR2,
  deleteMarketingProfileR2,
  getMarketingProfilePublicUrl,
  getMarketingProfileR2KeyFromUrl,
} from "@/lib/marketingR2";

export const dynamic = "force-dynamic";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function getSessionUserId(session) {
  return session?.user?.id || session?.user?.userId || null;
}

/**
 * Finds the marketer profile connected to the logged-in user.
 *
 * New structure:
 * users.id -> marketers.userId
 *
 * Backward compatibility:
 * some old manager sessions may have used marketers.id directly.
 */
async function getCurrentMarketer(session) {
  const sessionUserId = getSessionUserId(session);

  if (!sessionUserId) {
    return null;
  }

  // Preferred: users.id -> marketers.userId
  const [linkedMarketer] = await db
    .select()
    .from(marketers)
    .where(eq(marketers.userId, sessionUserId))
    .limit(1);

  if (linkedMarketer) {
    return linkedMarketer;
  }

  // Backward compatibility for old sessions
  const [legacyMarketer] = await db
    .select()
    .from(marketers)
    .where(eq(marketers.id, sessionUserId))
    .limit(1);

  return legacyMarketer || null;
}

/**
 * Converts a data URL into a Buffer.
 *
 * Example:
 * data:image/png;base64,iVBORw0KGgo...
 */
function dataUrlToBuffer(dataUrl) {
  if (typeof dataUrl !== "string") {
    throw new Error("Invalid image");
  }

  const match = dataUrl.match(
    /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/i
  );

  if (!match) {
    throw new Error("Only JPG, PNG and WEBP images are allowed");
  }

  const mimeType = match[1].toLowerCase();
  const base64Data = match[2];

  const extension = ALLOWED_IMAGE_TYPES[mimeType];

  if (!extension) {
    throw new Error("Unsupported image type");
  }

  const buffer = Buffer.from(base64Data, "base64");

  if (!buffer.length) {
    throw new Error("Invalid image data");
  }

  if (buffer.length > MAX_IMAGE_SIZE) {
    throw new Error("Image size must be 2MB or smaller");
  }

  return {
    buffer,
    mimeType,
    extension,
  };
}

/**
 * Safely returns the old R2 key from a stored public URL.
 */
function getOldImageKey(imageUrl) {
  if (!imageUrl || typeof imageUrl !== "string") {
    return null;
  }

  return getMarketingProfileR2KeyFromUrl(imageUrl);
}

/**
 * GET PROFILE
 */
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const marketer = await getCurrentMarketer(session);

    if (!marketer) {
      return NextResponse.json(
        { error: "Marketing profile not found" },
        { status: 404 }
      );
    }

    let name = marketer.name || "";
    let email = marketer.email || "";
    let image = marketer.image || null;

    const phone = marketer.phone || null;
    const upiId = marketer.upiId || "";

    const profitSharingPercentage = String(
      marketer.profitSharingPercentage ?? 0
    );

    const maxDiscountPercentage = String(
      marketer.maxDiscountPercentage ?? 0
    );

    /*
     * For linked users, users.image is also checked.
     * marketers.image remains the canonical marketing profile image.
     */
    if (marketer.userId) {
      const [dbUser] = await db
        .select({
          name: users.name,
          email: users.email,
          image: users.image,
        })
        .from(users)
        .where(eq(users.id, marketer.userId))
        .limit(1);

      if (dbUser) {
        name = dbUser.name || name;
        email = dbUser.email || email;

        if (dbUser.image) {
          image = dbUser.image;
        }
      }
    }

    return NextResponse.json({
      user: {
        id: marketer.id,
        name,
        email,
        image,
        phone,
        upiId,
        marketerProfileId: marketer.id,
        marketerRole: marketer.role,
        profitSharingPercentage,
        maxDiscountPercentage,
      },
    });
  } catch (error) {
    console.error("GET PROFILE ERROR:", error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

/**
 * POST PROFILE UPDATE
 *
 * The frontend can send:
 * {
 *   name,
 *   email,
 *   phone,
 *   upiId,
 *   image
 * }
 *
 * image can be:
 * - new base64 data URL
 * - existing R2 URL
 * - null to remove photo
 */
export async function POST(req) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const marketer = await getCurrentMarketer(session);

    if (!marketer) {
      return NextResponse.json(
        { error: "Marketing profile not found" },
        { status: 404 }
      );
    }

    const body = await req.json();

    const {
      name,
      email,
      image,
      phone,
      upiId,
    } = body;

    if (!name || !String(name).trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!email || !String(email).trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const cleanName = String(name).trim();
    const emailLower = String(email).trim().toLowerCase();

    const phoneClean =
      phone !== undefined &&
      phone !== null &&
      String(phone).trim()
        ? String(phone).trim()
        : null;

    const upiClean =
      upiId !== undefined &&
      upiId !== null &&
      String(upiId).trim()
        ? String(upiId).trim()
        : null;

    if (
      phoneClean &&
      !/^\d{10}$/.test(phoneClean)
    ) {
      return NextResponse.json(
        {
          error:
            "Mobile number must be exactly 10 digits and contain only numbers",
        },
        { status: 400 }
      );
    }

    /*
     * Check duplicate email in users table.
     *
     * Only relevant when this marketer has a linked user.
     */
    if (marketer.userId) {
      const [existingUser] = await db
        .select({
          id: users.id,
        })
        .from(users)
        .where(
          and(
            eq(users.email, emailLower),
            ne(users.id, marketer.userId)
          )
        )
        .limit(1);

      if (existingUser) {
        return NextResponse.json(
          { error: "Email is already taken" },
          { status: 409 }
        );
      }
    }

    /*
     * Check duplicate email in marketers.
     */
    const [existingMarketer] = await db
      .select({
        id: marketers.id,
      })
      .from(marketers)
      .where(
        and(
          eq(marketers.email, emailLower),
          ne(marketers.id, marketer.id)
        )
      )
      .limit(1);

    if (existingMarketer) {
      return NextResponse.json(
        { error: "Email is already taken" },
        { status: 409 }
      );
    }

    /*
     * -----------------------------------------
     * IMAGE / R2 PROCESSING
     * -----------------------------------------
     */

    let finalImageUrl = marketer.image || null;
    let newUploadedImageKey = null;
    let oldImageKey = null;

    /*
     * New image selected.
     * Expected format:
     * data:image/png;base64,...
     */
    if (
      typeof image === "string" &&
      image.startsWith("data:image/")
    ) {
      try {
        const {
          buffer,
          mimeType,
          extension,
        } = dataUrlToBuffer(image);

        const key = createMarketingProfileKey(extension);

        await uploadMarketingProfileR2({
          key,
          body: buffer,
          contentType: mimeType,
        });

        finalImageUrl = getMarketingProfilePublicUrl(key);
        newUploadedImageKey = key;

        oldImageKey = getOldImageKey(marketer.image);
      } catch (imageError) {
        console.error(
          "MARKETING PROFILE IMAGE UPLOAD ERROR:",
          imageError
        );

        return NextResponse.json(
          {
            error:
              imageError?.message ||
              "Failed to upload profile photo",
          },
          { status: 400 }
        );
      }
    }

    /*
     * Explicit null means remove photo.
     */
    if (image === null) {
      finalImageUrl = null;
      oldImageKey = getOldImageKey(marketer.image);
    }

    /*
     * Existing URL means do not upload again.
     */
    if (
      typeof image === "string" &&
      image &&
      !image.startsWith("data:image/")
    ) {
      finalImageUrl = image;
    }

    /*
     * -----------------------------------------
     * DATABASE UPDATE
     * -----------------------------------------
     */

    try {
      /*
       * Update marketers profile.
       */
      await db
        .update(marketers)
        .set({
          name: cleanName,
          email: emailLower,
          phone: phoneClean,
          upiId: upiClean,
          image: finalImageUrl,
          updatedAt: new Date(),
        })
        .where(eq(marketers.id, marketer.id));

      /*
       * Keep linked users table synchronized.
       *
       * MD and MM are linked to users in your
       * current hierarchy.
       */
      if (marketer.userId) {
        await db
          .update(users)
          .set({
            name: cleanName,
            email: emailLower,
            image: finalImageUrl,
          })
          .where(eq(users.id, marketer.userId));
      }
    } catch (dbError) {
      /*
       * Database failed after successful upload.
       * Remove newly uploaded R2 object so we don't
       * leave an orphan file.
       */
      if (newUploadedImageKey) {
        try {
          await deleteMarketingProfileR2(
            newUploadedImageKey
          );
        } catch (cleanupError) {
          console.error(
            "R2 CLEANUP ERROR:",
            cleanupError
          );
        }
      }

      throw dbError;
    }

    /*
     * -----------------------------------------
     * DELETE OLD R2 IMAGE
     * -----------------------------------------
     *
     * Do this only AFTER DB update succeeded.
     */
    if (
      oldImageKey &&
      oldImageKey !== getOldImageKey(finalImageUrl)
    ) {
      try {
        await deleteMarketingProfileR2(oldImageKey);
      } catch (deleteError) {
        /*
         * Do not fail the profile update because
         * cleanup failed.
         */
        console.error(
          "OLD PROFILE IMAGE DELETE ERROR:",
          deleteError
        );
      }
    }

    return NextResponse.json({
      success: true,
      user: {
        id: marketer.id,
        name: cleanName,
        email: emailLower,
        image: finalImageUrl,
        phone: phoneClean,
        upiId: upiClean,
        marketerProfileId: marketer.id,
        marketerRole: marketer.role,
        profitSharingPercentage: String(
          marketer.profitSharingPercentage ?? 0
        ),
        maxDiscountPercentage: String(
          marketer.maxDiscountPercentage ?? 0
        ),
      },
    });
  } catch (error) {
    console.error("PROFILE UPDATE ERROR:", error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}