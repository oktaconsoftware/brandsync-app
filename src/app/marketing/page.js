// // import { auth } from "@/auth";
// // import { redirect } from "next/navigation";
// // import MarketingDashboardClient from "./MarketingDashboardClient";

// // export const dynamic = "force-dynamic";

// // export default async function MarketingDashboard() {
// //   // 1. Authenticate and verify role (allow both marketing and m manager roles)
// //   const session = await auth();
  
// //   if (!session) redirect("/auth");
  
// //   const role = session.user?.role;
// //   if (role !== "marketing" && role !== "m_manager") {
// //     redirect("/dashboard");
// //   }

// //   // 2. Delegate render to the interactive Client Component
// //   return (
// //     <MarketingDashboardClient session={session} />
// //   );
// // }


// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { marketers } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import MarketingDashboardClient from "./MarketingDashboardClient";

// export const dynamic = "force-dynamic";

// export default async function MarketingDashboard() {
//   const session = await auth();

//   if (!session) {
//     redirect("/auth");
//   }

//   const userId = session.user?.id;
//   const userRole = session.user?.role;

//   // Marketing users only
//   if (userRole !== "marketing") {
//     redirect("/dashboard");
//   }

//   if (!userId) {
//     redirect("/auth");
//   }

//   // Find the marketer record belonging to this logged-in user.
//   const [marketer] = await db
//     .select({
//       id: marketers.id,
//       userId: marketers.userId,
//       name: marketers.name,
//       email: marketers.email,
//       role: marketers.role,
//       parentId: marketers.parentId,
//       profitSharingPercentage:
//         marketers.profitSharingPercentage,
//       maxDiscountPercentage:
//         marketers.maxDiscountPercentage,
//       onboarded: marketers.onboarded,
//       profilePicture: marketers.profilePicture,
//       upiId: marketers.upiId,
//       phone: marketers.phone,
//       createdAt: marketers.createdAt,
//     })
//     .from(marketers)
//     .where(eq(marketers.userId, userId))
//     .limit(1);

//   if (!marketer) {
//     redirect("/dashboard");
//   }

//   // This page is the MD dashboard.
//   if (marketer.role !== "mdirector") {
//     redirect("/dashboard");
//   }

//   return (
//     <MarketingDashboardClient
//       session={session}
//       marketer={marketer}
//     />
//   );
// }

// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { marketers } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import MarketingDashboardClient from "./MarketingDashboardClient";

// export const dynamic = "force-dynamic";

// export default async function MarketingDashboard() {
//   /* =========================================================
//      AUTHENTICATION
//   ========================================================= */

//   const session = await auth();

//   if (!session) {
//     redirect("/auth");
//   }

//   const userId = session.user?.id;
//   const userRole = session.user?.role;

//   if (!userId) {
//     redirect("/auth");
//   }

//   /* =========================================================
//      MARKETING USER CHECK
//   ========================================================= */

//   if (userRole !== "marketing") {
//     redirect("/dashboard");
//   }

//   /* =========================================================
//      FIND MARKETER RECORD
//   ========================================================= */
// const [marketerRecord] = await db
//   .select({
//     id: marketers.id,
//     userId: marketers.userId,
//     name: marketers.name,
//     email: marketers.email,
//     role: marketers.role,
//     parentId: marketers.parentId,

//     // IMPORTANT
//     marketingCode: marketers.marketingCode,

//     profitSharingPercentage: marketers.profitSharingPercentage,
//     maxDiscountPercentage: marketers.maxDiscountPercentage,
//     onboarded: marketers.onboarded,
//     profilePicture: marketers.profilePicture,
//     image: marketers.image,
//     upiId: marketers.upiId,
//     phone: marketers.phone,
//     createdAt: marketers.createdAt,
//     updatedAt: marketers.updatedAt,
//   })
//   .from(marketers)
//   .where(eq(marketers.userId, userId))
//   .limit(1);
//   /* =========================================================
//      MARKETER NOT FOUND
//   ========================================================= */

//   if (!marketerRecord) {
//     redirect("/dashboard");
//   }

//   /* =========================================================
//      ONLY MARKETING DIRECTOR CAN ACCESS THIS PAGE
//   ========================================================= */

//   if (
//     marketerRecord.role !==
//     "mdirector"
//   ) {
//     redirect("/dashboard");
//   }

//   /* =========================================================
//      DASHBOARD
//   ========================================================= */

//   return (
//     <MarketingDashboardClient
//       session={session}
//       marketer={marketerRecord}
//     />
//   );
// }



import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { marketers } from "@/db/schema";
import { eq } from "drizzle-orm";
import MarketingDashboardClient from "./MarketingDashboardClient";

export const dynamic = "force-dynamic";

export default async function MarketingDashboard() {
  /*
   * =========================================================
   * AUTHENTICATION
   * =========================================================
   */

  const session = await auth();

  if (!session?.user) {
    redirect("/auth");
  }

  const userId = session.user?.id ?? null;
  const userRole = String(
    session.user?.role ?? ""
  )
    .trim()
    .toLowerCase();

  if (!userId) {
    redirect("/auth");
  }

  /*
   * =========================================================
   * FIND MARKETER RECORD
   * =========================================================
   */

  const [marketerRecord] = await db
    .select({
      id: marketers.id,
      userId: marketers.userId,
      name: marketers.name,
      email: marketers.email,
      role: marketers.role,
      parentId: marketers.parentId,

      marketingCode:
        marketers.marketingCode,

      profitSharingPercentage:
        marketers.profitSharingPercentage,

      maxDiscountPercentage:
        marketers.maxDiscountPercentage,

      onboarded:
        marketers.onboarded,

      profilePicture:
        marketers.profilePicture,

      image:
        marketers.image,

      upiId:
        marketers.upiId,

      phone:
        marketers.phone,

      createdAt:
        marketers.createdAt,

      updatedAt:
        marketers.updatedAt,
    })
    .from(marketers)
    .where(
      eq(
        marketers.userId,
        userId
      )
    )
    .limit(1);

  /*
   * =========================================================
   * MARKETER RECORD NOT FOUND
   * =========================================================
   */

  if (!marketerRecord) {
    redirect("/auth");
  }

  const marketerRole = String(
    marketerRecord.role ?? ""
  )
    .trim()
    .toLowerCase();

  /*
   * =========================================================
   * VALID MARKETING ACCOUNT
   *
   * MD:
   * users.role     = "marketing"
   * marketers.role = "mdirector"
   *
   * MM:
   * users.role     = "m_manager"
   * marketers.role = "m_manager"
   *
   * =========================================================
   */

  const isMarketingDirector =
    userRole === "marketing" &&
    marketerRole === "mdirector";

  const isMarketingManager =
    userRole === "m_manager" &&
    marketerRole === "m_manager";

  /*
   * =========================================================
   * MARKETING EXECUTIVE
   *
   * ME does not have a portal login.
   * =========================================================
   */

  const isMarketingExecutive =
    marketerRole === "m_executive";

  if (isMarketingExecutive) {
    redirect("/unauthorized");
  }

  /*
   * =========================================================
   * INVALID MARKETING ACCOUNT
   * =========================================================
   */

  if (
    !isMarketingDirector &&
    !isMarketingManager
  ) {
    redirect("/auth");
  }

  /*
   * =========================================================
   * DASHBOARD
   * =========================================================
   */

  return (
    <MarketingDashboardClient
      session={session}
      marketer={marketerRecord}
    />
  );
}