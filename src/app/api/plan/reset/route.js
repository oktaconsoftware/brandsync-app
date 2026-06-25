// src/app/api/plan/reset/route.js
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  // 1. Clear the plan in the Database
  await db.update(users)
    .set({ plan: null }) 
    .where(eq(users.id, session.user.id));

  // 2. Return success
  return Response.json({ success: true });
}