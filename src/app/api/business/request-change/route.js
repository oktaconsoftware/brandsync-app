// api/buiness/request-change/route.js
import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, supportTickets, support } from "@/db/schema";
import { eq, and, count, desc } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

const LOCKED_FIELDS = {
  businessName: "Business Name",
  shippingAddress: "Registered Address",
  city: "City",
  state: "State",
  shippingPincode: "Pincode",
};

const clean = (value) => {
  if (value === undefined || value === null) return "";
  return String(value).trim();
};

export async function POST(req) {
  try {
    // 1. Authenticate user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Get current business
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    const body = await req.json();

    const requestedChanges =
      body.requestedChanges || {};

    const reason = clean(body.reason);

    // 3. Compare requested values with current values
    const actualChanges = [];

    for (const [field, label] of Object.entries(
      LOCKED_FIELDS
    )) {
      if (!(field in requestedChanges)) continue;

      const currentValue = clean(
        business[field]
      );

      const requestedValue = clean(
        requestedChanges[field]
      );

      // Ignore empty values
      if (!requestedValue) continue;

      // Ignore unchanged values
      if (currentValue === requestedValue) {
        continue;
      }

      actualChanges.push({
        field,
        label,
        currentValue,
        requestedValue,
      });
    }

    // 4. Require at least one actual change
    if (actualChanges.length === 0) {
      return NextResponse.json(
        {
          error:
            "Please provide at least one valid change.",
        },
        { status: 400 }
      );
    }

    // 5. Reason is required
    if (!reason) {
      return NextResponse.json(
        {
          error: "Reason for change is required.",
        },
        { status: 400 }
      );
    }

    // 6. Optional duplicate check:
    // Prevent multiple open business change requests
    const existingTickets = await db
      .select()
      .from(supportTickets)
      .where(
        and(
          eq(supportTickets.businessId, business.id),
          eq(
            supportTickets.category,
            "General"
          ),
          eq(
            supportTickets.status,
            "open"
          )
        )
      )
      .orderBy(
        desc(supportTickets.createdAt)
      );

    const hasPendingChangeRequest =
      existingTickets.some(
        (ticket) =>
          ticket.subject ===
          "Business Information Change Request"
      );

    if (hasPendingChangeRequest) {
      return NextResponse.json(
        {
          error:
            "You already have an open business information change request.",
        },
        { status: 409 }
      );
    }

    // 7. Find all General Support staff
    const eligibleSupport = await db
      .select()
      .from(support)
      .where(
        eq(
          support.designation,
          "General"
        )
      );

    // 8. Workload-balanced assignment
    let assignedSupportId = null;

    if (eligibleSupport.length > 0) {
      let minOpenTickets = Infinity;

      for (const staff of eligibleSupport) {
        const [result] = await db
          .select({
            openCount: count(),
          })
          .from(supportTickets)
          .where(
            and(
              eq(
                supportTickets.assignedSupportId,
                staff.id
              ),
              eq(
                supportTickets.status,
                "open"
              )
            )
          );

        const openCount =
          Number(result?.openCount || 0);

        if (openCount < minOpenTickets) {
          minOpenTickets = openCount;
          assignedSupportId = staff.id;
        }
      }
    }

    // 9. Build structured message
    const changesText = actualChanges
      .map(
        (change, index) => `
${index + 1}. ${change.label}
Current: ${change.currentValue || "Not provided"}
Requested: ${change.requestedValue}`
      )
      .join("\n\n");

    const message = `BUSINESS INFORMATION CHANGE REQUEST

Requested Changes:

${changesText}

Reason for Change:
${reason}`;

    // 10. Create ticket
    const [ticket] = await db
      .insert(supportTickets)
      .values({
        userId: session.user.id,
        businessId: business.id,

        subject:
          "Business Information Change Request",

        message,

        category: "General",

        priority: "normal",

        assignedSupportId,
      })
      .returning();

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your change request has been submitted successfully.",
        ticket,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "[POST /api/business/request-change]",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to submit change request.",
      },
      { status: 500 }
    );
  }
}