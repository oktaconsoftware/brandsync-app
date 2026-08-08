export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses, customers } from "@/db/schema"; // Added customers schema
import { eq, desc } from "drizzle-orm"; // Added desc for sorting
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import WhatsAppHubClient from "./WhatsAppHubClient";

export default async function WhatsAppHubPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/auth");

  // 1. Fetch business details
  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return (
      <div className="p-8 text-center text-slate-500 font-medium font-['Poppins',sans-serif]">
        Please complete your business setup in Settings first.
      </div>
    );
  }

  // 2. Fetch REAL CUSTOMERS from the database for this specific business
  const realContacts = await db
    .select()
    .from(customers)
    .where(eq(customers.businessId, userBusiness.id))
    .orderBy(desc(customers.createdAt)); // Orders by newest first

  return (
    <div className="animate-in fade-in duration-500">
      {/* Pass the fetched real contacts as dbContacts */}
      <WhatsAppHubClient business={userBusiness} dbContacts={realContacts} />
    </div>
  );
}