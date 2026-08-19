"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Users, TrendingUp, Store, Clock, CheckCircle2, 
  MapPin, Phone, Plus, UserPlus, ShieldAlert, KeyRound, 
  Percent, Mail, User, Eye, EyeOff, Clipboard, RefreshCw,
  LogOut, Shield, ChevronRight, Copy, Save, Lock, Camera, Download,
  FolderTree, ArrowLeft, Building, Loader2, Share2, Coins, CreditCard, Wallet, Network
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
        {isManager ? (
          <div className="text-right">
            <p className="text-[7px] font-semibold text-slate-400 uppercase tracking-widest">Share</p>
            <p className="text-xs font-semibold text-slate-955 leading-none mt-0.5">{profitSharingPercentage || 0}%</p>
          </div>
        ) : (
          <div className="text-right">
            <p className="text-[7px] font-semibold text-slate-400 uppercase tracking-widest">Tier</p>
            <p className="text-[10px] font-semibold text-slate-900 leading-none mt-0.5">Exec</p>
          </div>
        )}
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
    profitSharingPercentage: "0",
    upiId: "",
  });

  const marketerId = currentUser.id;
  const marketerName = currentUser.name;
  const marketerRole = currentUser.role;

  const [activeTab, setActiveTab] = useState("referrals");
  const [referrals, setReferrals] = useState([]);
  const [team, setTeam] = useState([]);
  const [loadingReferrals, setLoadingReferrals] = useState(true);
  const [loadingTeam, setLoadingTeam] = useState(true);

  // Hierarchy States
  const [view, setView] = useState("dashboard"); // 'dashboard' or 'hierarchy'
  const [hierarchyData, setHierarchyData] = useState(null);
  const [hierarchyLoading, setHierarchyLoading] = useState(false);
  const [shareModalData, setShareModalData] = useState(null);

  // Payment States
  const [payModalData, setPayModalData] = useState(null);
  const [payAmount, setPayAmount] = useState("");

  const getManagerReferralsCount = (managerId) => {
    const execIds = team.filter(t => t.role === "m_executive" && t.mmid === managerId).map(t => t.id);
    const lineIds = [managerId, ...execIds];
    return referrals.filter(b => lineIds.includes(b.marketingCode)).length;
  };

  const getPlanPrice = (billingCycle) => {
    if (!billingCycle) return 499;
    const cycle = billingCycle.toLowerCase().trim();
    if (cycle === 'monthly') return 499;
    if (cycle === 'quarterly') return 1422;
    if (cycle === 'half-yearly') return 2695;
    if (cycle === 'yearly') return 5090;
    return 499;
  };

  const getBusinessCommission = (business, targetMarketerId) => {
    // Only calculate commission on verified/active referred businesses
    if (business.paymentStatus !== "active" && business.paymentStatus !== "paid") {
      return 0;
    }
    const price = getPlanPrice(business.billingCycle);
    const marketerCode = business.marketingCode;
    
    // Check if directly referred by current logged in user
    let referrer = null;
    if (marketerCode === currentUser.id || (currentUser.marketerProfileId && marketerCode === currentUser.marketerProfileId)) {
      referrer = {
        id: currentUser.id,
        role: currentUser.role,
        profitSharingPercentage: parseFloat(currentUser.profitSharingPercentage) || 0,
        mmid: null,
        parentId: null
      };
    } else {
      const found = team.find(t => t.id === marketerCode);
      if (found) {
        referrer = {
          id: found.id,
          role: found.role,
          profitSharingPercentage: parseFloat(found.profitSharingPercentage) || 0,
          mmid: found.mmid,
          parentId: found.parentId
        };
      }
    }

    if (!referrer) return 0;

    const directorRate = currentUser.role === "marketing"
      ? (parseFloat(currentUser.profitSharingPercentage) || 0)
      : 50;

    // Director's total commission pool (e.g. 50% of ₹499 = ₹249.50)
    const directorPool = (price * directorRate) / 100;

    // 1. Calculate for Logged-In User as Director (Gross Wallet Balance)
    if (targetMarketerId === currentUser.id && currentUser.role === "marketing") {
      // The Director receives the gross pool (50%) of all signups in their entire sub-hierarchy,
      // out of which they pay their sub-managers.
      return directorPool;
    }

    // 2. Calculate for Logged-In User as Manager
    if (targetMarketerId === currentUser.id && currentUser.role === "m_manager") {
      const managerRate = parseFloat(currentUser.profitSharingPercentage) || 0;
      if (referrer.id === currentUser.id) {
        // Direct referral by Manager: Manager gets their split of the Director's pool
        return (directorPool * managerRate) / 100;
      }
      if (referrer.role === "m_executive" && (referrer.mmid === currentUser.id || referrer.parentId === currentUser.id)) {
        // Referral by executive under manager: Manager gets their split of the Director's pool
        return (directorPool * managerRate) / 100;
      }
      return 0;
    }

    // 3. Calculate for a recruited Manager (for Director payouts display)
    const targetMarketer = team.find(t => t.id === targetMarketerId);
    if (targetMarketer && targetMarketer.role === "m_manager") {
      const managerRate = parseFloat(targetMarketer.profitSharingPercentage) || 0;
      if (referrer.id === targetMarketer.id) {
        return (directorPool * managerRate) / 100;
      }
      if (referrer.role === "m_executive" && (referrer.mmid === targetMarketer.id || referrer.parentId === targetMarketer.id)) {
        return (directorPool * managerRate) / 100;
      }
    }

    return 0;
  };

  const calculateTotalBalance = (targetMarketerId) => {
    return referrals.reduce((sum, business) => {
      return sum + getBusinessCommission(business, targetMarketerId);
    }, 0);
  };

  const calculateDirectorNetBalance = () => {
    return referrals.reduce((sum, business) => {
      if (business.paymentStatus !== "active" && business.paymentStatus !== "paid") {
        return sum;
      }
      const price = getPlanPrice(business.billingCycle);
      const directorRate = parseFloat(currentUser.profitSharingPercentage) || 50;
      const directorPool = (price * directorRate) / 100;
      
      const marketerCode = business.marketingCode;
      if (marketerCode === currentUser.id || (currentUser.marketerProfileId && marketerCode === currentUser.marketerProfileId)) {
        return sum + directorPool;
      }
      
      const referrer = team.find(t => t.id === marketerCode);
      if (referrer) {
        let manager = null;
        if (referrer.role === "m_manager") {
          manager = referrer;
        } else if (referrer.role === "m_executive") {
          manager = team.find(t => t.id === referrer.mmid || t.id === referrer.parentId);
        }
        
        const managerRate = manager ? (parseFloat(manager.profitSharingPercentage) || 0) : 0;
        const managerShare = (directorPool * managerRate) / 100;
        const directorOverride = directorPool - managerShare;
        return sum + directorOverride;
      }
      
      return sum + directorPool;
    }, 0);
  };

  const fetchHierarchy = async (directorId) => {
    setHierarchyLoading(true);
    try {
      const res = await fetch(`/api/admin/marketers/hierarchy?directorId=${directorId}`);
      const data = await res.json();
      if (res.ok) {
        setHierarchyData(data);
      } else {
        toast.error(data.message || "Failed to load hierarchy");
      }
    } catch (err) {
      toast.error("Failed to fetch hierarchy");
      console.error("Failed to fetch hierarchy:", err);
    } finally {
      setHierarchyLoading(false);
    }
  };

  const handleViewHierarchy = () => {
    const profileId = currentUser.marketerProfileId || (marketerRole === "m_manager" ? currentUser.id : null);
    if (!profileId) {
      toast.error("Loading profile details. Please try again in a moment.");
      return;
    }
    setView("hierarchy");
    fetchHierarchy(profileId);
  };
  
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
          profitSharingPercentage: data.user.profitSharingPercentage || "0",
          upiId: data.user.upiId || "",
        }));
        setProfileForm({
          name: data.user.name,
          email: data.user.email,
          image: data.user.image || "",
          phone: data.user.phone || "",
          upiId: data.user.upiId || "",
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
      // Clear password and reset profit sharing immediately if changing targetRole to Executive
      if (name === "targetRole" && value === "m_executive") {
        updated.password = "";
        updated.profitSharingPercentage = "0";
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
    
    // Strip password field and force profitSharingPercentage to 0 if executive
    const payload = { ...formData };
    if (formData.targetRole === "m_executive") {
      delete payload.password;
      payload.profitSharingPercentage = 0;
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
          upiId: data.user.upiId || "",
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

  const grossBalance = Math.round(calculateTotalBalance(currentUser.id));
  const netOverride = marketerRole === "marketing" ? Math.round(calculateDirectorNetBalance()) : grossBalance;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans antialiased flex flex-col md:flex-row pb-20 md:pb-0 font-normal">
      <Toaster position="top-center" />

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-350 border-r border-slate-800 shrink-0 sticky top-0 h-screen justify-between p-6">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center font-semibold shadow-md shadow-blue-500/20 text-base shrink-0">BS</div>
            <div>
              <h1 className="text-sm font-semibold text-white tracking-tight leading-tight">BrandSync Partner</h1>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Shield size={11} className="text-blue-500" />
                {marketerRole === "marketing" ? "Director" : "Manager"}
              </span>
            </div>
          </div>

          <nav className="space-y-1 pt-4">
            <button
              onClick={() => { setView("dashboard"); setActiveTab("referrals"); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                view === "dashboard" && activeTab === "referrals" ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" : "hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <Store size={16} /> Referred Clients
            </button>
            <button
              onClick={() => { setView("dashboard"); setActiveTab("team"); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                view === "dashboard" && activeTab === "team" ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" : "hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <Users size={16} /> Team Network ({team.length})
            </button>
            <button
              onClick={() => { setView("dashboard"); setActiveTab("payments"); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                view === "dashboard" && activeTab === "payments" ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" : "hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <Coins size={16} /> Payments
            </button>
            <button
              onClick={() => {
                setProfileForm({ name: currentUser.name, email: currentUser.email, image: currentUser.image, phone: currentUser.phone, upiId: currentUser.upiId });
                setView("dashboard");
                setActiveTab("profile");
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                view === "dashboard" && activeTab === "profile" ? "bg-blue-600 text-white shadow-md shadow-blue-500/10" : "hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <User size={16} /> My Profile
            </button>
          </nav>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl border border-slate-800">
            {currentUser.image ? (
              <img src={currentUser.image} className="w-8 h-8 rounded-lg object-cover" alt="" />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center font-semibold text-xs">{currentUser.name?.[0]?.toUpperCase()}</div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-200 truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
            </div>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: "/auth" })}
            className="w-full flex items-center justify-center gap-2 py-2.5 border border-slate-800 text-slate-400 rounded-xl hover:bg-slate-800 hover:text-white transition-all active:scale-95 text-xs font-semibold cursor-pointer"
          >
            <LogOut size={13} /> Sign Out
          </button>
        </div>
      </aside>

      {/* MOBILE TOP BAR */}
      <header className="md:hidden bg-white border-b border-slate-200/80 px-4 py-3 sticky top-0 z-30 shadow-sm flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-semibold text-sm shrink-0">BS</div>
          <div>
            <h1 className="text-xs font-semibold text-slate-900 tracking-tight leading-none">BrandSync Partner</h1>
            <span className="text-[8px] font-semibold text-slate-400 block mt-0.5">{marketerRole === "marketing" ? "Director" : "Manager"}</span>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/auth" })}
          className="flex items-center gap-1 px-2.5 py-1.5 border border-slate-200 text-slate-505 rounded-lg hover:bg-slate-50 transition-colors text-xs font-semibold shrink-0 cursor-pointer"
        >
          <LogOut size={11} /> Exit
        </button>
      </header>

      {/* MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
        <main className="max-w-5xl w-full mx-auto px-4 md:px-8 py-6 md:py-8 space-y-6">
        {view === "hierarchy" ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <button
              onClick={() => {
                setView("dashboard");
                setHierarchyData(null);
              }}
              className="inline-flex items-center gap-2 text-sm text-slate-555 hover:text-slate-800 mb-6 transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} /> Back to Dashboard
            </button>

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-3">
                  {currentUser.image ? (
                    <img
                      src={currentUser.image}
                      alt=""
                      className="w-12 h-12 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-semibold text-base border border-blue-100">
                      {currentUser.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h1 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                      {currentUser.name}
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                        {marketerRole === "marketing" ? "Director Team" : "Manager Team"}
                      </span>
                    </h1>
                    <p className="text-sm text-slate-500">
                      {currentUser.email} {currentUser.phone ? `• ${currentUser.phone}` : ""}
                    </p>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-left sm:text-right">
                  <p className="text-xs text-slate-400 font-medium">Your Profit Share</p>
                  <p className="text-lg font-semibold text-slate-800">
                    {currentUser.profitSharingPercentage}%
                  </p>
                </div>
              </div>

              <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <FolderTree size={16} className="text-blue-600" /> Complete Team Hierarchy
              </h3>

              {hierarchyLoading ? (
                <div className="py-12 text-center">
                  <Loader2 size={24} className="mx-auto animate-spin text-blue-600 mb-2" />
                  <p className="text-sm text-slate-500">Loading hierarchical structure...</p>
                </div>
              ) : !hierarchyData ? (
                <p className="text-sm text-slate-500 italic py-4">No team data found.</p>
              ) : (
                <div className="space-y-4 pl-2 sm:pl-4 border-l-2 border-blue-100 mt-2 font-sans">
                  {/* Director/Manager Root Node */}
                  <div className="bg-blue-50/60 border border-blue-100 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-semibold text-xs">
                           <Building size={16} />
                         </div>
                         <div>
                           <p className="font-semibold text-slate-900">
                             {hierarchyData.director.name} <span className="text-xs font-normal text-slate-500">({hierarchyData.director.email})</span>
                           </p>
                           <p className="text-xs text-blue-700 font-medium">
                             {hierarchyData.director.role === "marketing" ? "Marketing Director" : "Marketing Manager"}
                           </p>
                         </div>
                       </div>
                       <span className="text-xs bg-white border border-blue-200 text-blue-800 px-2.5 py-1 rounded-lg font-semibold w-fit">
                         Share: {hierarchyData.director.profitSharingPercentage}%
                       </span>
                  </div>

                  {/* Managers & their nested Executives */}
                  {hierarchyData.managers?.map((manager) => (
                    <div key={manager.id} className="ml-4 sm:ml-8 space-y-3 border-l-2 border-purple-100 pl-4 sm:pl-6 pt-2">
                      <div className="bg-purple-50/50 border border-purple-100 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center font-semibold text-xs">
                            <Users size={14} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900 text-sm">
                              {manager.name} <span className="text-xs font-normal text-slate-500">({manager.email})</span>
                            </p>
                            <p className="text-xs text-purple-700 font-medium">Marketing Manager</p>
                          </div>
                        </div>
                        <span className="text-xs bg-white border border-purple-200 text-purple-800 px-2.5 py-0.5 rounded-lg font-semibold w-fit">
                          Share: {manager.profitSharingPercentage}%
                        </span>
                      </div>

                      {manager.executives?.map((exec) => (
                        <div key={exec.id} className="ml-4 sm:ml-6 bg-slate-50 border border-slate-200 p-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-lg bg-slate-600 text-white flex items-center justify-center text-xs">
                              <User size={12} />
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 text-xs sm:text-sm">
                                {exec.name} <span className="text-xs font-normal text-slate-500">({exec.email})</span>
                              </p>
                              <p className="text-[11px] text-slate-500">Marketing Executive</p>
                            </div>
                          </div>
                          <span className="text-xs bg-white border border-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-medium w-fit">
                            Share: {exec.profitSharingPercentage}%
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}

                  {/* Direct Executives under Director */}
                  {hierarchyData.executives?.map((exec) => (
                    <div key={exec.id} className="ml-4 sm:ml-8 bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-slate-600 text-white flex items-center justify-center text-xs">
                          <User size={14} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm">
                            {exec.name} <span className="text-xs font-normal text-slate-505">({exec.email})</span>
                          </p>
                          <p className="text-xs text-slate-600 font-medium">
                            {hierarchyData.director.role === "marketing" ? "Marketing Executive (Direct)" : "Marketing Executive"}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-semibold w-fit">
                        Share: {exec.profitSharingPercentage}%
                      </span>
                    </div>
                  ))}

                  {hierarchyData.managers?.length === 0 && hierarchyData.executives?.length === 0 && (
                    <div className="p-6 bg-slate-50 rounded-xl text-center border border-dashed border-slate-200 ml-4">
                      <p className="text-sm text-slate-500 italic">No sub-team members assigned under your line yet.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {activeTab === "referrals" && (
              <>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 text-white relative overflow-hidden shadow-md">
              <div className="absolute right-0 top-0 -mt-8 -mr-8 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left min-w-0 flex-1">
                  {currentUser.image ? (
                    <img 
                      src={currentUser.image} 
                      alt="Profile" 
                      className="w-14 h-14 rounded-xl border border-white/10 object-cover bg-slate-800 shrink-0 shadow-sm"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl border border-white/10 bg-slate-800 flex items-center justify-center text-slate-400 text-lg font-semibold shrink-0">
                      {marketerName.substring(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2">
                      <h2 
                        onClick={handleViewHierarchy}
                        className="text-xl sm:text-2xl font-semibold tracking-tight hover:text-blue-400 cursor-pointer flex items-center justify-center sm:justify-start gap-2 group transition-colors select-none"
                        title="Click to view complete team hierarchy"
                      >
                        Welcome back, {marketerName}
                        <FolderTree size={18} className="text-slate-500 group-hover:text-blue-400 transition-colors shrink-0" />
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit mx-auto sm:mx-0">
                        {marketerRole === "marketing" ? "Director" : "Manager"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-normal truncate">
                      {currentUser.email} {currentUser.phone ? `• ${currentUser.phone}` : ""}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-normal leading-relaxed max-w-xl">
                      Manage your affiliate network hierarchy, track commission shares, and monitor hardware onboarding metrics. Click your name to view full team hierarchy.
                    </p>
                  </div>
                </div>
                
                <div className="flex sm:flex-row flex-col gap-2.5 w-full lg:w-auto shrink-0">
                  <button 
                    onClick={() => { fetchReferrals(); fetchTeam(); toast.success("Refreshed data!"); }}
                    className="w-full sm:w-auto px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center justify-center gap-2 border border-slate-700 transition-all active:scale-95 cursor-pointer font-semibold text-xs"
                    title="Refresh stats"
                  >
                    <RefreshCw size={13} /> Refresh Stats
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
                    className="w-full sm:w-auto px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer border border-blue-600"
                  >
                    <Plus size={14} /> Add Team Member
                  </button>
                </div>
              </div>
            </div>

        {/* UNIQUE REFERRAL LINK BOX */}
        <CopyLinkBox marketingCode={marketerId} marketerName={currentUser.name} />

        {/* MOBILE COMPACT STATS GRID */}
        <div className="grid grid-cols-2 md:hidden gap-3.5">
          <div className="bg-white p-4 rounded-xl border border-slate-200/70 shadow-sm flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
              <Users size={16} />
            </div>
            <div>
              <p className="text-[8px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Signups</p>
              <p className="text-base font-semibold text-slate-900 leading-none">{loadingReferrals ? "..." : referrals.length}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200/70 shadow-sm flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
              <CheckCircle2 size={16} />
            </div>
            <div>
              <p className="text-[8px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Deployments</p>
              <p className="text-base font-semibold text-slate-900 leading-none">{loadingReferrals ? "..." : activeGoogleLinks}</p>
            </div>
          </div>
          
          <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 shadow-sm col-span-2 flex justify-between items-center relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 -mr-4 pointer-events-none">
              <Coins size={80} />
            </div>
            <div>
              <p className="text-[8px] font-semibold text-indigo-200 uppercase tracking-wider mb-0.5">
                {marketerRole === "marketing" ? "Net Director Share" : "Calculated Balance"}
              </p>
              <p className="text-xl font-semibold text-white leading-none mt-1">₹{netOverride.toLocaleString()}</p>
            </div>
            {marketerRole === "marketing" && (
              <div className="text-right">
                <p className="text-[8px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Gross Pool</p>
                <p className="text-xs font-semibold text-indigo-300 leading-none mt-1">₹{grossBalance.toLocaleString()}</p>
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP RESPONSIVE STATS GRID */}
        <div className="hidden md:grid grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm flex items-center gap-4 hover:border-slate-350 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
            <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Coins size={20} />
            </div>
            <div>
              <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Gross Balance</p>
              <p className="text-2xl font-semibold text-slate-900 leading-none mt-0.5">
                ₹{grossBalance.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-sm flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 -mr-4 pointer-events-none">
              <Coins size={70} />
            </div>
            <div className="w-11 h-11 bg-white/10 text-indigo-300 rounded-xl flex items-center justify-center shrink-0">
              <TrendingUp size={20} />
            </div>
            <div className="relative z-10">
              <p className="text-[9px] font-semibold text-indigo-200 uppercase tracking-widest mb-0.5">
                {marketerRole === "marketing" ? "Net Override" : "Net Balance"}
              </p>
              <p className="text-2xl font-semibold text-white leading-none mt-0.5">
                ₹{netOverride.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm flex items-center gap-4 hover:border-slate-350 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
            <div className="w-11 h-11 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <Users size={20} />
            </div>
            <div>
              <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Hierarchy Signups</p>
              <p className="text-2xl font-semibold text-slate-900 leading-none mt-0.5">
                {loadingReferrals ? "..." : referrals.length}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm flex items-center gap-4 hover:border-slate-350 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
            <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mb-0.5">Active Deployments</p>
              <p className="text-2xl font-semibold text-slate-900 leading-none mt-0.5">
                {loadingReferrals ? "..." : activeGoogleLinks}
              </p>
            </div>
          </div>
        </div>
              </>
            )}



        {/* TAB CONTENTS */}
        <div className="bg-transparent sm:bg-white sm:border sm:border-slate-200/80 sm:rounded-2xl sm:shadow-sm overflow-hidden">
          
          {/* TAB 1: REFERRALS */}
          {activeTab === "referrals" && (
            <div>
              {/* DESKTOP TABLE */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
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
                              <p className="font-semibold text-slate-900 truncate max-w-[240px]">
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
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                    <tr>
                      <th className="px-6 py-4">Representative</th>
                      <th className="px-6 py-4">Role Tier</th>
                      <th className="px-6 py-4">Associated Manager</th>
                      <th className="px-6 py-4">Created</th>
                      <th className="px-6 py-4 text-center">Share</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loadingTeam ? (
                      [1, 2].map(i => (
                        <tr key={i} className="animate-pulse">
                          <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-28" /></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-20" /></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-24" /></td>
                          <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-20" /></td>
                          <td className="px-6 py-4 text-center"><div className="h-4 bg-slate-100 rounded w-12 mx-auto" /></td>
                          <td className="px-6 py-4 text-right"><div className="h-4 bg-slate-100 rounded w-20 ml-auto" /></td>
                        </tr>
                      ))
                    ) : team.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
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
                              <div>
                                <span className="font-semibold text-slate-900 block">{member.name}</span>
                                <span className="text-xs text-slate-400 font-mono block mt-0.5">{member.email} {member.phone ? `• ${member.phone}` : ""}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {member.role === "m_manager" ? (
                                <span className="inline-flex items-center gap-1 text-[10px] text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 font-semibold uppercase rounded-md">
                                  Manager
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[10px] text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-0.5 font-semibold uppercase rounded-md">
                                  Executive
                                </span>
                              )}
                              <span className="text-xs text-slate-500 font-medium">({member.profitSharingPercentage}%)</span>
                            </div>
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
                          <td className="px-6 py-4 text-center">
                            <button
                              onClick={() => setShareModalData(member)}
                              title="Share Credentials"
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1 text-xs font-medium"
                            >
                              <Share2 size={16} /> Share
                            </button>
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
                      
                      <div className="flex gap-2 pt-1.5 font-semibold">
                        <button
                          onClick={() => handleTriggerDownload(member)}
                          className="flex-1 min-w-[70px] inline-flex items-center justify-center gap-1 px-2 py-2.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 rounded-xl text-xs font-semibold border border-emerald-100/50 active:scale-95 transition-all cursor-pointer"
                          title="Download ID Card"
                        >
                          <Download size={12} /> ID Card
                        </button>
                        <button
                          onClick={() => setShareModalData(member)}
                          className="flex-1 min-w-[70px] inline-flex items-center justify-center gap-1 px-2 py-2.5 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-700 rounded-xl text-xs font-semibold border border-slate-200/50 active:scale-95 transition-all cursor-pointer"
                          title="Share Credentials"
                        >
                          <Share2 size={12} /> Share
                        </button>
                        <button
                          onClick={() => handleCopyRefLink(member.id)}
                          className="flex-1 min-w-[70px] inline-flex items-center justify-center gap-1 px-2 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 rounded-xl text-xs font-semibold border border-blue-100/50 active:scale-95 transition-all cursor-pointer"
                        >
                          <Copy size={12} /> Link
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: PAYMENTS */}
          {activeTab === "payments" && (
            <div className="space-y-6 p-5 sm:p-8 animate-in fade-in duration-200 bg-white">
              
              {/* Financial Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-2 duration-300">
                
                {/* Balance Card */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-md shadow-blue-500/10 flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-blue-100/80 font-medium uppercase tracking-wider">
                        {marketerRole === "marketing" ? "Estimated Net Wallet Balance" : "Estimated Wallet Balance"}
                      </p>
                      <h3 className="text-3xl font-semibold mt-1.5 leading-none font-sans">
                        ₹{Math.round(
                          marketerRole === "marketing" 
                            ? calculateDirectorNetBalance() 
                            : calculateTotalBalance(currentUser.id)
                        ).toLocaleString()}
                      </h3>
                    </div>
                    <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 shrink-0">
                      <Wallet size={18} />
                    </div>
                  </div>
                  <div className="border-t border-white/15 pt-3 flex justify-between items-center text-[10px] sm:text-xs">
                    {marketerRole === "marketing" ? (
                      <span className="text-blue-100/80">
                        Gross: ₹{Math.round(calculateTotalBalance(currentUser.id)).toLocaleString()} | Owed: ₹{Math.round(
                          team.filter(t => t.role === "m_manager").reduce((acc, m) => acc + calculateTotalBalance(m.id), 0)
                        ).toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-blue-100/80">Referred Subscription Commission Pool</span>
                    )}
                    <span className="bg-white/10 px-2 py-0.5 rounded-lg border border-white/10 font-semibold">{currentUser.profitSharingPercentage}% split</span>
                  </div>
                </div>

                {/* Referrals Count Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Your Total Signups</p>
                      <h3 className="text-3xl font-semibold text-slate-900 mt-1.5 leading-none font-sans">
                        {referrals.length}
                      </h3>
                    </div>
                    <div className="w-9 h-9 bg-slate-50 border border-slate-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                      <Users size={18} />
                    </div>
                  </div>
                  <div className="border-t border-slate-100 pt-3.5 text-xs text-slate-500">
                    Calculated from direct and team sub-hierarchy references
                  </div>
                </div>

                {/* UPI Address Card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Payout UPI ID</p>
                      <h3 className="text-lg font-semibold text-slate-800 mt-2 font-mono truncate max-w-[220px]">
                        {currentUser.upiId || <span className="text-rose-500 text-xs italic font-sans font-medium">Not configured</span>}
                      </h3>
                    </div>
                    <div className="w-9 h-9 bg-slate-50 border border-slate-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                      <CreditCard size={18} />
                    </div>
                  </div>
                  <div className="border-t border-slate-100 pt-3.5 text-xs">
                    {currentUser.upiId ? (
                      <span className="text-emerald-600 font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Payout channel active
                      </span>
                    ) : (
                      <button 
                        onClick={() => {
                          setProfileForm({ name: currentUser.name, email: currentUser.email, image: currentUser.image, phone: currentUser.phone, upiId: currentUser.upiId });
                          setActiveTab("profile");
                        }}
                        className="text-blue-600 hover:underline font-semibold cursor-pointer"
                      >
                        Set UPI ID in Profile →
                      </button>
                    )}
                  </div>
                </div>

              </div>

              {/* Payout Section - Only for Director paying Managers */}
              {marketerRole === "marketing" && (
                <div className="space-y-4 pt-4">
                  <div>
                    <h3 className="text-md font-semibold text-slate-900">Manage Team Payouts</h3>
                    <p className="text-xs text-slate-400">View and settle referral earnings for Marketing Managers in your network.</p>
                  </div>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                    {/* Desktop table */}
                    <div className="hidden sm:block overflow-x-auto">
                      <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
                          <tr>
                            <th className="px-6 py-4">Manager Name</th>
                            <th className="px-6 py-4">UPI Payout ID</th>
                            <th className="px-6 py-4 text-center">Profit Split</th>
                            <th className="px-6 py-4 text-center">Total Signups</th>
                            <th className="px-6 py-4 text-right">Calculated Balance</th>
                            <th className="px-6 py-4 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {managers.length === 0 ? (
                            <tr>
                              <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                <Users size={32} className="mx-auto text-slate-300 mb-2" />
                                <p className="font-semibold text-slate-900 text-sm">No Marketing Managers Recruited</p>
                                <p className="text-xs text-slate-400 mt-0.5">Managers are required to enable sub-team payments.</p>
                              </td>
                            </tr>
                          ) : (
                            managers.map((manager) => {
                              const signups = getManagerReferralsCount(manager.id);
                              const balance = Math.round(calculateTotalBalance(manager.id));
                              return (
                                <tr key={manager.id} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4 font-semibold text-slate-900">{manager.name}</td>
                                  <td className="px-6 py-4 font-mono text-xs text-slate-505">
                                    {manager.upiId ? manager.upiId : <span className="text-slate-400 italic">Not set by manager</span>}
                                  </td>
                                  <td className="px-6 py-4 text-center font-semibold text-slate-900">{manager.profitSharingPercentage}%</td>
                                  <td className="px-6 py-4 text-center font-semibold text-slate-900">{signups}</td>
                                  <td className="px-6 py-4 text-right font-semibold text-slate-900 font-sans">₹{balance.toLocaleString()}</td>
                                  <td className="px-6 py-4 text-right">
                                    <button
                                      disabled={!manager.upiId}
                                      onClick={() => {
                                        setPayModalData(manager);
                                        setPayAmount(String(balance));
                                      }}
                                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all border active:scale-95 cursor-pointer ${
                                        manager.upiId
                                          ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600 font-sans"
                                          : "bg-slate-50 text-slate-355 border-slate-200 cursor-not-allowed"
                                      }`}
                                    >
                                      <Coins size={12} /> Pay UPI
                                    </button>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile list view */}
                    <div className="block sm:hidden divide-y divide-slate-100">
                      {managers.length === 0 ? (
                        <div className="p-8 text-center text-slate-505 bg-slate-50/50">
                          <Users size={32} className="mx-auto text-slate-300 mb-2" />
                          <p className="font-semibold text-slate-900 text-xs">No Managers found</p>
                        </div>
                      ) : (
                        managers.map((manager) => {
                          const signups = getManagerReferralsCount(manager.id);
                          const balance = Math.round(calculateTotalBalance(manager.id));
                          return (
                            <div key={manager.id} className="p-4 space-y-3 bg-white">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="font-semibold text-slate-900 text-sm">{manager.name}</p>
                                  <p className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-[200px]">
                                    UPI: {manager.upiId || "Not Configured"}
                                  </p>
                                </div>
                                <div className="text-right font-sans">
                                  <p className="text-xs font-semibold text-slate-900">₹{balance.toLocaleString()}</p>
                                  <p className="text-[9px] text-slate-400 font-semibold">{signups} signups • {manager.profitSharingPercentage}%</p>
                                </div>
                              </div>
                              <button
                                disabled={!manager.upiId}
                                onClick={() => {
                                  setPayModalData(manager);
                                  setPayAmount(String(balance));
                                }}
                                className={`w-full py-2 text-xs font-semibold rounded-lg border text-center flex items-center justify-center gap-1.5 ${
                                  manager.upiId
                                    ? "bg-blue-600 text-white border-blue-600 active:scale-95"
                                    : "bg-slate-50 text-slate-355 border-slate-200 cursor-not-allowed"
                                }`}
                              >
                                <Coins size={12} /> Pay UPI Payout
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>

                  </div>
                </div>
              )}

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
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={profileForm.name}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={profileForm.email}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number (Optional)</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        value={profileForm.phone || ""}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setProfileForm(prev => ({ ...prev, phone: cleaned }));
                        }}
                        placeholder="e.g. 9876543210"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1">
                      Must be exactly 10 digits containing only numbers (e.g. 9898989898)
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">UPI ID for Payments (Optional)</label>
                    <div className="relative">
                      <CreditCard size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="text"
                        value={profileForm.upiId || ""}
                        onChange={(e) => {
                          setProfileForm(prev => ({ ...prev, upiId: e.target.value }));
                        }}
                        placeholder="e.g. name@upi or mobile@paytm"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                    <p className="text-[9px] text-slate-400 mt-1">
                      Provide your valid UPI ID (GPay, PhonePe, Paytm) to enable payment payouts from parent lines.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-lg shadow-md shadow-blue-500/20 disabled:opacity-50 transition-colors active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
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
                    <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
                    <div className="relative">
                      <KeyRound size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={passwordForm.currentPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
                    <div className="relative">
                      <KeyRound size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="Min 8 characters"
                        value={passwordForm.newPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
                    <div className="relative">
                      <KeyRound size={16} className="absolute left-3 top-2.5 text-slate-400" />
                      <input
                        type="password"
                        required
                        placeholder="Match new password"
                        value={passwordForm.confirmNewPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmNewPassword: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={passwordSaving}
                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-lg disabled:opacity-50 transition-colors active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {passwordSaving ? <RefreshCw size={14} className="animate-spin" /> : <Lock size={14} />}
                    {passwordSaving ? "Update Password" : "Update Password"}
                  </button>
                </form>
              </div>

            </div>
          )}

            </div>
          </>
        )}
      </main>
      </div>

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
                      <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                      <div className="relative">
                        <User size={16} className="absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter full name"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter email address"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number (Optional)</label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-3 top-2.5 text-slate-400" />
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. 9876543210"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                        />
                      </div>
                      <p className="text-[9px] text-slate-400 mt-1">
                        Must be exactly 10 digits containing only numbers (e.g. 9898989898)
                      </p>
                    </div>

                    {/* Role Select */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Role Tier</label>
                      <select
                        name="targetRole"
                        value={formData.targetRole}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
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
                        <label className="block text-sm font-medium text-slate-700 mb-1">Portal Login Password</label>
                        <div className="relative">
                          <KeyRound size={16} className="absolute left-3 top-2.5 text-slate-400" />
                          <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            required
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Min 8 characters"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-10 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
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

                    {/* Commission Percentage - Only for Managers */}
                    {formData.targetRole === "m_manager" && (
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Profit Share Percentage (%)</label>
                        <div className="relative">
                          <Percent size={16} className="absolute left-3 top-2.5 text-slate-400" />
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
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                    )}

                    {/* Manager association select */}
                    {marketerRole === "marketing" && formData.targetRole === "m_executive" && managers.length > 0 && (
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Assign under Manager</label>
                        <select
                          name="managerId"
                          value={formData.managerId}
                          onChange={handleInputChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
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
                        className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold text-sm rounded-lg hover:bg-slate-200 transition-colors active:scale-95 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-lg shadow-md shadow-blue-500/20 disabled:opacity-50 transition-colors active:scale-95 cursor-pointer"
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

      {/* UPI Payment Modal */}
      {payModalData && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl max-w-md w-full space-y-5 shadow-xl animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Pay Manager Payout</h3>
                <p className="text-xs text-slate-400 mt-0.5">Settle referred balance via instant UPI transfer</p>
              </div>
              <button
                onClick={() => setPayModalData(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Manager info */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-2 text-sm text-slate-600">
              <p className="flex justify-between"><strong>Manager:</strong> <span className="font-semibold text-slate-900">{payModalData.name}</span></p>
              <p className="flex justify-between"><strong>UPI Address:</strong> <span className="font-mono text-xs text-slate-900">{payModalData.upiId}</span></p>
              <p className="flex justify-between border-t border-slate-200/60 pt-2 mt-1"><strong>Profit Split:</strong> <span className="font-semibold text-slate-900">{payModalData.profitSharingPercentage}%</span></p>
            </div>

            {/* Input amount */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Amount to Pay (INR)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-2 text-slate-400 text-sm font-semibold">₹</span>
                <input
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-sans"
                />
              </div>
            </div>

            {/* Actions & QR Code Option */}
            <div className="space-y-3 pt-2 text-center">
              
              {/* Direct UPI Mobile Link - Only functional on mobile devices using deep linking */}
              <a
                href={`upi://pay?pa=${payModalData.upiId}&pn=${encodeURIComponent(payModalData.name)}&am=${payAmount || '0'}&cu=INR&tn=BrandSync%20Payout`}
                className="block w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-lg text-sm font-semibold transition-all active:scale-95 cursor-pointer shadow-md shadow-blue-500/20"
              >
                Open UPI App to Pay
              </a>
              <p className="text-[10px] text-slate-400">
                (Clicking this on your phone will open GPay, PhonePe, or Paytm pre-filled)
              </p>

              {/* QR Code Container for Scan payment */}
              {payAmount && parseFloat(payAmount) > 0 && (
                <div className="border-t border-dashed border-slate-100 pt-4 flex flex-col items-center">
                  <p className="text-[11px] font-semibold text-slate-500 mb-2 uppercase tracking-wide">Or Scan QR Code to Pay</p>
                  <div className="p-2.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${payModalData.upiId}&pn=${encodeURIComponent(payModalData.name)}&am=${payAmount}&cu=INR&tn=BrandSync%20Payout`)}`}
                      alt="UPI QR Code"
                      className="w-40 h-40"
                    />
                  </div>
                  <p className="text-[9px] text-slate-400 mt-2 max-w-xs leading-normal">
                    Scan with any UPI app (GPay, PhonePe, Paytm, BHIM) on your phone to transfer instantly.
                  </p>
                </div>
              )}

            </div>

            {/* Footer Buttons */}
            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  toast.success("Payout marked as completed successfully!");
                  setPayModalData(null);
                }}
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold cursor-pointer transition-colors text-center"
              >
                Mark as Settled
              </button>
              <button
                onClick={() => setPayModalData(null)}
                className="flex-1 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-semibold cursor-pointer transition-colors text-center"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Share Representative Credential Modal */}
      {shareModalData && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl max-w-md w-full space-y-4 shadow-xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-semibold text-slate-900">Share Credentials</h3>
              <button
                onClick={() => setShareModalData(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-1.5 text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 font-mono text-xs">
              <p><strong>Name:</strong> {shareModalData.name}</p>
              <p><strong>Email:</strong> {shareModalData.email}</p>
              {shareModalData.phone && <p><strong>Phone:</strong> {shareModalData.phone}</p>}
              <p><strong>Role:</strong> {shareModalData.role === "m_manager" ? "Marketing Manager" : "Marketing Executive"}</p>
              <p><strong>Profit Share:</strong> {shareModalData.profitSharingPercentage}%</p>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  const text = `BrandSync Representative Credentials\nName: ${shareModalData.name}\nEmail: ${shareModalData.email}\n${shareModalData.phone ? `Phone: ${shareModalData.phone}\n` : ""}Role: ${shareModalData.role === "m_manager" ? "Marketing Manager" : "Marketing Executive"}\nProfit Share: ${shareModalData.profitSharingPercentage}%`;
                  navigator.clipboard.writeText(text);
                  toast.success("Credentials copied to clipboard!");
                }}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold cursor-pointer transition-colors text-center"
              >
                Copy Credentials
              </button>
              <button
                onClick={() => setShareModalData(null)}
                className="w-full sm:w-auto px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-semibold cursor-pointer transition-colors text-center"
              >
                Close
              </button>
            </div>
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

      {/* MOBILE BOTTOM NAVBAR */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden bg-slate-950/85 backdrop-blur-lg border border-white/10 rounded-full shadow-2xl h-14 px-3 flex justify-between items-center w-[90%] max-w-[360px] transition-all">
        <button
          onClick={() => setActiveTab("referrals")}
          className={`flex items-center justify-center h-10 w-16 rounded-full transition-all duration-300 cursor-pointer ${
            activeTab === "referrals" ? "bg-white/15 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
          title="Referred Clients"
        >
          <Users size={20} />
        </button>
        <button
          onClick={() => setActiveTab("team")}
          className={`flex items-center justify-center h-10 w-16 rounded-full transition-all duration-300 cursor-pointer ${
            activeTab === "team" ? "bg-white/15 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
          title="Team Network"
        >
          <Network size={20} />
        </button>
        <button
          onClick={() => setActiveTab("payments")}
          className={`flex items-center justify-center h-10 w-16 rounded-full transition-all duration-300 cursor-pointer ${
            activeTab === "payments" ? "bg-white/15 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
          title="Payments"
        >
          <Wallet size={20} />
        </button>
        <button
          onClick={() => {
            setProfileForm({ name: currentUser.name, email: currentUser.email, image: currentUser.image, phone: currentUser.phone, upiId: currentUser.upiId });
            setActiveTab("profile");
          }}
          className={`flex items-center justify-center h-10 w-16 rounded-full transition-all duration-300 cursor-pointer ${
            activeTab === "profile" ? "bg-white/15 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
          title="Profile"
        >
          {currentUser.image ? (
            <img 
              src={currentUser.image} 
              className={`w-6 h-6 rounded-full object-cover border transition-all ${
                activeTab === "profile" ? "border-white" : "border-white/20"
              }`} 
              alt="" 
            />
          ) : (
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold transition-all ${
              activeTab === "profile" ? "bg-white text-slate-900 border border-white" : "bg-slate-800 text-slate-300 border border-white/10"
            }`}>
              {currentUser.name?.[0]?.toUpperCase()}
            </div>
          )}
        </button>
      </div>

    </div>
  );
}
