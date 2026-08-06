
export const dynamic = "force-dynamic";

import { db } from "@/db";
import { locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import QRManagerClient from "./QRManagerClient";
import { MapPin } from "lucide-react";
import Link from "next/link";

export default async function QRManagerPage({ searchParams }) {
  const session = await auth();
  if (!session?.user?.id) return null;

  // Wait for searchParams (Next.js 15 requirement)
  const resolvedParams = await searchParams;
  const initialLocationId = resolvedParams?.location || null;

  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
  }

  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id));

  if (businessLocations.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center bg-white rounded-2xl border border-slate-200 shadow-sm mt-10">
        <MapPin size={48} className="mx-auto text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">No Locations Found</h2>
        <p className="text-sm text-slate-500 mb-6">You need to add at least one location before generating QR codes.</p>
        <Link 
          href="/dashboard/reviews" 
          className="px-6 py-3 bg-[#3956BC] text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
        >
          Go to Dashboard to Add Location
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto font-['Poppins',sans-serif] animate-in fade-in duration-500">
      <QRManagerClient 
        locations={businessLocations} 
        initialLocationId={initialLocationId} 
        businessName={userBusiness.businessName}
      />
    </div>
  );
}