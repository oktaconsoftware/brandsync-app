import { db } from "@/db";
import { businesses } from "@/db/schema";
import { desc } from "drizzle-orm";
import { 
  Search, 
  MoreVertical, 
  MapPin, 
  Phone, 
  Store,
  Clock,
  CheckCircle2,
  Package
} from "lucide-react";

export const dynamic = "force-dynamic"; // Ensures the dashboard always shows fresh data

export default async function AdminDashboard() {
  // 1. Fetch all registered businesses from the database (newest first)
  const allBusinesses = await db
    .select()
    .from(businesses)
    .orderBy(desc(businesses.createdAt));

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
            Registered Businesses
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your clients, view hardware status, and track deployments.
          </p>
        </div>
        
        {/* SEARCH BAR (Visual only for now) */}
        <div className="relative max-w-xs w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search businesses..." 
            className="w-full h-10 pl-9 pr-4 rounded-lg border border-slate-200 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
          />
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Business Detail</th>
                <th className="px-6 py-4">Plan & Google</th>
                <th className="px-6 py-4">Contact Info</th>
                <th className="px-6 py-4">Hardware Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allBusinesses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                    <Store size={32} className="mx-auto text-slate-300 mb-3" />
                    <p className="font-medium text-slate-900">No businesses yet</p>
                    <p className="text-xs mt-1">Onboard your first client to see them here.</p>
                  </td>
                </tr>
              ) : (
                allBusinesses.map((biz) => (
                  <tr key={biz.id} className="hover:bg-slate-50/50 transition-colors">
                    
                    {/* COLUMN 1: Business Identity */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center shrink-0 shadow-sm overflow-hidden"
                          style={{ backgroundColor: `${biz.brandColor}1A` }}
                        >
                          {biz.logoUrl ? (
                            <img src={biz.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                          ) : (
                            <Store size={18} style={{ color: biz.brandColor }} />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 truncate max-w-[200px]">
                            {biz.businessName}
                          </p>
                          <p className="text-xs text-slate-500 truncate max-w-[200px]">
                            {biz.category} · {biz.industry}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* COLUMN 2: Plan & Google Status */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5 items-start">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                          {biz.planTier}
                        </span>
                        {biz.isVerified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                            <CheckCircle2 size={12} /> Google Linked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 font-medium">
                            <Clock size={12} /> Google Pending
                          </span>
                        )}
                      </div>
                    </td>

                    {/* COLUMN 3: Contact */}
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <p className="font-medium text-slate-900 text-[13px]">{biz.ownerName}</p>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Phone size={11} /> {biz.whatsappNumber}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate max-w-[150px]">
                          <MapPin size={11} /> {biz.city}, {biz.state}
                        </div>
                      </div>
                    </td>

                    {/* COLUMN 4: Hardware Status */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                        <Package size={13} /> {biz.shippingStatus || "in-production"}
                      </span>
                    </td>

                    {/* COLUMN 5: Actions */}
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                    
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}