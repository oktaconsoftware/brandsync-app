"use client";

import { useState, useEffect, useRef } from "react";
import { 
  LayoutDashboard, 
  Ticket, 
  User, 
  KeyRound, 
  LogOut, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Search,
  RefreshCw,
  Pencil,
  X,
  Upload,
  Trash2,
  Check,
  AlertTriangle
} from "lucide-react";

export default function SupportDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState("");
  
  // Toast notification state
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: '' }

  // Ticket filters & search
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Edit ticket modal state
  const [editingTicket, setEditingTicket] = useState(null);
  const [newTicketStatus, setNewTicketStatus] = useState("open");
  const [updatingTicketId, setUpdatingTicketId] = useState(null);

  // Profile Form State
  const [profileForm, setProfileForm] = useState({ name: "", email: "", mobileNo: "", image: "" });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isRemovingImage, setIsRemovingImage] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Password Form State
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [passwordLoading, setPasswordLoading] = useState(false);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Fetch Dashboard Data
  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/support/dashboard");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load dashboard");
      
      setDashboardData(data);
      setProfileForm({
        name: data.profile?.name || "",
        email: data.profile?.email || "",
        mobileNo: data.profile?.mobileNo || "",
        image: data.profile?.image || ""
      });
      setImagePreview(data.profile?.image || "");
      setIsRemovingImage(false);
      setImageFile(null);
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

  // Handle Logout using existing BrandSync mechanism
  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
      if (!res || !res.ok) {
        await fetch("/api/logout", { method: "POST" }).catch(() => null);
      }
      showToast("Logged out successfully");
      window.location.href = "/login";
    } catch (err) {
      window.location.href = "/login";
    }
  };

  // Handle PNG Image Selection & Frontend Validation
  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isPngExtension = file.name.toLowerCase().endsWith(".png");
    const isPngMime = file.type === "image/png";

    if (!isPngExtension || !isPngMime) {
      showToast("Only PNG images are allowed.", "error");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      showToast("Image size must be less than 5MB.", "error");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const arr = new Uint8Array(event.target.result).subarray(0, 4);
      if (arr[0] !== 0x89 || arr[1] !== 0x50 || arr[2] !== 0x4E || arr[3] !== 0x47) {
        showToast("Invalid PNG file signature. Please select a genuine PNG image.", "error");
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      setImageFile(file);
      setIsRemovingImage(false);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      showToast("PNG image selected successfully.");
    };
    reader.readAsArrayBuffer(file.slice(0, 4));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    setIsRemovingImage(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
    showToast("Profile image marked for removal. Save profile to apply.");
  };

  const handleUpdateStatusSubmit = async (e) => {
    e.preventDefault();
    if (!editingTicket) return;

    setUpdatingTicketId(editingTicket.id);
    try {
      const res = await fetch(`/api/support/tickets/${editingTicket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newTicketStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update ticket status");
      
      showToast(`Ticket #${editingTicket.id} updated to ${newTicketStatus}`);
      setEditingTicket(null);
      fetchDashboard();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setUpdatingTicketId(null);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileLoading(true);

    try {
      let imagePayload = profileForm.image;

      if (isRemovingImage) {
        imagePayload = null;
      } else if (imageFile) {
        const base64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(imageFile);
        });
        imagePayload = base64;
      }

      const res = await fetch("/api/support/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profileForm.name,
          email: profileForm.email,
          mobileNo: profileForm.mobileNo,
          image: imagePayload
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile");
      
      showToast("Profile updated successfully!");
      fetchDashboard();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      showToast("All password fields are required.", "error");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast("New password and confirm password do not match.", "error");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch("/api/support/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update password");
      
      showToast("Password changed successfully!");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setPasswordLoading(false);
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
          <AlertCircle className="text-4xl mx-auto mb-2 text-red-500" />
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

  const { profile, stats, tickets } = dashboardData || {};

  const filteredTickets = (tickets || []).filter((t) => {
    const matchesSearch = t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row relative">
      
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-in fade-in slide-in-from-top-5 duration-300">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
            toast.type === "error" 
              ? "bg-red-50 border-red-200 text-red-800" 
              : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}>
            {toast.type === "error" ? <AlertTriangle className="text-lg text-red-600 flex-shrink-0" /> : <Check className="text-lg text-emerald-600 flex-shrink-0" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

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
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-red-600/20 hover:text-red-400 text-slate-300 rounded-lg text-xs font-semibold transition-colors border border-slate-700"
          >
            <LogOut className="text-base" /> Logout
          </button>
        </div>
      </aside>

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
          <div className="flex items-center gap-3">
            <button 
              onClick={fetchDashboard}
              className="flex items-center gap-2 text-xs md:text-sm text-gray-600 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 px-3 py-2 rounded-lg border border-gray-200 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className="text-xs" /> <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          
          {activeTab === "overview" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Total Tickets</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">{stats?.total || 0}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl flex-shrink-0">
                    <Ticket />
                  </div>
                </div>

                <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Open Tickets</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-amber-600 mt-1">{stats?.open || 0}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl flex-shrink-0">
                    <Clock />
                  </div>
                </div>

                <div className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Closed Tickets</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-emerald-600 mt-1">{stats?.closed || 0}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl flex-shrink-0">
                    <CheckCircle2 />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="font-bold text-gray-800 text-sm md:text-base">Recent Assigned Tickets</h3>
                  <button 
                    onClick={() => setActiveTab("tickets")}
                    className="text-xs text-blue-600 font-semibold hover:underline"
                  >
                    View All →
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">Subject & Message</th>
                        <th className="px-6 py-3">Category</th>
                        <th className="px-6 py-3">Priority</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Created At</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-sm">
                      {tickets?.slice(0, 5).map((t) => (
                        <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-semibold text-gray-600">#{t.id}</td>
                          <td className="px-6 py-4 max-w-xs">
                            <p className="font-semibold text-gray-800">{t.subject}</p>
                            <p className="text-xs text-gray-500 truncate mt-0.5">{t.message}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 whitespace-nowrap">
                              {t.category}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-medium text-gray-700 capitalize">{t.priority}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${
                              t.status === "open" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                            }`}>
                              {t.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">
                            {new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => {
                                setEditingTicket(t);
                                setNewTicketStatus(t.status);
                              }}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center justify-center"
                              title="Edit Ticket Status"
                            >
                              <Pencil className="text-base" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {(!tickets || tickets.length === 0) && (
                        <tr>
                          <td colSpan="7" className="px-6 py-12 text-center text-gray-500 text-sm">
                            No support tickets assigned to you.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === "tickets" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-4 md:p-6 border-b border-gray-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tickets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                  >
                    <option value="open">Open</option>
                    <option value="started">Started</option>
                    <option value="in_process">In Process</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      <th className="px-6 py-3">ID</th>
                      <th className="px-6 py-3">Subject & Message</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Priority</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3">Created At</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-sm">
                    {filteredTickets.map((t) => (
                      <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-semibold text-gray-600">#{t.id}</td>
                        <td className="px-6 py-4 max-w-sm">
                          <p className="font-semibold text-gray-800">{t.subject}</p>
                          <p className="text-xs text-gray-500 truncate mt-0.5">{t.message}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 whitespace-nowrap">
                            {t.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-medium text-gray-700 capitalize">{t.priority}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${
                            t.status === "open" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                          }`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs text-gray-500 whitespace-nowrap">
                          {new Date(t.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => {
                              setEditingTicket(t);
                              setNewTicketStatus(t.status);
                            }}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-flex items-center justify-center"
                            title="Edit Ticket Status"
                          >
                            <Pencil className="text-base" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredTickets.length === 0 && (
                      <tr>
                        <td colSpan="7" className="px-6 py-12 text-center text-gray-500 text-sm">
                          No support tickets assigned to you.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Edit Support Profile</h3>
              
              <form onSubmit={handleProfileUpdate} className="space-y-6">
                
                <div className="flex items-center gap-6 pb-4 border-b border-gray-100">
                  <div className="relative">
                    {imagePreview ? (
                      <img 
                        src={imagePreview} 
                        alt="Profile Preview" 
                        className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 shadow-sm"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-2xl border-2 border-dashed border-blue-200">
                        {profileForm.name?.charAt(0) || "S"}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Profile Picture (PNG Only)</label>
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-2 shadow-sm">
                        <Upload className="text-sm" /> Select PNG
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          accept=".png,image/png" 
                          onChange={handleImageSelect}
                          className="hidden" 
                        />
                      </label>
                      {(imagePreview || imageFile) && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="border border-red-200 hover:bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5"
                        >
                          <Trash2 className="text-sm" /> Remove
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">Strictly accepts valid `.png` files up to 5MB.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                  <input
                    type="text"
                    value={profileForm.mobileNo}
                    onChange={(e) => setProfileForm({ ...profileForm, mobileNo: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={profileLoading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {profileLoading ? "Saving..." : "Save Profile Changes"}
                </button>
              </form>
            </div>
          )}

          {activeTab === "password" && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Change Password</h3>
              
              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {passwordLoading ? "Updating..." : "Update Password"}
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

      {editingTicket && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setEditingTicket(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-lg"
            >
              <X className="text-xl" />
            </button>
            
            <h3 className="text-lg font-bold text-gray-800 mb-1">Update Ticket Status</h3>
            <p className="text-xs text-gray-500 mb-4">Ticket #{editingTicket.id} - {editingTicket.subject}</p>

            <form onSubmit={handleUpdateStatusSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Status</label>
                <select
                  value={newTicketStatus}
                  onChange={(e) => setNewTicketStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                >
                  <option value="open">Open</option>
                  <option value="started">Started</option>
                  <option value="in_process">In Process</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTicket(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updatingTicketId === editingTicket.id}
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {updatingTicketId === editingTicket.id ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}