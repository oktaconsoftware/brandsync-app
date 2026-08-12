"use client";

import { useState, useEffect } from "react";
import { 
  Users, TrendingUp, Store, Clock, CheckCircle2, 
  MapPin, Phone, Plus, UserPlus, ShieldAlert, KeyRound, 
  Percent, Mail, User, Eye, EyeOff, Clipboard, RefreshCw,
  LogOut, Shield, ChevronRight, Copy
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import CopyLinkBox from "./CopyLinkBox";
import { signOut } from "next-auth/react";

export default function MarketingDashboardClient({ session }) {
  const marketerId = session.user.id;
  const marketerName = session.user.name;
  const marketerRole = session.user.role;

  const [activeTab, setActiveTab] = useState("referrals");
  const [referrals, setReferrals] = useState([]);
  const [team, setTeam] = useState([]);
  const [loadingReferrals, setLoadingReferrals] = useState(true);
  const [loadingTeam, setLoadingTeam] = useState(true);
  
  // Add Member Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    targetRole: marketerRole === "marketing" ? "m manager" : "m executive",
    password: "",
    profitSharingPercentage: "0",
    managerId: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const fetchReferrals = async () => {
    setLoadingReferrals(true);
    try {
      const res = await fetch("/api/marketing/referrals", { cache: "no-store" });
      const data = await res.json();
      if (res.ok) {
        setReferrals(data.referrals || []);
      } else {
        toast.error(data.error || "Failed to load referrals");
      }
    } catch (err) {
      toast.error("Error loading referrals");
    } finally {
      setLoadingReferrals(false);
    }
  };

  const fetchTeam = async () => {
    setLoadingTeam(true);
    try {
      const res = await fetch("/api/marketing/team", { cache: "no-store" });
      const data = await res.json();
      if (res.ok) {
        setTeam(data.team || []);
      } else {
        toast.error(data.error || "Failed to load team");
      }
    } catch (err) {
      toast.error("Error loading team");
    } finally {
      setLoadingTeam(false);
    }
  };

  useEffect(() => {
    fetchReferrals();
    fetchTeam();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/marketing/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Team member added successfully!");
        setShowAddModal(false);
        setFormData({
          name: "",
          email: "",
          targetRole: marketerRole === "marketing" ? "m manager" : "m executive",
          password: "",
          profitSharingPercentage: "0",
          managerId: "",
        });
        fetchTeam();
      } else {
        toast.error(data.error || "Failed to add member");
      }
    } catch (err) {
      toast.error("Network error adding member");
    } finally {
      setSubmitting(false);
    }
  };

  // Find manager list from team to allow selecting manager parent for executives
  const managers = team.filter(t => t.role === "m manager");

  // Get referrer details for display
  const getReferrerName = (marketingCode) => {
    if (marketingCode === marketerId) {
      return "You";
    }
    const found = team.find(t => t.id === marketingCode);
    if (found) {
      const roleStr = found.role === "m manager" ? "Manager" : "Executive";
      return `${found.name} (${roleStr})`;
    }
    return "Direct Referral";
  };

  const handleCopyRefLink = async (memberId) => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    const referralLink = `${baseUrl}/auth?ref=${memberId}&mode=signup`;
    try {
      await navigator.clipboard.writeText(referralLink);
      toast.success("Referral link copied!");
    } catch (err) {
      toast.error("Failed to copy link.");
    }
  };

  const activeGoogleLinks = referrals.filter(b => b.isVerified).length;
  const conversionRate = referrals.length > 0 ? Math.round((activeGoogleLinks / referrals.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans antialiased pb-12">
      <Toaster position="top-center" />

      {/* HEADER SECTION */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-extrabold shadow-md shadow-blue-500/20 text-lg">BS</div>
            <div>
              <h1 className="text-md sm:text-lg font-black text-slate-900 tracking-tight">BrandSync Partner Suite</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Shield size={11} className="text-blue-500" />
                {marketerRole === "marketing" ? "Marketing Partner" : "Marketing Manager"}
              </span>
            </div>
          </div>
          
          <button 
            onClick={() => signOut({ callbackUrl: "/auth" })}
            className="flex items-center gap-2 px-3.5 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors active:scale-95 text-xs font-bold"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 space-y-8">
        {/* BANNER WITH WELCOME */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-slate-800 shadow-xl shadow-slate-900/10">
          <div className="absolute right-0 top-0 -mt-12 -mr-12 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">Welcome back, {marketerName}</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl font-medium leading-relaxed">
                Manage your affiliate network hierarchy, track commission shares, and monitor hardware onboarding metrics.
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => { fetchReferrals(); fetchTeam(); toast.success("Refreshed data!"); }}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center border border-white/10 transition-colors active:scale-95"
                title="Refresh stats"
              >
                <RefreshCw size={16} />
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-2 transition-transform active:scale-95"
              >
                <Plus size={15} /> Add Team Member
              </button>
            </div>
          </div>
        </div>

        {/* UNIQUE REFERRAL LINK BOX */}
        <CopyLinkBox marketingCode={marketerId} />

        {/* METRICS DASHBOARD */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-slate-300 transition-colors">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Users size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Hierarchy Signups</p>
              <p className="text-2xl font-black text-slate-900 leading-none mt-1">
                {loadingReferrals ? <span className="inline-block w-8 h-6 bg-slate-100 rounded animate-pulse" /> : referrals.length}
              </p>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-slate-300 transition-colors">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Active Deployments</p>
              <p className="text-2xl font-black text-slate-900 leading-none mt-1">
                {loadingReferrals ? <span className="inline-block w-8 h-6 bg-slate-100 rounded animate-pulse" /> : activeGoogleLinks}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-slate-300 transition-colors">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <TrendingUp size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Conversion Share</p>
              <p className="text-2xl font-black text-slate-900 leading-none mt-1">
                {loadingReferrals ? <span className="inline-block w-8 h-6 bg-slate-100 rounded animate-pulse" /> : `${conversionRate}%`}
              </p>
            </div>
          </div>
        </div>

        {/* TABS SELECTOR */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab("referrals")}
            className={`py-3.5 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === "referrals"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <Store size={16} /> Referred Clients
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`py-3.5 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === "team"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <Users size={16} /> Team Network ({team.length})
          </button>
        </div>

        {/* TAB CONTENTS */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          
          {/* TAB 1: REFERRALS */}
          {activeTab === "referrals" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Client / Brand</th>
                    <th className="px-6 py-4">Verification Link</th>
                    <th className="px-6 py-4">Referred By</th>
                    <th className="px-6 py-4">Owner Contact</th>
                    <th className="px-6 py-4 text-right">Registered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loadingReferrals ? (
                    [1, 2, 3].map(i => (
                      <tr key={i} className="animate-pulse">
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-32" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-16" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-24" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-24" /></td>
                        <td className="px-6 py-4 text-right"><div className="h-4 bg-slate-100 rounded w-20 ml-auto" /></td>
                      </tr>
                    ))
                  ) : referrals.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-slate-500">
                        <Store size={36} className="mx-auto text-slate-300 mb-3" />
                        <p className="font-bold text-slate-900 text-sm">No clients referred yet</p>
                        <p className="text-xs mt-1 text-slate-400">Clients registered under your hierarchy will display here.</p>
                      </td>
                    </tr>
                  ) : (
                    referrals.map((biz) => (
                      <tr key={biz.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-bold text-slate-950 truncate max-w-[240px]">
                              {biz.businessName}
                            </p>
                            <p className="text-[11px] text-slate-400 font-medium">
                              {biz.category}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {biz.isVerified ? (
                            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                              <CheckCircle2 size={12} /> Live / Linked
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-600 font-bold uppercase tracking-wider bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                              <Clock size={12} /> Pending Setup
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[12px] font-bold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1">
                            {getReferrerName(biz.marketingCode)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-0.5">
                            <p className="font-semibold text-slate-900 text-[13px]">{biz.ownerName}</p>
                            <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                              <Phone size={11} className="text-slate-400" /> {biz.whatsappNumber}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-400 text-xs font-semibold text-right">
                          {new Date(biz.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 2: TEAM MEMBERS */}
          {activeTab === "team" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Representative</th>
                    <th className="px-6 py-4">Email Address</th>
                    <th className="px-6 py-4">Role Tier</th>
                    <th className="px-6 py-4">Commission Split</th>
                    <th className="px-6 py-4">Associated Manager</th>
                    <th className="px-6 py-4">Created</th>
                    <th className="px-6 py-4 text-right">Referral Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loadingTeam ? (
                    [1, 2].map(i => (
                      <tr key={i} className="animate-pulse">
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-28" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-36" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-20" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-16" /></td>
                        <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-24" /></td>
                        <td className="px-6 py-4 text-right"><div className="h-4 bg-slate-100 rounded w-20 ml-auto" /></td>
                      </tr>
                    ))
                  ) : team.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                        <UserPlus size={36} className="mx-auto text-slate-300 mb-3" />
                        <p className="font-bold text-slate-900 text-sm">No team members recruited yet</p>
                        <p className="text-xs mt-1 text-slate-400">Click "Add Team Member" to register managers and executives under your line.</p>
                      </td>
                    </tr>
                  ) : (
                    team.map((member) => (
                      <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs uppercase border border-slate-200">
                              {member.name.substring(0, 2)}
                            </div>
                            <span className="font-bold text-slate-900">{member.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-500">
                          {member.email}
                        </td>
                        <td className="px-6 py-4">
                          {member.role === "m manager" ? (
                            <span className="inline-flex items-center gap-1 text-[10px] text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 font-bold uppercase rounded-md">
                              Manager
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-0.5 font-bold uppercase rounded-md">
                              Executive
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900">
                          {member.profitSharingPercentage}%
                        </td>
                        <td className="px-6 py-4">
                          {member.role === "m executive" ? (
                            member.mmid && team.find(t => t.id === member.mmid) ? (
                              <span className="text-[12px] font-semibold text-slate-600">
                                {team.find(t => t.id === member.mmid).name}
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-400 font-medium italic">Direct (None)</span>
                            )
                          ) : (
                            <span className="text-[11px] text-slate-400 font-medium italic">N/A (Is Manager)</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-400 text-xs font-semibold">
                          {new Date(member.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleCopyRefLink(member.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-xs font-bold transition-colors active:scale-95 border border-blue-100 cursor-pointer"
                          >
                            <Copy size={12} /> Copy Link
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </main>

      {/* ADD MEMBER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-sm">Add New Team Member</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors grid place-items-center active:scale-95"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleAddMember} className="p-6 space-y-4">
              
              {/* Name */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Role Select (Only Marketing Person can select manager/executive) */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Role Tier</label>
                <select
                  name="targetRole"
                  value={formData.targetRole}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                >
                  {marketerRole === "marketing" && (
                    <option value="m manager">Marketing Manager (Has Portal Login)</option>
                  )}
                  <option value="m executive">Marketing Executive (No Portal Login)</option>
                </select>
              </div>

              {/* Password (Only required for Manager login) */}
              {formData.targetRole === "m manager" && (
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Portal Login Password</label>
                  <div className="relative">
                    <KeyRound size={16} className="absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Min 6 characters"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              )}

              {/* Commission Percentage */}
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Profit Share Percentage (%)</label>
                <div className="relative">
                  <Percent size={16} className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    type="number"
                    name="profitSharingPercentage"
                    min="0"
                    max="100"
                    step="0.1"
                    required
                    value={formData.profitSharingPercentage}
                    onChange={handleInputChange}
                    placeholder="e.g. 15"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Manager association select (Only visible when Marketing Person creates Executive, and managers list exists) */}
              {marketerRole === "marketing" && formData.targetRole === "m executive" && managers.length > 0 && (
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Assign under Manager</label>
                  <select
                    name="managerId"
                    value={formData.managerId}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                  >
                    <option value="">Direct (No Manager / Under You)</option>
                    {managers.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200 transition-colors active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 disabled:opacity-50 transition-colors active:scale-95"
                >
                  {submitting ? "Adding..." : "Add Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
