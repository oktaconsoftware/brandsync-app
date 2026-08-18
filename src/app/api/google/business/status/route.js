import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  googleBusinessConnections,
} from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          connected: false,
          googleEmail: "",
        },
        { status: 401 }
      );
    }

    const [business] = await db
      .select({
        id: businesses.id,
      })
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          session.user.id
        )
      )
      .orderBy(businesses.id)
      .limit(1);

    if (!business) {
      return NextResponse.json({
        connected: false,
        googleEmail: "",
        businessId: null,
      });
    }

    const [connection] = await db
      .select({
        id:
          googleBusinessConnections.id,

        googleEmail:
          googleBusinessConnections.googleEmail,

        googleAccountId:
          googleBusinessConnections.googleAccountId,

        status:
          googleBusinessConnections.status,

        connected:
          googleBusinessConnections.connected,
      })
      .from(
        googleBusinessConnections
      )
      .where(
        eq(
          googleBusinessConnections.businessId,
          business.id
        )
      )
      .limit(1);

    const isConnected =
      Boolean(
        connection?.connected
      ) &&
      connection?.status ===
        "connected";

    return NextResponse.json({
      connected:
        isConnected,

      googleEmail:
        connection?.googleEmail ||
        "",

      googleAccountId:
        connection?.googleAccountId ||
        "",

      businessId:
        business.id,

      locationsConnected:
        isConnected ? 1 : 0,
    });
  } catch (error) {
    console.error(
      "GOOGLE_BUSINESS_STATUS_ERROR:",
      error
    );

    return NextResponse.json(
      {
        connected: false,
        googleEmail: "",
        locationsConnected: 0,
        error:
          "Unable to load Google connection status.",
      },
      { status: 500 }
    );
  }
}