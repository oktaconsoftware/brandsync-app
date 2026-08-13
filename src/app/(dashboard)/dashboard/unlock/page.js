import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import UnlockClient from "./UnlockClient";

export const dynamic = "force-dynamic";

export default async function UnlockPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth");
  }

  const [business] = await db
    .select({
      businessName: businesses.businessName,
      name: businesses.name,
    })
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  const businessName =
    business?.businessName ||
    business?.name ||
    "Your Business";

  return (
    <UnlockClient businessName={businessName} />
  );
}