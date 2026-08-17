"use client";

import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  Ticket, 
  User, 
  KeyRound, 
  LogOut, 
  RefreshCw, 
  Check, 
  AlertTriangle 
} from "lucide-react";

import SupportOverviewSection from "./SupportOverviewSection";
import SupportTicketSection from "./SupportTicketSection";
import SupportProfileSection from "./SupportProfileSection";
import SupportPasswordSection from "./SupportPasswordSection";

export default function SupportDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/support/dashboard");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load dashboard");
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
      await fetch("/api/logout", { method: "POST" }).catch(() => null);
      showToast("Logged out successfully");
      window.location.href = "/";
    } catch (err) {
      window.location.href = "/";
    }
  };

  if (loading && !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600">
        <div className="flex items-center gap-3">
          <RefreshCw className="animate-spin text-2xl text-blue-600" />
          <span>Loading Support Dashboard...</span>
        </div>
      </div>
    );
  }

  if (error && !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-600 p-4">
        <div className="bg-white p-6 rounded-xl shadow-md border border-red-100 text-center max-w-md w-full">
          <h2 className="text-lg font-bold text-gray-800">Access Error</h2>
          <p className="text-sm text-gray-600 mt-1">{error}</p>
          <button 
            onClick={fetchDashboard}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const profile = dashboardData?.profile;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row relative">
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-in fade-in slide-in-from-top-5 duration-300">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
            toast.type === "error" ? "bg-red-50 border-red-200 text-red-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}>
            {toast.type === "error" ? <AlertTriangle className="text-lg text-red-600 flex-shrink-0" /> : <Check className="text-lg text-emerald-600 flex-shrink-0" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between flex-shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center justify-between md:block">
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide">BrandSync</h1>
              <span className="text-xs text-blue-400 font-medium uppercase tracking-wider">Support Portal</span>
            </div>
            <button 
              onClick={handleLogout}
              className="md:hidden text-slate-400 hover:text-white p-2 rounded-lg"
              title="Logout"
            >
              <LogOut className="text-xl" />
            </button>
          </div>
          <nav className="p-4 space-y-1 flex md:flex-col overflow-x-auto md:overflow-visible gap-1 md:gap-0">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "overview" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <LayoutDashboard className="text-lg" /> Overview
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "tickets" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <Ticket className="text-lg" /> Assigned Tickets
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "profile" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <User className="text-lg" /> Profile Settings
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "password" ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <KeyRound className="text-lg" /> Change Password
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
            <LogOut className="text-base" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-gray-800 capitalize">
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "tickets" && "Assigned Support Tickets"}
              {activeTab === "profile" && "Profile Management"}
              {activeTab === "password" && "Security & Password"}
            </h2>
            <p className="text-xs text-gray-500">Welcome back, {profile?.name}</p>
          </div>
          <button 
            onClick={fetchDashboard}
            className="flex items-center gap-2 text-xs md:text-sm text-gray-600 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 px-3 py-2 rounded-lg border border-gray-200 transition-colors cursor-pointer"
            title="Refresh Data"
          >
            <RefreshCw className="text-xs" /> <span className="hidden sm:inline">Refresh</span>
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <SupportOverviewSection 
              data={dashboardData} 
              onRefresh={fetchDashboard} 
              onSelectTab={setActiveTab} 
              showToast={showToast} 
            />
          )}

          {activeTab === "tickets" && (
            <SupportTicketSection 
              tickets={dashboardData?.tickets || []} 
              onRefresh={fetchDashboard} 
              showToast={showToast} 
            />
          )}

          {activeTab === "profile" && (
            <SupportProfileSection 
              profile={profile} 
              onRefresh={fetchDashboard} 
              showToast={showToast} 
            />
          )}

          {activeTab === "password" && (
            <SupportPasswordSection 
              showToast={showToast} 
            />
          )}
        </div>
      </main>
    </div>
  );
}