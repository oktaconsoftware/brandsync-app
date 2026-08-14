import { NextResponse } from "next/server";
import { db } from "@/db";
import { support, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export async function PATCH(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Resolve Support Person securely from authenticated session
    const [currentSupport] = await db
      .select()
      .from(support)
      .where(eq(support.userId, session.user.id));

    if (!currentSupport || currentSupport.role !== "support") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const { name, email, mobileNo, image } = body;

    // Transaction to update both users and support tables safely
    await db.transaction(async (tx) => {
      if (name || email) {
        await tx
          .update(users)
          .set({
            ...(name && { name }),
            ...(email && { email }),
          })
          .where(eq(users.id, session.user.id));
      }

      await tx
        .update(support)
        .set({
          ...(name && { name }),
          ...(email && { email }),
          ...(mobileNo && { mobileNo }),
          ...(image !== undefined && { image }),
        })
        .where(eq(support.id, currentSupport.id));
    });

    return NextResponse.json({ success: true, message: "Profile updated successfully" });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}