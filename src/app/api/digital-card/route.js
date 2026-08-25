// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import {
//   businesses, locations, reviewSignals,
//   digitalCardSettings, digitalCardProducts, digitalCardServices, cardEnquiries,
// } from "@/db/schema";
// import { auth } from "@/auth";
// import { eq, desc, and, ne, sql, count } from "drizzle-orm";

// export const dynamic = "force-dynamic";

// /* ─── shared data loader (used by both GET and the public /p/[slug] page) ─── */
// export async function loadCardData(businessId) {
//   const [biz] = await db.select().from(businesses).where(eq(businesses.id, businessId)).limit(1);
//   if (!biz) return null;

//   const [settings] = await db
//     .select()
//     .from(digitalCardSettings)
//     .where(eq(digitalCardSettings.businessId, businessId))
//     .limit(1);

//   const products = await db
//     .select()
//     .from(digitalCardProducts)
//     .where(and(eq(digitalCardProducts.businessId, businessId), eq(digitalCardProducts.isActive, true)))
//     .orderBy(sql`${digitalCardProducts.sortOrder} ASC, ${digitalCardProducts.createdAt} ASC`);

//   const services = await db
//     .select()
//     .from(digitalCardServices)
//     .where(and(eq(digitalCardServices.businessId, businessId), eq(digitalCardServices.isActive, true)))
//     .orderBy(sql`${digitalCardServices.sortOrder} ASC, ${digitalCardServices.createdAt} ASC`);

//   const bizLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, businessId));

//   const publicReviews = await db
//     .select()
//     .from(reviewSignals)
//     .where(
//       and(
//         eq(reviewSignals.businessId, businessId),
//         ne(reviewSignals.status, "event"),
//         ne(reviewSignals.status, "pending"),
//         ne(reviewSignals.status, "shielded"),
//       )
//     )
//     .orderBy(desc(reviewSignals.createdAt))
//     .limit(12);

//   const ratedReviews = publicReviews.filter((r) => (r.starRating || 0) >= 4 && r.reviewText);

//   // Aggregate rating
//   const ratingRows = await db.execute(
//     sql`SELECT AVG(star_rating) AS avg, COUNT(*) AS total FROM review_signals WHERE business_id = ${businessId} AND star_rating IS NOT NULL AND star_rating > 0 AND status NOT IN ('shielded','event')`
//   );
//   const avgRating = Number(ratingRows.rows[0]?.avg || 0).toFixed(1);
//   const totalReviews = Number(ratingRows.rows[0]?.total || 0);

//   return {
//     business: {
//       id: biz.id,
//       slug: biz.slug || String(biz.id),
//       businessName: biz.businessName || biz.name || "Our Business",
//       ownerName: biz.ownerName || "",
//       description: biz.description || "",
//       logoUrl: biz.logoUrl || null,
//       category: biz.category || "",
//       businessType: biz.businessType || "Service Based",
//       city: biz.city || "",
//       state: biz.state || "",
//       shippingAddress: biz.shippingAddress || "",
//       whatsappNumber: biz.whatsappNumber || "",
//       businessPhone: biz.businessPhone || "",
//       emailAddress: biz.emailAddress || "",
//       instagramUrl: biz.instagramUrl || "",
//       facebookUrl: biz.facebookUrl || "",
//       websiteUrl: biz.websiteUrl || "",
//       googleMapsUrl: biz.googleMapsUrl || "",
//       googleReviewUrl: biz.googleReviewUrl || "",
//       openTime: biz.openTime || "10:00",
//       closeTime: biz.closeTime || "21:00",
//       brandColor: biz.brandColor || "#3956BC",
//       standTagline: biz.standTagline || "Scan to Review",
//     },
//     settings: settings || {
//       theme: "modern",
//       primaryColor: biz.brandColor || "#3956BC",
//       secondaryColor: "#0f172a",
//       accentColor: "#f59e0b",
//       textColor: "#0f172a",
//       bgColor: "#ffffff",
//       headingFont: "Poppins",
//       showReviews: true,
//       showProducts: true,
//       showServices: true,
//       showGallery: true,
//       showContact: true,
//       showHours: true,
//       showMap: true,
//       heroHeadline: biz.businessName || "",
//       heroSubline: biz.description || "",
//       heroBgUrl: null,
//       ctaLabel: "Get in Touch",
//     },
//     products,
//     services,
//     locations: bizLocations,
//     reviews: ratedReviews.map((r) => ({
//       id: r.id,
//       reviewerName: r.customerName || "Happy Customer",
//       rating: r.starRating || 5,
//       content: r.reviewText || "",
//       chips: r.selectedChips ? r.selectedChips.split(",").map((c) => c.trim()).filter(Boolean) : [],
//       createdAt: r.createdAt?.toISOString() || null,
//     })),
//     stats: { avgRating, totalReviews },
//   };
// }

// /* ─── GET — dashboard fetch ──────────────────────────────────────────────── */
// export async function GET() {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }
//     const [biz] = await db
//       .select({ id: businesses.id })
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);
//     if (!biz) return NextResponse.json({ error: "Business not found" }, { status: 404 });

//     const data = await loadCardData(biz.id);

//     // Also load enquiries for the dashboard
//     const enquiries = await db.select().from(cardEnquiries).where(eq(cardEnquiries.businessId, biz.id)).orderBy(desc(cardEnquiries.createdAt)).limit(20);
//     data.enquiries = enquiries.map((e) => ({ ...e, createdAt: e.createdAt?.toISOString() || null }));
//     data.cardUrl = `/p/${data.business.slug}`;

//     return NextResponse.json(data);
//   } catch (err) {
//     console.error("[GET /api/digital-card]", err);
//     return NextResponse.json({ error: "Failed to load" }, { status: 500 });
//   }
// }

// /* ─── POST — save settings / products / services ─────────────────────────── */
// export async function POST(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }
//     const [biz] = await db
//       .select({ id: businesses.id })
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);
//     if (!biz) return NextResponse.json({ error: "Business not found" }, { status: 404 });

//     const body = await req.json();

//     if (body.type === "SAVE_SETTINGS") {
//       const s = body.settings || {};
//       const existing = await db
//         .select({ id: digitalCardSettings.id })
//         .from(digitalCardSettings)
//         .where(eq(digitalCardSettings.businessId, biz.id))
//         .limit(1);

//       const row = {
//         theme: s.theme || "modern",
//         primaryColor: s.primaryColor || "#3956BC",
//         secondaryColor: s.secondaryColor || "#0f172a",
//         accentColor: s.accentColor || "#f59e0b",
//         textColor: s.textColor || "#0f172a",
//         bgColor: s.bgColor || "#ffffff",
//         headingFont: s.headingFont || "Poppins",
//         showReviews: s.showReviews !== false,
//         showProducts: s.showProducts !== false,
//         showServices: s.showServices !== false,
//         showGallery: s.showGallery !== false,
//         showContact: s.showContact !== false,
//         showHours: s.showHours !== false,
//         showMap: s.showMap !== false,
//         heroHeadline: s.heroHeadline || null,
//         heroSubline: s.heroSubline || null,
//         heroBgUrl: s.heroBgUrl || null,
//         ctaLabel: s.ctaLabel || "Get in Touch",
//         updatedAt: new Date(),
//       };

//       if (existing.length) {
//         await db.update(digitalCardSettings).set(row).where(eq(digitalCardSettings.businessId, biz.id));
//       } else {
//         await db.insert(digitalCardSettings).values({ businessId: biz.id, ...row });
//       }
//       return NextResponse.json({ ok: true });
//     }

//     /* ── Save business type (Service / Product / Both) ── */
//     if (body.type === "SAVE_BUSINESS") {
//       const bt = String(body.businessType || "").trim();
//       const allowed = ["Service Based", "Product Based", "Both"];
//       if (!allowed.includes(bt)) {
//         return NextResponse.json({ error: "Invalid business type" }, { status: 400 });
//       }
//       await db.update(businesses).set({ businessType: bt, updatedAt: new Date() }).where(eq(businesses.id, biz.id));
//       return NextResponse.json({ ok: true });
//     }

//     if (body.type === "UPSERT_PRODUCT") {
//       const p = body.product || {};
//       const row = {
//         businessId: biz.id,
//         name: String(p.name || "").trim(),
//         description: String(p.description || "").trim() || null,
//         price: Math.max(0, Number(p.price || 0)),
//         currency: p.currency || "INR",
//         imageUrl: p.imageUrl || null,
//         category: p.category || null,
//         badge: p.badge || null,
//         inStock: p.inStock !== false,
//         sortOrder: Number(p.sortOrder || 0),
//         isActive: p.isActive !== false,
//       };
//       if (!row.name) return NextResponse.json({ error: "Product name is required" }, { status: 400 });

//       if (p.id) {
//         await db.update(digitalCardProducts).set(row).where(and(eq(digitalCardProducts.id, p.id), eq(digitalCardProducts.businessId, biz.id)));
//       } else {
//         await db.insert(digitalCardProducts).values(row);
//       }
//       return NextResponse.json({ ok: true });
//     }

//     if (body.type === "DELETE_PRODUCT") {
//       await db.delete(digitalCardProducts).where(and(eq(digitalCardProducts.id, body.id), eq(digitalCardProducts.businessId, biz.id)));
//       return NextResponse.json({ ok: true });
//     }

//     if (body.type === "UPSERT_SERVICE") {
//       const s = body.service || {};
//       const row = {
//         businessId: biz.id,
//         name: String(s.name || "").trim(),
//         description: String(s.description || "").trim() || null,
//         price: s.price != null ? Math.max(0, Number(s.price)) : null,
//         priceLabel: s.priceLabel || "Starting from",
//         duration: s.duration || null,
//         imageUrl: s.imageUrl || null,
//         badge: s.badge || null,
//         sortOrder: Number(s.sortOrder || 0),
//         isActive: s.isActive !== false,
//       };
//       if (!row.name) return NextResponse.json({ error: "Service name is required" }, { status: 400 });

//       if (s.id) {
//         await db.update(digitalCardServices).set(row).where(and(eq(digitalCardServices.id, s.id), eq(digitalCardServices.businessId, biz.id)));
//       } else {
//         await db.insert(digitalCardServices).values(row);
//       }
//       return NextResponse.json({ ok: true });
//     }

//     if (body.type === "DELETE_SERVICE") {
//       await db.delete(digitalCardServices).where(and(eq(digitalCardServices.id, body.id), eq(digitalCardServices.businessId, biz.id)));
//       return NextResponse.json({ ok: true });
//     }

//     if (body.type === "MARK_ENQUIRY") {
//       await db.update(cardEnquiries).set({ status: body.status || "seen" }).where(and(eq(cardEnquiries.id, body.id), eq(cardEnquiries.businessId, biz.id)));
//       return NextResponse.json({ ok: true });
//     }

//     return NextResponse.json({ error: "Unknown type" }, { status: 400 });
//   } catch (err) {
//     console.error("[POST /api/digital-card]", err);
//     return NextResponse.json({ error: "Action failed" }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  businesses,
  reviewSignals,
  digitalCardSettings,
  digitalCardProducts,
  digitalCardServices,
  cardEnquiries,
} from "@/db/schema";
import { auth } from "@/auth";
import {
  eq,
  desc,
  and,
  ne,
  sql,
} from "drizzle-orm";

export const dynamic =
  "force-dynamic";

/* =========================================================
   SHARED DATA LOADER
   Used by dashboard and public /p/[slug] page
========================================================= */

export async function loadCardData(
  businessId
) {
  const [biz] =
    await db
      .select()
      .from(businesses)
      .where(
        eq(
          businesses.id,
          businessId
        )
      )
      .limit(1);

  if (!biz) {
    return null;
  }

  /* =======================================================
     SETTINGS
  ======================================================= */

  const [settings] =
    await db
      .select()
      .from(
        digitalCardSettings
      )
      .where(
        eq(
          digitalCardSettings.businessId,
          businessId
        )
      )
      .limit(1);

  /* =======================================================
     PRODUCTS
  ======================================================= */

  const products =
    await db
      .select()
      .from(
        digitalCardProducts
      )
      .where(
        and(
          eq(
            digitalCardProducts.businessId,
            businessId
          ),
          eq(
            digitalCardProducts.isActive,
            true
          )
        )
      )
      .orderBy(
        sql`${digitalCardProducts.sortOrder} ASC, ${digitalCardProducts.createdAt} ASC`
      );

  /* =======================================================
     SERVICES
  ======================================================= */

  const services =
    await db
      .select()
      .from(
        digitalCardServices
      )
      .where(
        and(
          eq(
            digitalCardServices.businessId,
            businessId
          ),
          eq(
            digitalCardServices.isActive,
            true
          )
        )
      )
      .orderBy(
        sql`${digitalCardServices.sortOrder} ASC, ${digitalCardServices.createdAt} ASC`
      );

  /* =======================================================
     REVIEWS
     
     Business-level only.
     NO locations table.
  ======================================================= */

  const publicReviews =
    await db
      .select()
      .from(reviewSignals)
      .where(
        and(
          eq(
            reviewSignals.businessId,
            businessId
          ),

          ne(
            reviewSignals.status,
            "event"
          ),

          ne(
            reviewSignals.status,
            "pending"
          ),

          ne(
            reviewSignals.status,
            "shielded"
          )
        )
      )
      .orderBy(
        desc(
          reviewSignals.createdAt
        )
      )
      .limit(12);

  /* =======================================================
     RATED REVIEWS
  ======================================================= */

  const ratedReviews =
    publicReviews.filter(
      (review) =>
        (
          review.starRating ||
          0
        ) >= 4 &&
        Boolean(
          review.reviewText
        )
    );

  /* =======================================================
     AGGREGATE RATING
  ======================================================= */

  const ratingRows =
    await db.execute(
      sql`
        SELECT
          AVG(star_rating) AS avg,
          COUNT(*) AS total
        FROM review_signals
        WHERE business_id = ${businessId}
          AND star_rating IS NOT NULL
          AND star_rating > 0
          AND status NOT IN (
            'shielded',
            'event'
          )
      `
    );

  const avgRating =
    Number(
      ratingRows.rows?.[0]
        ?.avg || 0
    ).toFixed(1);

  const totalReviews =
    Number(
      ratingRows.rows?.[0]
        ?.total || 0
    );

  /* =======================================================
     RETURN
  ======================================================= */

  return {
    business: {
      id:
        biz.id,

      slug:
        biz.slug ||
        String(biz.id),

      businessName:
        biz.businessName ||
        biz.name ||
        "Our Business",

      ownerName:
        biz.ownerName || "",

      description:
        biz.description || "",

      logoUrl:
        biz.logoUrl || null,

      category:
        biz.category || "",

      businessType:
        biz.businessType ||
        "Service Based",

      city:
        biz.city || "",

      state:
        biz.state || "",

      shippingAddress:
        biz.shippingAddress || "",

      /*
       * Your newer business schema uses businessPhone.
       * Keep whatsappNumber as a compatibility alias only.
       */
      whatsappNumber:
        biz.whatsappNumber ||
        biz.businessPhone ||
        "",

      businessPhone:
        biz.businessPhone || "",

      emailAddress:
        biz.emailAddress || "",

      instagramUrl:
        biz.instagramUrl || "",

      facebookUrl:
        biz.facebookUrl || "",

      websiteUrl:
        biz.websiteUrl || "",

      googleMapsUrl:
        biz.googleMapsUrl || "",

      googleReviewUrl:
        biz.googleReviewUrl || "",

      googlePlaceId:
        biz.googlePlaceId ||
        null,

      openTime:
        biz.openTime ||
        "10:00",

      closeTime:
        biz.closeTime ||
        "21:00",

      brandColor:
        biz.brandColor ||
        "#3956BC",

      standTagline:
        biz.standTagline ||
        "Scan to Review",
    },

    settings:
      settings || {
        theme: "modern",

        primaryColor:
          biz.brandColor ||
          "#3956BC",

        secondaryColor:
          "#0f172a",

        accentColor:
          "#f59e0b",

        textColor:
          "#0f172a",

        bgColor:
          "#ffffff",

        headingFont:
          "Poppins",

        showReviews:
          true,

        showProducts:
          true,

        showServices:
          true,

        showGallery:
          true,

        showContact:
          true,

        showHours:
          true,

        showMap:
          true,

        heroHeadline:
          biz.businessName ||
          "",

        heroSubline:
          biz.description ||
          "",

        heroBgUrl:
          null,

        ctaLabel:
          "Get in Touch",
      },

    products,

    services,

    /*
     * Multi-location removed.
     *
     * Keep an empty array temporarily so an older
     * frontend expecting "locations" does not crash.
     */
    locations: [],

    reviews:
      ratedReviews.map(
        (review) => ({
          id:
            review.id,

          reviewerName:
            review.customerName ||
            "Happy Customer",

          rating:
            review.starRating ||
            5,

          content:
            review.reviewText ||
            "",

          chips:
            review.selectedChips
              ? review.selectedChips
                  .split(",")
                  .map(
                    (chip) =>
                      chip.trim()
                  )
                  .filter(Boolean)
              : [],

          createdAt:
            review.createdAt
              ?.toISOString?.() ||
            null,
        })
      ),

    stats: {
      avgRating,

      totalReviews,
    },
  };
}

/* =========================================================
   GET — DASHBOARD FETCH
========================================================= */

export async function GET() {
  try {
    const session =
      await auth();

    if (!session?.user?.id) {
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

    const [biz] =
      await db
        .select({
          id:
            businesses.id,
        })
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id
          )
        )
        .limit(1);

    if (!biz) {
      return NextResponse.json(
        {
          error:
            "Business not found",
        },
        {
          status: 404,
        }
      );
    }

    const data =
      await loadCardData(
        biz.id
      );

    if (!data) {
      return NextResponse.json(
        {
          error:
            "Business not found",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       ENQUIRIES
    ===================================================== */

    const enquiries =
      await db
        .select()
        .from(
          cardEnquiries
        )
        .where(
          eq(
            cardEnquiries.businessId,
            biz.id
          )
        )
        .orderBy(
          desc(
            cardEnquiries.createdAt
          )
        )
        .limit(20);

    data.enquiries =
      enquiries.map(
        (enquiry) => ({
          ...enquiry,

          createdAt:
            enquiry.createdAt
              ?.toISOString?.() ||
            null,
        })
      );

    data.cardUrl =
      `/p/${data.business.slug}`;

    return NextResponse.json(
      data
    );
  } catch (err) {
    console.error(
      "[GET /api/digital-card]",
      err
    );

    return NextResponse.json(
      {
        error:
          "Failed to load",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   POST — SAVE SETTINGS / PRODUCTS / SERVICES
========================================================= */

export async function POST(
  req
) {
  try {
    const session =
      await auth();

    if (!session?.user?.id) {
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

    const [biz] =
      await db
        .select({
          id:
            businesses.id,
        })
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id
          )
        )
        .limit(1);

    if (!biz) {
      return NextResponse.json(
        {
          error:
            "Business not found",
        },
        {
          status: 404,
        }
      );
    }

    const body =
      await req.json();

    /* =====================================================
       SAVE SETTINGS
    ===================================================== */

    if (
      body.type ===
      "SAVE_SETTINGS"
    ) {
      const s =
        body.settings || {};

      const existing =
        await db
          .select({
            id:
              digitalCardSettings.id,
          })
          .from(
            digitalCardSettings
          )
          .where(
            eq(
              digitalCardSettings.businessId,
              biz.id
            )
          )
          .limit(1);

      const row = {
        theme:
          s.theme ||
          "modern",

        primaryColor:
          s.primaryColor ||
          "#3956BC",

        secondaryColor:
          s.secondaryColor ||
          "#0f172a",

        accentColor:
          s.accentColor ||
          "#f59e0b",

        textColor:
          s.textColor ||
          "#0f172a",

        bgColor:
          s.bgColor ||
          "#ffffff",

        headingFont:
          s.headingFont ||
          "Poppins",

        showReviews:
          s.showReviews !==
          false,

        showProducts:
          s.showProducts !==
          false,

        showServices:
          s.showServices !==
          false,

        showGallery:
          s.showGallery !==
          false,

        showContact:
          s.showContact !==
          false,

        showHours:
          s.showHours !==
          false,

        showMap:
          s.showMap !==
          false,

        heroHeadline:
          s.heroHeadline ||
          null,

        heroSubline:
          s.heroSubline ||
          null,

        heroBgUrl:
          s.heroBgUrl ||
          null,

        ctaLabel:
          s.ctaLabel ||
          "Get in Touch",

        updatedAt:
          new Date(),
      };

      if (
        existing.length
      ) {
        await db
          .update(
            digitalCardSettings
          )
          .set(row)
          .where(
            eq(
              digitalCardSettings.businessId,
              biz.id
            )
          );
      } else {
        await db
          .insert(
            digitalCardSettings
          )
          .values({
            businessId:
              biz.id,

            ...row,
          });
      }

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       SAVE BUSINESS TYPE
    ===================================================== */

    if (
      body.type ===
      "SAVE_BUSINESS"
    ) {
      const businessType =
        String(
          body.businessType ||
            ""
        ).trim();

      const allowed = [
        "Service Based",
        "Product Based",
        "Both",
      ];

      if (
        !allowed.includes(
          businessType
        )
      ) {
        return NextResponse.json(
          {
            error:
              "Invalid business type",
          },
          {
            status: 400,
          }
        );
      }

      await db
        .update(
          businesses
        )
        .set({
          businessType,

          updatedAt:
            new Date(),
        })
        .where(
          eq(
            businesses.id,
            biz.id
          )
        );

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       UPSERT PRODUCT
    ===================================================== */

    if (
      body.type ===
      "UPSERT_PRODUCT"
    ) {
      const p =
        body.product || {};

      const row = {
        businessId:
          biz.id,

        name:
          String(
            p.name || ""
          ).trim(),

        description:
          String(
            p.description ||
              ""
          ).trim() || null,

        price:
          Math.max(
            0,
            Number(
              p.price || 0
            )
          ),

        currency:
          p.currency ||
          "INR",

        imageUrl:
          p.imageUrl ||
          null,

        category:
          p.category ||
          null,

        badge:
          p.badge ||
          null,

        inStock:
          p.inStock !==
          false,

        sortOrder:
          Number(
            p.sortOrder ||
              0
          ),

        isActive:
          p.isActive !==
          false,
      };

      if (!row.name) {
        return NextResponse.json(
          {
            error:
              "Product name is required",
          },
          {
            status: 400,
          }
        );
      }

      if (p.id) {
        await db
          .update(
            digitalCardProducts
          )
          .set(row)
          .where(
            and(
              eq(
                digitalCardProducts.id,
                p.id
              ),
              eq(
                digitalCardProducts.businessId,
                biz.id
              )
            )
          );
      } else {
        await db
          .insert(
            digitalCardProducts
          )
          .values(row);
      }

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       DELETE PRODUCT
    ===================================================== */

    if (
      body.type ===
      "DELETE_PRODUCT"
    ) {
      await db
        .delete(
          digitalCardProducts
        )
        .where(
          and(
            eq(
              digitalCardProducts.id,
              body.id
            ),
            eq(
              digitalCardProducts.businessId,
              biz.id
            )
          )
        );

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       UPSERT SERVICE
    ===================================================== */

    if (
      body.type ===
      "UPSERT_SERVICE"
    ) {
      const s =
        body.service || {};

      const row = {
        businessId:
          biz.id,

        name:
          String(
            s.name || ""
          ).trim(),

        description:
          String(
            s.description ||
              ""
          ).trim() || null,

        price:
          s.price != null
            ? Math.max(
                0,
                Number(
                  s.price
                )
              )
            : null,

        priceLabel:
          s.priceLabel ||
          "Starting from",

        duration:
          s.duration ||
          null,

        imageUrl:
          s.imageUrl ||
          null,

        badge:
          s.badge ||
          null,

        sortOrder:
          Number(
            s.sortOrder ||
              0
          ),

        isActive:
          s.isActive !==
          false,
      };

      if (!row.name) {
        return NextResponse.json(
          {
            error:
              "Service name is required",
          },
          {
            status: 400,
          }
        );
      }

      if (s.id) {
        await db
          .update(
            digitalCardServices
          )
          .set(row)
          .where(
            and(
              eq(
                digitalCardServices.id,
                s.id
              ),
              eq(
                digitalCardServices.businessId,
                biz.id
              )
            )
          );
      } else {
        await db
          .insert(
            digitalCardServices
          )
          .values(row);
      }

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       DELETE SERVICE
    ===================================================== */

    if (
      body.type ===
      "DELETE_SERVICE"
    ) {
      await db
        .delete(
          digitalCardServices
        )
        .where(
          and(
            eq(
              digitalCardServices.id,
              body.id
            ),
            eq(
              digitalCardServices.businessId,
              biz.id
            )
          )
        );

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       MARK ENQUIRY
    ===================================================== */

    if (
      body.type ===
      "MARK_ENQUIRY"
    ) {
      await db
        .update(
          cardEnquiries
        )
        .set({
          status:
            body.status ||
            "seen",
        })
        .where(
          and(
            eq(
              cardEnquiries.id,
              body.id
            ),
            eq(
              cardEnquiries.businessId,
              biz.id
            )
          )
        );

      return NextResponse.json(
        {
          ok: true,
        }
      );
    }

    /* =====================================================
       UNKNOWN
    ===================================================== */

    return NextResponse.json(
      {
        error:
          "Unknown type",
      },
      {
        status: 400,
      }
    );
  } catch (err) {
    console.error(
      "[POST /api/digital-card]",
      err
    );

    return NextResponse.json(
      {
        error:
          "Action failed",
      },
      {
        status: 500,
      }
    );
  }
}