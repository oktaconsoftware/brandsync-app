import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import FulfillmentClientPage from "./FulfillmentClientPage";

export const dynamic = 'force-dynamic';

export default async function FulfillmentPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) return null;

  const logisticsData = {
    totalUnits: 12,
    activeNodes: 8,
    inTransit: 2,
    pendingAssembly: 2,
    shipments: [
      { id: "SHP-9921", status: "DELIVERED", date: "Jan 10", carrier: "FedEx", tracking: "1288399201" },
      { id: "SHP-9945", status: "IN_TRANSIT", date: "Jan 15", carrier: "UPS", tracking: "1Z99288301" },
    ]
  };

  return (
    <main className="min-h-screen bg-[#FAFAFB]">
      <FulfillmentClientPage 
        business={business} 
        logistics={logisticsData} 
      />
    </main>
  );
}