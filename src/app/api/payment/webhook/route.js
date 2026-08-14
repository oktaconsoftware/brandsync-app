import crypto from "crypto";
import { db } from "@/db";
import {
  businesses,
  payments,
  subscriptions,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   Helpers
========================================================= */

function verifyWebhookSignature(
  rawBody,
  signature
) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!secret) {
    throw new Error(
      "RAZORPAY_WEBHOOK_SECRET is not configured."
    );
  }

  if (!signature) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const expectedBuffer = Buffer.from(
    expectedSignature,
    "utf8"
  );

  const receivedBuffer = Buffer.from(
    signature,
    "utf8"
  );

  if (
    expectedBuffer.length !==
    receivedBuffer.length
  ) {
    return false;
  }

  return crypto.timingSafeEqual(
    expectedBuffer,
    receivedBuffer
  );
}

function timestampToDate(timestamp) {
  if (
    timestamp === null ||
    timestamp === undefined ||
    timestamp === ""
  ) {
    return null;
  }

  const numeric = Number(timestamp);

  if (!Number.isFinite(numeric)) {
    return null;
  }

  return new Date(numeric * 1000);
}

function getSubscriptionEntity(payload) {
  return (
    payload?.payload?.subscription?.entity ||
    null
  );
}

function getPaymentEntity(payload) {
  return (
    payload?.payload?.payment?.entity ||
    null
  );
}

function getSubscriptionId(payload) {
  const subscription =
    getSubscriptionEntity(payload);

  if (subscription?.id) {
    return subscription.id;
  }

  const payment = getPaymentEntity(payload);

  return payment?.subscription_id || null;
}

function getUserIdFromPayload(payload) {
  const subscription =
    getSubscriptionEntity(payload);

  const payment =
    getPaymentEntity(payload);

  return (
    subscription?.notes?.userId ||
    payment?.notes?.userId ||
    payment?.notes?.user_id ||
    null
  );
}

function getPlanTypeFromPayload(payload) {
  const subscription =
    getSubscriptionEntity(payload);

  return (
    subscription?.notes?.planType ||
    subscription?.notes?.plan_type ||
    null
  );
}

function getBillingCycleFromPayload(payload) {
  const subscription =
    getSubscriptionEntity(payload);

  return (
    subscription?.notes?.billingCycle ||
    subscription?.notes?.billing_cycle ||
    null
  );
}

function getGatewayResponse(payload) {
  return payload?.payload || null;
}

/* =========================================================
   Find BrandSync subscription
========================================================= */

async function findBrandSyncSubscription(
  payload
) {
  const gatewaySubscriptionId =
    getSubscriptionId(payload);

  const userId =
    getUserIdFromPayload(payload);

  let result = [];

  if (gatewaySubscriptionId) {
    result = await db
      .select()
      .from(subscriptions)
      .where(
        eq(
          subscriptions.gatewaySubscriptionId,
          gatewaySubscriptionId
        )
      )
      .limit(1);

    if (result[0]) {
      return result[0];
    }
  }

  if (userId) {
    result = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);

    if (result[0]) {
      return result[0];
    }
  }

  return null;
}

/* =========================================================
   Update business payment status
========================================================= */

async function updateBusinessPaymentStatus(
  userId,
  paymentStatus
) {
  if (!userId) return;

  await db
    .update(businesses)
    .set({
      paymentStatus,
      updatedAt: new Date(),
    })
    .where(
      eq(businesses.userId, userId)
    );
}

/* =========================================================
   Create / update payment record
========================================================= */

async function savePaymentRecord({
  userId,
  subscriptionId,
  payment,
  event,
}) {
  if (!userId || !payment?.id) {
    return;
  }

  const [existingPayment] = await db
    .select()
    .from(payments)
    .where(
      eq(
        payments.gatewayPaymentId,
        payment.id
      )
    )
    .limit(1);

  /*
   * IMPORTANT:
   *
   * Razorpay amount is normally represented in paise.
   *
   * If your payments.amount column is intended to
   * store rupees instead, change this conversion.
   *
   * Here we store the Razorpay amount in paise.
   */
  const amount = Number(payment.amount || 0);

  const paymentStatus =
    event === "payment.failed"
      ? "failed"
      : event === "payment.authorized"
        ? "authorized"
        : "captured";

  const gatewayResponse = {
    event,
    payment,
  };

  if (existingPayment) {
    await db
      .update(payments)
      .set({
        subscriptionId:
          subscriptionId ||
          existingPayment.subscriptionId,

        gatewayPaymentId:
          payment.id,

        gatewayResponse,

        amount,

        currency:
          payment.currency ||
          "INR",

        status: paymentStatus,

        updatedAt: new Date(),
      })
      .where(
        eq(
          payments.id,
          existingPayment.id
        )
      );

    return;
  }

  await db.insert(payments).values({
    userId,

    subscriptionId:
      subscriptionId || null,

    paymentGateway: "razorpay",

    gatewayOrderId:
      payment.order_id || null,

    gatewayPaymentId:
      payment.id,

    gatewaySignature: null,

    gatewayResponse,

    amount,

    currency:
      payment.currency || "INR",

    status: paymentStatus,

    createdAt: new Date(),

    updatedAt: new Date(),
  });
}

/* =========================================================
   POST WEBHOOK
========================================================= */

export async function POST(request) {
  try {
    /*
     * IMPORTANT:
     *
     * Use the raw body for webhook signature validation.
     * Do NOT call request.json() before this.
     */
    const rawBody = await request.text();

    const signature =
      request.headers.get(
        "x-razorpay-signature"
      );

    if (!signature) {
      console.error(
        "RAZORPAY_WEBHOOK: Missing signature"
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Missing Razorpay webhook signature.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // VERIFY WEBHOOK SIGNATURE
    // ======================================================

    const isValid =
      verifyWebhookSignature(
        rawBody,
        signature
      );

    if (!isValid) {
      console.error(
        "RAZORPAY_WEBHOOK: Invalid signature"
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid webhook signature.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // PARSE BODY
    // ======================================================

    const payload = JSON.parse(rawBody);

    const event = payload?.event;

    console.log(
      "========================================"
    );
    console.log(
      "RAZORPAY WEBHOOK EVENT:",
      event
    );
    console.log(
      "========================================"
    );

    if (!event) {
      return NextResponse.json(
        {
          success: true,
          message: "No event supplied.",
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // FIND BRANDSYNC SUBSCRIPTION
    // ======================================================

    const brandSyncSubscription =
      await findBrandSyncSubscription(
        payload
      );

    const subscriptionEntity =
      getSubscriptionEntity(payload);

    const paymentEntity =
      getPaymentEntity(payload);

    const userId =
      brandSyncSubscription?.userId ||
      getUserIdFromPayload(payload);

    const razorpaySubscriptionId =
      subscriptionEntity?.id ||
      paymentEntity?.subscription_id ||
      brandSyncSubscription?.gatewaySubscriptionId;

    // ======================================================
    // LOG UNKNOWN SUBSCRIPTION
    // ======================================================

    if (
      !brandSyncSubscription &&
      razorpaySubscriptionId
    ) {
      console.warn(
        "RAZORPAY_WEBHOOK: BrandSync subscription not found:",
        razorpaySubscriptionId
      );

      /*
       * Return 200 so Razorpay doesn't repeatedly retry
       * an event that does not belong to this application.
       */
      return NextResponse.json(
        {
          success: true,
          ignored: true,
          message:
            "Subscription not found in BrandSync.",
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // PAYMENT EVENTS
    // ======================================================

    if (
      event === "payment.authorized" ||
      event === "payment.captured" ||
      event === "payment.failed"
    ) {
      if (paymentEntity) {
        await savePaymentRecord({
          userId,
          subscriptionId:
            brandSyncSubscription?.id ||
            null,
          payment: paymentEntity,
          event,
        });
      }

      /*
       * payment.captured
       *
       * Successful payment. For the recurring subscription,
       * subscription.charged remains the strongest event for
       * updating the subscription period.
       */
      if (event === "payment.captured") {
        if (userId) {
          await updateBusinessPaymentStatus(
            userId,
            "active"
          );
        }
      }

      /*
       * Don't immediately cancel the subscription on
       * payment.failed. Razorpay subscription lifecycle
       * events such as halted/pending provide the proper
       * subscription state.
       */
      if (event === "payment.failed") {
        if (userId) {
          await updateBusinessPaymentStatus(
            userId,
            "pending"
          );
        }
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION EVENTS
    // ======================================================

    if (
      event ===
      "subscription.authenticated"
    ) {
      await db
        .update(subscriptions)
        .set({
          status: "pending",

          gatewaySubscriptionId:
            razorpaySubscriptionId,

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION PENDING
    // ======================================================

    if (
      event === "subscription.pending"
    ) {
      await db
        .update(subscriptions)
        .set({
          status: "pending",

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "pending"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION ACTIVATED
    // ======================================================

    if (
      event ===
      "subscription.activated"
    ) {
      const currentStart =
        timestampToDate(
          subscriptionEntity?.current_start
        );

      const currentEnd =
        timestampToDate(
          subscriptionEntity?.current_end
        );

      await db
        .update(subscriptions)
        .set({
          status: "active",

          gatewaySubscriptionId:
            razorpaySubscriptionId,

          currentPeriodStart:
            currentStart,

          currentPeriodEnd:
            currentEnd,

          cancelAtPeriodEnd:
            Boolean(
              subscriptionEntity?.cancel_at_cycle_end
            ),

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "active"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION CHARGED
    // ======================================================

    if (
      event ===
      "subscription.charged"
    ) {
      const currentStart =
        timestampToDate(
          subscriptionEntity?.current_start
        );

      const currentEnd =
        timestampToDate(
          subscriptionEntity?.current_end
        );

      await db
        .update(subscriptions)
        .set({
          status: "active",

          gatewaySubscriptionId:
            razorpaySubscriptionId,

          currentPeriodStart:
            currentStart,

          currentPeriodEnd:
            currentEnd,

          cancelAtPeriodEnd:
            Boolean(
              subscriptionEntity?.cancel_at_cycle_end
            ),

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (paymentEntity) {
        await savePaymentRecord({
          userId,
          subscriptionId:
            brandSyncSubscription.id,
          payment: paymentEntity,
          event,
        });
      }

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "active"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION PAUSED
    // ======================================================

    if (
      event ===
      "subscription.paused"
    ) {
      await db
        .update(subscriptions)
        .set({
          status: "paused",

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "pending"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION RESUMED
    // ======================================================

    if (
      event ===
      "subscription.resumed"
    ) {
      const currentStart =
        timestampToDate(
          subscriptionEntity?.current_start
        );

      const currentEnd =
        timestampToDate(
          subscriptionEntity?.current_end
        );

      await db
        .update(subscriptions)
        .set({
          status: "active",

          currentPeriodStart:
            currentStart,

          currentPeriodEnd:
            currentEnd,

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "active"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION HALTED
    // ======================================================

    if (
      event ===
      "subscription.halted"
    ) {
      await db
        .update(subscriptions)
        .set({
          status: "halted",

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "pending"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION CANCELLED
    // ======================================================

    if (
      event ===
      "subscription.cancelled"
    ) {
      const currentEnd =
        timestampToDate(
          subscriptionEntity?.current_end
        );

      await db
        .update(subscriptions)
        .set({
          status: "cancelled",

          currentPeriodEnd:
            currentEnd,

          cancelAtPeriodEnd:
            true,

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "cancelled"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION COMPLETED
    // ======================================================

    if (
      event ===
      "subscription.completed"
    ) {
      const currentEnd =
        timestampToDate(
          subscriptionEntity?.current_end
        );

      await db
        .update(subscriptions)
        .set({
          status: "completed",

          currentPeriodEnd:
            currentEnd,

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        await updateBusinessPaymentStatus(
          userId,
          "expired"
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // SUBSCRIPTION UPDATED
    // ======================================================

    if (
      event ===
      "subscription.updated"
    ) {
      const currentStart =
        timestampToDate(
          subscriptionEntity?.current_start
        );

      const currentEnd =
        timestampToDate(
          subscriptionEntity?.current_end
        );

      const razorpayStatus =
        subscriptionEntity?.status;

      let localStatus =
        brandSyncSubscription.status;

      if (
        razorpayStatus === "active"
      ) {
        localStatus = "active";
      } else if (
        razorpayStatus === "paused"
      ) {
        localStatus = "paused";
      } else if (
        razorpayStatus === "halted"
      ) {
        localStatus = "halted";
      } else if (
        razorpayStatus === "cancelled"
      ) {
        localStatus = "cancelled";
      } else if (
        razorpayStatus === "completed"
      ) {
        localStatus = "completed";
      } else if (
        razorpayStatus === "pending"
      ) {
        localStatus = "pending";
      }

      await db
        .update(subscriptions)
        .set({
          status: localStatus,

          currentPeriodStart:
            currentStart,

          currentPeriodEnd:
            currentEnd,

          cancelAtPeriodEnd:
            Boolean(
              subscriptionEntity?.cancel_at_cycle_end
            ),

          gatewayResponse:
            getGatewayResponse(
              payload
            ),

          updatedAt: new Date(),
        })
        .where(
          eq(
            subscriptions.id,
            brandSyncSubscription.id
          )
        );

      if (userId) {
        const businessStatus =
          localStatus === "active"
            ? "active"
            : localStatus ===
                "cancelled"
              ? "cancelled"
              : localStatus ===
                  "completed"
                ? "expired"
                : "pending";

        await updateBusinessPaymentStatus(
          userId,
          businessStatus
        );
      }

      return NextResponse.json(
        {
          success: true,
          event,
        },
        {
          status: 200,
        }
      );
    }

    // ======================================================
    // UNKNOWN / FUTURE EVENT
    // ======================================================

    console.log(
      "RAZORPAY_WEBHOOK: Event received but not handled:",
      event
    );

    return NextResponse.json(
      {
        success: true,
        event,
        handled: false,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "RAZORPAY_WEBHOOK_ERROR:",
      error
    );

    /*
     * Returning 500 tells Razorpay that processing failed,
     * allowing the webhook to be retried.
     */
    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Webhook processing failed.",
      },
      {
        status: 500,
      }
    );
  }
}