"use client";

import { useState, useEffect } from "react";
import { RefreshCw, Check, AlertTriangle } from "lucide-react";

import GeneralDashboard from "./dashboards/GeneralDashboard";
import SoftwareDashboard from "./dashboards/SoftwareDashboard";
import TechnicalDashboard from "./dashboards/TechnicalDashboard";
import FinanceDashboard from "./dashboards/FinanceDashboard";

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
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600 font-sans">
        <div className="flex items-center gap-3">
          <RefreshCw className="animate-spin text-2xl text-blue-600" />
          <span>Loading Support Dashboard...</span>
        </div>
      </div>
    );
  }

  if (error && !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-600 p-4 font-sans">
        <div className="bg-white p-6 rounded-xl shadow-md border border-red-100 text-center max-w-md w-full">
          <h2 className="text-lg font-bold text-gray-800">Access Error</h2>
          <p className="text-sm text-gray-600 mt-1">{error}</p>
          <button 
            onClick={fetchDashboard}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const profile = dashboardData?.profile;
  const designation = profile?.designation?.toLowerCase()?.trim();

  // Dashboard Selector logic
  const renderDashboard = () => {
    switch (designation) {
      case "general":
        return (
          <GeneralDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            data={dashboardData} 
            onRefresh={fetchDashboard} 
            showToast={showToast} 
            handleLogout={handleLogout} 
          />
        );
      case "software":
        return (
          <SoftwareDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            data={dashboardData} 
            onRefresh={fetchDashboard} 
            showToast={showToast} 
            handleLogout={handleLogout} 
          />
        );
      case "technical":
        return (
          <TechnicalDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            data={dashboardData} 
            onRefresh={fetchDashboard} 
            showToast={showToast} 
            handleLogout={handleLogout} 
          />
        );
      case "finance":
        return (
          <FinanceDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            data={dashboardData} 
            onRefresh={fetchDashboard} 
            showToast={showToast} 
            handleLogout={handleLogout} 
          />
        );
      default:
        // Safe fallback to General Support Dashboard
        return (
          <GeneralDashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            data={dashboardData} 
            onRefresh={fetchDashboard} 
            showToast={showToast} 
            handleLogout={handleLogout} 
          />
        );
    }
  };

  return (
    <>
      {toast && (
        <div className="fixed top-5 right-5 z-[9999] animate-in fade-in slide-in-from-top-5 duration-300 font-sans">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
            toast.type === "error" ? "bg-red-50 border-red-200 text-red-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}>
            {toast.type === "error" ? <AlertTriangle size={18} className="text-red-600 flex-shrink-0" /> : <Check size={18} className="text-emerald-600 flex-shrink-0" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
      {renderDashboard()}
    </>
  );
}