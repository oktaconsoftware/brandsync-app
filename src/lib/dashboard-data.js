// import { db } from "@/db";
// import { businesses, locations, shieldedFeedback, reviewSignals } from "@/db/schema";
// import { fetchSignalViews } from "@/lib/review-signals";
// import { eq, desc, inArray, sql } from "drizzle-orm";

// function safeNumber(value, fallback = 0) {
//   const number = Number(value);
//   return Number.isFinite(number) ? number : fallback;
// }

// export async function getDashboardData(userId) {
//   if (!userId) throw new Error("User id is required");

//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, userId))
//     .limit(1);

//   if (!business) return null;

//   const businessLocations = (await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, business.id))) || [];

//   const signalViews = (await fetchSignalViews(business.id)) || [];
//   const locationIds = businessLocations.map((location) => location.id).filter(Boolean);
//   const privateItems = locationIds.length
//     ? (await db
//         .select()
//         .from(shieldedFeedback)
//         .where(inArray(shieldedFeedback.locationId, locationIds))
//         .orderBy(desc(shieldedFeedback.createdAt))) || []
//     : [];

//   const funnelRows = (await db
//     .select({
//       actionType: reviewSignals.actionType,
//       total: sql`count(*)::int`,
//       today: sql`count(*) filter (where created_at > now() - interval '1 day')::int`,
//     })
//     .from(reviewSignals)
//     .where(eq(reviewSignals.businessId, business.id))
//     .groupBy(reviewSignals.actionType)) || [];

//   // Never call Object.entries/fromEntries on a potentially null value.
//   const funnelMap = {};
//   for (const row of funnelRows) {
//     if (!row?.actionType) continue;
//     funnelMap[row.actionType] = {
//       total: safeNumber(row.total),
//       today: safeNumber(row.today),
//     };
//   }

//   const funnel = {
//     scans: funnelMap.SCAN || { total: 0, today: 0 },
//     submitted: funnelMap.REVIEW_SUBMIT || { total: 0, today: 0 },
//     shielded: funnelMap.SHIELDED || { total: 0, today: 0 },
//   };

//   const publicReviews = signalViews.filter((review) => review?.actionType === "google_review");
//   const ratedReviews = signalViews.filter((review) => safeNumber(review?.rating) > 0 && review?.status !== "event");
//   const repliedReviews = publicReviews.filter((review) => review?.status === "replied");

//   const sourceCounts = {};
//   for (const review of signalViews) {
//     if (!review?.sourceTag) continue;
//     sourceCounts[review.sourceTag] = safeNumber(sourceCounts[review.sourceTag]) + 1;
//   }

//   // Find the leading source without Object.entries(), so null-prototype or
//   // unexpected source maps cannot crash the endpoint.
//   let topSource = null;
//   let topSourceCount = -1;
//   for (const source of Object.keys(sourceCounts || {})) {
//     const count = safeNumber(sourceCounts[source]);
//     if (count > topSourceCount) {
//       topSource = source;
//       topSourceCount = count;
//     }
//   }

//   const averageRating = ratedReviews.length
//     ? (ratedReviews.reduce((sum, review) => sum + safeNumber(review.rating), 0) / ratedReviews.length).toFixed(1)
//     : "—";
//   const responseRate = publicReviews.length
//     ? Math.round((repliedReviews.length / publicReviews.length) * 100)
//     : 100;
//   const conversion = funnel.scans.total
//     ? Math.round((funnel.submitted.total / funnel.scans.total) * 100)
//     : 0;

//   return {
//     business: {
//       id: business.id,
//       businessName: business.businessName || business.name || "Our Business",
//       autoKeywords: business.autoKeywords || "",
//       brandColor: business.brandColor || "#3956BC",
//       standTagline: business.standTagline || "Scan to Review",
//       automationMode: business.automationMode || (business.fullAutopilot ? "autopilot" : "assisted"),
//       autoReplyMinRating: business.autoReplyMinRating ?? 3,
//       aiLanguage: business.aiLanguage || "English",
//       revisitDays: business.revisitDays ?? 30,
//       cooldownPeriod: business.cooldownPeriod ?? 30,
//       enableSmartReminders: business.enableSmartReminders !== false,
//       enableFestivalGreetings: business.enableFestivalGreetings !== false,
//       enableDrySpellProtection: business.enableDrySpellProtection !== false,
//       usePersonalization: business.usePersonalization !== false,
//     },
//     locations: businessLocations.map((location) => ({
//       ...location,
//       createdAt: location.createdAt?.toISOString?.() || location.createdAt || null,
//     })),
//     reviews: signalViews,
//     feedback: privateItems.map((item) => ({
//       ...item,
//       locationId: String(item.locationId || ""),
//       createdAt: item.createdAt?.toISOString?.() || item.createdAt || null,
//     })),
//     funnel,
//     insights: {
//       averageRating,
//       responseRate,
//       conversion,
//       unresolved: privateItems.filter((item) => !item?.resolved).length,
//       topSource,
//     },
//   };
// }


import { db } from "@/db";
import {
  businesses,
  shieldedFeedback,
  reviewSignals,
} from "@/db/schema";
import { fetchSignalViews } from "@/lib/review-signals";
import { eq, desc, sql } from "drizzle-orm";

/* =========================================================
   HELPERS
========================================================= */

function safeNumber(
  value,
  fallback = 0
) {
  const number =
    Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

/* =========================================================
   DASHBOARD DATA
========================================================= */

export async function getDashboardData(
  userId
) {
  if (!userId) {
    throw new Error(
      "User id is required"
    );
  }

  /* =======================================================
     BUSINESS
  ======================================================= */

  const [business] =
    await db
      .select()
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          userId
        )
      )
      .limit(1);

  if (!business) {
    return null;
  }

  /* =======================================================
     SIGNAL VIEWS
  ======================================================= */

  const signalViews =
    (await fetchSignalViews(
      business.id
    )) || [];

  /* =======================================================
     PRIVATE / SHIELDED FEEDBACK
     
     Multi-location has been removed.
     Feedback is now business-level.
  ======================================================= */

const privateItems =
  (await db
    .select()
    .from(shieldedFeedback)
    .where(
      eq(
        shieldedFeedback.businessId,
        business.id
      )
    )
    .orderBy(
      desc(
        shieldedFeedback.createdAt
      )
    )) || [];

  /* =======================================================
     FUNNEL
  ======================================================= */

  const funnelRows =
    (await db
      .select({
        actionType:
          reviewSignals.actionType,

        total:
          sql`count(*)::int`,

        today:
          sql`
            count(*)
            filter (
              where created_at >
                now() - interval '1 day'
            )::int
          `,
      })
      .from(
        reviewSignals
      )
      .where(
        eq(
          reviewSignals.businessId,
          business.id
        )
      )
      .groupBy(
        reviewSignals.actionType
      )) || [];

  const funnelMap = {};

  for (
    const row of funnelRows
  ) {
    if (
      !row?.actionType
    ) {
      continue;
    }

    funnelMap[
      row.actionType
    ] = {
      total:
        safeNumber(
          row.total
        ),

      today:
        safeNumber(
          row.today
        ),
    };
  }

  const funnel = {
    scans:
      funnelMap.SCAN || {
        total: 0,
        today: 0,
      },

    submitted:
      funnelMap.REVIEW_SUBMIT || {
        total: 0,
        today: 0,
      },

    shielded:
      funnelMap.SHIELDED || {
        total: 0,
        today: 0,
      },
  };

  /* =======================================================
     REVIEW ANALYTICS
  ======================================================= */

  const publicReviews =
    signalViews.filter(
      (review) =>
        review?.actionType ===
        "google_review"
    );

  const ratedReviews =
    signalViews.filter(
      (review) =>
        safeNumber(
          review?.rating
        ) > 0 &&
        review?.status !==
          "event"
    );

  const repliedReviews =
    publicReviews.filter(
      (review) =>
        review?.status ===
        "replied"
    );

  /* =======================================================
     SOURCE COUNTS
  ======================================================= */

  const sourceCounts = {};

  for (
    const review of signalViews
  ) {
    if (
      !review?.sourceTag
    ) {
      continue;
    }

    sourceCounts[
      review.sourceTag
    ] =
      safeNumber(
        sourceCounts[
          review.sourceTag
        ]
      ) + 1;
  }

  let topSource =
    null;

  let topSourceCount =
    -1;

  for (
    const source of Object.keys(
      sourceCounts || {}
    )
  ) {
    const count =
      safeNumber(
        sourceCounts[source]
      );

    if (
      count >
      topSourceCount
    ) {
      topSource =
        source;

      topSourceCount =
        count;
    }
  }

  /* =======================================================
     SUMMARY METRICS
  ======================================================= */

  const averageRating =
    ratedReviews.length
      ? (
          ratedReviews.reduce(
            (
              sum,
              review
            ) =>
              sum +
              safeNumber(
                review.rating
              ),
            0
          ) /
          ratedReviews.length
        ).toFixed(1)
      : "—";

  const responseRate =
    publicReviews.length
      ? Math.round(
          (
            repliedReviews.length /
            publicReviews.length
          ) * 100
        )
      : 100;

  const conversion =
    funnel.scans.total
      ? Math.round(
          (
            funnel.submitted
              .total /
            funnel.scans
              .total
          ) * 100
        )
      : 0;

  const unresolved =
    privateItems.filter(
      (item) =>
        !item?.resolved
    ).length;

  /* =======================================================
     RETURN
  ======================================================= */

  return {
    business: {
      id:
        business.id,

      businessName:
        business.businessName ||
        business.name ||
        "Our Business",

      autoKeywords:
        business.autoKeywords ||
        "",

      brandColor:
        business.brandColor ||
        "#3956BC",

      standTagline:
        business.standTagline ||
        "Scan to Review",

      automationMode:
        business.automationMode ||
        (
          business.fullAutopilot
            ? "autopilot"
            : "assisted"
        ),

      autoReplyMinRating:
        business.autoReplyMinRating ??
        3,

      aiLanguage:
        business.aiLanguage ||
        "English",

      revisitDays:
        business.revisitDays ??
        30,

      cooldownPeriod:
        business.cooldownPeriod ??
        30,

      enableSmartReminders:
        business.enableSmartReminders !==
        false,

      enableFestivalGreetings:
        business.enableFestivalGreetings !==
        false,

      enableDrySpellProtection:
        business.enableDrySpellProtection !==
        false,

      usePersonalization:
        business.usePersonalization !==
        false,
    },

    /*
     * Multi-location has been removed.
     *
     * Keep this empty array only if older frontend
     * components still expect a "locations" property.
     */
    locations: [],

    /*
     * All reviews belong directly to the business.
     */
    reviews:
      signalViews,

    /*
     * Feedback is now business-level.
     *
     * No locationId is returned.
     */
    feedback:
      privateItems.map(
        (item) => ({
          ...item,

          businessId:
            business.id,

          createdAt:
            item.createdAt
              ?.toISOString?.() ||
            item.createdAt ||
            null,
        })
      ),

    funnel,

    insights: {
      averageRating,

      responseRate,

      conversion,

      unresolved,

      topSource,
    },
  };
}