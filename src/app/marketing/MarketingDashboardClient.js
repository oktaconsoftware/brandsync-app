"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Users, TrendingUp, Store, Clock, CheckCircle2, 
  MapPin, Phone, Plus, UserPlus, ShieldAlert, KeyRound, 
  Percent, Mail, User, Eye, EyeOff, Clipboard, RefreshCw,
  LogOut, Shield, ChevronRight, Copy, Save, Lock, Camera, Download
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import CopyLinkBox from "./CopyLinkBox";
import { signOut } from "next-auth/react";

// Reusable ID Card Component
function MemberIdCard({ name, email, phone, role, memberId, profitSharingPercentage, cardRef }) {
  const isManager = role === "m_manager" || role === "marketing";
  const themeBg = isManager 
    ? "bg-gradient-to-b from-[#fffbeb] via-[#fefcbf] to-[#fffbeb]" 
    : "bg-gradient-to-b from-[#f0f9ff] via-[#e0f2fe] to-[#f0f9ff]";
  const themeBorder = isManager ? "border-amber-200/80" : "border-blue-200/80";
  const themeText = isManager ? "text-amber-900" : "text-blue-900";
  const themeAccent = isManager ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800";
  const themeIconColor = isManager ? "text-amber-500" : "text-blue-500";
  
  const formattedId = memberId 
    ? `BS-${isManager ? 'MGR' : 'EXE'}-${memberId.substring(0, 8).toUpperCase()}` 
    : `BS-${isManager ? 'MGR' : 'EXE'}-PREVIEW`;

  return (
    <div 
      ref={cardRef}
      id="downloadable-id-card"
      className={`w-[290px] h-[410px] rounded-[2rem] border shadow-lg flex flex-col p-6 items-center justify-between relative overflow-hidden select-none font-sans ${themeBg} ${themeBorder}`}
    >
      {/* Background Glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10 bg-slate-900/10 pointer-events-none"></div>
      
      {/* Header */}
      <div className="w-full flex items-center justify-between border-b pb-3.5 border-slate-900/5 relative z-10 shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-semibold text-sm">BS</div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-900">BrandSync</span>
        </div>
        <span className="text-[8px] font-semibold uppercase tracking-widest opacity-40 text-slate-900">Official Pass</span>
      </div>
      
      {/* Avatar & Details */}
      <div className="flex flex-col items-center justify-center my-auto relative z-10 w-full font-normal">
        <div className="w-20 h-20 rounded-full border-4 border-white shadow-md flex items-center justify-center bg-white">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200/60">
            <User size={30} className={themeIconColor} />
          </div>
        </div>
        
        <h4 className="text-sm font-semibold text-slate-955 mt-3 text-center truncate max-w-full px-2 leading-tight">
          {name || "John Doe"}
        </h4>
        <p className="text-[10px] text-slate-505 font-normal font-mono truncate max-w-full px-2 mt-0.5">
          {email || "john.doe@example.com"}
        </p>
        {phone && (
          <p className="text-[9px] text-slate-400 font-normal font-mono truncate max-w-full px-2 mt-0.5">
            {phone}
          </p>
        )}
        
        <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-semibold uppercase tracking-wider mt-3 shadow-sm ${themeAccent}`}>
          {isManager ? "Marketing Manager" : "Marketing Executive"}
        </span>
      </div>

      {/* Card Footer */}
      <div className="w-full bg-white/70 backdrop-blur-md rounded-2xl p-3 border border-white flex justify-between items-center relative z-10 shrink-0 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
        <div>
          <p className="text-[7px] font-semibold text-slate-400 uppercase tracking-widest">Member ID</p>
          <p className="text-[10px] font-semibold text-slate-900 font-mono tracking-tight leading-none mt-0.5">{formattedId}</p>
        </div>
        <div className="text-right">
          <p className="text-[7px] font-semibold text-slate-400 uppercase tracking-widest">Share</p>
          <p className="text-xs font-semibold text-slate-955 leading-none mt-0.5">{profitSharingPercentage || 0}%</p>
        </div>
      </div>
    </div>
  );
}

export default function MarketingDashboardClient({ session }) {
  // Sync details locally to react immediately to profile changes
  const [currentUser, setCurrentUser] = useState({
    id: session.user.id,
    name: session.user.name,
    email: session.user.email || "",
    role: session.user.role,
    image: session.user.image || "",
    phone: "",
    marketerProfileId: null,
  });

  const marketerId = currentUser.id;
  const marketerName = currentUser.name;
  const marketerRole = currentUser.role;

  const [activeTab, setActiveTab] = useState("referrals");
  const [referrals, setReferrals] = useState([]);
  const [team, setTeam] = useState([]);
  const [loadingReferrals, setLoadingReferrals] = useState(true);
  const [loadingTeam, setLoadingTeam] = useState(true);
  
  // Add Member Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [createdMember, setCreatedMember] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    targetRole: marketerRole === "marketing" ? "m_manager" : "m_executive",
    password: "",
    profitSharingPercentage: "0",
    managerId: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    image: currentUser.image || "",
    phone: currentUser.phone || "",
  });
  const [profileSaving, setProfileSaving] = useState(false);

  // Password Change State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [passwordSaving, setPasswordSaving] = useState(false);

  // Selected representative download state (hidden card)
  const [downloadingMember, setDownloadingMember] = useState(null);

  const cardRef = useRef(null);
  const tableCardRef = useRef(null);
  const fileInputRef = useRef(null);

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

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/marketing/profile");
      const data = await res.json();
      if (res.ok) {
        setCurrentUser(prev => ({
          ...prev,
          name: data.user.name,
          email: data.user.email,
          image: data.user.image,
          phone: data.user.phone || "",
          marketerProfileId: data.user.marketerProfileId || null,
        }));
        setProfileForm({
          name: data.user.name,
          email: data.user.email,
          image: data.user.image || "",
          phone: data.user.phone || "",
        });
      }
    } catch (err) {
      console.error("Failed to load profile", err);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchReferrals();
    fetchTeam();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === "phone") {
        updated.phone = value.replace(/\D/g, "").slice(0, 10);
      }
      // Clear password field immediately if changing targetRole to Executive
      if (name === "targetRole" && value === "m_executive") {
        updated.password = "";
      }
      return updated;
    });
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    
    // Validate phone number
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      toast.error("Mobile number must be exactly 10 digits and contain only numbers");
      return;
    }

    // Validate password for manager
    if (formData.targetRole === "m_manager" && (!formData.password || formData.password.length < 8)) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setSubmitting(true);
    
    // Strip password field if executive
    const payload = { ...formData };
    if (formData.targetRole === "m_executive") {
      delete payload.password;
    }

    try {
      const res = await fetch("/api/marketing/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Team member added successfully!");
        setCreatedMember(data.member);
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

  const handleDownloadIdCard = async () => {
    const element = cardRef.current;
    if (!element) return;
    try {
      const htmlToImage = await import("html-to-image");
      const dataUrl = await htmlToImage.toPng(element, { 
        backgroundColor: "#ffffff",
        pixelRatio: 3 
      });
      const link = document.createElement("a");
      const cleanName = (createdMember?.name || formData.name || "member")
        .toLowerCase()
        .replace(/\s+/g, "-");
      link.download = `brandsync-id-${cleanName}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("ID Card downloaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Error generating downloadable image");
    }
  };

  // Triggers downloading ID Card for a member listed in the Team Network table
  const handleTriggerDownload = (member) => {
    setDownloadingMember(member);
    setTimeout(async () => {
      const element = tableCardRef.current;
      if (!element) {
        toast.error("Download failed to initialize");
        setDownloadingMember(null);
        return;
      }
      try {
        const htmlToImage = await import("html-to-image");
        const dataUrl = await htmlToImage.toPng(element, {
          backgroundColor: "#ffffff",
          pixelRatio: 3,
        });
        const link = document.createElement("a");
        const cleanName = member.name.toLowerCase().replace(/\s+/g, "-");
        link.download = `brandsync-id-${cleanName}.png`;
        link.href = dataUrl;
        link.click();
        toast.success("ID Card downloaded successfully!");
      } catch (error) {
        console.error(error);
        toast.error("Error generating downloadable image");
      } finally {
        setDownloadingMember(null);
      }
    }, 150);
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Profile picture must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileForm(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    if (profileForm.phone && !/^\d{10}$/.test(profileForm.phone)) {
      toast.error("Mobile number must be exactly 10 digits and contain only numbers");
      return;
    }
    
    setProfileSaving(true);
    try {
      const res = await fetch("/api/marketing/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileForm),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Profile details updated!");
        setCurrentUser(prev => ({
          ...prev,
          name: data.user.name,
          email: data.user.email,
          image: data.user.image,
          phone: data.user.phone || "",
        }));
      } else {
        toast.error(data.error || "Failed to update profile");
      }
    } catch (err) {
      toast.error("Error saving profile details");
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
      toast.error("New passwords do not match!");
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    setPasswordSaving(true);
    try {
      const res = await fetch("/api/marketing/profile/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Password changed successfully!");
        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmNewPassword: "",
        });
      } else {
        toast.error(data.error || "Failed to change password");
      }
    } catch (err) {
      toast.error("Error updating password");
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleCopyRefLink = async (memberId) => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    const member = team.find(t => t.id === memberId);
    const nameQuery = member ? `&name=${encodeURIComponent(member.name)}` : "";
    const referralLink = `${baseUrl}/auth?ref=${memberId}${nameQuery}&mode=signup`;
    try {
      await navigator.clipboard.writeText(referralLink);
      toast.success("Referral link copied!");
    } catch (err) {
      toast.error("Failed to copy link.");
    }
  };

  // Find manager list from team to allow selecting manager parent for executives
  const managers = team.filter(t => t.role === "m_manager");

  // Get referrer details for display
  const getReferrerName = (marketingCode) => {
    if (marketingCode === marketerId || (currentUser.marketerProfileId && marketingCode === currentUser.marketerProfileId)) {
      return "You";
    }
    const found = team.find(t => t.id === marketingCode);
    if (found) {
      const roleStr = found.role === "m_manager" ? "Manager" : "Executive";
      return `${found.name} (${roleStr})`;
    }
    return "Direct Referral";
  };

  const activeGoogleLinks = referrals.filter(b => b.isVerified).length;
  const conversionRate = referrals.length > 0 ? Math.round((activeGoogleLinks / referrals.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans antialiased pb-12 font-normal">
      <Toaster position="top-center" />

      {/* HEADER SECTION */}
      <header className="bg-white border-b border-slate-200/85 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-semibold shadow-md shadow-blue-500/20 text-base sm:text-lg shrink-0">BS</div>
            <div>
              <h1 className="text-sm sm:text-lg font-semibold text-slate-900 tracking-tight leading-tight">BrandSync Partner</h1>
              <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Shield size={11} className="text-blue-500" />
                {marketerRole === "marketing" ? "Marketing Partner" : "Marketing Manager"}
              </span>
            </div>
          </div>
          
          <button 
            onClick={() => signOut({ callbackUrl: "/auth" })}
            className="flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2 border border-slate-200 text-slate-655 rounded-xl hover:bg-slate-50 transition-colors active:scale-95 text-xs font-semibold shrink-0"
          >
            <LogOut size={13} /> Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8 space-y-5 sm:space-y-6">
        {/* BANNER WITH WELCOME */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-white relative overflow-hidden border border-slate-800 shadow-xl shadow-slate-900/10">
          <div className="absolute right-0 top-0 -mt-12 -mr-12 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {currentUser.image ? (
                <img 
                  src={currentUser.image} 
                  alt="Profile" 
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/20 object-cover bg-slate-800 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/20 bg-slate-800 flex items-center justify-center text-white/50 text-lg sm:text-xl font-semibold shrink-0">
                  {marketerName.substring(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <h2 className="text-lg sm:text-3xl font-semibold tracking-tight">Welcome back, {marketerName}</h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl font-normal leading-relaxed">
                  Manage your affiliate network hierarchy, track commission shares, and monitor hardware onboarding metrics.
                </p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button 
                onClick={() => { fetchReferrals(); fetchTeam(); toast.success("Refreshed data!"); }}
                className="w-11 h-11 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center border border-white/10 transition-colors active:scale-95 cursor-pointer shrink-0"
                title="Refresh stats"
              >
                <RefreshCw size={15} />
              </button>
              <button
                onClick={() => {
                  setCreatedMember(null);
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    targetRole: marketerRole === "marketing" ? "m_manager" : "m_executive",
                    password: "",
                    profitSharingPercentage: "0",
                    managerId: "",
                  });
                  setShowAddModal(true);
                }}
                className="flex-1 sm:flex-initial px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <Plus size={15} /> Add Team Member
              </button>
            </div>
          </div>
        </div>

        {/* UNIQUE REFERRAL LINK BOX */}
        <CopyLinkBox marketingCode={marketerId} marketerName={currentUser.name} />

        {/* METRICS DASHBOARD */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3 sm:gap-4 hover:border-slate-300 transition-colors">
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-blue-50 text-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <Users size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Hierarchy Signups</p>
              <p className="text-xl sm:text-2xl font-semibold text-slate-900 leading-none mt-0.5">
                {loadingReferrals ? <span className="inline-block w-8 h-5 bg-slate-100 rounded animate-pulse" /> : referrals.length}
              </p>
            </div>
          </div>
          
          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3 sm:gap-4 hover:border-slate-300 transition-colors">
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-emerald-50 text-emerald-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <CheckCircle2 size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Active Deployments</p>
              <p className="text-xl sm:text-2xl font-semibold text-slate-900 leading-none mt-0.5">
                {loadingReferrals ? <span className="inline-block w-8 h-5 bg-slate-100 rounded animate-pulse" /> : activeGoogleLinks}
              </p>
            </div>
          </div>

          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3 sm:gap-4 hover:border-slate-300 transition-colors col-span-2 sm:col-span-1">
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-purple-50 text-purple-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <TrendingUp size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Conversion Share</p>
              <p className="text-xl sm:text-2xl font-semibold text-slate-900 leading-none mt-0.5">
                {loadingReferrals ? <span className="inline-block w-8 h-5 bg-slate-100 rounded animate-pulse" /> : `${conversionRate}%`}
              </p>
            </div>
          </div>
        </div>

        {/* TABS SELECTOR */}
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 whitespace-nowrap">
          <button
            onClick={() => setActiveTab("referrals")}
            className={`py-3 px-4 sm:px-6 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "referrals"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <Store size={15} /> Referred Clients
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`py-3 px-4 sm:px-6 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "team"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <Users size={15} /> Team Network ({team.length})
          </button>
          <button
            onClick={() => {
              setProfileForm({ name: currentUser.name, email: currentUser.email, image: currentUser.image });
              setActiveTab("profile");
            }}
            className={`py-3 px-4 sm:px-6 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer shrink-0 ${
              activeTab === "profile"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <User size={15} /> My Profile
          </button>
        </div>

        {/* TAB CONTENTS */}
        <div className="bg-transparent sm:bg-white sm:border sm:border-slate-200/80 sm:rounded-2xl sm:shadow-sm overflow-hidden">
          
          {/* TAB 1: REFERRALS */}
          {activeTab === "referrals" && (
            <div>
              {/* DESKTOP TABLE */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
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
                        <td colSpan="5" className="px-6 py-12 text-center text-slate-505">
                          <Store size={36} className="mx-auto text-slate-300 mb-3" />
                          <p className="font-semibold text-slate-900 text-sm">No clients referred yet</p>
                          <p className="text-xs mt-1 text-slate-400">Clients registered under your hierarchy will display here.</p>
                        </td>
                      </tr>
                    ) : (
                      referrals.map((biz) => (
                        <tr key={biz.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-semibold text-slate-955 truncate max-w-[240px]">
                                {biz.businessName}
                              </p>
                              <p className="text-[11px] text-slate-400 font-semibold">
                                {biz.category}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {biz.isVerified ? (
                              <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                                <CheckCircle2 size={12} /> Live / Linked
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-600 font-semibold uppercase tracking-wider bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100">
                                <Clock size={12} /> Pending Setup
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-[12px] font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1">
                              {getReferrerName(biz.marketingCode)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-0.5 font-normal">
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

              {/* MOBILE CARDS */}
              <div className="block sm:hidden space-y-3 font-normal">
                {loadingReferrals ? (
                  [1, 2].map(i => (
                    <div key={i} className="bg-white border border-slate-200/70 rounded-2xl p-5 space-y-3.5 animate-pulse shadow-sm">
                      <div className="h-4 bg-slate-100 rounded w-24" />
                      <div className="h-3 bg-slate-100 rounded w-32" />
                      <div className="h-3 bg-slate-100 rounded w-16" />
                    </div>
                  ))
                ) : referrals.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 bg-white border border-slate-200/70 rounded-2xl shadow-sm">
                    <Store size={32} className="mx-auto text-slate-300 mb-2" />
                    <p className="font-semibold text-slate-900 text-xs">No clients referred yet</p>
                    <p className="text-[10px] mt-0.5 text-slate-400">Your referred brands will list here.</p>
                  </div>
                ) : (
                  referrals.map((biz) => (
                    <div key={biz.id} className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-slate-900 text-sm leading-tight">{biz.businessName}</h4>
                          <p className="text-[10px] text-slate-400 mt-1">{biz.category} • {biz.industry}</p>
                        </div>
                        {biz.isVerified ? (
                          <span className="inline-flex items-center gap-1 text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100/50">
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[9px] text-amber-600 font-semibold bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-100/50">
                            Pending
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs font-normal border-t border-slate-50 pt-4">
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-semibold">Owner Contact</span>
                          <span className="text-slate-700 font-semibold block mt-0.5 truncate">{biz.ownerName}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-semibold">Referred By</span>
                          <span className="text-slate-700 font-semibold block mt-0.5 truncate">{getReferrerName(biz.marketingCode)}</span>
                        </div>
                        <div className="col-span-2 flex justify-between items-center pt-3 border-t border-slate-50/80 mt-1">
                          <a 
                            href={`https://wa.me/${biz.whatsappNumber}`} 
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl text-[11px] font-semibold border border-blue-100/40 transition-colors active:scale-95 cursor-pointer"
                          >
                            <Phone size={11} /> {biz.whatsappNumber}
                          </a>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(biz.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2: TEAM MEMBERS */}
          {activeTab === "team" && (
            <div>
              {/* DESKTOP TABLE */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Representative</th>
                      <th className="px-6 py-4">Email Address</th>
                      <th className="px-6 py-4">Role Tier</th>
                      <th className="px-6 py-4">Commission Split</th>
                      <th className="px-6 py-4">Associated Manager</th>
                      <th className="px-6 py-4">Created</th>
                      <th className="px-6 py-4 text-right">Actions</th>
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
                        <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                          <UserPlus size={36} className="mx-auto text-slate-300 mb-3" />
                          <p className="font-semibold text-slate-900 text-sm">No team members recruited yet</p>
                          <p className="text-xs mt-1 text-slate-400">Click "Add Team Member" to register managers and executives under your line.</p>
                        </td>
                      </tr>
                    ) : (
                      team.map((member) => (
                        <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              {member.image ? (
                                <img 
                                  src={member.image} 
                                  alt={member.name}
                                  className="w-8 h-8 rounded-full border border-slate-200 object-cover bg-slate-100"
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-semibold text-xs uppercase border border-slate-200">
                                  {member.name.substring(0, 2)}
                                </div>
                              )}
                              <span className="font-semibold text-slate-900">{member.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-mono text-xs text-slate-505">
                            <div>{member.email}</div>
                            {member.phone && <div className="text-slate-400 mt-0.5">{member.phone}</div>}
                          </td>
                          <td className="px-6 py-4">
                            {member.role === "m_manager" ? (
                              <span className="inline-flex items-center gap-1 text-[10px] text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 font-semibold uppercase rounded-md">
                                Manager
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-0.5 font-semibold uppercase rounded-md">
                                Executive
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-900">
                            {member.profitSharingPercentage}%
                          </td>
                          <td className="px-6 py-4">
                            {member.role === "m_executive" ? (
                              member.mmid === marketerId || (currentUser.marketerProfileId && member.mmid === currentUser.marketerProfileId) ? (
                                <span className="text-[12px] font-semibold text-slate-600">
                                  You
                                </span>
                              ) : member.mmid && team.find(t => t.id === member.mmid) ? (
                                <span className="text-[12px] font-semibold text-slate-600">
                                  {team.find(t => t.id === member.mmid).name}
                                </span>
                              ) : (
                                <span className="text-[11px] text-slate-400 font-semibold italic">Direct (None)</span>
                              )
                            ) : (
                              <span className="text-[11px] text-slate-400 font-semibold italic">N/A (Is Manager)</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-slate-400 text-xs font-semibold">
                            {new Date(member.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleTriggerDownload(member)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg text-xs font-semibold transition-colors active:scale-95 border border-emerald-100 cursor-pointer"
                              title="Download official Member Pass card image"
                            >
                              <Download size={12} /> ID Card
                            </button>
                            <button
                              onClick={() => handleCopyRefLink(member.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-xs font-semibold transition-colors active:scale-95 border border-blue-100 cursor-pointer"
                            >
                              <Copy size={12} /> Link
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS */}
              <div className="block sm:hidden space-y-3 font-normal">
                {loadingTeam ? (
                  [1, 2].map(i => (
                    <div key={i} className="bg-white border border-slate-200/70 rounded-2xl p-5 space-y-3.5 animate-pulse shadow-sm">
                      <div className="h-4 bg-slate-100 rounded w-20" />
                      <div className="h-3 bg-slate-100 rounded w-28" />
                      <div className="h-3 bg-slate-100 rounded w-12" />
                    </div>
                  ))
                ) : team.length === 0 ? (
                  <div className="p-8 text-center text-slate-505 bg-white border border-slate-200/70 rounded-2xl shadow-sm">
                    <UserPlus size={32} className="mx-auto text-slate-300 mb-2" />
                    <p className="font-semibold text-slate-900 text-xs">No team members recruited yet</p>
                    <p className="text-[10px] mt-0.5 text-slate-400">Click "Add Team Member" at the top to start.</p>
                  </div>
                ) : (
                  team.map((member) => (
                    <div key={member.id} className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm space-y-4">
                      <div className="flex items-center gap-3.5">
                        {member.image ? (
                          <img 
                            src={member.image} 
                            alt={member.name}
                            className="w-11 h-11 rounded-full object-cover border border-slate-200 bg-slate-55 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-655 flex items-center justify-center font-semibold text-xs uppercase border border-slate-200 shrink-0">
                            {member.name.substring(0, 2)}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="font-semibold text-slate-900 text-sm leading-none truncate max-w-[140px]">{member.name}</h4>
                            {member.role === "m_manager" ? (
                              <span className="inline-flex items-center text-[8px] text-blue-700 bg-blue-50 border border-blue-100 px-1.5 py-0.5 font-semibold uppercase rounded">
                                Manager
                              </span>
                            ) : (
                              <span className="inline-flex items-center text-[8px] text-slate-700 bg-slate-50 border border-slate-200 px-1.5 py-0.5 font-semibold uppercase rounded">
                                Exec
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 font-mono mt-1 leading-none truncate">
                            {member.email} {member.phone ? `• ${member.phone}` : ""}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs border-t border-slate-50 pt-3">
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-semibold">Commission</span>
                          <span className="text-slate-800 font-semibold">{member.profitSharingPercentage}% split</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase tracking-wider font-semibold">Associated Line</span>
                          <span className="text-slate-800 font-semibold block truncate">
                            {member.role === "m_executive" && (member.mmid === marketerId || (currentUser.marketerProfileId && member.mmid === currentUser.marketerProfileId))
                              ? "You"
                              : (member.role === "m_executive" && member.mmid && team.find(t => t.id === member.mmid)
                                  ? team.find(t => t.id === member.mmid).name
                                  : "Direct / Head Office")}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2.5 pt-1.5 font-semibold">
                        <button
                          onClick={() => handleTriggerDownload(member)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 rounded-xl text-xs font-semibold border border-emerald-100/50 active:scale-95 transition-all cursor-pointer"
                        >
                          <Download size={12} /> ID Card
                        </button>
                        <button
                          onClick={() => handleCopyRefLink(member.id)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 rounded-xl text-xs font-semibold border border-blue-100/50 active:scale-95 transition-all cursor-pointer"
                        >
                          <Copy size={12} /> Copy Link
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: MY PROFILE */}
          {activeTab === "profile" && (
            <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200 font-normal">
              
              {/* Profile Details Form */}
              <div className="pb-6 sm:pb-0 md:pr-8 space-y-5">
                <div>
                  <h3 className="text-sm sm:text-md font-semibold text-slate-900 flex items-center gap-2">
                    <User size={18} className="text-blue-600 animate-pulse" /> Edit Profile Details
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Update your basic name and correspondence details.</p>
                </div>
                
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  {/* Photo upload section */}
                  <div className="flex items-center gap-4 p-4 bg-slate-50/50 border border-slate-100 rounded-2xl">
                    <div className="relative group shrink-0">
                      {profileForm.image ? (
                        <img 
                          src={profileForm.image} 
                          alt="Avatar Preview" 
                          className="w-16 h-16 rounded-full object-cover border border-slate-200 bg-white"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 border border-slate-300 font-semibold text-lg uppercase">
                          {profileForm.name.substring(0, 1).toUpperCase()}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-0 right-0 w-6.5 h-6.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-md active:scale-90 cursor-pointer border border-white"
                        title="Upload picture"
                      >
                        <Camera size={11} />
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-755">Profile Image</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Supports PNG, JPG, or JPEG. Max size 2MB.</p>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-semibold text-blue-600 hover:underline mt-1 cursor-pointer"
                      >
                        Select file
                      </button>
                      <input 
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleProfilePictureChange}
                        className="hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={profileForm.email}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Mobile Number (Optional)</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={profileForm.phone || ""}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setProfileForm(prev => ({ ...prev, phone: cleaned }));
                        }}
                        placeholder="e.g. 9876543210"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      />
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1">
                      Must be exactly 10 digits containing only numbers (e.g. 9898989898)
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 disabled:opacity-50 transition-colors active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {profileSaving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />}
                    {profileSaving ? "Saving..." : "Save Details"}
                  </button>
                </form>
              </div>

              {/* Password Change Form */}
              <div className="pt-6 sm:pt-0 md:pl-8 space-y-5">
                <div>
                  <h3 className="text-sm sm:text-md font-semibold text-slate-900 flex items-center gap-2">
                    <Lock size={18} className="text-blue-600" /> Change Security Password
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Update your credential parameters to secure your account.</p>
                </div>
                
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Current Password</label>
                    <div className="relative">
                      <KeyRound size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">New Password</label>
                    <div className="relative">
                      <KeyRound size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="Min 8 characters"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Confirm New Password</label>
                    <div className="relative">
                      <KeyRound size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="Match new password"
                        value={passwordForm.confirmNewPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmNewPassword: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={passwordSaving}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl disabled:opacity-50 transition-colors active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {passwordSaving ? <RefreshCw size={14} className="animate-spin" /> : <Lock size={14} />}
                    {passwordSaving ? "Update Password" : "Update Password"}
                  </button>
                </form>
              </div>

            </div>
          )}

        </div>
      </main>

      {/* ADD MEMBER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`bg-white rounded-3xl border border-slate-200 shadow-2xl w-full ${createdMember ? "max-w-md" : "max-w-4xl"} overflow-hidden transition-all duration-300 animate-in zoom-in-95 duration-200`}>
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between shrink-0">
              <h3 className="font-semibold text-slate-900 text-sm">
                {createdMember ? "ID Card Generated" : "Add New Team Member"}
              </h3>
              <button 
                onClick={() => { setShowAddModal(false); setCreatedMember(null); }}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors grid place-items-center active:scale-95 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {createdMember ? (
              /* ================= SUCCESS / DOWNLOAD ID CARD VIEW ================= */
              <div className="p-6 flex flex-col items-center justify-center space-y-6">
                <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-slate-900 leading-none">Team Member Added!</h3>
                  <p className="text-xs text-slate-505 mt-2 max-w-sm font-normal leading-relaxed mx-auto">
                    Their account has been successfully created. You can now download their official BrandSync Member ID card below.
                  </p>
                </div>
                
                {/* Final ID Card Container with Responsive Scaling */}
                <div className="w-full overflow-hidden flex items-center justify-center py-2 min-h-[350px] relative">
                  <div className="scale-[0.82] min-[375px]:scale-[0.9] sm:scale-100 origin-center shrink-0">
                    <MemberIdCard 
                      name={createdMember.name}
                      email={createdMember.email}
                      phone={createdMember.phone}
                      role={createdMember.role}
                      memberId={createdMember.id}
                      profitSharingPercentage={createdMember.profitSharingPercentage}
                      cardRef={cardRef}
                    />
                  </div>
                </div>
                
                <div className="w-full flex gap-3">
                  <button
                    onClick={() => { setShowAddModal(false); setCreatedMember(null); }}
                    className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl hover:bg-slate-200 transition-colors active:scale-95 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleDownloadIdCard}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-colors active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Clipboard size={14} /> Download ID Card
                  </button>
                </div>
              </div>
            ) : (
              /* ================= SIDE-BY-SIDE REGISTRATION & PREVIEW VIEW ================= */
              <div className="max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                  
                  {/* Left Side: Form */}
                  <form onSubmit={handleAddMember} className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Name</label>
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
                      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Email</label>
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

                    {/* Phone */}
                    <div>
                      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Mobile Number (Optional)</label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-3 top-3.5 text-slate-400" />
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. 9876543210"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                        />
                      </div>
                      <p className="text-[9px] text-slate-400 mt-1">
                        Must be exactly 10 digits containing only numbers (e.g. 9898989898)
                      </p>
                    </div>

                    {/* Role Select */}
                    <div>
                      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Role Tier</label>
                      <select
                        name="targetRole"
                        value={formData.targetRole}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                      >
                        {marketerRole === "marketing" && (
                          <option value="m_manager">Marketing Manager (Has Portal Login)</option>
                        )}
                        <option value="m_executive">Marketing Executive (No Portal Login)</option>
                      </select>
                    </div>

                    {/* Password (Only required for Manager login) */}
                    {formData.targetRole === "m_manager" && (
                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Portal Login Password</label>
                        <div className="relative">
                          <KeyRound size={16} className="absolute left-3 top-3.5 text-slate-400" />
                          <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            required
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Min 8 characters"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                          >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Commission Percentage */}
                    <div>
                      <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Profit Share Percentage (%)</label>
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

                    {/* Manager association select */}
                    {marketerRole === "marketing" && formData.targetRole === "m_executive" && managers.length > 0 && (
                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest block mb-1">Assign under Manager</label>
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
                        className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl hover:bg-slate-200 transition-colors active:scale-95 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-blue-500/20 disabled:opacity-50 transition-colors active:scale-95 cursor-pointer"
                      >
                        {submitting ? "Adding..." : "Add Member"}
                      </button>
                    </div>
                  </form>

                  {/* Right Side: Live ID Card Preview with Responsive Scaling */}
                  <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-6 bg-slate-50/50 rounded-2xl p-4 overflow-hidden">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-4 font-normal">Live ID Card Preview</p>
                    <div className="scale-[0.82] min-[375px]:scale-[0.9] sm:scale-100 origin-center shrink-0">
                      <MemberIdCard 
                        name={formData.name}
                        email={formData.email}
                        phone={formData.phone}
                        role={formData.targetRole}
                        memberId={null}
                        profitSharingPercentage={formData.profitSharingPercentage}
                      />
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* HIDDEN OFFSCREEN CARD RENDER FOR TABLE ID CARD DOWNLOADS */}
      {downloadingMember && (
        <div className="absolute top-[-9999px] left-[-9999px]" style={{ pointerEvents: "none" }}>
          <MemberIdCard
            name={downloadingMember.name}
            email={downloadingMember.email}
            phone={downloadingMember.phone}
            role={downloadingMember.role}
            memberId={downloadingMember.id}
            profitSharingPercentage={downloadingMember.profitSharingPercentage}
            cardRef={tableCardRef}
          />
        </div>
      )}

    </div>
  );
}
