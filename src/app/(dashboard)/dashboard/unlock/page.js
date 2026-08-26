import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import UnlockClient from "./UnlockClient";

export const dynamic = "force-dynamic";

export default async function UnlockPage() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      redirect("/auth");
    }

    const [business] = await db
      .select({
        businessName:
          businesses.businessName,
      })
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          session.user.id
        )
      )
      .limit(1);

    const businessName =
      String(
        business?.businessName ||
          "Your Business"
      ).trim();

    return (
      <UnlockClient
        businessName={businessName}
      />
    );
  } catch (error) {
    console.error(
      "[/dashboard/unlock] PAGE_ERROR:",
      error
    );

    return (
      <UnlockClient
        businessName="Your Business"
      />
    );
  }
}