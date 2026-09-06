"use client";

import { useState, useEffect, useRef } from "react";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import toast, { Toaster } from "react-hot-toast";

import MemberIdCard from "./components/MemberIdCard";
import MarketingSidebar from "./components/MarketingSidebar";
import MarketingMobileNav from "./components/MarketingMobileNav";
import WelcomeStatsHeader from "./components/WelcomeStatsHeader";
import HierarchyView from "./components/HierarchyView";
import ReferralsTab from "./components/ReferralsTab";
import TeamTab from "./components/TeamTab";
import PaymentsTab from "./components/PaymentsTab";
import ProfileTab from "./components/ProfileTab";

import AddMemberModal from "./components/modals/AddMemberModal";
import EditMemberModal from "./components/modals/EditMemberModal";
import PayUpiModal from "./components/modals/PayUpiModal";
import ShareCredentialsModal from "./components/modals/ShareCredentialsModal";
import IdCardPreviewModal from "./components/modals/IdCardPreviewModal";

export default function MarketingDashboardClient({
  session,
  marketer = null,
}) {
  const [currentUser, setCurrentUser] = useState({
    id: session?.user?.id || "",
    name: marketer?.name || session?.user?.name || "",
    email: marketer?.email || session?.user?.email || "",
    role: session?.user?.role || "marketing",
    marketerRole: marketer?.role || "mdirector",
    image: marketer?.profilePicture || session?.user?.image || "",
    phone: marketer?.phone || "",
    marketerProfileId: marketer?.id || null,
    profitSharingPercentage: String(
      marketer?.profitSharingPercentage ?? "0"
    ),
    maxDiscountPercentage: String(
      marketer?.maxDiscountPercentage ?? "0"
    ),
    upiId: marketer?.upiId || "",
  });

  const marketerId =
    currentUser.marketerProfileId || currentUser.id;

  const marketerName = currentUser.name;
  const marketerRole = currentUser.role;
  const organizationalRole = currentUser.marketerRole;

  const [activeTab, setActiveTab] = useState("referrals");

  const [referrals, setReferrals] = useState([]);
  const [team, setTeam] = useState([]);

  const [loadingReferrals, setLoadingReferrals] =
    useState(true);

  const [loadingTeam, setLoadingTeam] =
    useState(true);

  const [view, setView] = useState("dashboard");

  const [hierarchyData, setHierarchyData] =
    useState(null);

  const [hierarchyLoading, setHierarchyLoading] =
    useState(false);

  const [shareModalData, setShareModalData] =
    useState(null);

  const [previewMember, setPreviewMember] =
    useState(null);

  const [editingMember, setEditingMember] =
    useState(null);

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [payModalData, setPayModalData] =
    useState(null);

  const [payAmount, setPayAmount] =
    useState("");

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [createdMember, setCreatedMember] =
    useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    targetRole:
      organizationalRole === "mdirector"
        ? "m_manager"
        : "m_executive",
    password: "",
    profitSharingPercentage: "0",
    managerId: "",
    upiId: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    image: currentUser.image || "",
    phone: currentUser.phone || "",
    upiId: currentUser.upiId || "",
  });

  const [profileSaving, setProfileSaving] =
    useState(false);

  const [passwordForm, setPasswordForm] =
    useState({
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    });

  const [passwordSaving, setPasswordSaving] =
    useState(false);

  const [downloadingMember, setDownloadingMember] =
    useState(null);

  const cardRef = useRef(null);
  const tableCardRef = useRef(null);
  const fileInputRef = useRef(null);

  const getManagerReferralsCount = (managerId) => {
    const executiveIds = team
      .filter(
        (member) =>
          member.role === "m_executive" &&
          (member.mmid === managerId ||
            member.parentId === managerId)
      )
      .map((member) => member.id);

    const lineIds = [
      managerId,
      ...executiveIds,
    ];

    return referrals.filter((business) =>
      lineIds.includes(business.marketingCode)
    ).length;
  };

  const isPaidBusiness = (business) => {
    const status = String(
      business?.paymentStatus || ""
    ).toLowerCase();

    return [
      "active",
      "paid",
      "success",
      "successful",
      "completed",
    ].includes(status);
  };

  const getBusinessAmount = (business) => {
    const candidates = [
      business?.finalAmount,
      business?.paidAmount,
      business?.amountPaid,
      business?.customerPaidAmount,
      business?.amount,
      business?.totalAmount,
    ];

    for (const value of candidates) {
      const amount = Number(value);

      if (
        Number.isFinite(amount) &&
        amount >= 0
      ) {
        return amount;
      }
    }

    return 0;
  };

  const getBusinessMarketingId = (business) => {
    return (
      business?.marketingId ||
      business?.marketingCode ||
      null
    );
  };

  const isBusinessOwnedByCurrentDirector = (business) => {
    if (organizationalRole !== "mdirector") {
      return false;
    }

    const marketingId =
      getBusinessMarketingId(business);

    if (!marketingId) {
      return false;
    }

    if (
      marketingId === currentUser.marketerProfileId ||
      marketingId === currentUser.id
    ) {
      return true;
    }

    const teamMember = team.find(
      (member) => member.id === marketingId
    );

    return !!teamMember;
  };

  /*
   * BrandSync pays commission only to the MD.
   *
   * MM and ME can generate sales for their MD,
   * but they do not receive direct BrandSync commission.
   */
  const getBusinessCommission = (
    business,
    targetMarketerId
  ) => {
    if (!isPaidBusiness(business)) {
      return 0;
    }

    if (organizationalRole !== "mdirector") {
      return 0;
    }

    const isCurrentDirector =
      targetMarketerId ===
        currentUser.marketerProfileId ||
      targetMarketerId === currentUser.id;

    if (!isCurrentDirector) {
      return 0;
    }

    if (
      !isBusinessOwnedByCurrentDirector(
        business
      )
    ) {
      return 0;
    }

    const paidAmount =
      getBusinessAmount(business);

    const commissionRate =
      Number(
        currentUser.profitSharingPercentage
      ) || 0;

    return (
      (paidAmount * commissionRate) /
      100
    );
  };

  const calculateTotalBalance = (
    targetMarketerId = marketerId
  ) => {
    return referrals.reduce(
      (sum, business) =>
        sum +
        getBusinessCommission(
          business,
          targetMarketerId
        ),
      0
    );
  };

  const calculateDirectorNetBalance = () => {
    return calculateTotalBalance(
      marketerId
    );
  };

  const getReferrerName = (marketingCode) => {
    if (
      marketingCode === marketerId ||
      marketingCode ===
        currentUser.marketerProfileId
    ) {
      return "You";
    }

    const found = team.find(
      (member) => member.id === marketingCode
    );

    if (found) {
      const roleLabel =
        found.role === "m_manager"
          ? "Manager"
          : "Executive";

      return `${found.name} (${roleLabel})`;
    }

    return "Direct Referral";
  };

  const fetchHierarchy = async (directorId) => {
    setHierarchyLoading(true);

    try {
      const response = await fetch(
        `/api/admin/marketers/hierarchy?directorId=${encodeURIComponent(
          directorId
        )}`,
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (response.ok) {
        setHierarchyData(data);
      } else {
        toast.error(
          data.message ||
            "Failed to load hierarchy"
        );
      }
    } catch (error) {
      console.error(
        "Failed to fetch hierarchy:",
        error
      );

      toast.error(
        "Failed to fetch hierarchy"
      );
    } finally {
      setHierarchyLoading(false);
    }
  };

  const handleViewHierarchy = () => {
    if (!marketerId) {
      toast.error(
        "Marketing profile is still loading."
      );
      return;
    }

    setView("hierarchy");
    fetchHierarchy(marketerId);
  };

  const fetchReferrals = async () => {
    setLoadingReferrals(true);

    try {
      const response = await fetch(
        "/api/marketing/referrals",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (response.ok) {
        setReferrals(data.referrals || []);
      } else {
        toast.error(
          data.error ||
            data.message ||
            "Failed to load referrals"
        );
      }
    } catch (error) {
      console.error(
        "Error loading referrals:",
        error
      );

      toast.error(
        "Error loading referrals"
      );
    } finally {
      setLoadingReferrals(false);
    }
  };

  const fetchTeam = async () => {
    setLoadingTeam(true);

    try {
      const response = await fetch(
        "/api/marketing/team",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (response.ok) {
        setTeam(data.team || []);
      } else {
        toast.error(
          data.error ||
            data.message ||
            "Failed to load team"
        );
      }
    } catch (error) {
      console.error(
        "Error loading team:",
        error
      );

      toast.error(
        "Error loading team"
      );
    } finally {
      setLoadingTeam(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch(
        "/api/marketing/profile",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.user) {
        return;
      }

      const user = data.user;

      setCurrentUser((previous) => ({
        ...previous,
        name: user.name || previous.name,
        email: user.email || previous.email,
        image:
          user.image ||
          previous.image ||
          "",
        phone:
          user.phone ||
          previous.phone ||
          "",
        marketerProfileId:
          user.marketerProfileId ||
          previous.marketerProfileId ||
          null,
        marketerRole:
          user.marketerRole ||
          previous.marketerRole ||
          "mdirector",
        profitSharingPercentage:
          user.profitSharingPercentage ??
          previous.profitSharingPercentage ??
          "0",
        maxDiscountPercentage:
          user.maxDiscountPercentage ??
          previous.maxDiscountPercentage ??
          "0",
        upiId:
          user.upiId ||
          previous.upiId ||
          "",
      }));

      setProfileForm({
        name:
          user.name || "",
        email:
          user.email || "",
        image:
          user.image || "",
        phone:
          user.phone || "",
        upiId:
          user.upiId || "",
      });
    } catch (error) {
      console.error(
        "Failed to load marketing profile:",
        error
      );
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchReferrals();
    fetchTeam();
  }, []);

  useEffect(() => {
    if (
      organizationalRole === "mdirector" &&
      marketerId
    ) {
      setFormData((previous) => ({
        ...previous,
        targetRole: "m_manager",
      }));
    }
  }, [
    organizationalRole,
    marketerId,
  ]);

  const handleInputChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setFormData((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      };

      if (name === "phone") {
        updated.phone = value
          .replace(/\D/g, "")
          .slice(0, 10);
      }

      if (
        name === "targetRole" &&
        value === "m_executive"
      ) {
        updated.password = "";
        updated.profitSharingPercentage =
          "0";
      }

      return updated;
    });
  };

  const handleAddMember = async (event) => {
    event.preventDefault();

    if (
      organizationalRole !==
      "mdirector"
    ) {
      toast.error(
        "Only a Marketing Director can create Marketing Managers."
      );
      return;
    }

    if (
      !formData.phone ||
      !/^\d{10}$/.test(
        formData.phone.trim()
      )
    ) {
      toast.error(
        "Mobile number is required and must be exactly 10 digits."
      );
      return;
    }

    if (
      !formData.upiId ||
      !formData.upiId.trim()
    ) {
      toast.error(
        "Payout UPI ID is required."
      );
      return;
    }

    if (
      formData.targetRole ===
        "m_manager" &&
      (!formData.password ||
        formData.password.length < 8)
    ) {
      toast.error(
        "Password must be at least 8 characters."
      );
      return;
    }

    setSubmitting(true);

    const payload = {
      ...formData,
      parentId: marketerId,
    };

    if (
      formData.targetRole ===
      "m_executive"
    ) {
      delete payload.password;
      payload.profitSharingPercentage = 0;
      payload.managerId =
        formData.managerId || "";
    }

    try {
      const response = await fetch(
        "/api/marketing/team",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to add team member."
        );
      }

      toast.success(
        "Team member added successfully!"
      );

      setCreatedMember(
        data.member || null
      );

      setShowAddModal(false);

      await fetchTeam();

      setFormData({
        name: "",
        email: "",
        phone: "",
        targetRole: "m_manager",
        password: "",
        profitSharingPercentage: "0",
        managerId: "",
        upiId: "",
      });
    } catch (error) {
      console.error(
        "Failed to add team member:",
        error
      );

      toast.error(
        error.message ||
          "Network error adding team member."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadIdCard = async () => {
    const element = cardRef.current;

    if (!element) {
      toast.error(
        "ID card is not ready."
      );
      return;
    }

    try {
      const htmlToImage =
        await import("html-to-image");

      const dataUrl =
        await htmlToImage.toPng(
          element,
          {
            backgroundColor:
              "#ffffff",
            pixelRatio: 3,
          }
        );

      const link =
        document.createElement("a");

      const cleanName = (
        createdMember?.name ||
        formData.name ||
        "member"
      )
        .toLowerCase()
        .replace(/\s+/g, "-");

      link.download = `brandsync-id-${cleanName}.png`;
      link.href = dataUrl;
      link.click();

      toast.success(
        "ID Card downloaded successfully!"
      );
    } catch (error) {
      console.error(error);

      toast.error(
        "Error generating downloadable image."
      );
    }
  };

  const handleTriggerDownload = (
    member
  ) => {
    setDownloadingMember(member);

    setTimeout(async () => {
      const element =
        tableCardRef.current;

      if (!element) {
        toast.error(
          "Download failed to initialize."
        );
        setDownloadingMember(null);
        return;
      }

      try {
        const htmlToImage =
          await import("html-to-image");

        const dataUrl =
          await htmlToImage.toPng(
            element,
            {
              backgroundColor:
                "#ffffff",
              pixelRatio: 3,
            }
          );

        const link =
          document.createElement("a");

        const cleanName = String(
          member?.name || "member"
        )
          .toLowerCase()
          .replace(/\s+/g, "-");

        link.download = `brandsync-id-${cleanName}.png`;
        link.href = dataUrl;
        link.click();

        toast.success(
          "ID Card downloaded successfully!"
        );
      } catch (error) {
        console.error(error);

        toast.error(
          "Error generating downloadable image."
        );
      } finally {
        setDownloadingMember(null);
      }
    }, 150);
  };

  const handleProfilePictureChange = (
    event
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error(
        "Profile picture must be less than 2MB."
      );
      return;
    }

    const reader =
      new FileReader();

    reader.onloadend = () => {
      setProfileForm((previous) => ({
        ...previous,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleProfileUpdate = async (
    event
  ) => {
    event.preventDefault();

    if (
      profileForm.phone &&
      !/^\d{10}$/.test(
        profileForm.phone
      )
    ) {
      toast.error(
        "Mobile number must be exactly 10 digits and contain only numbers."
      );
      return;
    }

    setProfileSaving(true);

    try {
      const response = await fetch(
        "/api/marketing/profile",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            profileForm
          ),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to update profile."
        );
      }

      toast.success(
        "Profile details updated!"
      );

      setCurrentUser((previous) => ({
        ...previous,
        name:
          data.user?.name ||
          previous.name,
        email:
          data.user?.email ||
          previous.email,
        image:
          data.user?.image ||
          previous.image,
        phone:
          data.user?.phone ||
          previous.phone,
        upiId:
          data.user?.upiId ||
          previous.upiId,
      }));
    } catch (error) {
      console.error(
        "Error updating profile:",
        error
      );

      toast.error(
        error.message ||
          "Error saving profile details."
      );
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordChange = async (
    event
  ) => {
    event.preventDefault();

    if (
      passwordForm.newPassword !==
      passwordForm.confirmNewPassword
    ) {
      toast.error(
        "New passwords do not match!"
      );
      return;
    }

    if (
      passwordForm.newPassword.length <
      8
    ) {
      toast.error(
        "New password must be at least 8 characters."
      );
      return;
    }

    setPasswordSaving(true);

    try {
      const response = await fetch(
        "/api/marketing/profile/password",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            currentPassword:
              passwordForm.currentPassword,
            newPassword:
              passwordForm.newPassword,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to change password."
        );
      }

      toast.success(
        "Password changed successfully!"
      );

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
    } catch (error) {
      console.error(error);

      toast.error(
        error.message ||
          "Error updating password."
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleCopyRefLink = async (
    memberId
  ) => {
    const baseUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : "";

    const member = team.find(
      (item) => item.id === memberId
    );

    const nameQuery = member
      ? `&name=${encodeURIComponent(
          member.name
        )}`
      : "";

    const referralLink =
      `${baseUrl}/auth?ref=${encodeURIComponent(
        memberId
      )}${nameQuery}&mode=signup`;

    try {
      await navigator.clipboard.writeText(
        referralLink
      );

      toast.success(
        "Referral link copied!"
      );
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to copy referral link."
      );
    }
  };

  const handleOpenAddMemberModal = () => {
    if (
      organizationalRole !==
      "mdirector"
    ) {
      toast.error(
        "Only Marketing Directors can create Marketing Managers."
      );
      return;
    }

    setCreatedMember(null);

    setFormData({
      name: "",
      email: "",
      phone: "",
      targetRole: "m_manager",
      password: "",
      profitSharingPercentage: "0",
      managerId: "",
      upiId: "",
    });

    setShowAddModal(true);
  };

  const handleEditMember = (
    member
  ) => {
    setEditingMember(member);
    setShowEditModal(true);
  };

  const handleSaveMember = async (
    form
  ) => {
    if (
      !form.phone ||
      !/^\d{10}$/.test(
        form.phone.trim()
      )
    ) {
      toast.error(
        "Mobile number is required and must be exactly 10 digits."
      );
      throw new Error(
        "Invalid phone"
      );
    }

    if (
      !form.upiId ||
      !form.upiId.trim()
    ) {
      toast.error(
        "Payout UPI ID is required."
      );
      throw new Error(
        "Invalid UPI"
      );
    }

    if (
      form.password &&
      form.password.trim().length < 8
    ) {
      toast.error(
        "New password must be at least 8 characters."
      );
      throw new Error(
        "Password too short"
      );
    }

    const payload = {
      ...form,
    };

    const response = await fetch(
      "/api/marketing/team",
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(
          payload
        ),
      }
    );

    const data =
      await response.json();

    if (!response.ok) {
      toast.error(
        data.error ||
          data.message ||
          "Failed to update representative."
      );

      throw new Error(
        data.error ||
          data.message ||
          "Update failed"
      );
    }

    toast.success(
      "Representative details updated successfully!"
    );

    setTeam((previous) =>
      previous.map((member) =>
        member.id === data.member.id
          ? {
              ...member,
              ...data.member,
            }
          : member
      )
    );

    setShowEditModal(false);
    setEditingMember(null);
  };

  const openProfileTab = () => {
    setProfileForm({
      name: currentUser.name,
      email: currentUser.email,
      image: currentUser.image || "",
      phone: currentUser.phone || "",
      upiId: currentUser.upiId || "",
    });
  };

  const managers = team.filter(
    (member) =>
      member.role === "m_manager"
  );

  const activeGoogleLinks =
    referrals.filter(
      (business) =>
        business.isVerified
    ).length;

  const grossBalance =
    Math.round(
      calculateTotalBalance(
        marketerId
      )
    );

  const netOverride =
    Math.round(
      calculateDirectorNetBalance()
    );

  return (
    <div className="h-screen bg-gray-100 flex flex-col md:flex-row relative text-gray-700 antialiased font-normal overflow-hidden">
      <Toaster position="top-center" />

      <MarketingSidebar
        view={view}
        setView={setView}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        marketerRole={marketerRole}
        currentUser={currentUser}
        teamCount={team.length}
        onOpenProfile={
          openProfileTab
        }
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-24 md:pb-0">
        <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-3.5 md:py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/apple-touch-icon.png"
              alt="BrandSync"
              className="md:hidden w-9 h-9 rounded-xl object-contain shrink-0 shadow-sm border border-gray-100"
            />

            <div className="min-w-0">
              <h2 className="text-base md:text-xl font-semibold text-gray-800 capitalize text-left truncate">
                {view ===
                  "hierarchy" &&
                  "Team Hierarchy Explorer"}

                {view ===
                  "dashboard" &&
                  activeTab ===
                    "referrals" &&
                  "Referred Clients"}

                {view ===
                  "dashboard" &&
                  activeTab === "team" &&
                  "Team Network"}

                {view ===
                  "dashboard" &&
                  activeTab ===
                    "payments" &&
                  "Commission Payments"}

                {view ===
                  "dashboard" &&
                  activeTab ===
                    "profile" &&
                  "Profile Management"}
              </h2>

              <p className="text-xs text-gray-500 font-normal text-left truncate">
                Welcome back,{" "}
                {currentUser.name}
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              signOut({
                callbackUrl: "/auth",
              })
            }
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
              marketerRole={
                organizationalRole
              }
              hierarchyLoading={
                hierarchyLoading
              }
              hierarchyData={
                hierarchyData
              }
              onBack={() => {
                setView("dashboard");
                setHierarchyData(
                  null
                );
              }}
            />
          ) : (
            <>
              {organizationalRole ===
                "mdirector" &&
                activeTab ===
                  "referrals" && (
                  <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
                        Profit Share
                      </p>

                      <p className="mt-1 text-xl font-semibold text-slate-900">
                        {
                          currentUser.profitSharingPercentage
                        }
                        %
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
                        Max Discount
                      </p>

                      <p className="mt-1 text-xl font-semibold text-slate-900">
                        {
                          currentUser.maxDiscountPercentage
                        }
                        %
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
                        Team Members
                      </p>

                      <p className="mt-1 text-xl font-semibold text-slate-900">
                        {team.length}
                      </p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                      <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
                        MD Commission
                      </p>

                      <p className="mt-1 text-xl font-semibold text-slate-900">
                        ₹
                        {grossBalance.toLocaleString(
                          "en-IN"
                        )}
                      </p>
                    </div>
                  </section>
                )}

              {activeTab ===
                "referrals" && (
                <WelcomeStatsHeader
                  currentUser={
                    currentUser
                  }
                  marketerName={
                    marketerName
                  }
                  marketerRole={
                    organizationalRole
                  }
                  marketerId={
                    marketerId
                  }
                  loadingReferrals={
                    loadingReferrals
                  }
                  referrals={
                    referrals
                  }
                  activeGoogleLinks={
                    activeGoogleLinks
                  }
                  grossBalance={
                    grossBalance
                  }
                  netOverride={
                    netOverride
                  }
                  maxDiscountPercentage={
                    currentUser.maxDiscountPercentage
                  }
                  onViewHierarchy={
                    handleViewHierarchy
                  }
                  onRefresh={() => {
                    fetchReferrals();
                    fetchTeam();
                    toast.success(
                      "Refreshed data!"
                    );
                  }}
                  onAddMemberClick={
                    organizationalRole ===
                    "mdirector"
                      ? handleOpenAddMemberModal
                      : undefined
                  }
                />
              )}

              {activeTab ===
                "referrals" && (
                <ReferralsTab
                  loadingReferrals={
                    loadingReferrals
                  }
                  referrals={
                    referrals
                  }
                  getReferrerName={
                    getReferrerName
                  }
                />
              )}

              {activeTab === "team" && (
                <TeamTab
                  loadingTeam={
                    loadingTeam
                  }
                  team={team}
                  marketerId={
                    marketerId
                  }
                  currentUser={
                    currentUser
                  }
                  onShareCredentials={(
                    member
                  ) =>
                    setShareModalData(
                      member
                    )
                  }
                  onPreviewIdCard={(
                    member
                  ) =>
                    setPreviewMember(
                      member
                    )
                  }
                  onTriggerDownload={
                    handleTriggerDownload
                  }
                  onCopyRefLink={
                    handleCopyRefLink
                  }
                  onEditMember={
                    organizationalRole ===
                    "mdirector"
                      ? handleEditMember
                      : undefined
                  }
                  onAddMemberClick={
                    organizationalRole ===
                    "mdirector"
                      ? handleOpenAddMemberModal
                      : undefined
                  }
                />
              )}

              {activeTab ===
                "payments" && (
                <PaymentsTab
                  marketerRole={
                    organizationalRole
                  }
                  currentUser={
                    currentUser
                  }
                  team={team}
                  referrals={
                    referrals
                  }
                  managers={
                    managers
                  }
                  calculateDirectorNetBalance={
                    calculateDirectorNetBalance
                  }
                  calculateTotalBalance={
                    calculateTotalBalance
                  }
                  getManagerReferralsCount={
                    getManagerReferralsCount
                  }
                  onOpenProfile={() => {
                    openProfileTab();
                    setActiveTab(
                      "profile"
                    );
                  }}
                  onPayManager={(
                    manager,
                    balance
                  ) => {
                    setPayModalData(
                      manager
                    );
                    setPayAmount(
                      String(balance)
                    );
                  }}
                />
              )}

              {activeTab ===
                "profile" && (
                <ProfileTab
                  profileForm={
                    profileForm
                  }
                  setProfileForm={
                    setProfileForm
                  }
                  profileSaving={
                    profileSaving
                  }
                  handleProfileUpdate={
                    handleProfileUpdate
                  }
                  fileInputRef={
                    fileInputRef
                  }
                  handleProfilePictureChange={
                    handleProfilePictureChange
                  }
                  passwordForm={
                    passwordForm
                  }
                  setPasswordForm={
                    setPasswordForm
                  }
                  passwordSaving={
                    passwordSaving
                  }
                  handlePasswordChange={
                    handlePasswordChange
                  }
                  currentUser={
                    currentUser
                  }
                  marketerRole={
                    organizationalRole
                  }
                />
              )}
            </>
          )}
        </div>
      </main>

      <AddMemberModal
        showAddModal={showAddModal}
        setShowAddModal={
          setShowAddModal
        }
        createdMember={
          createdMember
        }
        setCreatedMember={
          setCreatedMember
        }
        cardRef={cardRef}
        handleDownloadIdCard={
          handleDownloadIdCard
        }
        handleAddMember={
          handleAddMember
        }
        formData={formData}
        handleInputChange={
          handleInputChange
        }
        marketerRole={
          organizationalRole
        }
        showPassword={
          showPassword
        }
        setShowPassword={
          setShowPassword
        }
        managers={managers}
        submitting={submitting}
      />

      <EditMemberModal
        showEditModal={
          showEditModal
        }
        setShowEditModal={
          setShowEditModal
        }
        member={editingMember}
        marketerRole={
          organizationalRole
        }
        managers={managers}
        onSaveMember={
          handleSaveMember
        }
      />

      <PayUpiModal
        payModalData={
          payModalData
        }
        setPayModalData={
          setPayModalData
        }
        payAmount={payAmount}
        setPayAmount={
          setPayAmount
        }
      />

      <ShareCredentialsModal
        shareModalData={
          shareModalData
        }
        setShareModalData={
          setShareModalData
        }
      />

      <IdCardPreviewModal
        previewMember={
          previewMember
        }
        setPreviewMember={
          setPreviewMember
        }
        allMarketers={team}
      />

      {downloadingMember && (
        <div
          className="absolute top-[-9999px] left-[-9999px]"
          style={{
            pointerEvents: "none",
          }}
        >
          <MemberIdCard
            name={
              downloadingMember.name
            }
            email={
              downloadingMember.email
            }
            phone={
              downloadingMember.phone
            }
            role={
              downloadingMember.role
            }
            memberId={
              downloadingMember.id
            }
            profitSharingPercentage={
              downloadingMember.profitSharingPercentage
            }
            cardRef={
              tableCardRef
            }
            allMarketers={team}
          />
        </div>
      )}

      <MarketingMobileNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenProfile={
          openProfileTab
        }
      />
    </div>
  );
}