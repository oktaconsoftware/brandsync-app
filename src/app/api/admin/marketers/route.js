

// // src/app/api/admin/marketer/route.js
// import { NextResponse } from 'next/server';
// import bcrypt from 'bcryptjs';
// import crypto from 'crypto';
// import { db } from '@/db';
// import { users, marketers } from '@/db/schema';
// import { eq, desc, and } from 'drizzle-orm';
// import { auth } from '@/auth';

// export async function GET() {
//   const session = await auth();
//   if (!session || session.user.role !== 'admin') {
//     return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
//   }

//   try {
//     // Return ONLY mdirector records for the Admin Marketing Team list
//     const directors = await db
//       .select({
//         id: marketers.id,
//         userId: marketers.userId,
//         name: marketers.name,
//         email: marketers.email,
//         profilePicture: marketers.profilePicture,
//         onboarded: marketers.onboarded,
//         role: marketers.role,
//         parentId: marketers.parentId,
//         profitSharingPercentage: marketers.profitSharingPercentage,
//         upiId: marketers.upiId,
//         phone: marketers.phone,
//         createdAt: marketers.createdAt,
//       })
//       .from(marketers)
//       .where(eq(marketers.role, 'mdirector'))
//       .orderBy(desc(marketers.createdAt));

//     return NextResponse.json({ marketers: directors }, { status: 200 });
//   } catch (error) {
//     console.error('Failed to fetch directors:', error);
//     return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function POST(request) {
//   const session = await auth();
//   if (!session || session.user.role !== 'admin') {
//     return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
//   }

//   try {
//     const body = await request.json();
//     const name = body.name?.trim();
//     const email = body.email?.trim().toLowerCase();
//     const password = body.password;
//     const profitSharingPercentage = body.profitSharingPercentage;
//     const profilePicture = body.profilePicture?.trim() ? body.profilePicture.trim() : null;
//     const upiId = body.upiId?.trim() ? body.upiId.trim() : null;
//     const phone = body.phone?.trim() ? body.phone.trim() : null;

//     if (!name || !email || !password) {
//       return NextResponse.json({ message: 'Name, email, and password are required.' }, { status: 400 });
//     }

//     if (phone && !/^\d{10}$/.test(phone)) {
//       return NextResponse.json({ message: 'Phone number must be exactly 10 digits and contain only numbers.' }, { status: 400 });
//     }

//     const profitShare = parseFloat(profitSharingPercentage);
//     if (isNaN(profitShare) || profitShare < 5 || profitShare > 80) {
//       return NextResponse.json(
//         { message: 'Profit sharing percentage must be between 5% and 80%.' },
//         { status: 400 }
//       );
//     }

//     const passwordHash = await bcrypt.hash(password, 10);

//     const newDirector = await db.transaction(async (tx) => {
//       // 1. Insert into "user" table
//       const [insertedUser] = await tx
//         .insert(users)
//         .values({
//           name,
//           email,
//           passwordHash,
//           role: 'marketing',
//           onboarded: true,
//         })
//         .returning({ id: users.id });

//       // 2. Insert into "marketers" table as mdirector with parentId = null
//       const [insertedMarketer] = await tx
//         .insert(marketers)
//         .values({
//           id: crypto.randomUUID(),
//           userId: insertedUser.id,
//           name,
//           email,
//           passwordHash,
//           role: 'mdirector',
//           parentId: null, // Directors have no parent
//           onboarded: true,
//           profitSharingPercentage: profitShare,
//           upiId: upiId,
//           phone: phone,
//           profilePicture: profilePicture,
//         })
//         .returning({
//           id: marketers.id,
//           userId: marketers.userId,
//           name: marketers.name,
//           email: marketers.email,
//           profilePicture: marketers.profilePicture,
//           onboarded: marketers.onboarded,
//           role: marketers.role,
//           parentId: marketers.parentId,
//           profitSharingPercentage: marketers.profitSharingPercentage,
//           upiId: marketers.upiId,
//           phone: marketers.phone,
//           createdAt: marketers.createdAt,
//         });

//       return insertedMarketer;
//     });

//     return NextResponse.json(
//       { message: 'Marketing Director created successfully', marketer: newDirector },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error('Error creating director:', error);
//     if (error.code === '23505') {
//       return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
//     }
//     return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function PUT(request) {
//   const session = await auth();
//   if (!session || session.user.role !== 'admin') {
//     return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
//   }

//   try {
//     const body = await request.json();
//     const id = body.id;
//     const name = body.name?.trim();
//     const email = body.email?.trim().toLowerCase();
//     const profitSharingPercentage = body.profitSharingPercentage;
//     const profilePicture = body.profilePicture?.trim() ? body.profilePicture.trim() : null;
//     const upiId = body.upiId?.trim() ? body.upiId.trim() : null;
//     const phone = body.phone?.trim() ? body.phone.trim() : null;
//     const password = body.password;

//     if (!id || !name || !email) {
//       return NextResponse.json({ message: 'ID, name, and email are required.' }, { status: 400 });
//     }

//     if (phone && !/^\d{10}$/.test(phone)) {
//       return NextResponse.json({ message: 'Phone number must be exactly 10 digits and contain only numbers.' }, { status: 400 });
//     }

//     const profitShare = parseFloat(profitSharingPercentage);
//     if (isNaN(profitShare) || profitShare < 5 || profitShare > 80) {
//       return NextResponse.json(
//         { message: 'Profit sharing percentage must be between 5% and 80%.' },
//         { status: 400 }
//       );
//     }

//     const updatedDirector = await db.transaction(async (tx) => {
//       const [existingMarketer] = await tx
//         .select({ userId: marketers.userId })
//         .from(marketers)
//         .where(eq(marketers.id, id));

//       if (!existingMarketer) {
//         throw new Error('MARKETER_NOT_FOUND');
//       }

//       const userUpdateData = { name, email, updatedAt: new Date() };
//       if (password) {
//         userUpdateData.passwordHash = await bcrypt.hash(password, 10);
//       }

//       if (existingMarketer.userId) {
//         await tx
//           .update(users)
//           .set(userUpdateData)
//           .where(eq(users.id, existingMarketer.userId));
//       }

//       const marketerUpdateData = {
//         name,
//         email,
//         profitSharingPercentage: profitShare,
//         upiId,
//         phone,
//         profilePicture,
//         updatedAt: new Date(),
//       };
//       if (password) {
//         marketerUpdateData.passwordHash = userUpdateData.passwordHash;
//       }

//       const [updated] = await tx
//         .update(marketers)
//         .set(marketerUpdateData)
//         .where(eq(marketers.id, id))
//         .returning({
//           id: marketers.id,
//           userId: marketers.userId,
//           name: marketers.name,
//           email: marketers.email,
//           profilePicture: marketers.profilePicture,
//           onboarded: marketers.onboarded,
//           role: marketers.role,
//           parentId: marketers.parentId,
//           profitSharingPercentage: marketers.profitSharingPercentage,
//           upiId: marketers.upiId,
//           phone: marketers.phone,
//           createdAt: marketers.createdAt,
//         });

//       return updated;
//     });

//     return NextResponse.json(
//       { message: 'Marketing Director updated successfully', marketer: updatedDirector },
//       { status: 200 }
//     );
//   } catch (error) {
//     if (error.message === 'MARKETER_NOT_FOUND') {
//       return NextResponse.json({ message: 'Marketer not found.' }, { status: 404 });
//     }
//     console.error('Error updating director:', error);
//     if (error.code === '23505') {
//       return NextResponse.json({ message: 'A user with this email already exists.' }, { status: 409 });
//     }
//     return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function DELETE(request) {
//   const session = await auth();
//   if (!session || session.user.role !== 'admin') {
//     return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
//   }

//   try {
//     const { searchParams } = new URL(request.url);
//     const id = searchParams.get('id');

//     if (!id) {
//       return NextResponse.json({ message: 'Marketer ID is required.' }, { status: 400 });
//     }

//     // Check if the Director has team members assigned to them (parentId = director.id)
//     const children = await db
//       .select({ id: marketers.id })
//       .from(marketers)
//       .where(eq(marketers.parentId, id));

//     if (children.length > 0) {
//       return NextResponse.json(
//         { message: 'Cannot delete Director. This Director has team members assigned to them.' },
//         { status: 400 }
//       );
//     }

//     await db.transaction(async (tx) => {
//       const [marketerRecord] = await tx
//         .select({ userId: marketers.userId })
//         .from(marketers)
//         .where(eq(marketers.id, id));

//       if (!marketerRecord) {
//         throw new Error('MARKETER_NOT_FOUND');
//       }

//       await tx.delete(marketers).where(eq(marketers.id, id));

//       if (marketerRecord.userId) {
//         await tx.delete(users).where(eq(users.id, marketerRecord.userId));
//       }
//     });

//     return NextResponse.json({ message: 'Marketing Director and user deleted successfully' }, { status: 200 });
//   } catch (error) {
//     if (error.message === 'MARKETER_NOT_FOUND') {
//       return NextResponse.json({ message: 'Marketer not found.' }, { status: 404 });
//     }

//     console.error('Failed to delete director and user:', error);
//     return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
//   }
// }
// src/app/api/admin/marketers/route.js
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { db } from "@/db";
import { users, marketers } from "@/db/schema";
import { eq, desc ,inArray  } from "drizzle-orm";
import { auth } from "@/auth";

/* =========================================================================
   HELPERS
========================================================================= */

function parsePercentage(
  value,
  label,
  { min = 0, max = 100 } = {}
) {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(
      `${label} must be a valid number.`
    );
  }

  if (parsed < min || parsed > max) {
    throw new Error(
      `${label} must be between ${min}% and ${max}%.`
    );
  }

  return parsed;
}

function generateMarketingCode() {
  return crypto
    .randomUUID()
    .toUpperCase();
}

/* =========================================================================
   GET - MARKETING DIRECTORS
========================================================================= */

export async function GET() {
  const session = await auth();

  if (
    !session ||
    session.user?.role !== "admin"
  ) {
    return NextResponse.json(
      {
        message:
          "Unauthorized",
      },
      {
        status: 403,
      }
    );
  }

  try {
    const directors =
      await db
        .select({
          id:
            marketers.id,

          userId:
            marketers.userId,

          name:
            marketers.name,

          email:
            marketers.email,

          marketingCode:
            marketers.marketingCode,

          profilePicture:
            marketers.profilePicture,

          onboarded:
            marketers.onboarded,

          role:
            marketers.role,

          parentId:
            marketers.parentId,

          profitSharingPercentage:
            marketers.profitSharingPercentage,

          maxDiscountPercentage:
            marketers.maxDiscountPercentage,

          upiId:
            marketers.upiId,

          phone:
            marketers.phone,

          createdAt:
            marketers.createdAt,
        })
        .from(marketers)
        .where(
          eq(
            marketers.role,
            "mdirector"
          )
        )
        .orderBy(
          desc(
            marketers.createdAt
          )
        );

    return NextResponse.json(
      {
        marketers:
          directors,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "FAILED TO FETCH MARKETING DIRECTORS:",
      error
    );

    return NextResponse.json(
      {
        message:
          error?.message ||
          "Failed to fetch Marketing Directors.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================================
   POST - CREATE MARKETING DIRECTOR
========================================================================= */

export async function POST(
  request
) {
  const session =
    await auth();

  if (
    !session ||
    session.user?.role !== "admin"
  ) {
    return NextResponse.json(
      {
        message:
          "Unauthorized",
      },
      {
        status: 403,
      }
    );
  }

  try {
    const body =
      await request.json();

    const name =
      typeof body.name ===
      "string"
        ? body.name.trim()
        : "";

    const email =
      typeof body.email ===
      "string"
        ? body.email
            .trim()
            .toLowerCase()
        : "";

    const password =
      typeof body.password ===
      "string"
        ? body.password
        : "";

    const profitSharingPercentage =
      body.profitSharingPercentage;

    const maxDiscountPercentage =
      body.maxDiscountPercentage;

    const profilePicture =
      typeof body.profilePicture ===
        "string" &&
      body.profilePicture.trim()
        ? body.profilePicture.trim()
        : null;

    const upiId =
      typeof body.upiId ===
        "string" &&
      body.upiId.trim()
        ? body.upiId.trim()
        : null;

    const phone =
      typeof body.phone ===
        "string" &&
      body.phone.trim()
        ? body.phone.trim()
        : null;

    /* ---------------------------------------------------------------------
       VALIDATION
    --------------------------------------------------------------------- */

    if (
      !name ||
      !email ||
      !password
    ) {
      return NextResponse.json(
        {
          message:
            "Name, email, and password are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      phone &&
      !/^\d{10}$/.test(phone)
    ) {
      return NextResponse.json(
        {
          message:
            "Phone number must be exactly 10 digits and contain only numbers.",
        },
        {
          status: 400,
        }
      );
    }

    const profitShare =
      parsePercentage(
        profitSharingPercentage,
        "Profit sharing percentage",
        {
          min: 5,
          max: 80,
        }
      );

    const maxDiscount =
      parsePercentage(
        maxDiscountPercentage,
        "Maximum discount percentage",
        {
          min: 0,
          max: 100,
        }
      );

    const passwordHash =
      await bcrypt.hash(
        password,
        10
      );

    /*
     * Every MD gets a permanent unique referral code.
     */
    const marketingCode =
      generateMarketingCode();

    /* ---------------------------------------------------------------------
       CREATE USER + MARKETING DIRECTOR
    --------------------------------------------------------------------- */

    const newDirector =
      await db.transaction(
        async (tx) => {
          /*
           * Create login/user account.
           */
          const [
            insertedUser,
          ] = await tx
            .insert(users)
            .values({
              name,
              email,
              passwordHash,
              role: "marketing",
              onboarded: true,
            })
            .returning({
              id:
                users.id,
            });

          if (!insertedUser) {
            throw new Error(
              "Failed to create user account."
            );
          }

          /*
           * Create Marketing Director.
           *
           * MD is always top-level:
           * parentId = null.
           */
          const [
            insertedMarketer,
          ] = await tx
            .insert(marketers)
            .values({
              id:
                crypto.randomUUID(),

              userId:
                insertedUser.id,

              name,

              email,

              /*
               * Unique referral/signup code.
               */
              marketingCode,

              passwordHash,

              role:
                "mdirector",

              parentId:
                null,

              onboarded:
                true,

              profitSharingPercentage:
                profitShare,

              maxDiscountPercentage:
                maxDiscount,

              upiId,

              phone,

              profilePicture,
            })
            .returning({
              id:
                marketers.id,

              userId:
                marketers.userId,

              name:
                marketers.name,

              email:
                marketers.email,

              marketingCode:
                marketers.marketingCode,

              profilePicture:
                marketers.profilePicture,

              onboarded:
                marketers.onboarded,

              role:
                marketers.role,

              parentId:
                marketers.parentId,

              profitSharingPercentage:
                marketers.profitSharingPercentage,

              maxDiscountPercentage:
                marketers.maxDiscountPercentage,

              upiId:
                marketers.upiId,

              phone:
                marketers.phone,

              createdAt:
                marketers.createdAt,
            });

          if (!insertedMarketer) {
            throw new Error(
              "Failed to create Marketing Director."
            );
          }

          return insertedMarketer;
        }
      );

    return NextResponse.json(
      {
        message:
          "Marketing Director created successfully.",

        marketer:
          newDirector,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "ERROR CREATING MARKETING DIRECTOR:",
      error
    );

    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          message:
            "A user with this email or marketing code already exists.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        message:
          error?.message ||
          "Failed to create Marketing Director.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================================
   PUT - UPDATE MARKETING DIRECTOR
========================================================================= */

export async function PUT(
  request
) {
  const session =
    await auth();

  if (
    !session ||
    session.user?.role !== "admin"
  ) {
    return NextResponse.json(
      {
        message:
          "Unauthorized",
      },
      {
        status: 403,
      }
    );
  }

  try {
    const body =
      await request.json();

    const id =
      typeof body.id ===
      "string"
        ? body.id.trim()
        : "";

    const name =
      typeof body.name ===
      "string"
        ? body.name.trim()
        : "";

    const email =
      typeof body.email ===
      "string"
        ? body.email
            .trim()
            .toLowerCase()
        : "";

    const password =
      typeof body.password ===
      "string"
        ? body.password
        : "";

    const profitSharingPercentage =
      body.profitSharingPercentage;

    const maxDiscountPercentage =
      body.maxDiscountPercentage;

    const profilePicture =
      typeof body.profilePicture ===
        "string" &&
      body.profilePicture.trim()
        ? body.profilePicture.trim()
        : null;

    const upiId =
      typeof body.upiId ===
        "string" &&
      body.upiId.trim()
        ? body.upiId.trim()
        : null;

    const phone =
      typeof body.phone ===
        "string" &&
      body.phone.trim()
        ? body.phone.trim()
        : null;

    if (
      !id ||
      !name ||
      !email
    ) {
      return NextResponse.json(
        {
          message:
            "ID, name, and email are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      phone &&
      !/^\d{10}$/.test(phone)
    ) {
      return NextResponse.json(
        {
          message:
            "Phone number must be exactly 10 digits and contain only numbers.",
        },
        {
          status: 400,
        }
      );
    }

    const profitShare =
      parsePercentage(
        profitSharingPercentage,
        "Profit sharing percentage",
        {
          min: 5,
          max: 80,
        }
      );

    const maxDiscount =
      parsePercentage(
        maxDiscountPercentage,
        "Maximum discount percentage",
        {
          min: 0,
          max: 100,
        }
      );

    const updatedDirector =
      await db.transaction(
        async (tx) => {
          /*
           * Get existing MD.
           */
          const [
            existingMarketer,
          ] = await tx
            .select({
              userId:
                marketers.userId,

              role:
                marketers.role,

              marketingCode:
                marketers.marketingCode,
            })
            .from(marketers)
            .where(
              eq(
                marketers.id,
                id
              )
            );

          if (!existingMarketer) {
            throw new Error(
              "MARKETER_NOT_FOUND"
            );
          }

          if (
            existingMarketer.role !==
            "mdirector"
          ) {
            throw new Error(
              "NOT_A_DIRECTOR"
            );
          }

          /* ----------------------------------------------------------------
             UPDATE USER LOGIN
          ---------------------------------------------------------------- */

          const userUpdateData = {
            name,
            email,
            updatedAt:
              new Date(),
          };

          if (password) {
            userUpdateData.passwordHash =
              await bcrypt.hash(
                password,
                10
              );
          }

          if (
            existingMarketer.userId
          ) {
            await tx
              .update(users)
              .set(
                userUpdateData
              )
              .where(
                eq(
                  users.id,
                  existingMarketer.userId
                )
              );
          }

          /* ----------------------------------------------------------------
             UPDATE MARKETING DIRECTOR
             
             IMPORTANT:
             Do NOT generate a new marketingCode here.
             The existing referral URL must remain permanent.
          ---------------------------------------------------------------- */

          const marketerUpdateData = {
            name,

            email,

            profitSharingPercentage:
              profitShare,

            maxDiscountPercentage:
              maxDiscount,

            upiId,

            phone,

            profilePicture,

            updatedAt:
              new Date(),
          };

          if (password) {
            marketerUpdateData.passwordHash =
              userUpdateData.passwordHash;
          }

          const [
            updated,
          ] = await tx
            .update(marketers)
            .set(
              marketerUpdateData
            )
            .where(
              eq(
                marketers.id,
                id
              )
            )
            .returning({
              id:
                marketers.id,

              userId:
                marketers.userId,

              name:
                marketers.name,

              email:
                marketers.email,

              /*
               * Preserve existing referral code.
               */
              marketingCode:
                marketers.marketingCode,

              profilePicture:
                marketers.profilePicture,

              onboarded:
                marketers.onboarded,

              role:
                marketers.role,

              parentId:
                marketers.parentId,

              profitSharingPercentage:
                marketers.profitSharingPercentage,

              maxDiscountPercentage:
                marketers.maxDiscountPercentage,

              upiId:
                marketers.upiId,

              phone:
                marketers.phone,

              createdAt:
                marketers.createdAt,
            });

          if (!updated) {
            throw new Error(
              "Failed to update Marketing Director."
            );
          }

          return updated;
        }
      );

    return NextResponse.json(
      {
        message:
          "Marketing Director updated successfully.",

        marketer:
          updatedDirector,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    if (
      error?.message ===
      "MARKETER_NOT_FOUND"
    ) {
      return NextResponse.json(
        {
          message:
            "Marketer not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (
      error?.message ===
      "NOT_A_DIRECTOR"
    ) {
      return NextResponse.json(
        {
          message:
            "This endpoint can only update Marketing Directors.",
        },
        {
          status: 400,
        }
      );
    }

    console.error(
      "ERROR UPDATING MARKETING DIRECTOR:",
      error
    );

    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          message:
            "A user with this email already exists.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        message:
          error?.message ||
          "Failed to update Marketing Director.",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================================
   DELETE - MARKETING DIRECTOR
========================================================================= */

export async function DELETE(request) {
  const session = await auth();

  if (!session || session.user.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 403 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { message: "Marketer ID is required." },
        { status: 400 }
      );
    }

    /*
     * ------------------------------------------------------------
     * 1. Get the MD
     * ------------------------------------------------------------
     */
    const [director] = await db
      .select({
        id: marketers.id,
        userId: marketers.userId,
        role: marketers.role,
      })
      .from(marketers)
      .where(eq(marketers.id, id))
      .limit(1);

    if (!director) {
      return NextResponse.json(
        { message: "Marketing Director not found." },
        { status: 404 }
      );
    }

    if (director.role !== "mdirector") {
      return NextResponse.json(
        {
          message:
            "Only Marketing Directors can be deleted from this section.",
        },
        { status: 400 }
      );
    }

    /*
     * ------------------------------------------------------------
     * 2. Get ALL marketers in this MD hierarchy
     * ------------------------------------------------------------
     */
    const allMarketers = await db
      .select({
        id: marketers.id,
        userId: marketers.userId,
        parentId: marketers.parentId,
        role: marketers.role,
      })
      .from(marketers);

    /*
     * parentId -> children
     */
    const childrenByParent = new Map();

    for (const marketer of allMarketers) {
      const parentId = marketer.parentId || null;

      if (!childrenByParent.has(parentId)) {
        childrenByParent.set(parentId, []);
      }

      childrenByParent.get(parentId).push(marketer);
    }

    /*
     * Recursively collect MM + ME
     */
    const teamMembers = [];

    const collectTeam = (parentId) => {
      const children = childrenByParent.get(parentId) || [];

      for (const child of children) {
        teamMembers.push(child);
        collectTeam(child.id);
      }
    };

    collectTeam(id);

    /*
     * ------------------------------------------------------------
     * 3. Build marketer IDs + user IDs BEFORE deletion
     * ------------------------------------------------------------
     */

    const marketerIds = [
      director.id,
      ...teamMembers.map((member) => member.id),
    ];

    const userIds = [
      director.userId,
      ...teamMembers.map((member) => member.userId),
    ].filter(Boolean);

    console.log("BRANDSYNC MD DELETE", {
      directorId: director.id,
      marketerIds,
      userIds,
    });

    /*
     * ------------------------------------------------------------
     * 4. Delete everything in one transaction
     * ------------------------------------------------------------
     */
    await db.transaction(async (tx) => {
      /*
       * Delete marketer records first
       */
      if (marketerIds.length > 0) {
        await tx
          .delete(marketers)
          .where(inArray(marketers.id, marketerIds));
      }

      /*
       * Then delete corresponding users
       */
      if (userIds.length > 0) {
        await tx
          .delete(users)
          .where(inArray(users.id, userIds));
      }
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Marketing Director, complete team, and login accounts deleted successfully.",
        deletedMarketers: marketerIds.length,
        deletedUsers: userIds.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "Failed to delete Marketing Director hierarchy:",
      error
    );

    return NextResponse.json(
      {
        message:
          error?.message ||
          "Failed to delete Marketing Director hierarchy.",
      },
      { status: 500 }
    );
  }
}