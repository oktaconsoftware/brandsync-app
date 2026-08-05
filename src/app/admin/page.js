import { db } from "@/db";
import { businesses, users, plans } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import {
  Search,
  MoreVertical,
  Phone,
  Store,
  Clock,
  CheckCircle2,
  Package,
  Users,
  CreditCard,
  Lock,
  Plus,
  Edit,
  Trash2,
  Shield,
} from "lucide-react";
import { PlansSection } from "./PlansSection";

export const dynamic = "force-dynamic";

// ── SERVER ACTION FOR UPDATING PLAN PRICE ──
async function updatePlanPriceAction(formData) {
  "use server";
  const planId = Number(formData.get("planId"));
  const interval = formData.get("interval");

  if (!planId) return;

  if (interval === "monthly") {
    const monthlyPrice = Number(formData.get("monthlyPrice"));
    const quarterlyPrice = Number(formData.get("quarterlyPrice"));
    const halfyearlyPrice = Number(formData.get("halfyearlyPrice"));
    const yearlyPrice = Number(formData.get("yearlyPrice"));

    await db
      .update(plans)
      .set({
        monthlyPrice,
        quarterlyPrice,
        halfyearlyPrice,
        yearlyPrice,
        updatedAt: new Date(),
      })
      .where(eq(plans.id, planId));
  } else {
    const newPrice = Number(formData.get("price"));
    const fieldMap = {
      quarterly: "quarterlyPrice",
      halfyearly: "halfyearlyPrice",
      yearly: "yearlyPrice",
    };

    const field = fieldMap[interval];
    if (field && !isNaN(newPrice)) {
      await db
        .update(plans)
        .set({
          [field]: newPrice,
          updatedAt: new Date(),
        })
        .where(eq(plans.id, planId));
    }
  }

  revalidatePath("/admin");
}

export default async function AdminDashboard({ searchParams }) {
  const resolvedParams = await searchParams;
  const tab = resolvedParams?.tab || "businesses";

  let allBusinesses = [];
  let allMarketers = [];
  let allPlans = [];

  if (tab === "businesses") {
    allBusinesses = await db
      .select()
      .from(businesses)
      .orderBy(desc(businesses.createdAt));
  } else if (tab === "marketers") {
    allMarketers = await db
      .select()
      .from(users)
      .where(eq(users.role, "marketing"))
      .orderBy(desc(users.createdAt));
  } else if (tab === "plans") {
    allPlans = await db.select().from(plans);
  }

  const planRecord = allPlans[0] || null;

  return (
    <div className="flex min-h-screen bg-slate-50/50 text-slate-800">
      {/* ── LEFT SIDE PANEL NAVIGATION ── */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 min-h-screen sticky top-0 h-screen">
        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Navigation
          </p>
          <SidebarLink
            currentTab={tab}
            name="businesses"
            label="Businesses"
            icon={<Store size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="plans"
            label="Manage Plans"
            icon={<CreditCard size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="marketers"
            label="Marketing Team"
            icon={<Users size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="settings"
            label="Security"
            icon={<Lock size={18} />}
          />
        </nav>
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full overflow-x-hidden">
        <div className="mb-8 pb-4 border-b border-slate-200/60 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Admin Control Panel
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage system operations, clients, and platform security.
            </p>
          </div>
        </div>

        {/* ── TAB 1: BUSINESSES ── */}
        {tab === "businesses" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-slate-800">
                Client Directory
              </h2>
              <div className="relative max-w-xs w-full">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search businesses..."
                  className="w-full h-9 pl-9 pr-4 bg-white rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
                />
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
                        <td
                          colSpan="5"
                          className="px-6 py-12 text-center text-slate-500"
                        >
                          <Store
                            size={32}
                            className="mx-auto text-slate-300 mb-3"
                          />
                          <p className="font-medium text-slate-900">
                            No businesses yet
                          </p>
                        </td>
                      </tr>
                    ) : (
                      allBusinesses.map((biz) => (
                        <tr
                          key={biz.id}
                          className="hover:bg-slate-50/50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center shrink-0 shadow-sm overflow-hidden"
                                style={{
                                  backgroundColor: `${biz.brandColor || "#3b82f6"}1A`,
                                }}
                              >
                                {biz.logoUrl ? (
                                  <img
                                    src={biz.logoUrl}
                                    alt="Logo"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Store
                                    size={18}
                                    style={{
                                      color: biz.brandColor || "#3b82f6",
                                    }}
                                  />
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
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100 mb-1 block w-fit">
                              {biz.planTier || "smart"}
                            </span>
                            {biz.isVerified ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                                <CheckCircle2 size={12} /> Google Linked
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 font-medium">
                                <Clock size={12} /> Pending
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-slate-900 text-[13px]">
                              {biz.ownerName}
                            </p>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                              <Phone size={11} /> {biz.whatsappNumber}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                              <Package size={13} />{" "}
                              {biz.shippingStatus || "in-production"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer">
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
        )}

        {/* ── TAB 2: PLANS ── */}
        {tab === "plans" && (
          <PlansSection planRecord={planRecord} updateAction={updatePlanPriceAction} />
        )}

        {/* ── TAB 3: MARKETING TEAM ── */}
        {tab === "marketers" && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Marketing Team
                </h2>
                <p className="text-sm text-slate-500">
                  Add marketing agents and manage their login access.
                </p>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2 cursor-pointer">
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
                      <td
                        colSpan="4"
                        className="px-6 py-12 text-center text-slate-500"
                      >
                        <Users
                          size={32}
                          className="mx-auto text-slate-300 mb-3"
                        />
                        <p className="font-medium text-slate-900">
                          No marketers added yet.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    allMarketers.map((user) => (
                      <tr key={user.id} className="hover:bg-slate-50/50">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">
                            {user.name}
                          </p>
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
                            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer">
                              <Edit size={16} />
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer">
                              <Trash2 size={16} />
                            </button>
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
              <h2 className="text-lg font-bold text-slate-800">
                Admin Security
              </h2>
              <p className="text-sm text-slate-500">
                Update your super admin credentials.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Change Password</h3>
                  <p className="text-xs text-slate-500">
                    Ensure you use a strong, unique password.
                  </p>
                </div>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-900 mb-1 block">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-900 mb-1 block">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-900 mb-1 block">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
                  />
                </div>

                <button
                  type="button"
                  className="w-full mt-2 bg-slate-900 text-white h-10 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ── HELPER COMPONENT FOR SIDEBAR LINKS ──
function SidebarLink({ currentTab, name, label, icon }) {
  const isActive = currentTab === name;
  return (
    <Link
      href={`?tab=${name}`}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
        isActive
          ? "bg-blue-50 text-blue-600 font-semibold shadow-xs"
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      <span className={isActive ? "text-blue-600" : "text-slate-400"}>
        {icon}
      </span>
      <span>{label}</span>
    </Link>
  );
}