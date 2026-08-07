export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AIManagerClient from "./AIManagerClient";

export default async function AIManagerPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  // Fetch the user's business details
  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return (
      <div className="p-8 text-center text-slate-500 font-medium">
        Please complete your business setup in Settings first.
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <AIManagerClient business={userBusiness} />
    </div>
  );
}