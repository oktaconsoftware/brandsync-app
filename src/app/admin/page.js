import { db } from "@/db";
import { businesses, users, plans } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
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
  Megaphone,
  Headset,
  ClipboardList,
  Plus,
  Edit,
  Trash2,
  Shield,
  LogOut,
  Menu,
  X,
  FileSearch,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import { PlansSection } from "./PlansSection";
import { AdminSettingsSection } from "./AdminSettingsSection";
import MarketersSection from "./MarketersSection";
import AnnouncementsSection from "./AnnouncementsSection";
import SupportPersonSection from "./SupportPersonSection";
import SupportTicketSection from "./SupportTicketSection";
import SignOutButton from "../components/SignOutButton";
import FestivalSync from "./festivalsync";
export const dynamic = "force-dynamic";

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
    <div className="flex min-h-screen bg-slate-50/50 text-slate-800 relative">
      {/* BrandSync standard toast container styled consistently with the rest of the app */}
      <Toaster 
        position="top-center" 
        toastOptions={{ 
          style: { 
            background: "#0f172a", 
            color: "#fff", 
            fontSize: "12px", 
            borderRadius: "14px" 
          } 
        }} 
      />

      {/* Mobile Menu Checkbox Hack */}
      <input type="checkbox" id="mobile-menu-toggle" className="peer hidden" />

      {/* Mobile Sidebar Backdrop overlay */}
      <label
        htmlFor="mobile-menu-toggle"
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 hidden peer-checked:block md:hidden cursor-pointer"
      />

      {/* ── LEFT SIDE PANEL NAVIGATION ── */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 h-screen transition-transform -translate-x-full peer-checked:translate-x-0 md:translate-x-0 md:sticky md:top-0 md:flex">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between md:hidden">
          <span className="font-bold text-slate-900 text-sm">Admin Navigation</span>
          <label htmlFor="mobile-menu-toggle" className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer">
            <X size={18} />
          </label>
        </div>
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
            name="announcements"
            label="Announcements"
            icon={<Megaphone size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="supportPerson"
            label="Support Persons"
            icon={<Headset size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="supportTickets"
            label="Support Tickets"
            icon={<ClipboardList size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="settings"
            label="Security"
            icon={<Lock size={18} />}
          />
            <SidebarLink
            currentTab={tab}
            name="festivalsync"
            label="Festival Sync"
            icon={<FileSearch size={18} />}
          />
        </nav>
        <SignOutButton/>
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full overflow-x-hidden">
        <div className="mb-8 pb-4 border-b border-slate-200/60 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <label
              htmlFor="mobile-menu-toggle"
              className="p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-lg md:hidden cursor-pointer border border-slate-200 bg-white shadow-2xs shrink-0 flex items-center justify-center"
            >
              <Menu size={18} />
            </label>
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                Admin Control Panel
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Manage system operations, clients, and platform security.
              </p>
            </div>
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
                                className="h-full w-30  object-cover shadow-sm transition-transform duration-300 group-hover:scale-105"
                              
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
          <PlansSection
            planRecord={planRecord}
          />
        )}

        {/* ── TAB 3: MARKETING TEAM ── */}
        {tab === "marketers" && <MarketersSection />}

        {/* ── TAB 4: Announcements SETTINGS ── */}
        {tab === "announcements" && <AnnouncementsSection />}

        {/* ── TAB 5: Support Team SETTINGS ── */}
        {tab === "supportPerson" && <SupportPersonSection />}

        {/* ── TAB 6: Support Tickets SETTINGS ── */}
        {tab === "supportTickets" && <SupportTicketSection />}

 {tab === "festivalsync" && <FestivalSync />}
        {/* ── TAB 7: ADMIN SETTINGS ── */}
        {tab === "settings" && <AdminSettingsSection />}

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
