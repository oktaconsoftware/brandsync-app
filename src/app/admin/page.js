import { db } from "@/db";
import { users, plans } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import {
  Search,
  MoreVertical,
  Phone,
  Store,
  Tag,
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
  Image ,
  Menu,
  X,
  FileSearch,
  Tv,
} from "lucide-react";
import { Toaster } from "react-hot-toast";

import { PlansSection } from "./PlansSection";
import BusinessSection from "./BusinessSection";
import { AdminSettingsSection } from "./AdminSettingsSection";
import MarketersSection from "./MarketersSection";
import AdvertisementsSection from "./AdvertisementsSection";
import AnnouncementsSection from "./AnnouncementsSection";
import SupportPersonSection from "./SupportPersonSection";
import SupportTicketSection from "./SupportTicketSection";
import SignOutButton from "../components/SignOutButton";
import CategoriesSection from "./CategoriesSection";
import FestivalSync from "./festivalsync";
import BrandPostTemplateSection from "./Brandposttemplateupload";
export const dynamic = "force-dynamic";

export default async function AdminDashboard({ searchParams }) {
  const resolvedParams = await searchParams;
  const tab = resolvedParams?.tab || "businesses";

  let allMarketers = [];
  let allPlans = [];

  if (tab === "marketers") {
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
    <div className="flex h-screen overflow-hidden bg-slate-50/50 text-slate-800 relative">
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
        <div className="pt-[calc(1rem+var(--safe-area-top))] px-4 pb-4 border-b border-slate-100 flex items-center justify-between md:hidden">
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
            name="categories"
            label="Categories"
            icon={<Tag size={18} />}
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
            name="festivalsync"
            label="Festival Sync"
            icon={<FileSearch size={18} />}
          />
          <SidebarLink
            currentTab={tab}
            name="advertisements"
            label="Advertisements"
            icon={<Tv size={18} />}
          />
              <SidebarLink
                currentTab={tab}
                name="settings"
                label="Security"
                icon={<Lock size={18} />}
              />
              <SidebarLink
                currentTab={tab}
                name="brandPostTemplates"
                label="Brand Post Templates"
                icon={<Image size={18} />}
              />
        </nav>
        <div className="pb-[var(--safe-area-bottom)]">
            <SignOutButton />
        </div>
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full overflow-y-auto overflow-x-hidden h-full">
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
                Manage system operations, clients, and platform security
              </p>
            </div>
          </div>
        </div>

        {/* ── TAB 1: BUSINESSES ── */}
        {tab === "businesses" && <BusinessSection />}
        
        {/* ── TAB 2: CATEGORIES ── */}
        {tab === "categories" && <CategoriesSection />}

        {/* ── TAB 3: PLANS ── */}
        {tab === "plans" && (
          <PlansSection
            planRecord={planRecord}
          />
        )}

        {/* ── TAB 4: MARKETING TEAM ── */}
        {tab === "marketers" && <MarketersSection />}

        {/* ── TAB 5: Announcements SETTINGS ── */}
        {tab === "announcements" && <AnnouncementsSection />}

        {/* ── TAB 6: Support Team SETTINGS ── */}
        {tab === "supportPerson" && <SupportPersonSection />}

        {/* ── TAB 7: Support Tickets SETTINGS ── */}
        {tab === "supportTickets" && <SupportTicketSection />}

        {/* ── TAB 8: Festival Sync SETTINGS ── */}
        {tab === "festivalsync" && <FestivalSync />}

        {/* ── TAB 9: Advertisements SETTINGS ── */}
        {tab === "advertisements" && <AdvertisementsSection />}

        {/* ── TAB 10: ADMIN SETTINGS ── */}
        {tab === "settings" && <AdminSettingsSection />}

        {/* ── TAB 11: BRAND POST TEMPLATES ── */}
        {tab === "brandPostTemplates" && <BrandPostTemplateSection />}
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
