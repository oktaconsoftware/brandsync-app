import { db } from "@/db";
import { deleteFromR2 } from "@/lib/r2";
import {
  users,
  businesses,
  reviewSignals,
  shieldedFeedback,
  customers,
  supportTickets,
  automationEvents,
  digitalCardSettings,
  digitalCardProducts,
  digitalCardServices,
  cardEnquiries,
  digitalGallery,
  digitalTeam,
  digitalOffers,
  digitalFaqs,
  ecommerceStores,
  ecommerceOrders,
  ecommerceOrderItems,
  ecommerceCarts,
  feedbackSubmissions,
  googleBusinessConnections,
  brandPosts,
  menus,
  subscriptions,
  payments,
  accounts,
  sessions,
  support,
  marketers,
} from "@/db/schema";
import { eq, inArray, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import bcrypt from "bcryptjs";

export async function DELETE(request, { params }) {
  // 1. Authenticate Session
  const session = await auth();
  if (!session || !session.user || session.user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    // 2. Resolve Dynamic Route Params & Validate ID
    const resolvedParams = await params;
    const businessId = parseInt(resolvedParams.id, 10);
    if (isNaN(businessId) || businessId <= 0) {
      return NextResponse.json({ message: "Invalid Business ID" }, { status: 400 });
    }

    // 3. Parse and Validate Admin Password from Request Body
    const body = await request.json();
    const { password } = body;
    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { message: "Admin password is required to confirm deletion" },
        { status: 400 }
      );
    }

    // 4. Fetch Current Admin Record to Verify Password
    const [adminUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, session.user.id))
      .limit(1);

    if (!adminUser || !adminUser.passwordHash) {
      return NextResponse.json(
        { message: "Admin verification failed" },
        { status: 403 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, adminUser.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Incorrect password. Permanent deletion canceled." },
        { status: 401 }
      );
    }

    // 5. Verify the Targeted Business Exists
    const [targetBusiness] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, businessId))
      .limit(1);

    if (!targetBusiness) {
      return NextResponse.json({ message: "Business not found" }, { status: 404 });
    }

    const businessOwnerId = targetBusiness.userId;

    if (targetBusiness.slug) {
      try {
        await deleteFromR2(`menus/${targetBusiness.slug}.json`);
      } catch (r2DelErr) {
        console.warn("Could not delete R2 menu file for business:", r2DelErr);
      }
    }

    // 6. Inspect which tables physically exist in the database to prevent unmigrated table failures
    const existingTableRows = await db.execute(
      sql`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`
    );
    const existingTables = new Set(
      (existingTableRows.rows || existingTableRows).map((r) => r.table_name)
    );

    // 7. Execute Transactional Row-Level Deletion
    await db.transaction(async (tx) => {
      // Step A: E-Commerce Tables (Nested Items First)
      if (existingTables.has("ecommerce_orders")) {
        if (existingTables.has("ecommerce_order_items")) {
          const orders = await tx
            .select({ id: ecommerceOrders.id })
            .from(ecommerceOrders)
            .where(eq(ecommerceOrders.businessId, businessId));

          const orderIds = orders.map((o) => o.id);
          if (orderIds.length > 0) {
            await tx
              .delete(ecommerceOrderItems)
              .where(inArray(ecommerceOrderItems.orderId, orderIds));
          }
        }
        await tx
          .delete(ecommerceOrders)
          .where(eq(ecommerceOrders.businessId, businessId));
      }

      if (existingTables.has("ecommerce_stores")) {
        await tx
          .delete(ecommerceStores)
          .where(eq(ecommerceStores.businessId, businessId));
      }

      if (existingTables.has("ecommerce_carts")) {
        await tx
          .delete(ecommerceCarts)
          .where(eq(ecommerceCarts.businessId, businessId));
      }

      // Step B: Digital Card Related Tables
      if (existingTables.has("digital_card_products")) {
        await tx
          .delete(digitalCardProducts)
          .where(eq(digitalCardProducts.businessId, businessId));
      }

      if (existingTables.has("digital_card_services")) {
        await tx
          .delete(digitalCardServices)
          .where(eq(digitalCardServices.businessId, businessId));
      }

      if (existingTables.has("digital_gallery")) {
        await tx
          .delete(digitalGallery)
          .where(eq(digitalGallery.businessId, businessId));
      }

      if (existingTables.has("digital_team")) {
        await tx
          .delete(digitalTeam)
          .where(eq(digitalTeam.businessId, businessId));
      }

      if (existingTables.has("digital_offers")) {
        await tx
          .delete(digitalOffers)
          .where(eq(digitalOffers.businessId, businessId));
      }

      if (existingTables.has("digital_faqs")) {
        await tx
          .delete(digitalFaqs)
          .where(eq(digitalFaqs.businessId, businessId));
      }

      if (existingTables.has("digital_card_settings")) {
        await tx
          .delete(digitalCardSettings)
          .where(eq(digitalCardSettings.businessId, businessId));
      }

      if (existingTables.has("card_enquiries")) {
        await tx
          .delete(cardEnquiries)
          .where(eq(cardEnquiries.businessId, businessId));
      }

      // Step C: Customer & Engagement Data
      if (existingTables.has("customers")) {
        await tx
          .delete(customers)
          .where(eq(customers.businessId, businessId));
      }

      if (existingTables.has("automation_events")) {
        await tx
          .delete(automationEvents)
          .where(eq(automationEvents.businessId, businessId));
      }

      if (existingTables.has("review_signals")) {
        await tx
          .delete(reviewSignals)
          .where(eq(reviewSignals.businessId, businessId));
      }

      if (existingTables.has("private_feedback")) {
        await tx
          .delete(shieldedFeedback)
          .where(eq(shieldedFeedback.businessId, businessId));
      }

      if (existingTables.has("feedback_submissions")) {
        await tx
          .delete(feedbackSubmissions)
          .where(eq(feedbackSubmissions.businessId, businessId));
      }

      if (existingTables.has("support_tickets")) {
        await tx
          .delete(supportTickets)
          .where(eq(supportTickets.businessId, businessId));
      }

      // Step D: Integrations, Posts, and Menus
      if (existingTables.has("google_business_connections")) {
        await tx
          .delete(googleBusinessConnections)
          .where(eq(googleBusinessConnections.businessId, businessId));
      }

      if (existingTables.has("brand_posts")) {
        await tx
          .delete(brandPosts)
          .where(eq(brandPosts.businessId, businessId));
      }

      if (existingTables.has("menus")) {
        await tx
          .delete(menus)
          .where(eq(menus.businessId, businessId));
      }

      // Step E: Delete the single target business record
      await tx
        .delete(businesses)
        .where(eq(businesses.id, businessId));

      // Step F: Conditionally Delete Exclusive Owner Account
      if (businessOwnerId && existingTables.has("user")) {
        // Verify if user owns any remaining businesses
        const otherBusinesses = await tx
          .select({ id: businesses.id })
          .from(businesses)
          .where(eq(businesses.userId, businessOwnerId));

        let isStaff = false;

        if (existingTables.has("support")) {
          const [supportUser] = await tx
            .select({ id: support.id })
            .from(support)
            .where(eq(support.userId, businessOwnerId))
            .limit(1);
          if (supportUser) isStaff = true;
        }

        if (existingTables.has("marketers")) {
          const [marketerUser] = await tx
            .select({ id: marketers.id })
            .from(marketers)
            .where(eq(marketers.userId, businessOwnerId))
            .limit(1);
          if (marketerUser) isStaff = true;
        }

        const [ownerUserRecord] = await tx
          .select({ role: users.role })
          .from(users)
          .where(eq(users.id, businessOwnerId))
          .limit(1);

        const isUserSafeToDelete =
          otherBusinesses.length === 0 &&
          !isStaff &&
          ownerUserRecord?.role !== "admin";

        // Step G: Clean up user row only if strictly exclusive
        if (isUserSafeToDelete) {
          if (existingTables.has("payments")) {
            await tx
              .delete(payments)
              .where(eq(payments.userId, businessOwnerId));
          }

          if (existingTables.has("subscriptions")) {
            await tx
              .delete(subscriptions)
              .where(eq(subscriptions.userId, businessOwnerId));
          }

          if (existingTables.has("account")) {
            await tx
              .delete(accounts)
              .where(eq(accounts.userId, businessOwnerId));
          }

          if (existingTables.has("session")) {
            await tx
              .delete(sessions)
              .where(eq(sessions.userId, businessOwnerId));
          }

          await tx
            .delete(users)
            .where(eq(users.id, businessOwnerId));
        }
      }
    });

    return NextResponse.json({
      success: true,
      message: "Business and related records permanently deleted successfully",
    });
  } catch (error) {
    console.error("Permanent Delete Business Error:", error);
    return NextResponse.json(
      { message: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}