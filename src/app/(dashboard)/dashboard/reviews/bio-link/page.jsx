export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses, locations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import BioLinkManagerClient from "./BioLinkManagerClient";

export default async function BioLinkManagerPage() {
  const session = await auth();
  
  if (!session?.user?.id) {
    redirect("/login");
  }

  // 1. Fetch the user's business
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

  // 2. Fetch all locations for this business
  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id));

  // 3. Render the client component, passing the data it needs
  return (
    <div className="animate-in fade-in duration-500">
      <BioLinkManagerClient 
        business={userBusiness} 
        locations={businessLocations} 
      />
    </div>
  );
}