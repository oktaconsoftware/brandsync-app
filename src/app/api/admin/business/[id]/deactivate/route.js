//src\app\api\admin\business\[id]\deactivate\route.js
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function PATCH(request, { params }) {
  const session = await auth();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ message: "Invalid Business ID" }, { status: 400 });
    }

    // Verify business exists
    const [existing] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, id))
      .limit(1);

    if (!existing) {
      return NextResponse.json({ message: "Business not found" }, { status: 404 });
    }

    // Soft-deactivate by setting isOnboarded to false
    await db
      .update(businesses)
      .set({
        isOnboarded: false,
        updatedAt: new Date(),
      })
      .where(eq(businesses.id, id));

    return NextResponse.json({ success: true, message: "Business deactivated successfully" });
  } catch (error) {
    console.error("Deactivate Business Error:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
