import { db } from "@/db";
import { businesses, users, plans } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { 
  Search, MoreVertical, MapPin, Phone, Store, Clock, 
  CheckCircle2, Package, Users, CreditCard, Lock, 
  Plus, Edit, Trash2, Shield
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboard({ searchParams }) {
  // 🚀 Unwrap searchParams using await
  const resolvedParams = await searchParams;
  const tab = resolvedParams?.tab || "businesses";

  // 1. Fetch data selectively based on the active tab
  let allBusinesses = [];
  let allMarketers = [];
  let allPlans = [];

  if (tab === "businesses") {
    allBusinesses = await db.select().from(businesses).orderBy(desc(businesses.createdAt));
  } else if (tab === "marketers") {
    // Fetch users who specifically have the marketing role
    allMarketers = await db.select().from(users).where(eq(users.role, "marketing")).orderBy(desc(users.createdAt));
  } else if (tab === "plans") {
    allPlans = await db.select().from(plans);
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
      
      {/* ── HEADER & NAVIGATION ── */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
          Admin Control Panel
        </h1>
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 mt-6 border-b border-slate-200 pb-px">
          <TabLink currentTab={tab} name="businesses" label="Businesses" icon={<Store size={16} />} />
          <TabLink currentTab={tab} name="plans" label="Manage Plans" icon={<CreditCard size={16} />} />
          <TabLink currentTab={tab} name="marketers" label="Marketing Team" icon={<Users size={16} />} />
          <TabLink currentTab={tab} name="settings" label="Security" icon={<Lock size={16} />} />
        </div>
      </div>

      {/* ── TAB 1: BUSINESSES (Your existing code) ── */}
      {tab === "businesses" && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-slate-800">Client Directory</h2>
            <div className="relative max-w-xs w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search businesses..." className="w-full h-9 pl-9 pr-4 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none" />
            </div>
          </div>
          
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
                      </td>
                    </tr>
                  ) : (
                    allBusinesses.map((biz) => (
                      <tr key={biz.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center shrink-0 shadow-sm overflow-hidden" style={{ backgroundColor: `${biz.brandColor || '#3b82f6'}1A` }}>
                              {biz.logoUrl ? (
                                <img src={biz.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                              ) : (
                                <Store size={18} style={{ color: biz.brandColor || '#3b82f6' }} />
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 truncate max-w-[200px]">{biz.businessName}</p>
                              <p className="text-xs text-slate-500 truncate max-w-[200px]">{biz.category} · {biz.industry}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100 mb-1 block w-fit">{biz.planTier || 'smart'}</span>
                          {biz.isVerified ? (
                            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium"><CheckCircle2 size={12} /> Google Linked</span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 font-medium"><Clock size={12} /> Pending</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-900 text-[13px]">{biz.ownerName}</p>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500"><Phone size={11} /> {biz.whatsappNumber}</div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                            <Package size={13} /> {biz.shippingStatus || "in-production"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"><MoreVertical size={18} /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: MANAGE PLANS ── */}
      {tab === "plans" && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">Pricing & Billing Intervals</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2">
              <Plus size={16} /> Add Custom Plan
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Example Plan Cards */}
            {["Monthly", "Quarterly", "Half-Yearly", "Yearly"].map((interval) => (
              <div key={interval} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group">
                <button className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 rounded-md opacity-0 group-hover:opacity-100 transition-all">
                  <Edit size={14} />
                </button>
                <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-1">{interval}</div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">₹Custom<span className="text-sm font-medium text-slate-500">/{interval.toLowerCase()}</span></h3>
                <p className="text-sm text-slate-500 mb-6">Manage the base pricing for your standard offering.</p>
                <button className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg text-sm font-semibold transition-colors">
                  Edit Prices
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB 3: MARKETING TEAM ── */}
      {tab === "marketers" && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Marketing Team</h2>
              <p className="text-sm text-slate-500">Add marketing agents and manage their login access.</p>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2">
              <Plus size={16} /> Add Marketer
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                <tr>
                  <th className="px-6 py-4">Agent Details</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Date Added</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allMarketers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                      <Users size={32} className="mx-auto text-slate-300 mb-3" />
                      <p className="font-medium text-slate-900">No marketers added yet.</p>
                    </td>
                  </tr>
                ) : (
                  allMarketers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-100">
                          Marketing
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"><Edit size={16} /></button>
                          <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 4: ADMIN SETTINGS ── */}
      {tab === "settings" && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-xl">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">Admin Security</h2>
            <p className="text-sm text-slate-500">Update your super admin credentials.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl"><Shield size={24} /></div>
              <div>
                <h3 className="font-bold text-slate-900">Change Password</h3>
                <p className="text-xs text-slate-500">Ensure you use a strong, unique password.</p>
              </div>
            </div>

            <form className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-900 mb-1 block">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-900 mb-1 block">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-900 mb-1 block">Confirm New Password</label>
                <input type="password" placeholder="••••••••" className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none" />
              </div>
              
              <button type="button" className="w-full mt-2 bg-slate-900 text-white h-10 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors">
                Update Password
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// Helper Component for Tabs
function TabLink({ currentTab, name, label, icon }) {
  const isActive = currentTab === name;
  return (
    <Link 
      href={`?tab=${name}`}
      className={`flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-medium transition-colors ${
        isActive 
          ? "border-blue-600 text-blue-700 bg-blue-50/50" 
          : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
      }`}
    >
      {icon} {label}
    </Link>
  );
}