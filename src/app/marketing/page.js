import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { 
  Users, TrendingUp, Store, Clock, CheckCircle2, 
  MapPin, Phone 
} from "lucide-react";
import CopyLinkBox from "./CopyLinkBox";

export const dynamic = "force-dynamic";

export default async function MarketingDashboard() {
  // 1. Authenticate and verify role
  const session = await auth();
  
  if (!session) redirect("/auth");
  if (session.user?.role !== "marketing") redirect("/dashboard");

  const marketerId = session.user.id;
  const marketerName = session.user.name;

  // 2. Fetch businesses referred by THIS marketer
  // Note: This assumes you added a 'marketingCode' column to your businesses schema
  let referredBusinesses = [];
  try {
    referredBusinesses = await db
      .select()
      .from(businesses)
      .where(eq(businesses.marketingCode, marketerId))
      .orderBy(desc(businesses.createdAt));
  } catch (error) {
    console.error("Make sure to add 'marketingCode' to your schema!", error);
  }

  // Calculate some basic stats
  const totalReferrals = referredBusinesses.length;
  const activeGoogleLinks = referredBusinesses.filter(b => b.isVerified).length;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto w-full space-y-8">
        
        {/* HEADER */}
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Welcome, {marketerName}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track your client signups, hardware deployments, and referral performance.
          </p>
        </div>

        {/* LINK GENERATOR COMPONENT */}
        <CopyLinkBox marketingCode={marketerId} />

        {/* METRICS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Total Signups</p>
              <p className="text-2xl font-black text-slate-900">{totalReferrals}</p>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Active Google Links</p>
              <p className="text-2xl font-black text-slate-900">{activeGoogleLinks}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Conversion Rate</p>
              <p className="text-2xl font-black text-slate-900">
                {totalReferrals > 0 ? Math.round((activeGoogleLinks / totalReferrals) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>

        {/* REFERRED CLIENTS TABLE */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-800">Your Referred Clients</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-4">Business Detail</th>
                  <th className="px-6 py-4">Google Status</th>
                  <th className="px-6 py-4">Contact Info</th>
                  <th className="px-6 py-4">Signup Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {referredBusinesses.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                      <Store size={32} className="mx-auto text-slate-300 mb-3" />
                      <p className="font-medium text-slate-900">No clients referred yet</p>
                      <p className="text-xs mt-1">Copy your link above and share it with businesses.</p>
                    </td>
                  </tr>
                ) : (
                  referredBusinesses.map((biz) => (
                    <tr key={biz.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-slate-900 truncate max-w-[200px]">
                            {biz.businessName}
                          </p>
                          <p className="text-xs text-slate-500 truncate max-w-[200px]">
                            {biz.category}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {biz.isVerified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                            <CheckCircle2 size={12} /> Linked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 font-medium">
                            <Clock size={12} /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="font-medium text-slate-900 text-[13px]">{biz.ownerName}</p>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Phone size={11} /> {biz.whatsappNumber || "N/A"}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">
                        {new Date(biz.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}