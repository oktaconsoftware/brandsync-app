"use client";

import { 
  BarChart3, 
  Coins, 
  User, 
  KeyRound, 
  LogOut, 
  DollarSign,
  TrendingUp,
  Receipt,
  FileSpreadsheet,
  CheckCircle2
} from "lucide-react";
import TicketList from "../components/TicketList";
import Profile from "../components/Profile";
import ChangePassword from "../components/ChangePassword";

export default function FinanceDashboard({ 
  activeTab, 
  setActiveTab, 
  data, 
  onRefresh, 
  showToast, 
  handleLogout 
}) {
  const { stats, tickets, profile } = data || {};

  // Open vs Closed stats
  const openCount = stats?.open || 0;
  const closedCount = stats?.closed || 0;
  const maxCount = Math.max(openCount, closedCount, 1);

  // Status breakdown values
  const startedCount = stats?.started || 0;
  const inProcessCount = stats?.in_process || 0;

  return (
    <div className="h-screen bg-slate-50 flex flex-col md:flex-row relative text-slate-800 antialiased font-normal overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 bg-slate-950 text-slate-350 flex-col justify-between flex-shrink-0">
        <div>
          <div className="p-6 border-b border-slate-900 flex items-center justify-between md:block">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white shrink-0">
                <Coins size={16} />
              </div>
              <div>
                <h1 className="text-base font-bold text-white tracking-tight leading-tight">BrandSync</h1>
                <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider block">Billing Operations</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg cursor-pointer"
              title="Logout"
            >
              <LogOut className="text-xl" />
            </button>
          </div>
          <nav className="p-4 space-y-1 flex md:flex-col overflow-x-auto md:overflow-visible gap-1 md:gap-0">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "overview" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              <BarChart3 size={16} /> Analytics
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "tickets" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Receipt size={16} /> Billing Queue
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "profile" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              <User size={16} /> User Account
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "password" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
              }`}
            >
              <KeyRound size={16} /> Security Control
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-900 hidden md:block">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3 overflow-hidden">
              {profile?.image ? (
                <img src={profile.image} alt={profile.name} className="w-10 h-10 rounded-full object-cover border border-slate-800 bg-slate-900" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold flex-shrink-0 border border-slate-800">
                  {profile?.name?.charAt(0) || "F"}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">{profile?.name}</p>
                <p className="text-[10px] text-teal-400 font-semibold tracking-wider uppercase truncate">{profile?.designation}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-rose-900/30 hover:text-rose-300 text-slate-400 rounded-xl text-xs font-semibold transition-all border border-slate-800 cursor-pointer"
          >
            <LogOut size={13} /> Exit Operations
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-16 md:pb-0">
        <header className="bg-white border-b border-slate-200 px-6 md:px-8 pt-[calc(1rem+var(--safe-area-top))] pb-4 flex items-center justify-between sticky top-0 z-10 shadow-sm shadow-slate-100/10">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-slate-800 text-left">
              {activeTab === "overview" && "Billing Support Analytics"}
              {activeTab === "tickets" && "Billing & Support Ledger"}
              {activeTab === "profile" && "Profile Parameters"}
              {activeTab === "password" && "Access & Credentials"}
            </h2>
            <p className="text-xs text-slate-400 font-medium text-left">Designation: <span className="font-mono text-slate-500 capitalize">{profile?.designation}</span></p>
          </div>
          <button 
            onClick={handleLogout}
            className="md:hidden text-slate-400 hover:text-teal-650 p-2 rounded-lg cursor-pointer"
            title="Logout"
          >
            <LogOut className="text-xl" />
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              
              {/* Financial visual charts section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* 1. Bar Chart: Open vs Closed */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2 space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <BarChart3 size={16} className="text-teal-600" /> Ticket Load: Open vs Closed
                      </h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Compares unresolved requests to solved cases</p>
                    </div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">Real-time stats</span>
                  </div>

                  {/* HTML Bar Graph */}
                  <div className="flex items-end justify-around h-64 pt-6 px-4 relative">
                    {/* Y Axis Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-12 pt-6">
                      <div className="border-b border-dashed border-slate-100 w-full" />
                      <div className="border-b border-dashed border-slate-100 w-full" />
                      <div className="border-b border-dashed border-slate-100 w-full" />
                      <div className="border-b border-dashed border-slate-200 w-full" />
                    </div>

                    {/* Open Bar */}
                    <div className="flex-1 max-w-[120px] flex flex-col items-center gap-2 group z-10">
                      <div className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 shadow-sm">
                        {openCount}
                      </div>
                      <div 
                        style={{ height: `${(openCount / maxCount) * 120}px` }} 
                        className="w-full bg-gradient-to-t from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 rounded-t-xl transition-all duration-500 shadow-lg shadow-amber-500/10 min-h-[8px]"
                      />
                      <span className="text-xs font-semibold text-slate-600 mt-1">Open Tickets</span>
                    </div>

                    {/* Closed Bar */}
                    <div className="flex-1 max-w-[120px] flex flex-col items-center gap-2 group z-10">
                      <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 shadow-sm">
                        {closedCount}
                      </div>
                      <div 
                        style={{ height: `${(closedCount / maxCount) * 120}px` }} 
                        className="w-full bg-gradient-to-t from-teal-500 to-emerald-450 hover:from-teal-650 hover:to-emerald-500 rounded-t-xl transition-all duration-500 shadow-lg shadow-teal-500/10 min-h-[8px]"
                      />
                      <span className="text-xs font-semibold text-slate-600 mt-1">Closed Tickets</span>
                    </div>
                  </div>
                </div>

                {/* 2. Side Panel: Priority & Queue Breakdown */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <TrendingUp size={16} className="text-teal-600" /> Queue Health
                      </h3>
                    </div>

                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center text-xs border-b border-slate-50 pb-2">
                        <span className="text-slate-500 flex items-center gap-1.5"><DollarSign size={13} className="text-teal-600" /> Open Tickets</span>
                        <span className="font-bold text-slate-800 font-mono">{openCount}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-b border-slate-50 pb-2">
                        <span className="text-slate-500 flex items-center gap-1.5"><FileSpreadsheet size={13} className="text-blue-500" /> Started Work</span>
                        <span className="font-bold text-slate-800 font-mono">{startedCount}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-b border-slate-50 pb-2">
                        <span className="text-slate-500 flex items-center gap-1.5"><Receipt size={13} className="text-purple-500" /> In Process</span>
                        <span className="font-bold text-slate-800 font-mono">{inProcessCount}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500 flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-500" /> Settled Cases</span>
                        <span className="font-bold text-emerald-600 font-mono">{closedCount}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-teal-50 border border-teal-100 p-4 rounded-xl text-center text-xs text-teal-800 font-semibold leading-relaxed">
                    Total workload queue consists of {stats?.total || 0} financial issues.
                  </div>
                </div>
              </div>

              {/* Finance Recent Assigned Ledger */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                  <h3 className="font-bold text-slate-800 text-sm md:text-base">Recent Ledger Entries</h3>
                  <button 
                    onClick={() => setActiveTab("tickets")}
                    className="text-xs text-teal-600 font-bold hover:underline cursor-pointer"
                  >
                    View All →
                  </button>
                </div>
                
                <TicketList 
                  tickets={tickets} 
                  onRefresh={onRefresh} 
                  showToast={showToast} 
                  theme="finance" 
                  limit={5} 
                  showSearchFilter={false} 
                />
              </div>
            </div>
          )}

          {activeTab === "tickets" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-800">Operational Billing Queue</h3>
              </div>
              <TicketList 
                tickets={tickets} 
                onRefresh={onRefresh} 
                showToast={showToast} 
                theme="finance" 
              />
            </div>
          )}

          {activeTab === "profile" && (
            <Profile 
              profile={profile} 
              onRefresh={onRefresh} 
              showToast={showToast} 
              theme="finance" 
            />
          )}

          {activeTab === "password" && (
            <ChangePassword 
              showToast={showToast} 
              theme="finance" 
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-900 z-50 p-2 pb-[calc(0.5rem+var(--safe-area-bottom))] flex justify-around gap-1">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "overview" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <BarChart3 size={16} className="mb-0.5" />
          <span>Analytics</span>
        </button>
        <button
          onClick={() => setActiveTab("tickets")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "tickets" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Receipt size={16} className="mb-0.5" />
          <span>Queue</span>
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "profile" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <User size={16} className="mb-0.5" />
          <span>Account</span>
        </button>
        <button
          onClick={() => setActiveTab("password")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "password" ? "bg-teal-600 text-white shadow-md shadow-teal-500/10" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <KeyRound size={16} className="mb-0.5" />
          <span>Security</span>
        </button>
      </nav>
    </div>
  );
}
