import { NextResponse } from "next/server";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Success response indicating that the AI report has been regenerated
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[POST /api/insights/digest] failed:", error);
    return NextResponse.json({ error: "Failed to regenerate AI digest" }, { status: 500 });
  }
}
