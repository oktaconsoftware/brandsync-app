"use client";

import { 
  AppWindow, 
  Layers, 
  User, 
  KeyRound, 
  LogOut, 
  Bug, 
  CheckCircle, 
  Activity,
  ChevronRight,
  TrendingUp,
  Tag
} from "lucide-react";
import TicketList from "../components/TicketList";
import Profile from "../components/Profile";
import ChangePassword from "../components/ChangePassword";

export default function SoftwareDashboard({ 
  activeTab, 
  setActiveTab, 
  data, 
  onRefresh, 
  showToast, 
  handleLogout 
}) {
  const { stats, tickets, profile } = data || {};

  // Dynamically group tickets by category to show module distribution
  const categoryDistribution = tickets?.reduce((acc, t) => {
    const cat = t.category || "General";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {}) || {};

  // Dynamically group tickets by priority
  const priorityDistribution = tickets?.reduce((acc, t) => {
    const priority = t.priority || "normal";
    acc[priority] = (acc[priority] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="h-screen bg-slate-50 flex flex-col md:flex-row relative text-slate-800 antialiased font-normal overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 bg-slate-900 border-r border-indigo-950 text-slate-350 flex-col justify-between flex-shrink-0">
        <div>
          <div className="p-6 border-b border-indigo-950/80 flex items-center justify-between md:block">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0">
                <AppWindow size={16} />
              </div>
              <div>
                <h1 className="text-base font-bold text-white tracking-tight leading-tight">BrandSync</h1>
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">SaaS Dev Support</span>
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
                activeTab === "overview" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "hover:bg-indigo-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Layers size={16} /> Dashboard
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "tickets" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "hover:bg-indigo-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Bug size={16} /> Issue Tracker
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "profile" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "hover:bg-indigo-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <User size={16} /> User Settings
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "password" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "hover:bg-indigo-950/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              <KeyRound size={16} /> Access Control
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-indigo-950/60 hidden md:block">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3 overflow-hidden">
              {profile?.image ? (
                <img src={profile.image} alt={profile.name} className="w-10 h-10 rounded-xl object-cover border border-indigo-950 bg-slate-800" />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold flex-shrink-0">
                  {profile?.name?.charAt(0) || "S"}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">{profile?.name}</p>
                <p className="text-[10px] text-indigo-400 font-semibold tracking-wider uppercase truncate">{profile?.designation}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-950 hover:bg-rose-900/30 hover:text-rose-300 text-indigo-300 rounded-xl text-xs font-semibold transition-all border border-indigo-900/40 cursor-pointer"
          >
            <LogOut size={13} /> Exit Portal
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-16 md:pb-0">
        <header className="bg-white border-b border-indigo-50 px-6 md:px-8 pt-[calc(1rem+var(--safe-area-top))] pb-4 flex items-center justify-between sticky top-0 z-10 shadow-sm shadow-indigo-100/10">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-indigo-950 text-left">
              {activeTab === "overview" && "SaaS Issue Control Center"}
              {activeTab === "tickets" && "Bug & Module Tickets"}
              {activeTab === "profile" && "Account Preferences"}
              {activeTab === "password" && "Credentials & Keys"}
            </h2>
            <p className="text-xs text-indigo-500 font-medium text-left">Operator ID: <span className="font-mono text-slate-500">{profile?.email}</span></p>
          </div>
          <button 
            onClick={handleLogout}
            className="md:hidden text-slate-400 hover:text-indigo-650 p-2 rounded-lg cursor-pointer"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              
              {/* SaaS Metrics Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-indigo-100/50 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                  <div>
                    <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block mb-1">Assigned Load</span>
                    <h3 className="text-2xl font-extrabold text-indigo-950 font-sans">{stats?.total || 0}</h3>
                    <p className="text-[10px] text-indigo-550 mt-1 flex items-center gap-1 font-semibold">
                      <Activity size={10} /> Active Tasks
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-inner">
                    <Layers size={18} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-indigo-100/50 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                  <div>
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider block mb-1">Pending Sync</span>
                    <h3 className="text-2xl font-extrabold text-amber-600 font-sans">{stats?.open || 0}</h3>
                    <p className="text-[10px] text-amber-550 mt-1 flex items-center gap-1 font-semibold">
                      Needs Verification
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-inner">
                    <Activity size={18} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-indigo-100/50 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                  <div>
                    <span className="text-[10px] text-purple-500 font-bold uppercase tracking-wider block mb-1">In Execution</span>
                    <h3 className="text-2xl font-extrabold text-purple-600 font-sans">{(stats?.started || 0) + (stats?.in_process || 0)}</h3>
                    <p className="text-[10px] text-purple-550 mt-1 flex items-center gap-1 font-semibold">
                      Ongoing sprints
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 shadow-inner">
                    <Bug size={18} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-indigo-100/50 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                  <div>
                    <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider block mb-1">Deployed Fixes</span>
                    <h3 className="text-2xl font-extrabold text-emerald-600 font-sans">{stats?.closed || 0}</h3>
                    <p className="text-[10px] text-emerald-550 mt-1 flex items-center gap-1 font-semibold">
                      <CheckCircle size={10} /> Completed
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-inner">
                    <CheckCircle size={18} />
                  </div>
                </div>
              </div>

              {/* Dynamic Categorization Distribution Dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Module / Category breakdown */}
                <div className="bg-white p-6 rounded-2xl border border-indigo-100/50 shadow-sm lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between border-b border-indigo-50 pb-3">
                    <h3 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                      <Tag size={16} className="text-indigo-650" /> System Module Distribution
                    </h3>
                    <span className="text-xs text-indigo-400 font-semibold">Category Breakdown</span>
                  </div>

                  <div className="space-y-3.5">
                    {Object.entries(categoryDistribution).map(([category, count]) => {
                      const total = tickets?.length || 1;
                      const percentage = Math.round((count / total) * 100);

                      return (
                        <div key={category} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-indigo-900">{category}</span>
                            <span className="text-indigo-400">{count} issue{count > 1 ? "s" : ""} ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div 
                              style={{ width: `${percentage}%` }}
                              className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                            />
                          </div>
                        </div>
                      );
                    })}
                    {Object.keys(categoryDistribution).length === 0 && (
                      <p className="text-xs text-slate-400 italic text-center py-4">No issues categories registered.</p>
                    )}
                  </div>
                </div>

                {/* Priority distribution */}
                <div className="bg-white p-6 rounded-2xl border border-indigo-100/50 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-indigo-55 pb-3">
                    <h3 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
                      <TrendingUp size={16} className="text-indigo-600" /> Sprints & Priorities
                    </h3>
                  </div>

                  <div className="space-y-4 pt-1">
                    {["high", "normal", "low"].map((prio) => {
                      const count = priorityDistribution[prio] || 0;
                      const total = tickets?.length || 1;
                      const pct = Math.round((count / total) * 100);
                      const barColors = {
                        high: "bg-rose-500",
                        normal: "bg-indigo-500",
                        low: "bg-slate-400"
                      };

                      return (
                        <div key={prio} className="flex items-center justify-between gap-4 text-xs font-semibold">
                          <span className="w-16 capitalize text-indigo-900">{prio}</span>
                          <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <div 
                              style={{ width: `${pct}%` }}
                              className={`${barColors[prio] || "bg-indigo-600"} h-full rounded-full`}
                            />
                          </div>
                          <span className="w-8 text-right text-indigo-400">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Software Recent Tickets */}
              <div className="bg-white rounded-2xl border border-indigo-100/50 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-indigo-50 flex items-center justify-between bg-indigo-50/5">
                  <h3 className="font-bold text-indigo-950 text-sm md:text-base">Recent Software Backlog</h3>
                  <button 
                    onClick={() => setActiveTab("tickets")}
                    className="text-xs text-indigo-600 font-semibold hover:text-indigo-750 flex items-center gap-0.5 cursor-pointer"
                  >
                    View Backlog <ChevronRight size={13} />
                  </button>
                </div>
                
                <TicketList 
                  tickets={tickets} 
                  onRefresh={onRefresh} 
                  showToast={showToast} 
                  theme="software" 
                  limit={5} 
                  showSearchFilter={false} 
                />
              </div>
            </div>
          )}

          {activeTab === "tickets" && (
            <div className="space-y-6 font-sans">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-indigo-950">Active Software Sprint</h3>
              </div>
              <TicketList 
                tickets={tickets} 
                onRefresh={onRefresh} 
                showToast={showToast} 
                theme="software" 
              />
            </div>
          )}

          {activeTab === "profile" && (
            <Profile 
              profile={profile} 
              onRefresh={onRefresh} 
              showToast={showToast} 
              theme="software" 
            />
          )}

          {activeTab === "password" && (
            <ChangePassword 
              showToast={showToast} 
              theme="software" 
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-indigo-950/85 z-50 p-2 pb-[calc(0.5rem+var(--safe-area-bottom))] flex justify-around gap-1">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "overview" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "text-slate-405 hover:text-slate-200"
          }`}
        >
          <Layers size={16} className="mb-0.5" />
          <span>Dashboard</span>
        </button>
        <button
          onClick={() => setActiveTab("tickets")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "tickets" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "text-slate-405 hover:text-slate-200"
          }`}
        >
          <Bug size={16} className="mb-0.5" />
          <span>Tracker</span>
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "profile" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "text-slate-405 hover:text-slate-200"
          }`}
        >
          <User size={16} className="mb-0.5" />
          <span>Settings</span>
        </button>
        <button
          onClick={() => setActiveTab("password")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
            activeTab === "password" ? "bg-indigo-600 text-white shadow-md shadow-indigo-650/10" : "text-slate-405 hover:text-slate-200"
          }`}
        >
          <KeyRound size={16} className="mb-0.5" />
          <span>Access</span>
        </button>
      </nav>
    </div>
  );
}
