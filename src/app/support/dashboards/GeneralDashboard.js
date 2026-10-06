"use client";

import { 
  LayoutDashboard, 
  Ticket, 
  User, 
  KeyRound, 
  LogOut, 
  Clock, 
  PlayCircle, 
  Hourglass, 
  CheckCircle2
} from "lucide-react";
import TicketList from "../components/TicketList";
import Profile from "../components/Profile";
import ChangePassword from "../components/ChangePassword";

export default function GeneralDashboard({ 
  activeTab, 
  setActiveTab, 
  data, 
  onRefresh, 
  showToast, 
  handleLogout 
}) {
  const { stats, tickets, profile } = data || {};

  return (
    <div className="h-screen bg-gray-100 flex flex-col md:flex-row relative text-gray-700 antialiased font-normal overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 bg-slate-900 text-slate-300 flex-col justify-between flex-shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center justify-between md:block">
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide">BrandSync</h1>
              <span className="text-xs text-blue-450 font-semibold uppercase tracking-wider">General Support</span>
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
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "overview" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <LayoutDashboard size={18} /> Overview
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "tickets" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <Ticket size={18} /> Assigned Tickets
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "profile" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <User size={18} /> Profile Settings
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "password" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <KeyRound size={18} /> Change Password
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 hidden md:block">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3 overflow-hidden">
              {profile?.image ? (
                <img src={profile.image} alt={profile.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold flex-shrink-0">
                  {profile?.name?.charAt(0) || "S"}
                </div>
              )}
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">{profile?.name}</p>
                <p className="text-xs text-slate-400 truncate">{profile?.designation || "Support Agent"}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-red-600/20 hover:text-red-400 text-slate-300 rounded-lg text-xs font-semibold transition-colors border border-slate-700 cursor-pointer"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-16 md:pb-0">
        <header className="bg-white border-b border-gray-200 px-6 md:px-8 pt-[calc(1rem+var(--safe-area-top))] pb-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-gray-800 capitalize text-left">
              {activeTab === "overview" && "General Support Dashboard"}
              {activeTab === "tickets" && "Assigned Support Tickets"}
              {activeTab === "profile" && "Profile Management"}
              {activeTab === "password" && "Security & Password"}
            </h2>
            <p className="text-xs text-gray-500 font-normal text-left">Welcome back, {profile?.name}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="md:hidden text-gray-400 hover:text-red-650 p-2 rounded-lg cursor-pointer animate-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* 5 Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Total Tickets</p>
                    <h3 className="text-2xl font-bold text-gray-800 mt-1">{stats?.total || 0}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg flex-shrink-0">
                    <Ticket size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Open</p>
                    <h3 className="text-2xl font-bold text-amber-600 mt-1">{stats?.open || 0}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg flex-shrink-0">
                    <Clock size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Started</p>
                    <h3 className="text-2xl font-bold text-blue-600 mt-1">{stats?.started || 0}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg flex-shrink-0">
                    <PlayCircle size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">In Process</p>
                    <h3 className="text-2xl font-bold text-purple-600 mt-1">{stats?.in_process || 0}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg flex-shrink-0">
                    <Hourglass size={20} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Closed</p>
                    <h3 className="text-2xl font-bold text-emerald-600 mt-1">{stats?.closed || 0}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg flex-shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                </div>
              </div>

              {/* Recent Table */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800 text-sm md:text-base">Recent Assigned Tickets</h3>
                  <button 
                    onClick={() => setActiveTab("tickets")}
                    className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
                  >
                    View All →
                  </button>
                </div>
                
                <TicketList 
                  tickets={tickets} 
                  onRefresh={onRefresh} 
                  showToast={showToast} 
                  theme="general" 
                  limit={5} 
                  showSearchFilter={false} 
                />
              </div>
            </div>
          )}

          {activeTab === "tickets" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-800">Assigned Tickets</h3>
              </div>
              <TicketList 
                tickets={tickets} 
                onRefresh={onRefresh} 
                showToast={showToast} 
                theme="general" 
              />
            </div>
          )}

          {activeTab === "profile" && (
            <Profile 
              profile={profile} 
              onRefresh={onRefresh} 
              showToast={showToast} 
              theme="general" 
            />
          )}

          {activeTab === "password" && (
            <ChangePassword 
              showToast={showToast} 
              theme="general" 
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50 p-2 pb-[calc(0.5rem+var(--safe-area-bottom))] flex justify-around gap-1">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
            activeTab === "overview" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800"
          }`}
        >
          <LayoutDashboard size={18} className="mb-0.5" />
          <span>Overview</span>
        </button>
        <button
          onClick={() => setActiveTab("tickets")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
            activeTab === "tickets" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800"
          }`}
        >
          <Ticket size={18} className="mb-0.5" />
          <span>Tickets</span>
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
            activeTab === "profile" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800"
          }`}
        >
          <User size={18} className="mb-0.5" />
          <span>Profile</span>
        </button>
        <button
          onClick={() => setActiveTab("password")}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold transition-colors ${
            activeTab === "password" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800"
          }`}
        >
          <KeyRound size={18} className="mb-0.5" />
          <span>Security</span>
        </button>
      </nav>
    </div>
  );
}
