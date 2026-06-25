import { db } from "@/db";
import { users } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth"; // Your NextAuth configuration

export async function POST() {
  const session = await auth();
  
  if (session?.user?.id) {
    // Delete the user only if they haven't picked a plan yet
    await db.delete(users).where(
      and(
        eq(users.id, session.user.id),
        eq(users.onboarded, false) // Safety check: only delete if not finished
      )
    );
  }

  return Response.json({ success: true });
}