// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { businesses, reviewSignals, subscriptions, locations } from "@/db/schema";
// import { eq, desc, sql } from "drizzle-orm";
// import { auth } from "@/auth";

// export const dynamic = "force-dynamic";

// const num = (value) => Number(value ?? 0) || 0;

// export async function GET() {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const [business] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);

//     if (!business) {
//       return NextResponse.json({ error: "Business not found" }, { status: 404 });
//     }

//     const [userSub] = await db
//       .select()
//       .from(subscriptions)
//       .where(eq(subscriptions.userId, session.user.id))
//       .limit(1);

//     const businessLocations = await db
//       .select()
//       .from(locations)
//       .where(eq(locations.businessId, business.id));

//     // ── Core aggregations ──────────────────────────────────────────────────
//     const statsQuery = await db.execute(sql`
//       SELECT
//         COUNT(CASE WHEN action_type ILIKE '%scan%' OR action_type ILIKE '%view%' THEN 1 END) AS total_scans,
//         COUNT(CASE WHEN action_type IN ('REVIEW_SUBMIT','RATING','REDIRECT','google_review') THEN 1 END) AS total_reviews,
//         COUNT(CASE WHEN status = 'pending' THEN 1 END) AS pending_replies,
//         COUNT(CASE WHEN status = 'replied' THEN 1 END) AS replied_count,
//         COUNT(CASE WHEN status = 'sent_to_google' THEN 1 END) AS google_count,
//         AVG(NULLIF(star_rating, 0)) AS avg_rating
//       FROM review_signals
//       WHERE business_id = ${business.id}
//     `);

//     const row = statsQuery.rows?.[0] || {};
//     let totalScans = num(row.total_scans);
//     const totalReviews = num(row.total_reviews);
//     // You cannot have fewer scans than reviews — self-heal missed scan logs.
//     if (totalScans < totalReviews) totalScans = totalReviews;
//     const avgRating = Number(row.avg_rating || 0).toFixed(1);
//     const conversionRate = totalScans > 0 ? Math.round((totalReviews / totalScans) * 100) : 0;

//     const customerCountQuery = await db.execute(sql`
//       SELECT COUNT(*) AS count FROM customers WHERE business_id = ${business.id}
//     `);
//     const customerCount = num(customerCountQuery.rows?.[0]?.count);

//     const shieldedQuery = await db.execute(sql`
//       SELECT
//         COUNT(pf.id) AS total,
//         COUNT(CASE WHEN pf.resolved = false THEN 1 END) AS unresolved
//       FROM private_feedback pf
//       JOIN business_locations bl ON pf.location_id = bl.id
//       WHERE bl.business_id = ${business.id}
//     `);
//     const shieldedCount = num(shieldedQuery.rows?.[0]?.total);
//     const unresolvedCount = num(shieldedQuery.rows?.[0]?.unresolved);

//     // ── 7-day traffic chart ────────────────────────────────────────────────
//     const graphRes = await db.execute(sql`
//       SELECT
//         TO_CHAR(created_at, 'YYYY-MM-DD') AS db_date,
//         COUNT(CASE WHEN action_type ILIKE '%scan%' OR action_type ILIKE '%view%' THEN 1 END) AS scans,
//         COUNT(CASE WHEN action_type IN ('REVIEW_SUBMIT','RATING','REDIRECT','google_review') THEN 1 END) AS redirects
//       FROM review_signals
//       WHERE business_id = ${business.id}
//         AND created_at >= CURRENT_DATE - INTERVAL '7 days'
//       GROUP BY db_date
//       ORDER BY db_date ASC
//     `);

//     const dateTemplate = [...Array(7)].map((_, i) => {
//       const d = new Date();
//       d.setDate(d.getDate() - i);
//       return d.toISOString().split("T")[0];
//     }).reverse();

//     const chartData = dateTemplate.map((tempDate) => {
//       const dbRow = (graphRes.rows || []).find((r) => r.db_date === tempDate);
//       let dayScans = num(dbRow?.scans);
//       const dayReviews = num(dbRow?.redirects);
//       if (dayScans < dayReviews) dayScans = dayReviews;
//       return {
//         name: new Date(tempDate).toLocaleDateString("en-US", { weekday: "short" }),
//         date: tempDate,
//         scans: dayScans,
//         redirects: dayReviews,
//       };
//     });

//     // ── Rating distribution ────────────────────────────────────────────────
//     const ratingRes = await db.execute(sql`
//       SELECT star_rating AS rating, COUNT(*) AS count
//       FROM review_signals
//       WHERE business_id = ${business.id} AND star_rating IS NOT NULL AND star_rating > 0
//       GROUP BY star_rating ORDER BY star_rating DESC
//     `);
//     const ratingMap = {};
//     (ratingRes.rows || []).forEach((r) => { ratingMap[num(r.rating)] = num(r.count); });
//     const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => ({
//       stars,
//       count: ratingMap[stars] || 0,
//     }));
//     const totalRated = ratingDistribution.reduce((sum, r) => sum + r.count, 0);

//     // ── Keyword performance (the core SaaS feature) ────────────────────────
//     const keywordRes = await db.execute(sql`
//       SELECT keyword_used AS keyword, COUNT(*) AS count
//       FROM review_signals
//       WHERE business_id = ${business.id} AND keyword_used IS NOT NULL
//       GROUP BY keyword_used ORDER BY count DESC LIMIT 6
//     `);
//     const keywordUsage = (keywordRes.rows || []).map((r) => ({
//       keyword: String(r.keyword || ""),
//       count: num(r.count),
//     }));

//     // ── QR placement performance ───────────────────────────────────────────
//     const sourceRes = await db.execute(sql`
//       SELECT
//         source_tag AS tag,
//         COUNT(CASE WHEN action_type ILIKE '%scan%' THEN 1 END) AS scans,
//         COUNT(CASE WHEN action_type IN ('REVIEW_SUBMIT','google_review') THEN 1 END) AS reviews
//       FROM review_signals
//       WHERE business_id = ${business.id} AND source_tag IS NOT NULL
//       GROUP BY source_tag ORDER BY scans DESC LIMIT 6
//     `);
//     const sourcePerformance = (sourceRes.rows || []).map((r) => ({
//       tag: String(r.tag || ""),
//       scans: num(r.scans),
//       reviews: num(r.reviews),
//     }));

//     // ── Live activity ──────────────────────────────────────────────────────
//     const recentActivity = await db
//       .select()
//       .from(reviewSignals)
//       .where(eq(reviewSignals.businessId, business.id))
//       .orderBy(desc(reviewSignals.createdAt))
//       .limit(12);

//     const automationMode = business.automationMode || (business.fullAutopilot ? "autopilot" : "assisted");
    
//     // Parse keywords directly from database string
//     const keywords = business.autoKeywords
//       ? String(business.autoKeywords)
//           .split(",")
//           .map((k) => k.trim())
//           .filter(Boolean)
//       : [];

//     // Automation health score
//     let health = 35;
//     if (automationMode === "assisted") health += 12;
//     if (automationMode === "autopilot") health += 20;
//     if (business.usePersonalization !== false) health += 10;
//     if (business.enableSmartReminders !== false) health += 10;
//     if (business.enableDrySpellProtection !== false) health += 8;
//     if (business.enableFestivalGreetings !== false) health += 5;
//     if (keywords.length > 0) health += 5;
//     if (unresolvedCount === 0) health += 5;
//     health = Math.min(health, 100);

//     return NextResponse.json({
//       business: {
//         id: business.id,
//         businessName: business.businessName || business.name || "Your Business",
//         slug: business.slug || "card",
//         brandColor: business.brandColor || "#3956BC",
//         city: business.city || "",
//         category: business.category || "",
//         automationMode,
//         aiLanguage: business.aiLanguage || "English",
//         keywords,
//         plan: userSub?.planType || "Basic",
//         currentPeriodStart: userSub?.currentPeriodStart?.toISOString?.() || null,
//         currentPeriodEnd: userSub?.currentPeriodEnd?.toISOString?.() || null,
//         subscriptionStatus: userSub?.status || "inactive",
//       },
//       locations: businessLocations.map((l) => ({ id: l.id, name: l.name, linked: Boolean(l.googleReviewLink) })),
//       stats: {
//         totalScans,
//         totalReviews,
//         conversionRate,
//         avgRating,
//         customerCount,
//         shieldedCount,
//         unresolvedCount,
//         pendingReplies: num(row.pending_replies),
//         repliedCount: num(row.replied_count),
//         googleCount: num(row.google_count),
//         health,
//         totalRated,
//       },
//       chartData,
//       ratingDistribution,
//       keywordUsage,
//       sourcePerformance,
//       recentActivity: recentActivity.map((s) => ({
//         id: s.id,
//         actionType: s.actionType,
//         starRating: s.starRating,
//         customerName: s.customerName,
//         sourceTag: s.sourceTag,
//         keywordUsed: s.keywordUsed,
//         status: s.status,
//         createdAt: s.createdAt?.toISOString?.() || null,
//       })),
//     });
//   } catch (error) {
//     console.error("[/api/dashboard/metrics] failed:", error);
//     return NextResponse.json({ error: "Failed to fetch metrics" }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  businesses,
  reviewSignals,
  subscriptions,
  locations,
} from "@/db/schema";
import {
  eq,
  desc,
  sql,
} from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   HELPERS
========================================================= */

const num = (value) =>
  Number(value ?? 0) || 0;

/**
 * Indian-friendly compact number format.
 *
 * 999       -> 999
 * 1000      -> 1k
 * 1200      -> 1.2k
 * 10000     -> 10k
 * 100000    -> 1L
 * 125000    -> 1.25L
 * 1000000   -> 10L
 * 10000000  -> 1Cr
 * 12000000  -> 1.2Cr
 */
const formatCompact = (value) => {
  const n = Number(value ?? 0) || 0;

  if (n < 1000) {
    return String(n);
  }

  if (n < 100000) {
    const compactValue = n / 1000;
    return `${Number(compactValue.toFixed(1))}k`;
  }

  if (n < 10000000) {
    const compactValue = n / 100000;
    return `${Number(compactValue.toFixed(2))}L`;
  }

  const compactValue = n / 10000000;
  return `${Number(compactValue.toFixed(2))}Cr`;
};

/**
 * Validate that the selected location belongs
 * to the currently authenticated business.
 */
async function getSelectedLocation(
  businessId,
  locationId
) {
  if (!locationId) {
    return null;
  }

  const [location] = await db
    .select()
    .from(locations)
    .where(
      sql`
        ${locations.id} = ${locationId}
        AND ${locations.businessId} = ${businessId}
      `
    )
    .limit(1);

  return location || null;
}

/* =========================================================
   GET METRICS
========================================================= */

export async function GET(request) {
  try {
    // ======================================================
    // 1. AUTHENTICATION
    // ======================================================

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // ======================================================
    // 2. QUERY PARAMS
    // ======================================================

    const { searchParams } =
      new URL(request.url);

    const locationId =
      searchParams.get("locationId")?.trim() ||
      null;

    // ======================================================
    // 3. GET BUSINESS
    // ======================================================

    const [business] = await db
      .select()
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          session.user.id
        )
      )
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error: "Business not found",
        },
        {
          status: 404,
        }
      );
    }

    // ======================================================
    // 4. VALIDATE SELECTED LOCATION
    // ======================================================

    const selectedLocation =
      await getSelectedLocation(
        business.id,
        locationId
      );

    if (
      locationId &&
      !selectedLocation
    ) {
      return NextResponse.json(
        {
          error:
            "Selected location does not belong to this business.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // 5. GET ALL BUSINESS LOCATIONS
    // ======================================================

    const businessLocations =
      await db
        .select()
        .from(locations)
        .where(
          eq(
            locations.businessId,
            business.id
          )
        );

    // ======================================================
    // 6. LOCATION FILTER
    // ======================================================
    //
    // review_signals.location_id is currently TEXT,
    // while business_locations.id is UUID.
    //
    // We therefore compare the stored text UUID
    // with the selected location id.
    //
    const reviewLocationFilter =
      locationId
        ? sql`AND location_id = ${locationId}`
        : sql``;

    // ======================================================
    // 7. GET SUBSCRIPTION
    // ======================================================

    const [userSub] = await db
      .select()
      .from(subscriptions)
      .where(
        eq(
          subscriptions.userId,
          session.user.id
        )
      )
      .limit(1);

    // ======================================================
    // 8. CORE METRICS
    // ======================================================

    const statsQuery =
      await db.execute(sql`
        SELECT

          COUNT(
            CASE
              WHEN action_type ILIKE '%scan%'
                OR action_type ILIKE '%view%'
              THEN 1
            END
          ) AS total_scans,

          COUNT(
            CASE
              WHEN action_type IN (
                'REVIEW_SUBMIT',
                'google_review'
              )
              THEN 1
            END
          ) AS total_reviews,

          COUNT(
            CASE
              WHEN status = 'pending'
              THEN 1
            END
          ) AS pending_replies,

          COUNT(
            CASE
              WHEN status = 'replied'
              THEN 1
            END
          ) AS replied_count,

          COUNT(
            CASE
              WHEN status = 'sent_to_google'
              THEN 1
            END
          ) AS google_count,

          AVG(
            NULLIF(star_rating, 0)
          ) AS avg_rating

        FROM review_signals

        WHERE business_id = ${business.id}

        ${reviewLocationFilter}
      `);

    const row =
      statsQuery.rows?.[0] || {};

    let totalScans =
      num(row.total_scans);

    const totalReviews =
      num(row.total_reviews);

    // Prevent impossible conversion values.
    if (totalScans < totalReviews) {
      totalScans = totalReviews;
    }

    const avgRating =
      Number(
        row.avg_rating || 0
      ).toFixed(1);

    const conversionRate =
      totalScans > 0
        ? Math.round(
            (totalReviews /
              totalScans) *
              100
          )
        : 0;

    // ======================================================
    // 9. CUSTOMER / AUDIENCE COUNT
    // ======================================================

    // customers currently belongs to business,
    // not individual location.
    const customerCountQuery =
      await db.execute(sql`
        SELECT COUNT(*) AS count
        FROM customers
        WHERE business_id = ${business.id}
      `);

    const customerCount =
      num(
        customerCountQuery
          .rows?.[0]?.count
      );

    // ======================================================
    // 10. SHIELDED FEEDBACK
    // ======================================================

    const shieldedQuery =
      await db.execute(sql`
        SELECT

          COUNT(pf.id) AS total,

          COUNT(
            CASE
              WHEN pf.resolved = false
              THEN 1
            END
          ) AS unresolved

        FROM private_feedback pf

        JOIN business_locations bl
          ON pf.location_id = bl.id

        WHERE bl.business_id = ${business.id}

        ${
          locationId
            ? sql`
                AND pf.location_id =
                  ${locationId}
              `
            : sql``
        }
      `);

    const shieldedCount =
      num(
        shieldedQuery.rows?.[0]
          ?.total
      );

    const unresolvedCount =
      num(
        shieldedQuery.rows?.[0]
          ?.unresolved
      );

    // ======================================================
    // 11. 30-DAY PERFORMANCE CHART
    // ======================================================

    const chartDays = 30;

    const graphRes =
      await db.execute(sql`
        SELECT

          TO_CHAR(
            created_at,
            'YYYY-MM-DD'
          ) AS db_date,

          COUNT(
            CASE
              WHEN action_type ILIKE '%scan%'
                OR action_type ILIKE '%view%'
              THEN 1
            END
          ) AS scans,

          COUNT(
            CASE
              WHEN action_type IN (
                'REVIEW_SUBMIT',
                'google_review'
              )
              THEN 1
            END
          ) AS reviews,

          COUNT(
            CASE
              WHEN star_rating IS NOT NULL
                AND star_rating > 0
              THEN 1
            END
          ) AS ratings

        FROM review_signals

        WHERE business_id = ${business.id}

          AND created_at >=
            CURRENT_DATE -
            INTERVAL '30 days'

          ${reviewLocationFilter}

        GROUP BY db_date

        ORDER BY db_date ASC
      `);

    const dateTemplate =
      [...Array(chartDays)].map(
        (_, index) => {
          const date = new Date();

          date.setDate(
            date.getDate() -
              (chartDays - 1 - index)
          );

          return date
            .toISOString()
            .split("T")[0];
        }
      );

    const chartData =
      dateTemplate.map(
        (dateString) => {
          const databaseRow =
            (
              graphRes.rows || []
            ).find(
              (row) =>
                row.db_date ===
                dateString
            );

          return {
            name: new Date(
              `${dateString}T00:00:00`
            ).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
              }
            ),

            date: dateString,

            scans: num(
              databaseRow?.scans
            ),

            reviews: num(
              databaseRow?.reviews
            ),

            ratings: num(
              databaseRow?.ratings
            ),
          };
        }
      );

    // ======================================================
    // 12. RATING DISTRIBUTION
    // ======================================================

    const ratingRes =
      await db.execute(sql`
        SELECT

          star_rating AS rating,

          COUNT(*) AS count

        FROM review_signals

        WHERE business_id =
          ${business.id}

          AND star_rating IS NOT NULL

          AND star_rating > 0

          ${reviewLocationFilter}

        GROUP BY star_rating

        ORDER BY star_rating DESC
      `);

    const ratingMap = {};

    (
      ratingRes.rows || []
    ).forEach((r) => {
      ratingMap[
        num(r.rating)
      ] = num(r.count);
    });

    const ratingDistribution =
      [5, 4, 3, 2, 1].map(
        (stars) => ({
          stars,

          count:
            ratingMap[
              stars
            ] || 0,
        })
      );

    const totalRated =
      ratingDistribution.reduce(
        (sum, rating) =>
          sum + rating.count,
        0
      );

    // ======================================================
    // 13. KEYWORD PERFORMANCE
    // ======================================================

    const keywordRes =
      await db.execute(sql`
        SELECT

          keyword_used AS keyword,

          COUNT(*) AS count

        FROM review_signals

        WHERE business_id =
          ${business.id}

          AND keyword_used IS NOT NULL

          ${reviewLocationFilter}

        GROUP BY keyword_used

        ORDER BY count DESC

        LIMIT 6
      `);

    const keywordUsage =
      (
        keywordRes.rows || []
      ).map((r) => ({
        keyword:
          String(
            r.keyword || ""
          ),

        count:
          num(r.count),
      }));

    // ======================================================
    // 14. SOURCE / QR PERFORMANCE
    // ======================================================

    const sourceRes =
      await db.execute(sql`
        SELECT

          source_tag AS tag,

          COUNT(
            CASE
              WHEN action_type ILIKE '%scan%'
              THEN 1
            END
          ) AS scans,

          COUNT(
            CASE
              WHEN action_type IN (
                'REVIEW_SUBMIT',
                'google_review'
              )
              THEN 1
            END
          ) AS reviews

        FROM review_signals

        WHERE business_id =
          ${business.id}

          AND source_tag IS NOT NULL

          ${reviewLocationFilter}

        GROUP BY source_tag

        ORDER BY scans DESC

        LIMIT 6
      `);

    const sourcePerformance =
      (
        sourceRes.rows || []
      ).map((r) => ({
        tag:
          String(
            r.tag || ""
          ),

        scans:
          num(r.scans),

        reviews:
          num(r.reviews),
      }));

    // ======================================================
    // 15. LIVE ACTIVITY
    // ======================================================

    const recentActivity =
      await db
        .select()
        .from(reviewSignals)
        .where(
          locationId
            ? sql`
                business_id =
                  ${business.id}

                AND location_id =
                  ${locationId}
              `
            : eq(
                reviewSignals.businessId,
                business.id
              )
        )
        .orderBy(
          desc(
            reviewSignals.createdAt
          )
        )
        .limit(30);

    // ======================================================
    // 16. BUSINESS KEYWORDS
    // ======================================================

    const keywords =
      business.autoKeywords
        ? String(
            business.autoKeywords
          )
            .split(",")
            .map((keyword) =>
              keyword.trim()
            )
            .filter(Boolean)
        : [];

    // ======================================================
    // 17. AUTOMATION MODE
    // ======================================================

    const automationMode =
      business.automationMode ||
      (business.fullAutopilot
        ? "autopilot"
        : "assisted");

    // ======================================================
    // 18. AUTOMATION HEALTH
    // ======================================================

    let health = 35;

    if (
      automationMode ===
      "assisted"
    ) {
      health += 12;
    }

    if (
      automationMode ===
      "autopilot"
    ) {
      health += 20;
    }

    if (
      business.usePersonalization !==
      false
    ) {
      health += 10;
    }

    if (
      business.enableSmartReminders !==
      false
    ) {
      health += 10;
    }

    if (
      business.enableDrySpellProtection !==
      false
    ) {
      health += 8;
    }

    if (
      business.enableFestivalGreetings !==
      false
    ) {
      health += 5;
    }

    if (
      keywords.length > 0
    ) {
      health += 5;
    }

    if (
      unresolvedCount === 0
    ) {
      health += 5;
    }

    health = Math.min(
      health,
      100
    );

    // ======================================================
    // 19. RESPONSE
    // ======================================================

    return NextResponse.json({
      business: {
        id: business.id,

        businessName:
          business.businessName ||
          business.name ||
          "Your Business",

        slug:
          business.slug ||
          "card",

        brandColor:
          business.brandColor ||
          "#3956BC",

        city:
          business.city ||
          "",

        category:
          business.category ||
          "",

        automationMode,

        aiLanguage:
          business.aiLanguage ||
          "English",

        keywords,

        plan:
          userSub?.planType ||
          "Basic",

        currentPeriodStart:
          userSub?.currentPeriodStart
            ?.toISOString?.() ||
          null,

        currentPeriodEnd:
          userSub?.currentPeriodEnd
            ?.toISOString?.() ||
          null,

        subscriptionStatus:
          userSub?.status ||
          "inactive",
      },

      // ====================================================
      // LOCATIONS
      // ====================================================

      locations:
        businessLocations.map(
          (location) => ({
            id: location.id,

            name: location.name,

            linked:
              Boolean(
                location.googleReviewLink
              ),
          })
        ),

      selectedLocationId:
        selectedLocation?.id ||
        null,

      // ====================================================
      // STATS
      // ====================================================

      stats: {
        totalScans,

        totalReviews,

        conversionRate,

        avgRating,

        customerCount,

        shieldedCount,

        unresolvedCount,

        pendingReplies:
          num(
            row.pending_replies
          ),

        repliedCount:
          num(
            row.replied_count
          ),

        googleCount:
          num(
            row.google_count
          ),

        health,

        totalRated,

        // Compact values for UI
        display: {
          totalScans:
            formatCompact(
              totalScans
            ),

          totalReviews:
            formatCompact(
              totalReviews
            ),

          customerCount:
            formatCompact(
              customerCount
            ),

          shieldedCount:
            formatCompact(
              shieldedCount
            ),

          unresolvedCount:
            formatCompact(
              unresolvedCount
            ),

          pendingReplies:
            formatCompact(
              num(
                row.pending_replies
              )
            ),

          repliedCount:
            formatCompact(
              num(
                row.replied_count
              )
            ),

          googleCount:
            formatCompact(
              num(
                row.google_count
              )
            ),
        },
      },

      // ====================================================
      // CHART
      // ====================================================

      chartData,

      // ====================================================
      // OTHER DATA
      // ====================================================

      ratingDistribution,

      keywordUsage,

      sourcePerformance,

      recentActivity:
        recentActivity.map(
          (signal) => ({
            id: signal.id,

            actionType:
              signal.actionType,

            starRating:
              signal.starRating,

            customerName:
              signal.customerName,

            sourceTag:
              signal.sourceTag,

            keywordUsed:
              signal.keywordUsed,

            status:
              signal.status,

            createdAt:
              signal.createdAt
                ?.toISOString?.() ||
              null,
          })
        ),
    });
  } catch (error) {
    console.error(
      "[/api/dashboard/metrics] failed:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to fetch metrics",
      },
      {
        status: 500,
      }
    );
  }
}