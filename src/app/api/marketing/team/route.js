
// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import { marketers, users } from "@/db/schema";
// import { eq, and, ne, inArray } from "drizzle-orm";
// import bcrypt from "bcryptjs";
// import crypto from "crypto";

// export const dynamic = "force-dynamic";

// /*
// |--------------------------------------------------------------------------
// | Helpers
// |--------------------------------------------------------------------------
// */

// async function getCurrentMarketer(session) {
//   if (!session?.user) {
//     return null;
//   }

//   const sessionUserId = session.user.id || null;
//   const sessionEmail = session.user.email || null;

//   // First: linked user ID
//   if (sessionUserId) {
//     const [byUserId] = await db
//       .select()
//       .from(marketers)
//       .where(eq(marketers.userId, sessionUserId))
//       .limit(1);

//     if (byUserId) {
//       return byUserId;
//     }
//   }

//   // Second: email fallback
//   if (sessionEmail) {
//     const [byEmail] = await db
//       .select()
//       .from(marketers)
//       .where(
//         eq(
//           marketers.email,
//           sessionEmail.toLowerCase().trim()
//         )
//       )
//       .limit(1);

//     if (byEmail) {
//       return byEmail;
//     }
//   }

//   // Third: legacy fallback where session ID is marketer ID
//   if (sessionUserId) {
//     const [byMarketerId] = await db
//       .select()
//       .from(marketers)
//       .where(eq(marketers.id, sessionUserId))
//       .limit(1);

//     if (byMarketerId) {
//       return byMarketerId;
//     }
//   }

//   return null;
// }

// function sanitizeMarketer(marketer) {
//   if (!marketer) return null;

//   const {
//     passwordHash,
//     ...safe
//   } = marketer;

//   return safe;
// }

// /*
//  * Find the top-level MD for any marketer.
//  *
//  * MD
//  * └── MM
//  *     └── ME
//  *
//  * Returns the MD record.
//  */
// async function findMarketingDirector(marketerId) {
//   if (!marketerId) {
//     return null;
//   }

//   let currentId = marketerId;
//   const visited = new Set();

//   while (currentId && !visited.has(currentId)) {
//     visited.add(currentId);

//     const [current] = await db
//       .select()
//       .from(marketers)
//       .where(eq(marketers.id, currentId))
//       .limit(1);

//     if (!current) {
//       return null;
//     }

//     if (current.role === "mdirector") {
//       return current;
//     }

//     currentId = current.parentId || null;
//   }

//   return null;
// }

// /*
//  * Check whether target marketer belongs anywhere under
//  * the current Marketing Director.
//  */
// async function isUnderDirector(
//   targetId,
//   directorId
// ) {
//   if (!targetId || !directorId) {
//     return false;
//   }

//   if (targetId === directorId) {
//     return true;
//   }

//   let currentId = targetId;
//   const visited = new Set();

//   while (currentId && !visited.has(currentId)) {
//     visited.add(currentId);

//     const [member] = await db
//       .select({
//         id: marketers.id,
//         role: marketers.role,
//         parentId: marketers.parentId,
//       })
//       .from(marketers)
//       .where(eq(marketers.id, currentId))
//       .limit(1);

//     if (!member) {
//       return false;
//     }

//     if (member.parentId === directorId) {
//       return true;
//     }

//     currentId = member.parentId || null;
//   }

//   return false;
// }

// /*
//  * Get every marketer below a Director.
//  */
// async function getDirectorTeam(directorId) {
//   const allMembers = await db
//     .select()
//     .from(marketers)
//     .where(ne(marketers.id, directorId));

//   const byParent = new Map();

//   for (const member of allMembers) {
//     const parentId = member.parentId || null;

//     if (!byParent.has(parentId)) {
//       byParent.set(parentId, []);
//     }

//     byParent.get(parentId).push(member);
//   }

//   const result = [];

//   const walk = (parentId) => {
//     const children = byParent.get(parentId) || [];

//     for (const child of children) {
//       result.push(child);
//       walk(child.id);
//     }
//   };

//   walk(directorId);

//   return result;
// }

// /*
// |--------------------------------------------------------------------------
// | GET
// |--------------------------------------------------------------------------
// |
// | MD:
// |   Gets ALL MM + ME under the MD.
// |
// | MM:
// |   Gets ONLY ME directly under that MM.
// |
// | ME:
// |   Gets no team.
// |
// |--------------------------------------------------------------------------
// */

// export async function GET() {
//   try {
//     const session = await auth();

//     if (!session?.user) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const marketerProfile =
//       await getCurrentMarketer(session);

//     if (!marketerProfile) {
//       return NextResponse.json(
//         {
//           error: "Marketer profile not found",
//         },
//         { status: 404 }
//       );
//     }

//     const currentRole =
//       marketerProfile.role;

//     let teamMembers = [];

//     /*
//      * MD gets the complete team:
//      *
//      * MD
//      * ├── MM
//      * │   ├── ME
//      * │   └── ME
//      * └── MM
//      *     └── ME
//      */
//     if (currentRole === "mdirector") {
//       teamMembers =
//         await getDirectorTeam(
//           marketerProfile.id
//         );
//     }

//     /*
//      * Legacy users.role may still be "marketing"
//      * for the MD login account.
//      *
//      * But the marketers.role is the source of truth.
//      */
//     else if (currentRole === "marketing") {
//       if (
//         marketerProfile.role === "mdirector"
//       ) {
//         teamMembers =
//           await getDirectorTeam(
//             marketerProfile.id
//           );
//       } else {
//         teamMembers = [];
//       }
//     }

//     /*
//      * MM gets only executives under itself.
//      */
//     else if (currentRole === "m_manager") {
//       teamMembers = await db
//         .select()
//         .from(marketers)
//         .where(
//           and(
//             eq(
//               marketers.parentId,
//               marketerProfile.id
//             ),
//             eq(
//               marketers.role,
//               "m_executive"
//             )
//           )
//         );
//     }

//     /*
//      * ME cannot have a team.
//      */
//     else if (
//       currentRole === "m_executive"
//     ) {
//       teamMembers = [];
//     }

//     const sanitizedTeam =
//       teamMembers.map(
//         sanitizeMarketer
//       );

//     return NextResponse.json(
//       {
//         team: sanitizedTeam,
//         currentMarketer: {
//           id: marketerProfile.id,
//           role: marketerProfile.role,
//           name: marketerProfile.name,
//           maxDiscountPercentage:
//             marketerProfile.maxDiscountPercentage ??
//             0,
//           profitSharingPercentage:
//             marketerProfile.profitSharingPercentage ??
//             0,
//         },
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error(
//       "GET TEAM ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           error?.message ||
//           "Server error",
//       },
//       { status: 500 }
//     );
//   }
// }

// /*
// |--------------------------------------------------------------------------
// | POST
// |--------------------------------------------------------------------------
// |
// | MD can create:
// |   MM
// |   ME
// |
// | MM can create:
// |   ME
// |
// | ME can create:
// |   NOTHING
// |
// |--------------------------------------------------------------------------
// */

// export async function POST(req) {
//   try {
//     const session = await auth();

//     if (!session?.user) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await req.json();

//     const {
//       name,
//       email,
//       targetRole,
//       password,
//       profitSharingPercentage,
//       managerId,
//       phone,
//       upiId,
//     } = body;

//     const cleanName =
//       typeof name === "string"
//         ? name.trim()
//         : "";

//     const cleanEmail =
//       typeof email === "string"
//         ? email.trim().toLowerCase()
//         : "";

//     const cleanPhone =
//       typeof phone === "string" &&
//       phone.trim()
//         ? phone.trim()
//         : null;

//     const cleanUpiId =
//       typeof upiId === "string" &&
//       upiId.trim()
//         ? upiId.trim()
//         : null;

//     const cleanManagerId =
//       typeof managerId === "string" &&
//       managerId.trim()
//         ? managerId.trim()
//         : null;

//     if (!cleanName || !cleanEmail) {
//       return NextResponse.json(
//         {
//           error:
//             "Name and email are required.",
//         },
//         { status: 400 }
//       );
//     }

//     if (
//       !cleanPhone ||
//       !/^\d{10}$/.test(
//         cleanPhone
//       )
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Mobile number is required and must be exactly 10 digits.",
//         },
//         { status: 400 }
//       );
//     }

//     if (!cleanUpiId) {
//       return NextResponse.json(
//         {
//           error:
//             "Payout UPI ID is required.",
//         },
//         { status: 400 }
//       );
//     }

//     if (
//       targetRole !== "m_manager" &&
//       targetRole !== "m_executive"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid target role.",
//         },
//         { status: 400 }
//       );
//     }

//     const caller =
//       await getCurrentMarketer(session);

//     if (!caller) {
//       return NextResponse.json(
//         {
//           error:
//             "Marketer profile not found.",
//         },
//         { status: 404 }
//       );
//     }

//     const callerRole =
//       caller.role;

//     /*
//      * Only MD and MM can create.
//      */
//     if (
//       callerRole !== "mdirector" &&
//       callerRole !== "m_manager"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "You do not have permission to create team members.",
//         },
//         { status: 403 }
//       );
//     }

//     /*
//      * MM can ONLY create ME.
//      */
//     if (
//       callerRole === "m_manager" &&
//       targetRole !== "m_executive"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Marketing Managers can only create Marketing Executives.",
//         },
//         { status: 403 }
//       );
//     }

//     /*
//      * Check duplicate email in marketers.
//      */
//     const [existingMarketer] =
//       await db
//         .select({
//           id: marketers.id,
//         })
//         .from(marketers)
//         .where(
//           eq(
//             marketers.email,
//             cleanEmail
//           )
//         )
//         .limit(1);

//     if (existingMarketer) {
//       return NextResponse.json(
//         {
//           error:
//             "Email is already registered as a marketer.",
//         },
//         { status: 409 }
//       );
//     }

//     /*
//      * Check duplicate email in users.
//      */
//     const [existingUser] =
//       await db
//         .select({
//           id: users.id,
//         })
//         .from(users)
//         .where(
//           eq(
//             users.email,
//             cleanEmail
//           )
//         )
//         .limit(1);

//     if (existingUser) {
//       return NextResponse.json(
//         {
//           error:
//             "Email is already registered as a user.",
//         },
//         { status: 409 }
//       );
//     }

//     /*
//      * ================================================================
//      * MD CREATES MM
//      * ================================================================
//      *
//      * parentId = MD.id
//      * user account = YES
//      * login role = m_manager
//      */
//     if (
//       callerRole === "mdirector" &&
//       targetRole === "m_manager"
//     ) {
//       if (
//         !password ||
//         password.length < 8
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Manager password must be at least 8 characters.",
//           },
//           { status: 400 }
//         );
//       }

//       const managerProfitShare =
//         Number(
//           profitSharingPercentage
//         );

//       if (
//         !Number.isFinite(
//           managerProfitShare
//         ) ||
//         managerProfitShare < 0 ||
//         managerProfitShare > 100
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Manager profit sharing percentage must be between 0% and 100%.",
//           },
//           { status: 400 }
//         );
//       }

//       const newMarketerId =
//         crypto.randomUUID();

//       const passwordHash =
//         await bcrypt.hash(
//           password,
//           10
//         );

//       const created =
//         await db.transaction(
//           async (tx) => {
//             /*
//              * Create MM login account.
//              */
//             const [
//               insertedUser,
//             ] = await tx
//               .insert(users)
//               .values({
//                 name: cleanName,
//                 email: cleanEmail,
//                 passwordHash,
//                 role: "m_manager",
//                 onboarded: true,
//               })
//               .returning({
//                 id: users.id,
//               });

//             if (!insertedUser) {
//               throw new Error(
//                 "Failed to create Manager user account."
//               );
//             }

//             /*
//              * Create MM marketer record.
//              */
//             const [
//               insertedManager,
//             ] = await tx
//               .insert(marketers)
//               .values({
//                 id: newMarketerId,

//                 userId:
//                   insertedUser.id,

//                 name: cleanName,
//                 email: cleanEmail,

//                 role: "m_manager",

//                 /*
//                  * Manager belongs directly to MD.
//                  */
//                 parentId:
//                   caller.id,

//                 /*
//                  * Legacy fields:
//                  * MM does not belong to another MM.
//                  */
//                 mmid: null,
//                 meid: null,

//                 passwordHash,

//                 profitSharingPercentage:
//                   managerProfitShare,

//                 /*
//                  * Discount belongs to MD,
//                  * not MM.
//                  */
//                 maxDiscountPercentage:
//                   caller.maxDiscountPercentage ??
//                   0,

//                 phone: cleanPhone,
//                 upiId: cleanUpiId,

//                 onboarded: true,
//               })
//               .returning();

//             if (!insertedManager) {
//               throw new Error(
//                 "Failed to create Marketing Manager."
//               );
//             }

//             return insertedManager;
//           }
//         );

//       return NextResponse.json(
//         {
//           success: true,
//           message:
//             "Marketing Manager created successfully.",
//           member:
//             sanitizeMarketer(
//               created
//             ),
//         },
//         { status: 201 }
//       );
//     }

//     /*
//      * ================================================================
//      * CREATE ME
//      * ================================================================
//      */

//     if (
//       targetRole === "m_executive"
//     ) {
//       let parentId = null;
//       let mmid = null;

//       /*
//        * --------------------------------------------------------------
//        * CASE 1:
//        * MM creates ME
//        *
//        * ME parent = logged-in MM
//        * ME mmid   = logged-in MM
//        * --------------------------------------------------------------
//        */
//       if (
//         callerRole === "m_manager"
//       ) {
//         parentId = caller.id;
//         mmid = caller.id;
//       }

//       /*
//        * --------------------------------------------------------------
//        * CASE 2:
//        * MD creates ME
//        *
//        * If MD selected a Manager:
//        *
//        * ME parent = selected MM
//        * ME mmid   = selected MM
//        *
//        * Otherwise:
//        *
//        * ME parent = MD
//        * ME mmid   = null
//        * --------------------------------------------------------------
//        */
//       else if (
//         callerRole === "mdirector"
//       ) {
//         if (cleanManagerId) {
//           const [
//             selectedManager,
//           ] = await db
//             .select()
//             .from(marketers)
//             .where(
//               and(
//                 eq(
//                   marketers.id,
//                   cleanManagerId
//                 ),
//                 eq(
//                   marketers.role,
//                   "m_manager"
//                 )
//               )
//             )
//             .limit(1);

//           if (!selectedManager) {
//             return NextResponse.json(
//               {
//                 error:
//                   "Selected Manager was not found.",
//               },
//               { status: 404 }
//             );
//           }

//           /*
//            * Selected Manager MUST belong directly
//            * under this MD.
//            */
//           if (
//             selectedManager.parentId !==
//             caller.id
//           ) {
//             return NextResponse.json(
//               {
//                 error:
//                   "You can only assign an Executive to a Manager from your own team.",
//               },
//               { status: 403 }
//             );
//           }

//           parentId =
//             selectedManager.id;

//           mmid =
//             selectedManager.id;
//         } else {
//           /*
//            * Direct ME under MD.
//            */
//           parentId =
//             caller.id;

//           mmid = null;
//         }
//       } else {
//         return NextResponse.json(
//           {
//             error:
//               "Only Marketing Directors and Managers can create Executives.",
//           },
//           { status: 403 }
//         );
//       }

//       /*
//        * ME has no portal password.
//        */
//       const newMarketerId =
//         crypto.randomUUID();

//       const newExecutive =
//         await db.transaction(
//           async (tx) => {
//             /*
//              * Important:
//              *
//              * ME does NOT get a users account here because
//              * your system treats ME as a field agent without
//              * portal login/password.
//              */
//             const [
//               insertedExecutive,
//             ] = await tx
//               .insert(marketers)
//               .values({
//                 id: newMarketerId,

//                 /*
//                  * ME does not borrow the creator's userId.
//                  */
//                 userId: null,

//                 name: cleanName,
//                 email: cleanEmail,

//                 role: "m_executive",

//                 passwordHash:
//                   "no-credentials",

//                 parentId,

//                 mmid,
//                 meid: newMarketerId,

//                 profitSharingPercentage: 0,

//                 /*
//                  * The MD owns the commercial discount authority.
//                  */
//                 maxDiscountPercentage:
//                   (
//                     await findMarketingDirector(
//                       caller.id
//                     )
//                   )?.maxDiscountPercentage ??
//                   0,

//                 phone: cleanPhone,
//                 upiId: cleanUpiId,

//                 onboarded: true,
//               })
//               .returning();

//             if (!insertedExecutive) {
//               throw new Error(
//                 "Failed to create Marketing Executive."
//               );
//             }

//             return insertedExecutive;
//           }
//         );

//       return NextResponse.json(
//         {
//           success: true,
//           message:
//             "Marketing Executive created successfully.",
//           member:
//             sanitizeMarketer(
//               newExecutive
//             ),
//         },
//         { status: 201 }
//       );
//     }

//     return NextResponse.json(
//       {
//         error:
//           "Unable to create team member.",
//       },
//       { status: 400 }
//     );
//   } catch (error) {
//     console.error(
//       "POST TEAM ERROR:",
//       error
//     );

//     if (
//       error?.code === "23505"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "A record with the provided email already exists.",
//         },
//         { status: 409 }
//       );
//     }

//     return NextResponse.json(
//       {
//         error:
//           error?.message ||
//           "Server error",
//       },
//       { status: 500 }
//     );
//   }
// }

// /*
// |--------------------------------------------------------------------------
// | PUT
// |--------------------------------------------------------------------------
// |
// | MD:
// |   Can edit MM + ME inside own team.
// |
// | MM:
// |   Can edit only their own ME.
// |
// | ME:
// |   Cannot edit team members.
// |
// |--------------------------------------------------------------------------
// */

// export async function PUT(req) {
//   try {
//     const session = await auth();

//     if (!session?.user) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const body = await req.json();

//     const {
//       id,
//       name,
//       email,
//       phone,
//       upiId,
//       profitSharingPercentage,
//       managerId,
//       password,
//     } = body;

//     const targetId =
//       typeof id === "string"
//         ? id.trim()
//         : "";

//     if (!targetId) {
//       return NextResponse.json(
//         {
//           error:
//             "Member ID is required.",
//         },
//         { status: 400 }
//       );
//     }

//     const cleanName =
//       typeof name === "string"
//         ? name.trim()
//         : "";

//     const cleanEmail =
//       typeof email === "string"
//         ? email.trim().toLowerCase()
//         : "";

//     const cleanPhone =
//       typeof phone === "string"
//         ? phone.trim()
//         : "";

//     const cleanUpiId =
//       typeof upiId === "string"
//         ? upiId.trim()
//         : "";

//     const cleanManagerId =
//       typeof managerId === "string" &&
//       managerId.trim()
//         ? managerId.trim()
//         : null;

//     if (!cleanName || !cleanEmail) {
//       return NextResponse.json(
//         {
//           error:
//             "Name and email are required.",
//         },
//         { status: 400 }
//       );
//     }

//     if (
//       !cleanPhone ||
//       !/^\d{10}$/.test(
//         cleanPhone
//       )
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Mobile number is required and must be exactly 10 digits.",
//         },
//         { status: 400 }
//       );
//     }

//     if (!cleanUpiId) {
//       return NextResponse.json(
//         {
//           error:
//             "Payout UPI ID is required.",
//         },
//         { status: 400 }
//       );
//     }

//     const caller =
//       await getCurrentMarketer(session);

//     if (!caller) {
//       return NextResponse.json(
//         {
//           error:
//             "Marketer profile not found.",
//         },
//         { status: 404 }
//       );
//     }

//     const callerRole =
//       caller.role;

//     /*
//      * Get target member.
//      */
//     const [targetMember] =
//       await db
//         .select()
//         .from(marketers)
//         .where(
//           eq(
//             marketers.id,
//             targetId
//           )
//         )
//         .limit(1);

//     if (!targetMember) {
//       return NextResponse.json(
//         {
//           error:
//             "Team member not found.",
//         },
//         { status: 404 }
//       );
//     }

//     /*
//      * --------------------------------------------------------------
//      * PERMISSION CHECKS
//      * --------------------------------------------------------------
//      */

//     if (
//       callerRole === "m_manager"
//     ) {
//       /*
//        * MM can edit only own ME.
//        */
//       if (
//         targetMember.role !==
//           "m_executive" ||
//         !(
//           targetMember.parentId ===
//           caller.id
//         )
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Permission denied. Managers can only edit their own Executives.",
//           },
//           { status: 403 }
//         );
//       }
//     }

//     else if (
//       callerRole === "mdirector"
//     ) {
//       /*
//        * MD can edit members anywhere below itself.
//        */
//       const belongsToDirector =
//         await isUnderDirector(
//           targetMember.id,
//           caller.id
//         );

//       if (!belongsToDirector) {
//         return NextResponse.json(
//           {
//             error:
//               "Permission denied. This member does not belong to your MD team.",
//           },
//           { status: 403 }
//         );
//       }
//     }

//     else {
//       return NextResponse.json(
//         {
//           error:
//             "You do not have permission to edit team members.",
//         },
//         { status: 403 }
//       );
//     }

//     /*
//      * --------------------------------------------------------------
//      * EMAIL DUPLICATE CHECK
//      * --------------------------------------------------------------
//      */

//     if (
//       cleanEmail !==
//       String(
//         targetMember.email
//       ).toLowerCase()
//     ) {
//       const [
//         duplicateMarketer,
//       ] = await db
//         .select({
//           id: marketers.id,
//         })
//         .from(marketers)
//         .where(
//           and(
//             eq(
//               marketers.email,
//               cleanEmail
//             ),
//             ne(
//               marketers.id,
//               targetId
//             )
//           )
//         )
//         .limit(1);

//       if (duplicateMarketer) {
//         return NextResponse.json(
//           {
//             error:
//               "Email is already registered to another marketer.",
//           },
//           { status: 409 }
//         );
//       }

//       const [
//         duplicateUser,
//       ] = await db
//         .select({
//           id: users.id,
//         })
//         .from(users)
//         .where(
//           eq(
//             users.email,
//             cleanEmail
//           )
//         )
//         .limit(1);

//       if (duplicateUser) {
//         return NextResponse.json(
//           {
//             error:
//               "Email is already registered to another user.",
//           },
//           { status: 409 }
//         );
//       }
//     }

//     /*
//      * --------------------------------------------------------------
//      * BUILD UPDATE
//      * --------------------------------------------------------------
//      */

//     const updateData = {
//       name: cleanName,
//       email: cleanEmail,
//       phone: cleanPhone,
//       upiId: cleanUpiId,
//       updatedAt: new Date(),
//     };

//     /*
//      * Only MM's internal profit share can be edited.
//      *
//      * ME always remains 0.
//      */
//     if (
//       targetMember.role ===
//       "m_manager"
//     ) {
//       const managerProfitShare =
//         Number(
//           profitSharingPercentage
//         );

//       if (
//         !Number.isFinite(
//           managerProfitShare
//         ) ||
//         managerProfitShare < 0 ||
//         managerProfitShare > 100
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Manager profit sharing percentage must be between 0% and 100%.",
//           },
//           { status: 400 }
//         );
//       }

//       /*
//        * Only MD should be allowed to edit
//        * Manager's internal percentage.
//        */
//       if (
//         callerRole !==
//         "mdirector"
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Only the Marketing Director can change a Manager's profit share.",
//           },
//           { status: 403 }
//         );
//       }

//       updateData.profitSharingPercentage =
//         managerProfitShare;
//     }

//     if (
//       targetMember.role ===
//       "m_executive"
//     ) {
//       /*
//        * ME always has 0 direct profit share.
//        */
//       updateData.profitSharingPercentage = 0;
//     }

//     /*
//      * --------------------------------------------------------------
//      * REASSIGN EXECUTIVE
//      * --------------------------------------------------------------
//      *
//      * Only MD can move an ME between:
//      *
//      * MD directly
//      * OR
//      * one of MD's Managers
//      *
//      * MM cannot move an ME to another manager.
//      */
//     if (
//       targetMember.role ===
//         "m_executive" &&
//       callerRole ===
//         "mdirector" &&
//       managerId !== undefined
//     ) {
//       if (cleanManagerId) {
//         const [
//           selectedManager,
//         ] = await db
//           .select()
//           .from(marketers)
//           .where(
//             and(
//               eq(
//                 marketers.id,
//                 cleanManagerId
//               ),
//               eq(
//                 marketers.role,
//                 "m_manager"
//               )
//             )
//           )
//           .limit(1);

//         if (!selectedManager) {
//           return NextResponse.json(
//             {
//               error:
//                 "Selected Manager was not found.",
//             },
//             { status: 404 }
//           );
//         }

//         if (
//           selectedManager.parentId !==
//           caller.id
//         ) {
//           return NextResponse.json(
//             {
//               error:
//                 "You can only assign Executives to Managers from your own MD team.",
//             },
//             { status: 403 }
//           );
//         }

//         updateData.mmid =
//           selectedManager.id;

//         updateData.parentId =
//           selectedManager.id;
//       } else {
//         /*
//          * Directly under MD.
//          */
//         updateData.mmid = null;

//         updateData.parentId =
//           caller.id;
//       }
//     }

//     /*
//      * MM editing own ME:
//      *
//      * Parent must stay the MM.
//      */
//     if (
//       targetMember.role ===
//         "m_executive" &&
//       callerRole ===
//         "m_manager"
//     ) {
//       updateData.mmid =
//         caller.id;

//       updateData.parentId =
//         caller.id;
//     }

//     /*
//      * --------------------------------------------------------------
//      * PASSWORD
//      * --------------------------------------------------------------
//      *
//      * MM has login credentials.
//      * ME has no login password.
//      */
//     let newPasswordHash =
//       null;

//     if (
//       password &&
//       String(password).trim()
//     ) {
//       if (
//         targetMember.role !==
//         "m_manager"
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Marketing Executives do not have portal passwords.",
//           },
//           { status: 400 }
//         );
//       }

//       if (
//         String(password).trim()
//           .length < 8
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Password must be at least 8 characters.",
//           },
//           { status: 400 }
//         );
//       }

//       newPasswordHash =
//         await bcrypt.hash(
//           String(password).trim(),
//           10
//         );

//       updateData.passwordHash =
//         newPasswordHash;
//     }

//     /*
//      * --------------------------------------------------------------
//      * DATABASE UPDATE
//      * --------------------------------------------------------------
//      */

//     const updatedMember =
//       await db.transaction(
//         async (tx) => {
//           /*
//            * Update marketer record.
//            */
//           const [
//             updated,
//           ] = await tx
//             .update(marketers)
//             .set(updateData)
//             .where(
//               eq(
//                 marketers.id,
//                 targetId
//               )
//             )
//             .returning();

//           if (!updated) {
//             throw new Error(
//               "Failed to update team member."
//             );
//           }

//           /*
//            * If MM has a linked user account,
//            * keep users table synchronized.
//            */
//           if (
//             updated.userId
//           ) {
//             const userUpdate = {
//               name: cleanName,
//               email: cleanEmail,
//               updatedAt:
//                 new Date(),
//             };

//             if (
//               newPasswordHash
//             ) {
//               userUpdate.passwordHash =
//                 newPasswordHash;
//             }

//             await tx
//               .update(users)
//               .set(userUpdate)
//               .where(
//                 eq(
//                   users.id,
//                   updated.userId
//                 )
//               );
//           }

//           return updated;
//         }
//       );

//     return NextResponse.json(
//       {
//         success: true,
//         message:
//           "Team member updated successfully.",
//         member:
//           sanitizeMarketer(
//             updatedMember
//           ),
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error(
//       "PUT TEAM ERROR:",
//       error
//     );

//     if (
//       error?.code === "23505"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "A record with the provided email already exists.",
//         },
//         { status: 409 }
//       );
//     }

//     return NextResponse.json(
//       {
//         error:
//           error?.message ||
//           "Server error",
//       },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { marketers, users } from "@/db/schema";
import { eq, and, ne } from "drizzle-orm";
import bcrypt from "bcryptjs";
import crypto from "crypto";

export const dynamic = "force-dynamic";

/* =========================================================================
   HELPERS
========================================================================= */

async function getCurrentMarketer(session) {
  if (!session?.user) {
    return null;
  }

  const sessionUserId =
    session.user.id || null;

  const sessionEmail =
    session.user.email || null;

  /*
   * 1. Find by linked users.id
   */
  if (sessionUserId) {
    const [byUserId] = await db
      .select()
      .from(marketers)
      .where(
        eq(
          marketers.userId,
          sessionUserId
        )
      )
      .limit(1);

    if (byUserId) {
      return byUserId;
    }
  }

  /*
   * 2. Find by email
   */
  if (sessionEmail) {
    const [byEmail] = await db
      .select()
      .from(marketers)
      .where(
        eq(
          marketers.email,
          String(sessionEmail)
            .trim()
            .toLowerCase()
        )
      )
      .limit(1);

    if (byEmail) {
      return byEmail;
    }
  }

  /*
   * 3. Legacy fallback:
   * Some older MD/MM sessions may store marketer.id
   * as session.user.id.
   */
  if (sessionUserId) {
    const [byMarketerId] =
      await db
        .select()
        .from(marketers)
        .where(
          eq(
            marketers.id,
            sessionUserId
          )
        )
        .limit(1);

    if (byMarketerId) {
      return byMarketerId;
    }
  }

  return null;
}

function sanitizeMarketer(marketer) {
  if (!marketer) {
    return null;
  }

  const {
    passwordHash,
    ...safe
  } = marketer;

  return safe;
}

function generateMarketingCode() {
  /*
   * UUID is already globally unique.
   * Uppercase makes codes consistent with referral URLs.
   */
  return crypto
    .randomUUID()
    .toUpperCase();
}

/*
 * Find the top-level MD.
 *
 * MD
 * └── MM
 *     └── ME
 */
async function findMarketingDirector(
  marketerId
) {
  if (!marketerId) {
    return null;
  }

  let currentId = marketerId;
  const visited = new Set();

  while (
    currentId &&
    !visited.has(currentId)
  ) {
    visited.add(currentId);

    const [current] =
      await db
        .select()
        .from(marketers)
        .where(
          eq(
            marketers.id,
            currentId
          )
        )
        .limit(1);

    if (!current) {
      return null;
    }

    if (
      current.role ===
      "mdirector"
    ) {
      return current;
    }

    currentId =
      current.parentId || null;
  }

  return null;
}

/*
 * Check whether target marketer belongs
 * anywhere below the supplied MD.
 */
async function isUnderDirector(
  targetId,
  directorId
) {
  if (
    !targetId ||
    !directorId
  ) {
    return false;
  }

  if (
    targetId ===
    directorId
  ) {
    return true;
  }

  let currentId = targetId;
  const visited = new Set();

  while (
    currentId &&
    !visited.has(currentId)
  ) {
    visited.add(currentId);

    const [member] =
      await db
        .select({
          id: marketers.id,
          role: marketers.role,
          parentId:
            marketers.parentId,
        })
        .from(marketers)
        .where(
          eq(
            marketers.id,
            currentId
          )
        )
        .limit(1);

    if (!member) {
      return false;
    }

    if (
      member.parentId ===
      directorId
    ) {
      return true;
    }

    currentId =
      member.parentId || null;
  }

  return false;
}

/*
 * Return every marketer below the MD.
 */
async function getDirectorTeam(
  directorId
) {
  const allMembers =
    await db
      .select()
      .from(marketers)
      .where(
        ne(
          marketers.id,
          directorId
        )
      );

  const byParent =
    new Map();

  for (const member of allMembers) {
    const parentId =
      member.parentId || null;

    if (!byParent.has(parentId)) {
      byParent.set(
        parentId,
        []
      );
    }

    byParent
      .get(parentId)
      .push(member);
  }

  const result = [];

  const walk = (
    parentId
  ) => {
    const children =
      byParent.get(
        parentId
      ) || [];

    for (const child of children) {
      result.push(child);
      walk(child.id);
    }
  };

  walk(directorId);

  return result;
}

/* =========================================================================
   GET
========================================================================= */

export async function GET() {
  try {
    const session =
      await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          error:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const marketerProfile =
      await getCurrentMarketer(
        session
      );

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

    const currentRole =
      marketerProfile.role;

    let teamMembers = [];

    /*
     * MD:
     * Complete hierarchy.
     */
    if (
      currentRole ===
      "mdirector"
    ) {
      teamMembers =
        await getDirectorTeam(
          marketerProfile.id
        );
    }

    /*
     * Legacy MD login role:
     *
     * users.role may be "marketing",
     * while marketers.role remains "mdirector".
     */
    else if (
      currentRole ===
      "marketing"
    ) {
      if (
        marketerProfile.role ===
        "mdirector"
      ) {
        teamMembers =
          await getDirectorTeam(
            marketerProfile.id
          );
      }
    }

    /*
     * MM:
     * Direct executives only.
     */
    else if (
      currentRole ===
      "m_manager"
    ) {
      teamMembers =
        await db
          .select()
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
    }

    /*
     * ME:
     * No team.
     */
    else if (
      currentRole ===
      "m_executive"
    ) {
      teamMembers = [];
    }

    const sanitizedTeam =
      teamMembers.map(
        sanitizeMarketer
      );

    return NextResponse.json(
      {
        team:
          sanitizedTeam,

        currentMarketer: {
          id:
            marketerProfile.id,

          role:
            marketerProfile.role,

          name:
            marketerProfile.name,

          marketingCode:
            marketerProfile.marketingCode ||
            null,

          maxDiscountPercentage:
            marketerProfile.maxDiscountPercentage ??
            0,

          profitSharingPercentage:
            marketerProfile.profitSharingPercentage ??
            0,
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "GET TEAM ERROR:",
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
          error?.message ||
          "Server error",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================================
   POST
========================================================================= */

export async function POST(
  req
) {
  try {
    const session =
      await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          error:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const body =
      await req.json();

    const {
      name,
      email,
      targetRole,
      password,
      profitSharingPercentage,
      managerId,
      phone,
      upiId,
    } = body;

    const cleanName =
      typeof name ===
      "string"
        ? name.trim()
        : "";

    const cleanEmail =
      typeof email ===
      "string"
        ? email
            .trim()
            .toLowerCase()
        : "";

    const cleanPhone =
      typeof phone ===
        "string" &&
      phone.trim()
        ? phone.trim()
        : null;

    const cleanUpiId =
      typeof upiId ===
        "string" &&
      upiId.trim()
        ? upiId.trim()
        : null;

    const cleanManagerId =
      typeof managerId ===
        "string" &&
      managerId.trim()
        ? managerId.trim()
        : null;

    /* ---------------------------------------------------------------------
       VALIDATION
    --------------------------------------------------------------------- */

    if (
      !cleanName ||
      !cleanEmail
    ) {
      return NextResponse.json(
        {
          error:
            "Name and email are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !cleanPhone ||
      !/^\d{10}$/.test(
        cleanPhone
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Mobile number is required and must be exactly 10 digits.",
        },
        {
          status: 400,
        }
      );
    }

    if (!cleanUpiId) {
      return NextResponse.json(
        {
          error:
            "Payout UPI ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      targetRole !==
        "m_manager" &&
      targetRole !==
        "m_executive"
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid target role.",
        },
        {
          status: 400,
        }
      );
    }

    const caller =
      await getCurrentMarketer(
        session
      );

    if (!caller) {
      return NextResponse.json(
        {
          error:
            "Marketer profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    const callerRole =
      caller.role;

    /*
     * Only MD and MM can create.
     */
    if (
      callerRole !==
        "mdirector" &&
      callerRole !==
        "m_manager"
    ) {
      return NextResponse.json(
        {
          error:
            "You do not have permission to create team members.",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * MM may create only ME.
     */
    if (
      callerRole ===
        "m_manager" &&
      targetRole !==
        "m_executive"
    ) {
      return NextResponse.json(
        {
          error:
            "Marketing Managers can only create Marketing Executives.",
        },
        {
          status: 403,
        }
      );
    }

    /* ---------------------------------------------------------------------
       DUPLICATE EMAIL CHECK
    --------------------------------------------------------------------- */

    const [existingMarketer] =
      await db
        .select({
          id: marketers.id,
        })
        .from(marketers)
        .where(
          eq(
            marketers.email,
            cleanEmail
          )
        )
        .limit(1);

    if (existingMarketer) {
      return NextResponse.json(
        {
          error:
            "Email is already registered as a marketer.",
        },
        {
          status: 409,
        }
      );
    }

    const [existingUser] =
      await db
        .select({
          id: users.id,
        })
        .from(users)
        .where(
          eq(
            users.email,
            cleanEmail
          )
        )
        .limit(1);

    if (existingUser) {
      return NextResponse.json(
        {
          error:
            "Email is already registered as a user.",
        },
        {
          status: 409,
        }
      );
    }

    /* =========================================================================
       MD → MM
    ========================================================================= */

    if (
      callerRole ===
        "mdirector" &&
      targetRole ===
        "m_manager"
    ) {
      if (
        !password ||
        String(password).length < 8
      ) {
        return NextResponse.json(
          {
            error:
              "Manager password must be at least 8 characters.",
          },
          {
            status: 400,
          }
        );
      }

      const managerProfitShare =
        Number(
          profitSharingPercentage
        );

      if (
        !Number.isFinite(
          managerProfitShare
        ) ||
        managerProfitShare < 0 ||
        managerProfitShare > 100
      ) {
        return NextResponse.json(
          {
            error:
              "Manager profit sharing percentage must be between 0% and 100%.",
          },
          {
            status: 400,
          }
        );
      }

      const newMarketerId =
        crypto.randomUUID();

      const marketingCode =
        generateMarketingCode();

      const passwordHash =
        await bcrypt.hash(
          String(password),
          10
        );

      const created =
        await db.transaction(
          async (tx) => {
            /*
             * Create MM login user.
             */
            const [
              insertedUser,
            ] = await tx
              .insert(users)
              .values({
                name:
                  cleanName,

                email:
                  cleanEmail,

                passwordHash,

                role:
                  "m_manager",

                onboarded:
                  true,
              })
              .returning({
                id:
                  users.id,
              });

            if (!insertedUser) {
              throw new Error(
                "Failed to create Manager user account."
              );
            }

            /*
             * Create MM marketer.
             */
            const [
              insertedManager,
            ] = await tx
              .insert(marketers)
              .values({
                id:
                  newMarketerId,

                userId:
                  insertedUser.id,

                name:
                  cleanName,

                email:
                  cleanEmail,

                marketingCode,

                role:
                  "m_manager",

                /*
                 * MM belongs directly to MD.
                 */
                parentId:
                  caller.id,

                /*
                 * Legacy fields retained for compatibility.
                 */
                mmid: null,
                meid: null,

                passwordHash,

                /*
                 * Internal MM profit share.
                 */
                profitSharingPercentage:
                  managerProfitShare,

                /*
                 * MD's discount authority is inherited.
                 * MM does not own this authority.
                 */
                maxDiscountPercentage:
                  Number(
                    caller.maxDiscountPercentage
                  ) || 0,

                phone:
                  cleanPhone,

                upiId:
                  cleanUpiId,

                onboarded:
                  true,
              })
              .returning();

            if (!insertedManager) {
              throw new Error(
                "Failed to create Marketing Manager."
              );
            }

            return insertedManager;
          }
        );

      return NextResponse.json(
        {
          success: true,

          message:
            "Marketing Manager created successfully.",

          member:
            sanitizeMarketer(
              created
            ),
        },
        {
          status: 201,
        }
      );
    }

    /* =========================================================================
       CREATE ME
    ========================================================================= */

    if (
      targetRole ===
      "m_executive"
    ) {
      let parentId = null;

      /*
       * Legacy mmid retained only for compatibility.
       * parentId is the real hierarchy source of truth.
       */
      let mmid = null;

      /* ---------------------------------------------------------------------
         MM → ME
      --------------------------------------------------------------------- */

      if (
        callerRole ===
        "m_manager"
      ) {
        parentId =
          caller.id;

        mmid =
          caller.id;
      }

      /* ---------------------------------------------------------------------
         MD → ME
      --------------------------------------------------------------------- */

      else if (
        callerRole ===
        "mdirector"
      ) {
        if (
          cleanManagerId
        ) {
          const [
            selectedManager,
          ] = await db
            .select()
            .from(marketers)
            .where(
              and(
                eq(
                  marketers.id,
                  cleanManagerId
                ),
                eq(
                  marketers.role,
                  "m_manager"
                )
              )
            )
            .limit(1);

          if (!selectedManager) {
            return NextResponse.json(
              {
                error:
                  "Selected Manager was not found.",
              },
              {
                status: 404,
              }
            );
          }

          /*
           * Manager must belong directly
           * to this MD.
           */
          if (
            selectedManager.parentId !==
            caller.id
          ) {
            return NextResponse.json(
              {
                error:
                  "You can only assign an Executive to a Manager from your own team.",
              },
              {
                status: 403,
              }
            );
          }

          parentId =
            selectedManager.id;

          mmid =
            selectedManager.id;
        } else {
          /*
           * Direct ME under MD.
           */
          parentId =
            caller.id;

          mmid = null;
        }
      } else {
        return NextResponse.json(
          {
            error:
              "Only Marketing Directors and Managers can create Executives.",
          },
          {
            status: 403,
          }
        );
      }

      const newMarketerId =
        crypto.randomUUID();

      const marketingCode =
        generateMarketingCode();

      const newExecutive =
        await db.transaction(
          async (tx) => {
            /*
             * ME has no portal login.
             */
            const [
              insertedExecutive,
            ] = await tx
              .insert(marketers)
              .values({
                id:
                  newMarketerId,

                userId:
                  null,

                name:
                  cleanName,

                email:
                  cleanEmail,

                marketingCode,

                role:
                  "m_executive",

                passwordHash:
                  "no-credentials",

                /*
                 * Parent is either:
                 * MD or MM.
                 */
                parentId,

                /*
                 * Legacy field retained.
                 */
                mmid,

                meid:
                  newMarketerId,

                /*
                 * ME has no direct BrandSync share.
                 */
                profitSharingPercentage:
                  0,

                /*
                 * Discount authority ultimately
                 * comes from the MD.
                 */
                maxDiscountPercentage:
                  Number(
                    (
                      await findMarketingDirector(
                        caller.id
                      )
                    )?.maxDiscountPercentage
                  ) || 0,

                phone:
                  cleanPhone,

                upiId:
                  cleanUpiId,

                onboarded:
                  true,
              })
              .returning();

            if (!insertedExecutive) {
              throw new Error(
                "Failed to create Marketing Executive."
              );
            }

            return insertedExecutive;
          }
        );

      return NextResponse.json(
        {
          success: true,

          message:
            "Marketing Executive created successfully.",

          member:
            sanitizeMarketer(
              newExecutive
            ),
        },
        {
          status: 201,
        }
      );
    }

    return NextResponse.json(
      {
        error:
          "Unable to create team member.",
      },
      {
        status: 400,
      }
    );
  } catch (error) {
    console.error(
      "POST TEAM ERROR:",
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

    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          error:
            "A record with the provided email or marketing code already exists.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Server error",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================================
   PUT
========================================================================= */

export async function PUT(
  req
) {
  try {
    const session =
      await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          error:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const body =
      await req.json();

    const {
      id,
      name,
      email,
      phone,
      upiId,
      profitSharingPercentage,
      managerId,
      password,
    } = body;

    const targetId =
      typeof id ===
        "string"
        ? id.trim()
        : "";

    if (!targetId) {
      return NextResponse.json(
        {
          error:
            "Member ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const cleanName =
      typeof name ===
        "string"
        ? name.trim()
        : "";

    const cleanEmail =
      typeof email ===
        "string"
        ? email
            .trim()
            .toLowerCase()
        : "";

    const cleanPhone =
      typeof phone ===
        "string"
        ? phone.trim()
        : "";

    const cleanUpiId =
      typeof upiId ===
        "string"
        ? upiId.trim()
        : "";

    const cleanManagerId =
      typeof managerId ===
        "string" &&
      managerId.trim()
        ? managerId.trim()
        : null;

    if (
      !cleanName ||
      !cleanEmail
    ) {
      return NextResponse.json(
        {
          error:
            "Name and email are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !cleanPhone ||
      !/^\d{10}$/.test(
        cleanPhone
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Mobile number is required and must be exactly 10 digits.",
        },
        {
          status: 400,
        }
      );
    }

    if (!cleanUpiId) {
      return NextResponse.json(
        {
          error:
            "Payout UPI ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const caller =
      await getCurrentMarketer(
        session
      );

    if (!caller) {
      return NextResponse.json(
        {
          error:
            "Marketer profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    const callerRole =
      caller.role;

    /* ---------------------------------------------------------------------
       GET TARGET
    --------------------------------------------------------------------- */

    const [targetMember] =
      await db
        .select()
        .from(marketers)
        .where(
          eq(
            marketers.id,
            targetId
          )
        )
        .limit(1);

    if (!targetMember) {
      return NextResponse.json(
        {
          error:
            "Team member not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* ---------------------------------------------------------------------
       PERMISSIONS
    --------------------------------------------------------------------- */

    if (
      callerRole ===
      "m_manager"
    ) {
      /*
       * MM can edit only direct ME.
       */
      if (
        targetMember.role !==
          "m_executive" ||
        targetMember.parentId !==
          caller.id
      ) {
        return NextResponse.json(
          {
            error:
              "Permission denied. Managers can only edit their own Executives.",
          },
          {
            status: 403,
          }
        );
      }
    } else if (
      callerRole ===
      "mdirector"
    ) {
      /*
       * MD can edit anyone below itself.
       */
      const belongsToDirector =
        await isUnderDirector(
          targetMember.id,
          caller.id
        );

      if (
        !belongsToDirector
      ) {
        return NextResponse.json(
          {
            error:
              "Permission denied. This member does not belong to your MD team.",
          },
          {
            status: 403,
          }
        );
      }
    } else {
      return NextResponse.json(
        {
          error:
            "You do not have permission to edit team members.",
        },
        {
          status: 403,
        }
      );
    }

    /* ---------------------------------------------------------------------
       DUPLICATE EMAIL CHECK
    --------------------------------------------------------------------- */

    if (
      cleanEmail !==
      String(
        targetMember.email
      ).toLowerCase()
    ) {
      const [
        duplicateMarketer,
      ] = await db
        .select({
          id:
            marketers.id,
        })
        .from(marketers)
        .where(
          and(
            eq(
              marketers.email,
              cleanEmail
            ),
            ne(
              marketers.id,
              targetId
            )
          )
        )
        .limit(1);

      if (
        duplicateMarketer
      ) {
        return NextResponse.json(
          {
            error:
              "Email is already registered to another marketer.",
          },
          {
            status: 409,
          }
        );
      }

      const [
        duplicateUser,
      ] = await db
        .select({
          id:
            users.id,
        })
        .from(users)
        .where(
          eq(
            users.email,
            cleanEmail
          )
        )
        .limit(1);

      if (
        duplicateUser &&
        duplicateUser.id !==
          targetMember.userId
      ) {
        return NextResponse.json(
          {
            error:
              "Email is already registered to another user.",
          },
          {
            status: 409,
          }
        );
      }
    }

    /* ---------------------------------------------------------------------
       BUILD UPDATE
    --------------------------------------------------------------------- */

    const updateData = {
      name:
        cleanName,

      email:
        cleanEmail,

      phone:
        cleanPhone,

      upiId:
        cleanUpiId,

      updatedAt:
        new Date(),
    };

    /*
     * MM internal profit share.
     *
     * ME remains 0.
     */
    if (
      targetMember.role ===
      "m_manager"
    ) {
      const managerProfitShare =
        Number(
          profitSharingPercentage
        );

      if (
        !Number.isFinite(
          managerProfitShare
        ) ||
        managerProfitShare < 0 ||
        managerProfitShare > 100
      ) {
        return NextResponse.json(
          {
            error:
              "Manager profit sharing percentage must be between 0% and 100%.",
          },
          {
            status: 400,
          }
        );
      }

      if (
        callerRole !==
        "mdirector"
      ) {
        return NextResponse.json(
          {
            error:
              "Only the Marketing Director can change a Manager's profit share.",
          },
          {
            status: 403,
          }
        );
      }

      updateData.profitSharingPercentage =
        managerProfitShare;
    }

    if (
      targetMember.role ===
      "m_executive"
    ) {
      updateData.profitSharingPercentage =
        0;
    }

    /* ---------------------------------------------------------------------
       EXECUTIVE REASSIGNMENT
       
       parentId is source of truth.
       mmid is updated only for compatibility.
    --------------------------------------------------------------------- */

    if (
      targetMember.role ===
        "m_executive" &&
      callerRole ===
        "mdirector" &&
      managerId !==
        undefined
    ) {
      if (
        cleanManagerId
      ) {
        const [
          selectedManager,
        ] = await db
          .select()
          .from(marketers)
          .where(
            and(
              eq(
                marketers.id,
                cleanManagerId
              ),
              eq(
                marketers.role,
                "m_manager"
              )
            )
          )
          .limit(1);

        if (!selectedManager) {
          return NextResponse.json(
            {
              error:
                "Selected Manager was not found.",
            },
            {
              status: 404,
            }
          );
        }

        /*
         * Selected MM must belong directly
         * to this MD.
         */
        if (
          selectedManager.parentId !==
          caller.id
        ) {
          return NextResponse.json(
            {
              error:
                "You can only assign Executives to Managers from your own MD team.",
            },
            {
              status: 403,
            }
          );
        }

        updateData.parentId =
          selectedManager.id;

        /*
         * Legacy compatibility.
         */
        updateData.mmid =
          selectedManager.id;
      } else {
        /*
         * Move ME directly under MD.
         */
        updateData.parentId =
          caller.id;

        updateData.mmid =
          null;
      }
    }

    /*
     * MM editing own ME.
     *
     * Parent cannot be changed.
     */
    if (
      targetMember.role ===
        "m_executive" &&
      callerRole ===
        "m_manager"
    ) {
      updateData.parentId =
        caller.id;

      updateData.mmid =
        caller.id;
    }

    /* ---------------------------------------------------------------------
       PASSWORD
    --------------------------------------------------------------------- */

    let newPasswordHash =
      null;

    if (
      password &&
      String(password).trim()
    ) {
      if (
        targetMember.role !==
        "m_manager"
      ) {
        return NextResponse.json(
          {
            error:
              "Marketing Executives do not have portal passwords.",
          },
          {
            status: 400,
          }
        );
      }

      if (
        String(password)
          .trim()
          .length < 8
      ) {
        return NextResponse.json(
          {
            error:
              "Password must be at least 8 characters.",
          },
          {
            status: 400,
          }
        );
      }

      newPasswordHash =
        await bcrypt.hash(
          String(password).trim(),
          10
        );

      updateData.passwordHash =
        newPasswordHash;
    }

    /* ---------------------------------------------------------------------
       DATABASE UPDATE
    --------------------------------------------------------------------- */

    const updatedMember =
      await db.transaction(
        async (tx) => {
          const [
            updated,
          ] = await tx
            .update(marketers)
            .set(updateData)
            .where(
              eq(
                marketers.id,
                targetId
              )
            )
            .returning();

          if (!updated) {
            throw new Error(
              "Failed to update team member."
            );
          }

          /*
           * Synchronize MM's linked login account.
           */
          if (
            updated.userId
          ) {
            const userUpdate = {
              name:
                cleanName,

              email:
                cleanEmail,

              updatedAt:
                new Date(),
            };

            if (
              newPasswordHash
            ) {
              userUpdate.passwordHash =
                newPasswordHash;
            }

            await tx
              .update(users)
              .set(userUpdate)
              .where(
                eq(
                  users.id,
                  updated.userId
                )
              );
          }

          return updated;
        }
      );

    return NextResponse.json(
      {
        success: true,

        message:
          "Team member updated successfully.",

        member:
          sanitizeMarketer(
            updatedMember
          ),
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PUT TEAM ERROR:",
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

    if (
      error?.code ===
      "23505"
    ) {
      return NextResponse.json(
        {
          error:
            "A record with the provided email or marketing code already exists.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Server error",
      },
      {
        status: 500,
      }
    );
  }
}