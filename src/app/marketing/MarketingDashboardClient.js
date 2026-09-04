"use client";

import { useState, useEffect, useRef } from "react";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import toast, { Toaster } from "react-hot-toast";

// Subcomponents
import MemberIdCard from "./components/MemberIdCard";
import MarketingSidebar from "./components/MarketingSidebar";
import MarketingMobileNav from "./components/MarketingMobileNav";
import WelcomeStatsHeader from "./components/WelcomeStatsHeader";
import HierarchyView from "./components/HierarchyView";
import ReferralsTab from "./components/ReferralsTab";
import TeamTab from "./components/TeamTab";
import PaymentsTab from "./components/PaymentsTab";
import ProfileTab from "./components/ProfileTab";

// Modals
import AddMemberModal from "./components/modals/AddMemberModal";
import EditMemberModal from "./components/modals/EditMemberModal";
import PayUpiModal from "./components/modals/PayUpiModal";
import ShareCredentialsModal from "./components/modals/ShareCredentialsModal";
import IdCardPreviewModal from "./components/modals/IdCardPreviewModal";

export default function MarketingDashboardClient({ session }) {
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

  // Hierarchy & Modal States
  const [view, setView] = useState("dashboard");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [hierarchyLoading, setHierarchyLoading] = useState(false);
  const [shareModalData, setShareModalData] = useState(null);
  const [previewMember, setPreviewMember] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Payment States
  const [payModalData, setPayModalData] = useState(null);
  const [payAmount, setPayAmount] = useState("");

  // Add Member Modal State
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
    upiId: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  // Profile Edit State
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    image: currentUser.image || "",
    phone: currentUser.phone || "",
    upiId: currentUser.upiId || "",
  });
  const [profileSaving, setProfileSaving] = useState(false);

  // Password Change State
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [passwordSaving, setPasswordSaving] = useState(false);

  const [downloadingMember, setDownloadingMember] = useState(null);

  const cardRef = useRef(null);
  const tableCardRef = useRef(null);
  const fileInputRef = useRef(null);

  // -------------------------------------------------------------
  // Calculations & Helpers
  // -------------------------------------------------------------
  const getManagerReferralsCount = (managerId) => {
    const execIds = team
      .filter((t) => t.role === "m_executive" && t.mmid === managerId)
      .map((t) => t.id);
    const lineIds = [managerId, ...execIds];
    return referrals.filter((b) => lineIds.includes(b.marketingCode)).length;
  };

  const getPlanPrice = (billingCycle) => {
    if (!billingCycle) return 499;
    const cycle = billingCycle.toLowerCase().trim();
    if (cycle === "monthly") return 499;
    if (cycle === "quarterly") return 1422;
    if (cycle === "half-yearly") return 2695;
    if (cycle === "yearly") return 5090;
    return 499;
  };

  const getBusinessCommission = (business, targetMarketerId) => {
    if (
      business.paymentStatus !== "active" &&
      business.paymentStatus !== "paid"
    ) {
      return 0;
    }
    const price = getPlanPrice(business.billingCycle);
    const marketerCode = business.marketingCode;

    let referrer = null;
    if (
      marketerCode === currentUser.id ||
      (currentUser.marketerProfileId &&
        marketerCode === currentUser.marketerProfileId)
    ) {
      referrer = {
        id: currentUser.id,
        role: currentUser.role,
        profitSharingPercentage:
          parseFloat(currentUser.profitSharingPercentage) || 0,
        mmid: null,
        parentId: null,
      };
    } else {
      const found = team.find((t) => t.id === marketerCode);
      if (found) {
        referrer = {
          id: found.id,
          role: found.role,
          profitSharingPercentage:
            parseFloat(found.profitSharingPercentage) || 0,
          mmid: found.mmid,
          parentId: found.parentId,
        };
      }
    }

    if (!referrer) return 0;

    const directorRate =
      currentUser.role === "marketing"
        ? parseFloat(currentUser.profitSharingPercentage) || 0
        : 50;

    const directorPool = (price * directorRate) / 100;

    if (
      targetMarketerId === currentUser.id &&
      currentUser.role === "marketing"
    ) {
      return directorPool;
    }

    if (
      targetMarketerId === currentUser.id &&
      currentUser.role === "m_manager"
    ) {
      const managerRate =
        parseFloat(currentUser.profitSharingPercentage) || 0;
      if (referrer.id === currentUser.id) {
        return (directorPool * managerRate) / 100;
      }
      if (
        referrer.role === "m_executive" &&
        (referrer.mmid === currentUser.id ||
          referrer.parentId === currentUser.id)
      ) {
        return (directorPool * managerRate) / 100;
      }
      return 0;
    }

    const targetMarketer = team.find((t) => t.id === targetMarketerId);
    if (targetMarketer && targetMarketer.role === "m_manager") {
      const managerRate =
        parseFloat(targetMarketer.profitSharingPercentage) || 0;
      if (referrer.id === targetMarketer.id) {
        return (directorPool * managerRate) / 100;
      }
      if (
        referrer.role === "m_executive" &&
        (referrer.mmid === targetMarketer.id ||
          referrer.parentId === targetMarketer.id)
      ) {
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
      if (
        business.paymentStatus !== "active" &&
        business.paymentStatus !== "paid"
      ) {
        return sum;
      }
      const price = getPlanPrice(business.billingCycle);
      const directorRate =
        parseFloat(currentUser.profitSharingPercentage) || 50;
      const directorPool = (price * directorRate) / 100;

      const marketerCode = business.marketingCode;
      if (
        marketerCode === currentUser.id ||
        (currentUser.marketerProfileId &&
          marketerCode === currentUser.marketerProfileId)
      ) {
        return sum + directorPool;
      }

      const referrer = team.find((t) => t.id === marketerCode);
      if (referrer) {
        let manager = null;
        if (referrer.role === "m_manager") {
          manager = referrer;
        } else if (referrer.role === "m_executive") {
          manager = team.find(
            (t) => t.id === referrer.mmid || t.id === referrer.parentId
          );
        }

        const managerRate = manager
          ? parseFloat(manager.profitSharingPercentage) || 0
          : 0;
        const managerShare = (directorPool * managerRate) / 100;
        const directorOverride = directorPool - managerShare;
        return sum + directorOverride;
      }

      return sum + directorPool;
    }, 0);
  };

  const getReferrerName = (marketingCode) => {
    if (
      marketingCode === marketerId ||
      (currentUser.marketerProfileId &&
        marketingCode === currentUser.marketerProfileId)
    ) {
      return "You";
    }
    const found = team.find((t) => t.id === marketingCode);
    if (found) {
      const roleStr = found.role === "m_manager" ? "Manager" : "Executive";
      return `${found.name} (${roleStr})`;
    }
    return "Direct Referral";
  };

  // -------------------------------------------------------------
  // API Fetching & Lifecycle
  // -------------------------------------------------------------
  const fetchHierarchy = async (directorId) => {
    setHierarchyLoading(true);
    try {
      const res = await fetch(
        `/api/admin/marketers/hierarchy?directorId=${directorId}`
      );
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
    const profileId =
      currentUser.marketerProfileId ||
      (marketerRole === "m_manager" ? currentUser.id : null);
    if (!profileId) {
      toast.error("Loading profile details. Please try again in a moment.");
      return;
    }
    setView("hierarchy");
    fetchHierarchy(profileId);
  };

  const fetchReferrals = async () => {
    setLoadingReferrals(true);
    try {
      const res = await fetch("/api/marketing/referrals", {
        cache: "no-store",
      });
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
        setCurrentUser((prev) => ({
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

  // -------------------------------------------------------------
  // Handlers
  // -------------------------------------------------------------
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "phone") {
        updated.phone = value.replace(/\D/g, "").slice(0, 10);
      }
      if (name === "targetRole" && value === "m_executive") {
        updated.password = "";
        updated.profitSharingPercentage = "0";
      }
      return updated;
    });
  };

  const handleAddMember = async (e) => {
    e.preventDefault();

    if (!formData.phone || !/^\d{10}$/.test(formData.phone.trim())) {
      toast.error(
        "Mobile number is required and must be exactly 10 digits"
      );
      return;
    }

    if (!formData.upiId || !formData.upiId.trim()) {
      toast.error("Payout UPI ID is required");
      return;
    }

    if (
      formData.targetRole === "m_manager" &&
      (!formData.password || formData.password.length < 8)
    ) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setSubmitting(true);

    const payload = { ...formData };
    if (formData.targetRole === "m_executive") {
      delete payload.password;
      payload.profitSharingPercentage = 0;
    }

    try {
      const res = await fetch("/api/marketing/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
        pixelRatio: 3,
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
      setProfileForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    if (profileForm.phone && !/^\d{10}$/.test(profileForm.phone)) {
      toast.error(
        "Mobile number must be exactly 10 digits and contain only numbers"
      );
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
        setCurrentUser((prev) => ({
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
    const baseUrl =
      typeof window !== "undefined" ? window.location.origin : "";
    const member = team.find((t) => t.id === memberId);
    const nameQuery = member
      ? `&name=${encodeURIComponent(member.name)}`
      : "";
    const referralLink = `${baseUrl}/auth?ref=${memberId}${nameQuery}&mode=signup`;
    try {
      await navigator.clipboard.writeText(referralLink);
      toast.success("Referral link copied!");
    } catch (err) {
      toast.error("Failed to copy link.");
    }
  };

  const handleOpenAddMemberModal = () => {
    setCreatedMember(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      targetRole:
        marketerRole === "marketing"
          ? "m_manager"
          : "m_executive",
      password: "",
      profitSharingPercentage: "0",
      managerId: "",
      upiId: "",
    });
    setShowAddModal(true);
  };

  const handleEditMember = (member) => {
    setEditingMember(member);
    setShowEditModal(true);
  };

  const handleSaveMember = async (form) => {
    if (!form.phone || !/^\d{10}$/.test(form.phone.trim())) {
      toast.error("Mobile number is required and must be exactly 10 digits");
      throw new Error("Invalid phone");
    }
    if (!form.upiId || !form.upiId.trim()) {
      toast.error("Payout UPI ID is required");
      throw new Error("Invalid UPI");
    }
    if (form.password && form.password.trim().length < 8) {
      toast.error("New password must be at least 8 characters");
      throw new Error("Password too short");
    }

    const res = await fetch("/api/marketing/team", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || "Failed to update representative");
      throw new Error(data.error || "Update failed");
    }

    toast.success("Representative details updated successfully!");
    setTeam((prev) =>
      prev.map((m) => (m.id === data.member.id ? { ...m, ...data.member } : m))
    );
  };

  const openProfileTab = () => {
    setProfileForm({
      name: currentUser.name,
      email: currentUser.email,
      image: currentUser.image,
      phone: currentUser.phone,
      upiId: currentUser.upiId,
    });
  };

  const managers = team.filter((t) => t.role === "m_manager");
  const activeGoogleLinks = referrals.filter((b) => b.isVerified).length;
  const grossBalance = Math.round(calculateTotalBalance(currentUser.id));
  const netOverride =
    marketerRole === "marketing"
      ? Math.round(calculateDirectorNetBalance())
      : grossBalance;

  return (
    <div className="h-screen bg-gray-100 flex flex-col md:flex-row relative text-gray-700 antialiased font-normal overflow-hidden">
      <Toaster position="top-center" />

      {/* DESKTOP SIDEBAR */}
      <MarketingSidebar
        view={view}
        setView={setView}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        marketerRole={marketerRole}
        currentUser={currentUser}
        teamCount={team.length}
        onOpenProfile={openProfileTab}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-24 md:pb-0">
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-3.5 md:py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/apple-touch-icon.png"
              alt="BrandSync"
              className="md:hidden w-9 h-9 rounded-xl object-contain shrink-0 shadow-sm border border-gray-100"
            />
            <div className="min-w-0">
              <h2 className="text-base md:text-xl font-bold text-gray-800 capitalize text-left truncate">
                {view === "hierarchy" && "Team Hierarchy Explorer"}
                {view === "dashboard" && activeTab === "referrals" && "Referred Clients"}
                {view === "dashboard" && activeTab === "team" && "Team Network"}
                {view === "dashboard" && activeTab === "payments" && "Commission Payments"}
                {view === "dashboard" && activeTab === "profile" && "Profile Management"}
              </h2>
              <p className="text-xs text-gray-500 font-normal text-left truncate">
                Welcome back, {currentUser.name}
              </p>
            </div>
          </div>
          <button 
            onClick={() => signOut({ callbackUrl: "/auth" })}
            className="md:hidden text-gray-400 hover:text-red-600 p-2 rounded-lg cursor-pointer shrink-0"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {view === "hierarchy" ? (
            <HierarchyView
              currentUser={currentUser}
              marketerRole={marketerRole}
              hierarchyLoading={hierarchyLoading}
              hierarchyData={hierarchyData}
              onBack={() => {
                setView("dashboard");
                setHierarchyData(null);
              }}
            />
          ) : (
            <>
              {activeTab === "referrals" && (
                <WelcomeStatsHeader
                  currentUser={currentUser}
                  marketerName={marketerName}
                  marketerRole={marketerRole}
                  marketerId={marketerId}
                  loadingReferrals={loadingReferrals}
                  referrals={referrals}
                  activeGoogleLinks={activeGoogleLinks}
                  grossBalance={grossBalance}
                  netOverride={netOverride}
                  onViewHierarchy={handleViewHierarchy}
                  onRefresh={() => {
                    fetchReferrals();
                    fetchTeam();
                    toast.success("Refreshed data!");
                  }}
                  onAddMemberClick={handleOpenAddMemberModal}
                />
              )}

              {/* TAB CONTENTS */}
              {activeTab === "referrals" && (
                <ReferralsTab
                  loadingReferrals={loadingReferrals}
                  referrals={referrals}
                  getReferrerName={getReferrerName}
                />
              )}

              {activeTab === "team" && (
                <TeamTab
                  loadingTeam={loadingTeam}
                  team={team}
                  marketerId={marketerId}
                  currentUser={currentUser}
                  onShareCredentials={(member) => setShareModalData(member)}
                  onPreviewIdCard={(member) => setPreviewMember(member)}
                  onTriggerDownload={handleTriggerDownload}
                  onCopyRefLink={handleCopyRefLink}
                  onEditMember={handleEditMember}
                  onAddMemberClick={handleOpenAddMemberModal}
                />
              )}

              {activeTab === "payments" && (
                <PaymentsTab
                  marketerRole={marketerRole}
                  currentUser={currentUser}
                  team={team}
                  referrals={referrals}
                  managers={managers}
                  calculateDirectorNetBalance={calculateDirectorNetBalance}
                  calculateTotalBalance={calculateTotalBalance}
                  getManagerReferralsCount={getManagerReferralsCount}
                  onOpenProfile={() => {
                    openProfileTab();
                    setActiveTab("profile");
                  }}
                  onPayManager={(manager, balance) => {
                    setPayModalData(manager);
                    setPayAmount(String(balance));
                  }}
                />
              )}

              {activeTab === "profile" && (
                <ProfileTab
                  profileForm={profileForm}
                  setProfileForm={setProfileForm}
                  profileSaving={profileSaving}
                  handleProfileUpdate={handleProfileUpdate}
                  fileInputRef={fileInputRef}
                  handleProfilePictureChange={handleProfilePictureChange}
                  passwordForm={passwordForm}
                  setPasswordForm={setPasswordForm}
                  passwordSaving={passwordSaving}
                  handlePasswordChange={handlePasswordChange}
                  currentUser={currentUser}
                  marketerRole={marketerRole}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* ADD MEMBER MODAL */}
      <AddMemberModal
        showAddModal={showAddModal}
        setShowAddModal={setShowAddModal}
        createdMember={createdMember}
        setCreatedMember={setCreatedMember}
        cardRef={cardRef}
        handleDownloadIdCard={handleDownloadIdCard}
        handleAddMember={handleAddMember}
        formData={formData}
        handleInputChange={handleInputChange}
        marketerRole={marketerRole}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        managers={managers}
        submitting={submitting}
      />

      {/* EDIT MEMBER MODAL */}
      <EditMemberModal
        showEditModal={showEditModal}
        setShowEditModal={setShowEditModal}
        member={editingMember}
        marketerRole={marketerRole}
        managers={managers}
        onSaveMember={handleSaveMember}
      />

      {/* UPI PAYMENT MODAL */}
      <PayUpiModal
        payModalData={payModalData}
        setPayModalData={setPayModalData}
        payAmount={payAmount}
        setPayAmount={setPayAmount}
      />

      {/* SHARE CREDENTIALS MODAL */}
      <ShareCredentialsModal
        shareModalData={shareModalData}
        setShareModalData={setShareModalData}
      />

      {/* ID CARD PREVIEW MODAL */}
      <IdCardPreviewModal
        previewMember={previewMember}
        setPreviewMember={setPreviewMember}
        allMarketers={team}
      />

      {/* HIDDEN OFFSCREEN CARD RENDER FOR TABLE ID CARD DOWNLOADS */}
      {downloadingMember && (
        <div
          className="absolute top-[-9999px] left-[-9999px]"
          style={{ pointerEvents: "none" }}
        >
          <MemberIdCard
            name={downloadingMember.name}
            email={downloadingMember.email}
            phone={downloadingMember.phone}
            role={downloadingMember.role}
            memberId={downloadingMember.id}
            profitSharingPercentage={
              downloadingMember.profitSharingPercentage
            }
            cardRef={tableCardRef}
            allMarketers={team}
          />
        </div>
      )}

      {/* MOBILE BOTTOM NAVBAR */}
      <MarketingMobileNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenProfile={openProfileTab}
      />
    </div>
  );
}