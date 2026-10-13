import { db } from "@/db";
import { plans } from "@/db/schema";
import { Toaster } from "react-hot-toast";

import {
  Store,
  Tag,
  CreditCard,
  Users,
  Megaphone,
  Headset,
  ClipboardList,
  Lock,
  Menu,
  X,
  FileSearch,
  Tv,
  Image as ImageIcon,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import BusinessSection from "./BusinessSection";
import CategoriesSection from "./CategoriesSection";
import { PlansSection } from "./PlansSection";
import MarketersSection from "./MarketersSection";
import AdvertisementsSection from "./AdvertisementsSection";
import AnnouncementsSection from "./AnnouncementsSection";
import SupportPersonSection from "./SupportPersonSection";
import SupportTicketSection from "./SupportTicketSection";
import { AdminSettingsSection } from "./AdminSettingsSection";
import FestivalSync from "./festivalsync";
import BrandPostTemplateSection from "./Brandposttemplateupload";
import SignOutButton from "../components/SignOutButton";

export const dynamic = "force-dynamic";

/* =========================================================
   ADMIN NAVIGATION
========================================================= */

const ADMIN_NAVIGATION = [
  {
    name: "businesses",
    label: "Businesses",
    icon: Store,
    group: "Management",
  },
  {
    name: "categories",
    label: "Categories",
    icon: Tag,
    group: "Management",
  },
  {
    name: "plans",
    label: "Manage Plans",
    icon: CreditCard,
    group: "Management",
  },
  {
    name: "marketers",
    label: "Marketing Team",
    icon: Users,
    group: "Team",
  },
  {
    name: "announcements",
    label: "Announcements",
    icon: Megaphone,
    group: "Communication",
  },
  {
    name: "supportPerson",
    label: "Support Persons",
    icon: Headset,
    group: "Support",
  },
  {
    name: "supportTickets",
    label: "Support Tickets",
    icon: ClipboardList,
    group: "Support",
  },
  {
    name: "festivalsync",
    label: "Festival Sync",
    icon: FileSearch,
    group: "Marketing Tools",
  },
  {
    name: "advertisements",
    label: "Advertisements",
    icon: Tv,
    group: "Marketing Tools",
  },
  {
    name: "brandPostTemplates",
    label: "Brand Post Templates",
    icon: ImageIcon,
    group: "Marketing Tools",
  },
  {
    name: "settings",
    label: "Security",
    icon: Lock,
    group: "System",
  },
];

const TAB_TITLES = {
  businesses: "Businesses",
  categories: "Categories",
  plans: "Manage Plans",
  marketers: "Marketing Team",
  announcements: "Announcements",
  supportPerson: "Support Persons",
  supportTickets: "Support Tickets",
  festivalsync: "Festival Sync",
  advertisements: "Advertisements",
  brandPostTemplates: "Brand Post Templates",
  settings: "Security Settings",
};

/* =========================================================
   ADMIN DASHBOARD
========================================================= */

export default async function AdminDashboard({
  searchParams,
}) {
  const resolvedParams = await searchParams;

  const requestedTab = resolvedParams?.tab;

  const allowedTabs = ADMIN_NAVIGATION.map(
    (item) => item.name
  );

  const tab = allowedTabs.includes(requestedTab)
    ? requestedTab
    : "businesses";

  let allPlans = [];

  if (tab === "plans") {
    allPlans = await db.select().from(plans);
  }

  const planRecord = allPlans[0] || null;

  const activeTabTitle =
    TAB_TITLES[tab] || "Admin Dashboard";

  return (
    <div className="relative flex h-[100dvh] w-full overflow-hidden bg-[#f6f8fc] text-slate-800 antialiased">
      {/* =====================================================
          TOAST NOTIFICATIONS
      ===================================================== */}

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: "13px",
            borderRadius: "14px",
            padding: "12px 16px",
            maxWidth: "calc(100vw - 24px)",
          },
        }}
      />

      {/* =====================================================
          MOBILE MENU CHECKBOX

          CSS-only navigation drawer.
          No client-side state is needed for the menu.
      ===================================================== */}

      <input
        type="checkbox"
        id="mobile-menu-toggle"
        className="peer sr-only"
        aria-label="Toggle admin navigation"
      />

      {/* =====================================================
          MOBILE SIDEBAR BACKDROP
      ===================================================== */}

      <label
        htmlFor="mobile-menu-toggle"
        aria-label="Close navigation menu"
        className="fixed inset-0 z-40 hidden cursor-pointer bg-slate-950/45 backdrop-blur-[2px] peer-checked:block md:hidden"
      />

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside
        className="
          fixed inset-y-0 left-0 z-50
          flex h-[100dvh] w-[min(85vw,18rem)]
          max-w-[18rem] -translate-x-full
          flex-col border-r border-slate-200
          bg-white shadow-2xl
          transition-transform duration-300 ease-out
          peer-checked:translate-x-0
          md:sticky md:top-0 md:z-20
          md:h-[100dvh] md:w-64 md:max-w-64
          md:translate-x-0 md:shadow-none
        "
      >
        {/* Sidebar Header */}

        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-4 pb-4 pt-[calc(env(safe-area-inset-top)+1rem)] md:pt-5">
          <a
            href="/admin?tab=businesses"
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#3956BC] text-white shadow-md shadow-blue-900/10">
              <ShieldCheck size={23} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-base font-bold tracking-tight text-slate-900">
                BrandSync
              </p>

              <p className="text-[11px] font-medium text-slate-500">
                Admin Console
              </p>
            </div>
          </a>

          {/* Mobile close button */}

          <label
            htmlFor="mobile-menu-toggle"
            aria-label="Close sidebar"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100 active:scale-95 md:hidden"
          >
            <X size={19} />
          </label>
        </div>

        {/* Sidebar Navigation */}

        <nav
          aria-label="Admin navigation"
          className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-3 py-5 [scrollbar-width:thin]"
        >
          {[
            "Management",
            "Team",
            "Communication",
            "Support",
            "Marketing Tools",
            "System",
          ].map((group) => {
            const items =
              ADMIN_NAVIGATION.filter(
                (item) =>
                  item.group === group
              );

            if (!items.length) {
              return null;
            }

            return (
              <div key={group}>
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {group}
                </p>

                <div className="space-y-1">
                  {items.map((item) => (
                    <SidebarLink
                      key={item.name}
                      currentTab={tab}
                      name={item.name}
                      label={item.label}
                      icon={item.icon}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}

        {/* Sidebar Footer */}

<div className="shrink-0 border-t border-slate-100 bg-white px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)+5rem)] md:pb-6">


  <SignOutButton />
</div>
      </aside>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main
        id="admin-main-content"
        className="relative flex h-[100dvh] min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain"
      >
        <div className="mx-auto w-full min-w-0 max-w-[1600px] px-3 pb-8 pt-3 sm:px-5 sm:pb-10 sm:pt-5 md:px-7 md:pt-7 lg:px-10 lg:pt-8">
          {/* =================================================
              PAGE HEADER
          ================================================= */}

          <header
            className="
              sticky top-0 z-30
              -mx-3 mb-5 flex items-center
              justify-between gap-3
              border-b border-slate-200/80
              bg-[#f6f8fc]/95 px-3 pb-4
              pt-[calc(env(safe-area-inset-top)+0.65rem)]
              backdrop-blur-xl
              sm:static sm:mx-0 sm:mb-7
              sm:border-b sm:bg-transparent
              sm:px-0 sm:pb-5 sm:pt-0
              sm:backdrop-blur-none
            "
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {/* Mobile menu trigger */}

              <label
                htmlFor="mobile-menu-toggle"
                aria-label="Open admin navigation"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-95 md:hidden"
              >
                <Menu size={20} />
              </label>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-[#3956BC] sm:inline">
                    ADMINISTRATION
                  </span>

                  <span className="hidden text-slate-300 sm:inline">
                    /
                  </span>

                  <span className="truncate text-[10px] font-semibold text-slate-500 sm:text-xs">
                    {activeTabTitle}
                  </span>
                </div>

                <h1 className="break-words text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
                  Admin Control Panel
                </h1>

                <p className="mt-1 hidden max-w-xl text-xs leading-relaxed text-slate-500 sm:block sm:text-sm">
                  Manage businesses, subscriptions,
                  teams, marketing and platform security.
                </p>
              </div>
            </div>

            {/* Current tab indicator */}

            <div className="hidden shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm lg:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              System active
            </div>
          </header>

          {/* =================================================
              TAB CONTENT

              The wrapper prevents wide tab content from
              expanding the entire mobile viewport.
          ================================================= */}

          <div className="min-w-0 w-full max-w-full">
            {tab === "businesses" && (
              <BusinessSection />
            )}

            {tab === "categories" && (
              <CategoriesSection />
            )}

            {tab === "plans" && (
              <PlansSection
                planRecord={planRecord}
              />
            )}

            {tab === "marketers" && (
              <MarketersSection />
            )}

            {tab === "announcements" && (
              <AnnouncementsSection />
            )}

            {tab === "supportPerson" && (
              <SupportPersonSection />
            )}

            {tab === "supportTickets" && (
              <SupportTicketSection />
            )}

            {tab === "festivalsync" && (
              <FestivalSync />
            )}

            {tab === "advertisements" && (
              <AdvertisementsSection />
            )}

            {tab === "settings" && (
              <AdminSettingsSection />
            )}

            {tab === "brandPostTemplates" && (
              <BrandPostTemplateSection />
            )}
          </div>

          {/* =================================================
              FOOTER
          ================================================= */}

          <footer className="mt-8 border-t border-slate-200/70 pt-4 pb-2">
            <div className="flex flex-col gap-1 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
              <p className="text-[11px] font-medium text-slate-500">
                BrandSync Admin Console
              </p>

              <p className="text-[10px] text-slate-400">
                Manage your platform from one place.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   SIDEBAR LINK
========================================================= */

function SidebarLink({
  currentTab,
  name,
  label,
  icon: Icon,
}) {
  const isActive = currentTab === name;

  return (
    <a
      href={`/admin?tab=${encodeURIComponent(name)}`}
      aria-current={
        isActive ? "page" : undefined
      }
      className={`
        group relative flex min-h-11
        w-full items-center gap-3
        rounded-xl px-3 py-2.5
        text-sm transition-all duration-150
        active:scale-[0.99]
        ${
          isActive
            ? "bg-blue-50 font-semibold text-[#3956BC] ring-1 ring-blue-100"
            : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        }
      `}
    >
      {isActive && (
        <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#3956BC]" />
      )}

      <span
        className={`
          flex h-9 w-9 shrink-0
          items-center justify-center
          rounded-xl transition-colors
          ${
            isActive
              ? "bg-white text-[#3956BC] shadow-sm"
              : "bg-slate-50 text-slate-400 group-hover:bg-white group-hover:text-slate-700"
          }
        `}
      >
        <Icon size={18} strokeWidth={1.8} />
      </span>

      <span className="min-w-0 flex-1 break-words leading-snug">
        {label}
      </span>

      {isActive && (
        <ChevronRight
          size={15}
          className="shrink-0 text-[#3956BC]"
        />
      )}
    </a>
  );
}