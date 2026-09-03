

// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { plans } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export async function GET() {
//   try {
//     // Fetch the active plan (Assuming you have one row named 'Pro' or similar)
//     const activePlans = await db
//       .select()
//       .from(plans)
//       .where(eq(plans.isActive, true))
//       .limit(1);

//     if (activePlans.length === 0) {
//       // Fallback defaults if DB is empty
//       return NextResponse.json({
//         monthlyPrice: 499,
//         quarterlyPrice: 1422,
//         halfyearlyPrice: 2695,
//         yearlyPrice: 5090
//       });
//     }

//     const plan = activePlans[0];

//     return NextResponse.json({
//       monthlyPrice: plan.monthlyPrice,
//       quarterlyPrice: plan.quarterlyPrice,
//       halfyearlyPrice: plan.halfyearlyPrice,
//       yearlyPrice: plan.yearlyPrice
//     });

//   } catch (error) {
//     console.error("Plan Config API Error:", error);
//     return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 500 });
//   }
// }

// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { plans } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// export async function GET() {
//   try {
//     /* =====================================================
//        GET ACTIVE BRANDSYNC PLAN
//     ===================================================== */

//     const [plan] = await db
//       .select({
//         id: plans.id,
//         planName: plans.planName,

//         halfyearlyPrice:
//           plans.halfyearlyPrice,

//         yearlyPrice:
//           plans.yearlyPrice,

//         biennialPrice:
//           plans.biennialPrice,

//         triennialPrice:
//           plans.triennialPrice,

//         isActive:
//           plans.isActive,
//       })
//       .from(plans)
//       .where(
//         eq(
//           plans.isActive,
//           true
//         )
//       )
//       .limit(1);

//     /* =====================================================
//        DEFAULT PRICING

//        Base price = ₹499/month

//        6 Months = ₹499 × 6  = ₹2,994
//        1 Year   = ₹499 × 12 = ₹5,988
//        2 Years  = ₹499 × 24 = ₹11,976
//        3 Years  = ₹499 × 36 = ₹17,964

//        NO DEFAULT DISCOUNT
//     ===================================================== */

//     const defaultPrices = {
//       halfyearlyPrice: 2994,
//       yearlyPrice: 5988,
//       biennialPrice: 11976,
//       triennialPrice: 17964,
//     };

//     /* =====================================================
//        NO ACTIVE PLAN IN DATABASE
//     ===================================================== */

//     if (!plan) {
//       return NextResponse.json(
//         {
//           success: true,

//           planName: "BrandSync Smart Plan",

//           halfyearlyPrice:
//             defaultPrices.halfyearlyPrice,

//           yearlyPrice:
//             defaultPrices.yearlyPrice,

//           biennialPrice:
//             defaultPrices.biennialPrice,

//           triennialPrice:
//             defaultPrices.triennialPrice,

//           currency: "INR",

//           baseMonthlyPrice: 499,
//         },
//         {
//           status: 200,
//           headers: {
//             "Cache-Control":
//               "no-store, no-cache, must-revalidate",
//           },
//         }
//       );
//     }

//     /* =====================================================
//        VALIDATE DATABASE PRICES

//        If an individual DB value is invalid,
//        use the correct ₹499/month default for that
//        particular duration.
//     ===================================================== */

//     const halfyearlyPrice =
//       Number(plan.halfyearlyPrice);

//     const yearlyPrice =
//       Number(plan.yearlyPrice);

//     const biennialPrice =
//       Number(plan.biennialPrice);

//     const triennialPrice =
//       Number(plan.triennialPrice);

//     const finalHalfyearlyPrice =
//       Number.isFinite(
//         halfyearlyPrice
//       ) &&
//       halfyearlyPrice > 0
//         ? halfyearlyPrice
//         : defaultPrices.halfyearlyPrice;

//     const finalYearlyPrice =
//       Number.isFinite(
//         yearlyPrice
//       ) &&
//       yearlyPrice > 0
//         ? yearlyPrice
//         : defaultPrices.yearlyPrice;

//     const finalBiennialPrice =
//       Number.isFinite(
//         biennialPrice
//       ) &&
//       biennialPrice > 0
//         ? biennialPrice
//         : defaultPrices.biennialPrice;

//     const finalTriennialPrice =
//       Number.isFinite(
//         triennialPrice
//       ) &&
//       triennialPrice > 0
//         ? triennialPrice
//         : defaultPrices.triennialPrice;

//     /* =====================================================
//        RESPONSE
//     ===================================================== */

//     return NextResponse.json(
//       {
//         success: true,

//         planId: plan.id,

//         planName:
//           plan.planName ||
//           "BrandSync Smart Plan",

//         /*
//           6 MONTHS
//         */
//         halfyearlyPrice:
//           finalHalfyearlyPrice,

//         /*
//           1 YEAR
//         */
//         yearlyPrice:
//           finalYearlyPrice,

//         /*
//           2 YEARS
//         */
//         biennialPrice:
//           finalBiennialPrice,

//         /*
//           3 YEARS / CUSTOM PLAN
//         */
//         triennialPrice:
//           finalTriennialPrice,

//         currency: "INR",

//         /*
//           Reference price only.
//           Payment amount must still come from the
//           selected DB plan price.
//         */
//         baseMonthlyPrice: 499,
//       },
//       {
//         status: 200,

//         headers: {
//           "Cache-Control":
//             "no-store, no-cache, must-revalidate",
//         },
//       }
//     );
//   } catch (error) {
//     console.error(
//       "PLAN_CONFIG_API_ERROR:",
//       error
//     );

//     /*
//       Even if the database temporarily fails,
//       return the correct BrandSync default prices
//       so the pricing page does not display ₹0.
//     */

//     return NextResponse.json(
//       {
//         success: true,

//         planName:
//           "BrandSync Smart Plan",

//         halfyearlyPrice: 2994,

//         yearlyPrice: 5988,

//         biennialPrice: 11976,

//         triennialPrice: 17964,

//         currency: "INR",

//         baseMonthlyPrice: 499,

//         fallback: true,
//       },
//       {
//         status: 200,

//         headers: {
//           "Cache-Control":
//             "no-store, no-cache, must-revalidate",
//         },
//       }
//     );
//   }
// }


import { NextResponse } from "next/server";
import { db } from "@/db";
import { plans } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   GET /api/payment/config

   CUSTOMER PRICING SOURCE:
   ONLY the active record from the plans table.

   No hard-coded fallback pricing.
========================================================= */

export async function GET() {
  try {
    /* =====================================================
       1. GET ACTIVE PLAN FROM DATABASE
    ===================================================== */

    const [plan] = await db
      .select({
        id: plans.id,
        planName: plans.planName,

        halfyearlyPrice:
          plans.halfyearlyPrice,

        yearlyPrice:
          plans.yearlyPrice,

        biennialPrice:
          plans.biennialPrice,

        triennialPrice:
          plans.triennialPrice,

        isActive:
          plans.isActive,

        updatedAt:
          plans.updatedAt,
      })
      .from(plans)
      .where(
        eq(
          plans.isActive,
          true
        )
      )
      .limit(1);

    /* =====================================================
       2. NO ACTIVE PLAN
       
       Do NOT return fake/default prices.
    ===================================================== */

    if (!plan) {
      return NextResponse.json(
        {
          success: false,
          error:
            "No active BrandSync pricing plan is configured.",
        },
        {
          status: 404,
          headers: {
            "Cache-Control":
              "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    /* =====================================================
       3. CONVERT DATABASE VALUES TO NUMBERS
    ===================================================== */

    const halfyearlyPrice =
      Number(
        plan.halfyearlyPrice
      );

    const yearlyPrice =
      Number(
        plan.yearlyPrice
      );

    const biennialPrice =
      Number(
        plan.biennialPrice
      );

    const triennialPrice =
      Number(
        plan.triennialPrice
      );

    /* =====================================================
       4. VALIDATE DATABASE PRICES

       All four prices must exist and be > 0.

       We do NOT replace invalid values with defaults.
    ===================================================== */

    if (
      !Number.isFinite(
        halfyearlyPrice
      ) ||
      halfyearlyPrice <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid 6 Months price configured in the database.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control":
              "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    if (
      !Number.isFinite(
        yearlyPrice
      ) ||
      yearlyPrice <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid 1 Year price configured in the database.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control":
              "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    if (
      !Number.isFinite(
        biennialPrice
      ) ||
      biennialPrice <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid 2 Years price configured in the database.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control":
              "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    if (
      !Number.isFinite(
        triennialPrice
      ) ||
      triennialPrice <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid 3 Years price configured in the database.",
        },
        {
          status: 500,
          headers: {
            "Cache-Control":
              "no-store, no-cache, must-revalidate",
          },
        }
      );
    }

    /* =====================================================
       5. RESPONSE

       These values are directly from plans table.
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        planId:
          plan.id,

        planName:
          plan.planName ||
          "BrandSync Smart Plan",

        halfyearlyPrice:
          Math.round(
            halfyearlyPrice
          ),

        yearlyPrice:
          Math.round(
            yearlyPrice
          ),

        biennialPrice:
          Math.round(
            biennialPrice
          ),

        triennialPrice:
          Math.round(
            triennialPrice
          ),

        currency:
          "INR",

        updatedAt:
          plan.updatedAt,
      },
      {
        status: 200,

        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "=================================================="
    );

    console.error(
      "PLAN_CONFIG_API_ERROR"
    );

    console.error(
      "MESSAGE:",
      error?.message
    );

    console.error(
      "STACK:",
      error?.stack
    );

    console.error(
      "=================================================="
    );

    /* =====================================================
       DATABASE ERROR

       Never return fake pricing.

       The pricing page should know that the
       pricing configuration is unavailable.
    ===================================================== */

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to load current pricing from the database.",
      },
      {
        status: 500,

        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  }
}