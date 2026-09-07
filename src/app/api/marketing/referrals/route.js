// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import { marketers, businesses, subscriptions } from "@/db/schema";
// import { eq, and, inArray, desc, or } from "drizzle-orm";

// export const dynamic = "force-dynamic";

// export async function GET(req) {
//   try {
//     const session = await auth();
//     if (!session || !session.user) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const { role, id: sessionId } = session.user;

//     // 1. Fetch current user's marketer profile
//     let marketerProfile = null;
//     if (role === "marketing") {
//       [marketerProfile] = await db
//         .select()
//         .from(marketers)
//         .where(
//           and(
//             eq(marketers.userId, sessionId),
//             or(eq(marketers.role, "marketing"), eq(marketers.role, "mdirector"))
//           )
//         )
//         .limit(1);
//     } else if (role === "m_manager") {
//       [marketerProfile] = await db
//         .select()
//         .from(marketers)
//         .where(eq(marketers.id, sessionId))
//         .limit(1);
//     }

//     if (!marketerProfile) {
//       return NextResponse.json({ error: "Marketer profile not found" }, { status: 404 });
//     }

//     // 2. Fetch all marketer IDs in the hierarchy
//     let hierarchyIds = [marketerProfile.id];

//     if (role === "marketing") {
//       // Find all team members belonging to this Marketing Person
//       const team = await db
//         .select({ id: marketers.id })
//         .from(marketers)
//         .where(eq(marketers.userId, marketerProfile.userId));
      
//       hierarchyIds = [
//         marketerProfile.userId, // users.id (used for direct referrals)
//         marketerProfile.id,     // marketers.id
//         ...team.map(t => t.id)
//       ];
//     } else if (role === "m_manager") {
//       // Find all executives under this manager
//       const team = await db
//         .select({ id: marketers.id })
//         .from(marketers)
//         .where(
//           and(
//             eq(marketers.mmid, marketerProfile.id),
//             eq(marketers.role, "m_executive")
//           )
//         );
      
//       hierarchyIds = [marketerProfile.id, ...team.map(t => t.id)];
//     }

//     if (hierarchyIds.length === 0) {
//       return NextResponse.json({ referrals: [] });
//     }

//     // 3. Fetch all businesses referred by anyone in the hierarchy
//     const referred = await db
//       .select({
//         id: businesses.id,
//         userId: businesses.userId,
//         slug: businesses.slug,
//         businessName: businesses.businessName,
//         ownerName: businesses.ownerName,
//         whatsappNumber: businesses.whatsappNumber,
//         emailAddress: businesses.emailAddress,
//         createdAt: businesses.createdAt,
//         paymentStatus: businesses.paymentStatus,
//         marketingCode: businesses.marketingCode,
//         isVerified: businesses.isVerified,
//         billingCycle: subscriptions.billingCycle,
//         planType: subscriptions.planType,
//       })
//       .from(businesses)
//       .leftJoin(subscriptions, eq(businesses.userId, subscriptions.userId))
//       .where(inArray(businesses.marketingCode, hierarchyIds))
//       .orderBy(desc(businesses.createdAt));

//     return NextResponse.json({ referrals: referred });
//   } catch (error) {
//     console.error("GET REFERRALS ERROR:", error);
//     return NextResponse.json({ error: "Server error" }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  marketers,
  businesses,
  subscriptions,
} from "@/db/schema";
import {
  eq,
  and,
  inArray,
  desc,
} from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const sessionUserId = session.user.id;
    const sessionRole = session.user.role;

    /* =======================================================
       1. FIND CURRENT MARKETER
    ======================================================= */

    let marketerProfile = null;

    /*
     * MD
     * Session user ID belongs to users.id
     */
    if (sessionRole === "marketing") {
      const [profile] = await db
        .select()
        .from(marketers)
        .where(
          and(
            eq(
              marketers.userId,
              sessionUserId
            ),
            eq(
              marketers.role,
              "mdirector"
            )
          )
        )
        .limit(1);

      marketerProfile =
        profile || null;
    }

    /*
     * MM / ME
     * Session user ID should be the userId
     * connected to the marketer profile.
     */
    else if (
      sessionRole === "m_manager" ||
      sessionRole === "m_executive"
    ) {
      const [profile] = await db
        .select()
        .from(marketers)
        .where(
          and(
            eq(
              marketers.userId,
              sessionUserId
            ),
            eq(
              marketers.role,
              sessionRole
            )
          )
        )
        .limit(1);

      marketerProfile =
        profile || null;
    }

    if (!marketerProfile) {
      return NextResponse.json(
        {
          error:
            "Marketer profile not found",
        },
        {
          status: 404,
        }
      );
    }

    /* =======================================================
       2. BUILD HIERARCHY
       
       parentId is the hierarchy source of truth.
    ======================================================= */

    const hierarchyIds = new Set([
      marketerProfile.id,
    ]);

    /*
     * MD:
     * Include all descendants.
     */
    if (
      marketerProfile.role ===
      "mdirector"
    ) {
      const allMarketers =
        await db
          .select({
            id: marketers.id,
            parentId:
              marketers.parentId,
          })
          .from(marketers);

      let changed = true;

      while (changed) {
        changed = false;

        for (const marketer of allMarketers) {
          if (
            marketer.parentId &&
            hierarchyIds.has(
              marketer.parentId
            ) &&
            !hierarchyIds.has(
              marketer.id
            )
          ) {
            hierarchyIds.add(
              marketer.id
            );

            changed = true;
          }
        }
      }
    }

    /*
     * MM:
     * Include the manager + direct executives.
     */
    else if (
      marketerProfile.role ===
      "m_manager"
    ) {
      const executives =
        await db
          .select({
            id: marketers.id,
          })
          .from(marketers)
          .where(
            and(
              eq(
                marketers.parentId,
                marketerProfile.id
              ),
              eq(
                marketers.role,
                "m_executive"
              )
            )
          );

      for (const executive of executives) {
        hierarchyIds.add(
          executive.id
        );
      }
    }

    /*
     * ME:
     * Only the current executive.
     */

    const hierarchyIdArray =
      Array.from(hierarchyIds);

    if (
      hierarchyIdArray.length === 0
    ) {
      return NextResponse.json({
        referrals: [],
      });
    }

    console.log(
      "REFERRAL HIERARCHY:",
      {
        currentMarketerId:
          marketerProfile.id,
        role:
          marketerProfile.role,
        hierarchyIds:
          hierarchyIdArray,
      }
    );

    /* =======================================================
       3. FETCH REFERRED BUSINESSES
       
       IMPORTANT:
       businesses.marketingId contains
       marketers.id.
    ======================================================= */

    const referred =
      await db
        .select({
          id: businesses.id,

          userId:
            businesses.userId,

          slug:
            businesses.slug,

          businessName:
            businesses.businessName,

          ownerName:
            businesses.ownerName,

          businessPhone:
            businesses.businessPhone,

          emailAddress:
            businesses.emailAddress,

          createdAt:
            businesses.createdAt,

          paymentStatus:
            businesses.paymentStatus,

          marketingCode:
            businesses.marketingCode,

          marketingId:
            businesses.marketingId,

          isVerified:
            businesses.isVerified,

          billingCycle:
            subscriptions.billingCycle,

          planType:
            subscriptions.planType,
        })
        .from(businesses)
        .leftJoin(
          subscriptions,
          eq(
            businesses.userId,
            subscriptions.userId
          )
        )
        .where(
          inArray(
            businesses.marketingId,
            hierarchyIdArray
          )
        )
        .orderBy(
          desc(
            businesses.createdAt
          )
        );

    /* =======================================================
       4. RESPONSE
    ======================================================= */

    return NextResponse.json({
      referrals: referred,
    });
  } catch (error) {
    console.error(
      "GET REFERRALS ERROR:",
      error
    );

    console.error(
      "MESSAGE:",
      error?.message
    );

    console.error(
      "STACK:",
      error?.stack
    );

    return NextResponse.json(
      {
        error:
          "Server error",
      },
      {
        status: 500,
      }
    );
  }
}