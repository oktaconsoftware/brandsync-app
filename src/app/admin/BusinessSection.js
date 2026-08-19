"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Phone,
  Store,
  Clock,
  CheckCircle2,
  Package,
  Edit,
  Trash2,
  X,
  UserX,
  FileSearch,
  Globe,
  Instagram,
  Facebook,
  MapPin,
  Calendar,
  Lock,
  Pencil,
  AlertTriangle,
  Loader2,
  ArrowLeft,
  Check,
} from "lucide-react";
import toast from "react-hot-toast";

export default function BusinessSection() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [editLogoError, setEditLogoError] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("active"); // 'active', 'inactive', 'all'

  // Transition States (Inline details & edit)
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState({});

  // Deactivation Modal State
  const [deactivatingBusiness, setDeactivatingBusiness] = useState(null);
  const [deactivateLoading, setDeactivateLoading] = useState(false);

  // Fetch Businesses on mount
  useEffect(() => {
    fetchBusinesses();
  }, []);

  // Reset logo errors when business changes
  useEffect(() => {
    setLogoError(false);
  }, [selectedBusiness]);

  // Reset edit logo preview error when URL changes
  useEffect(() => {
    setEditLogoError(false);
  }, [editFormData.logoUrl]);

  const fetchBusinesses = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/get-all-businesses");
      if (!response.ok) {
        throw new Error("Failed to fetch businesses");
      }
      const data = await response.json();
      setBusinesses(data || []);
    } catch (error) {
      console.error("Error loading businesses:", error);
      toast.error("Failed to load client directory");
    } finally {
      setLoading(false);
    }
  };

  // Soft Deactivate business (Deactivate / Delete action from table/card)
  const handleDeactivate = async () => {
    if (!deactivatingBusiness) return;
    setDeactivateLoading(true);
    const toastId = toast.loading("Deactivating business...");

    try {
      const response = await fetch(
        `/api/admin/business/${deactivatingBusiness.id}/deactivate`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to deactivate business");
      }

      // Update local state
      setBusinesses((prev) =>
        prev.map((biz) =>
          biz.id === deactivatingBusiness.id
            ? { ...biz, isOnboarded: false, updatedAt: new Date().toISOString() }
            : biz
        )
      );

      // If viewing details of the deactivated business, update it inline
      if (selectedBusiness?.id === deactivatingBusiness.id) {
        setSelectedBusiness((prev) => ({
          ...prev,
          isOnboarded: false,
          updatedAt: new Date().toISOString(),
        }));
      }

      toast.success("Business deactivated successfully", { id: toastId });
      setDeactivatingBusiness(null);
    } catch (error) {
      console.error("Deactivate API error:", error);
      toast.error(error.message || "Deactivation failed", { id: toastId });
    } finally {
      setDeactivateLoading(false);
    }
  };

  // Edit / Reactivate submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBusiness) return;

    if (!editFormData.businessName?.trim()) {
      toast.error("Business Name is required");
      return;
    }
    if (!editFormData.whatsappNumber?.trim()) {
      toast.error("WhatsApp Number is required");
      return;
    }
    if (!editFormData.shippingAddress?.trim()) {
      toast.error("Shipping Address is required");
      return;
    }

    setActionLoading(true);
    const toastId = toast.loading("Saving changes...");

    try {
      const response = await fetch(`/api/admin/business/${selectedBusiness.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editFormData),
      });

      const updated = await response.json();

      if (!response.ok) {
        throw new Error(updated.message || "Failed to save business changes");
      }

      // Update list
      setBusinesses((prev) =>
        prev.map((biz) => (biz.id === selectedBusiness.id ? updated : biz))
      );
      setSelectedBusiness(updated);
      setIsEditMode(false);
      toast.success("Business updated successfully", { id: toastId });
    } catch (error) {
      console.error("Edit API error:", error);
      toast.error(error.message || "Failed to update business configuration", { id: toastId });
    } finally {
      setActionLoading(false);
    }
  };

  // Helper: format null/empty values
  const displayValue = (val) => {
    if (val === null || val === undefined || val === "") {
      return "Not provided";
    }
    return String(val);
  };

  // Helper: format boolean state with premium indicator
  const renderBooleanBadge = (val) => {
    if (val === true) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-3xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Enabled
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-500 border border-slate-200 shadow-3xs">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        Disabled
      </span>
    );
  };

  // Helper: status/badge indicators
  const renderOnboardedStatusBadge = (val) => {
    if (val === true) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-3xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Active
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-500 border border-slate-200 shadow-3xs">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        Inactive
      </span>
    );
  };

  // Helper: format dates
  const formatTimestamp = (val) => {
    if (!val) return "Not provided";
    try {
      return new Date(val).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (e) {
      return String(val);
    }
  };

  // Hardware badge logic
  const getHardwareBadgeStyle = (status) => {
    const s = String(status || "").toLowerCase();
    if (s === "shipped") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-250";
    }
    if (s === "delivered") {
      return "bg-blue-50 text-blue-700 border border-blue-250";
    }
    return "bg-amber-50 text-amber-700 border border-amber-250"; // default
  };

  // Open Details view
  const handleOpenDetails = (biz) => {
    setSelectedBusiness(biz);
    setIsEditMode(false);
  };

  // Open Edit view directly
  const handleOpenEdit = (biz) => {
    setSelectedBusiness(biz);
    setIsEditMode(true);
    setEditFormData({ ...biz });
  };

  // Toggle Edit mode inside Details
  const toggleEditMode = () => {
    if (!isEditMode) {
      setEditFormData({ ...selectedBusiness });
    }
    setIsEditMode(!isEditMode);
  };

  // Close Details & return to list
  const handleBackToList = () => {
    setSelectedBusiness(null);
    setIsEditMode(false);
  };

  // Filter Logic
  const filteredBusinesses = businesses.filter((biz) => {
    // 1. Status Filter
    if (statusFilter === "active" && !biz.isOnboarded) return false;
    if (statusFilter === "inactive" && biz.isOnboarded) return false;

    // 2. Search Filter
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    const checkMatch = (val) => val ? String(val).toLowerCase().includes(query) : false;

    return (
      checkMatch(biz.businessName) ||
      checkMatch(biz.ownerName) ||
      checkMatch(biz.category) ||
      checkMatch(biz.businessType) ||
      checkMatch(biz.whatsappNumber) ||
      checkMatch(biz.emailAddress) ||
      checkMatch(biz.city) ||
      checkMatch(biz.state)
    );
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-5">
      {/* ── STATE 1: VIEW INLINE CLIENT DETAILS OR EDIT FORM ── */}
      {selectedBusiness ? (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden p-6 space-y-6 animate-in fade-in duration-200">
          
          {/* Back Navigation & Header controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <button
              onClick={handleBackToList}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer w-fit"
            >
              <ArrowLeft size={16} /> Back to Clients
            </button>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              {isEditMode ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIsEditMode(false)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-3xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleEditSubmit}
                    disabled={actionLoading}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-3xs disabled:bg-blue-400 cursor-pointer"
                  >
                    {actionLoading && <Loader2 size={13} className="animate-spin" />}
                    Save Changes
                  </button>
                </>
              ) : (
                <button
                  onClick={toggleEditMode}
                  className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-3xs border border-blue-100"
                >
                  <Pencil size={13} /> Edit Business
                </button>
              )}
            </div>
          </div>

          {/* Business Core Header */}
          <div className="flex items-center gap-4 pt-1">
            <div className="h-14 w-14 rounded-2xl bg-slate-50 border border-slate-150 flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
              {isEditMode ? (
                !editLogoError && editFormData.logoUrl ? (
                  <img
                    src={editFormData.logoUrl}
                    alt=""
                    onError={() => setEditLogoError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Store size={24} className="text-slate-400" />
                )
              ) : (
                !logoError && selectedBusiness.logoUrl ? (
                  <img
                    src={selectedBusiness.logoUrl}
                    alt=""
                    onError={() => setLogoError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Store size={24} className="text-slate-400" />
                )
              )}
            </div>
            <div className="truncate">
              <h2 className="text-xl font-bold text-slate-900 truncate max-w-[400px]">
                {isEditMode
                  ? editFormData.businessName || "Unnamed Business"
                  : selectedBusiness.businessName || "Unnamed Business"}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {isEditMode
                  ? `${displayValue(editFormData.category)} · ${displayValue(
                      editFormData.businessType
                    )}`
                  : `${displayValue(selectedBusiness.category)} · ${displayValue(
                      selectedBusiness.businessType
                    )}`}
              </p>
            </div>
          </div>

          {/* Inline Edit Form vs Read-Only Details */}
          {isEditMode ? (
            /* EDIT FORM VIEW */
            <form onSubmit={handleEditSubmit} className="space-y-6 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Overview Header */}
                <div className="col-span-full border-b border-slate-100 pb-2">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Business Overview
                  </h3>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.businessName || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, businessName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Owner Name
                  </label>
                  <input
                    type="text"
                    value={editFormData.ownerName || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, ownerName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={editFormData.category || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, category: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Business Type
                  </label>
                  <input
                    type="text"
                    value={editFormData.businessType || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, businessType: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Logo URL
                  </label>
                  <input
                    type="text"
                    value={editFormData.logoUrl || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, logoUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={editFormData.description || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, description: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs resize-none"
                  />
                </div>

                {/* Contact information header */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Contact Information
                  </h3>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.whatsappNumber || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Business Phone
                  </label>
                  <input
                    type="text"
                    value={editFormData.businessPhone || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, businessPhone: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={editFormData.emailAddress || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, emailAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                {/* Social media header */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Social Media
                  </h3>
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="text"
                    value={editFormData.instagramUrl || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, instagramUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Facebook URL
                  </label>
                  <input
                    type="text"
                    value={editFormData.facebookUrl || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, facebookUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Website URL
                  </label>
                  <input
                    type="text"
                    value={editFormData.websiteUrl || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, websiteUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                {/* Location header */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Location Settings
                  </h3>
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Shipping Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editFormData.shippingAddress || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, shippingAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={editFormData.city || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, city: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={editFormData.state || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, state: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Shipping Pincode
                  </label>
                  <input
                    type="text"
                    value={editFormData.shippingPincode || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, shippingPincode: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Google Maps URL
                  </label>
                  <input
                    type="text"
                    value={editFormData.googleMapsUrl || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, googleMapsUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Google Review URL
                  </label>
                  <input
                    type="text"
                    value={editFormData.googleReviewUrl || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, googleReviewUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                {/* Automation keywords header */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Automation & Review Settings
                  </h3>
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Auto Keywords (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={editFormData.autoKeywords || ""}
                    placeholder="e.g. delicious, perfect service, fast"
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, autoKeywords: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                {/* AI settings header */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    AI Configuration
                  </h3>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Open Time
                  </label>
                  <input
                    type="text"
                    placeholder="10:00"
                    value={editFormData.openTime || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, openTime: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Close Time
                  </label>
                  <input
                    type="text"
                    placeholder="21:00"
                    value={editFormData.closeTime || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, closeTime: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    AI Language
                  </label>
                  <input
                    type="text"
                    placeholder="English"
                    value={editFormData.aiLanguage || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, aiLanguage: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Revisit Days
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editFormData.revisitDays === undefined ? 30 : editFormData.revisitDays}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        revisitDays: e.target.value === "" ? "" : parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Cooldown Period (Days)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editFormData.cooldownPeriod === undefined ? 30 : editFormData.cooldownPeriod}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        cooldownPeriod: e.target.value === "" ? "" : parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                {/* Automation Toggles */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Automation Features
                  </h3>
                </div>

                <div className="col-span-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-2xl shadow-3xs">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Smart Reminders</p>
                    <p className="text-[10px] text-slate-400">Sends reminder notification messages</p>
                  </div>
                  <ToggleSwitch
                    checked={!!editFormData.enableSmartReminders}
                    onChange={(checked) =>
                      setEditFormData({ ...editFormData, enableSmartReminders: checked })
                    }
                  />
                </div>

                <div className="col-span-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-2xl shadow-3xs">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Festival Greetings</p>
                    <p className="text-[10px] text-slate-400">Triggers greeting messages on key events</p>
                  </div>
                  <ToggleSwitch
                    checked={!!editFormData.enableFestivalGreetings}
                    onChange={(checked) =>
                      setEditFormData({ ...editFormData, enableFestivalGreetings: checked })
                    }
                  />
                </div>

                <div className="col-span-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-2xl shadow-3xs">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Dry Spell Protection</p>
                    <p className="text-[10px] text-slate-400">Protects review frequencies</p>
                  </div>
                  <ToggleSwitch
                    checked={!!editFormData.enableDrySpellProtection}
                    onChange={(checked) =>
                      setEditFormData({ ...editFormData, enableDrySpellProtection: checked })
                    }
                  />
                </div>

                <div className="col-span-full flex items-center justify-between p-3 bg-white border border-slate-200 rounded-2xl shadow-3xs">
                  <div>
                    <p className="text-xs font-bold text-slate-800">Personalization</p>
                    <p className="text-[10px] text-slate-400">Applies targeted templates</p>
                  </div>
                  <ToggleSwitch
                    checked={!!editFormData.usePersonalization}
                    onChange={(checked) =>
                      setEditFormData({ ...editFormData, usePersonalization: checked })
                    }
                  />
                </div>

                {/* Reputation Shield */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Reputation Shield
                  </h3>
                </div>

                <div className="col-span-full">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Owner Private WhatsApp (Redirect Negative Feedbacks)
                  </label>
                  <input
                    type="text"
                    value={editFormData.ownerPrivateWhatsapp || ""}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, ownerPrivateWhatsapp: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  />
                </div>

                {/* Hardware & System */}
                <div className="col-span-full border-b border-slate-100 pb-2 pt-3">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Status & Billing
                  </h3>
                </div>

                {/* Onboarded Status Select Dropdown - Active/Inactive (maps to isOnboarded boolean) */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Onboarded Status
                  </label>
                  <select
                    value={editFormData.isOnboarded ? "active" : "inactive"}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, isOnboarded: e.target.value === "active" })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Shipping Status
                  </label>
                  <select
                    value={editFormData.shippingStatus || "in-production"}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, shippingStatus: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  >
                    <option value="in-production">In Production</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    Payment Status
                  </label>
                  <select
                    value={editFormData.paymentStatus || "pending"}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, paymentStatus: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500/10 transition-colors shadow-3xs"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>
              </div>

              {/* Form Bottom Actions */}
              <div className="pt-4 flex items-center gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditMode(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs disabled:bg-blue-400 cursor-pointer"
                >
                  {actionLoading && <Loader2 size={13} className="animate-spin" />}
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            /* READ-ONLY DETAILS VIEW (Exactly 10 Sections, No database internal fields) */
            <div className="space-y-6 pt-3">
              
              {/* SECTION 1 — BUSINESS OVERVIEW */}
              <DetailSection title="1. Business Overview">
                <DetailItem label="Business Name" value={selectedBusiness.businessName} />
                <DetailItem label="Owner Name" value={selectedBusiness.ownerName} />
                <DetailItem label="Category" value={selectedBusiness.category} />
                <DetailItem label="Business Type" value={selectedBusiness.businessType} />
                <DetailItem label="Description" value={selectedBusiness.description} isFullWidth />
              </DetailSection>

              {/* SECTION 2 — CONTACT INFORMATION */}
              <DetailSection title="2. Contact Information">
                <DetailItem label="WhatsApp Number" value={selectedBusiness.whatsappNumber} />
                <DetailItem label="Business Phone" value={selectedBusiness.businessPhone} />
                <DetailItem label="Email Address" value={selectedBusiness.emailAddress} />
              </DetailSection>

              {/* SECTION 3 — SOCIAL MEDIA */}
              <DetailSection title="3. Social Media">
                <DetailItem label="Instagram" value={selectedBusiness.instagramUrl} isUrl />
                <DetailItem label="Facebook" value={selectedBusiness.facebookUrl} isUrl />
                <DetailItem label="Website" value={selectedBusiness.websiteUrl} isUrl />
              </DetailSection>

              {/* SECTION 4 — LOCATION */}
              <DetailSection title="4. Location">
                <DetailItem label="Shipping Address" value={selectedBusiness.shippingAddress} isFullWidth />
                <DetailItem label="City" value={selectedBusiness.city} />
                <DetailItem label="State" value={selectedBusiness.state} />
                <DetailItem label="Shipping Pincode" value={selectedBusiness.shippingPincode} />
                <DetailItem label="Google Maps URL" value={selectedBusiness.googleMapsUrl} isUrl isFullWidth />
                <DetailItem label="Google Review URL" value={selectedBusiness.googleReviewUrl} isUrl isFullWidth />
              </DetailSection>

              {/* SECTION 5 — AI SETTINGS */}
              <DetailSection title="5. AI Settings">
                <DetailItem label="Open Time" value={selectedBusiness.openTime} />
                <DetailItem label="Close Time" value={selectedBusiness.closeTime} />
                <DetailItem label="AI Language" value={selectedBusiness.aiLanguage} />
                <DetailItem label="Revisit Days" value={selectedBusiness.revisitDays} />
                <DetailItem label="Cooldown Period" value={selectedBusiness.cooldownPeriod} />
              </DetailSection>

              {/* SECTION 6 — AUTOMATION */}
              <DetailSection title="6. Automation">
                <div className="space-y-1.5 col-span-full">
                  <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                    <span className="text-slate-500 font-semibold">Smart Reminders</span>
                    {renderBooleanBadge(selectedBusiness.enableSmartReminders)}
                  </div>
                  <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                    <span className="text-slate-500 font-semibold">Festival Greetings</span>
                    {renderBooleanBadge(selectedBusiness.enableFestivalGreetings)}
                  </div>
                  <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                    <span className="text-slate-500 font-semibold">Dry Spell Protection</span>
                    {renderBooleanBadge(selectedBusiness.enableDrySpellProtection)}
                  </div>
                  <div className="flex items-center justify-between text-xs py-1">
                    <span className="text-slate-500 font-semibold">Personalization</span>
                    {renderBooleanBadge(selectedBusiness.usePersonalization)}
                  </div>
                </div>
              </DetailSection>

              {/* SECTION 7 — REPUTATION SHIELD */}
              <DetailSection title="7. Reputation Shield">
                <DetailItem label="Owner Private WhatsApp" value={selectedBusiness.ownerPrivateWhatsapp} />
              </DetailSection>

              {/* SECTION 8 — HARDWARE & STATUS */}
              <DetailSection title="8. Hardware & Status">
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 col-span-full">
                  <span className="text-slate-500 font-semibold">Printing</span>
                  {renderBooleanBadge(selectedBusiness.isPrinting)}
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 col-span-full">
                  <span className="text-slate-500 font-semibold">Encoded</span>
                  {renderBooleanBadge(selectedBusiness.isEncoded)}
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 col-span-full">
                  <span className="text-slate-500 font-semibold">Onboarded Status</span>
                  {renderOnboardedStatusBadge(selectedBusiness.isOnboarded)}
                </div>
                <div className="flex items-center justify-between text-xs py-1 col-span-full">
                  <span className="text-slate-500 font-semibold">Shipping Status</span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] border shadow-3xs ${getHardwareBadgeStyle(
                      selectedBusiness.shippingStatus
                    )}`}
                  >
                    <Package size={10} />
                    {selectedBusiness.shippingStatus || "in-production"}
                  </span>
                </div>
              </DetailSection>

              {/* SECTION 9 — GOOGLE / VERIFICATION */}
              <DetailSection title="9. Google & Verification">
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 col-span-full">
                  <span className="text-slate-500 font-semibold">Google Linked / Verified Status</span>
                  {renderBooleanBadge(selectedBusiness.isVerified)}
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100 col-span-full">
                  <span className="text-slate-500 font-semibold">New Business Status</span>
                  {renderBooleanBadge(selectedBusiness.isNewBusiness)}
                </div>
                <DetailItem label="Google Place ID" value={selectedBusiness.googlePlaceId} isFullWidth />
              </DetailSection>

              {/* SECTION 10 — SYSTEM / BILLING */}
              <DetailSection title="10. System & Billing">
                <DetailItem label="Created Date" value={formatTimestamp(selectedBusiness.createdAt)} />
                <DetailItem label="Updated Date" value={formatTimestamp(selectedBusiness.updatedAt)} />
                <div className="flex items-center justify-between text-xs py-1 col-span-full">
                  <span className="text-slate-500 font-semibold">Payment Status</span>
                  <span className="inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 shadow-3xs">
                    {displayValue(selectedBusiness.paymentStatus).toUpperCase()}
                  </span>
                </div>
              </DetailSection>
            </div>
          )}
        </div>
      ) : (
        /* ── STATE 2: VIEW CLIENT DIRECTORY LIST (Default) ── */
        <>
          {/* Main List Filters Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Client Directory</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                View, search, edit, and deactivate business settings.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:w-auto">
              {/* Status Tab Filters */}
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/50 shrink-0">
                <button
                  onClick={() => setStatusFilter("active")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === "active"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setStatusFilter("inactive")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === "inactive"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Inactive
                </button>
                <button
                  onClick={() => setStatusFilter("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === "all"
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  All
                </button>
              </div>

              {/* Search Box */}
              <div className="relative w-full sm:max-w-xs">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search businesses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-4 bg-white rounded-xl border border-slate-200 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none transition-all shadow-2xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Business tables/cards display */}
          {loading ? (
            <LoadingSkeleton />
          ) : filteredBusinesses.length === 0 ? (
            <EmptyState
              isSearch={!!searchQuery || statusFilter !== "active"}
              onClear={() => {
                setSearchQuery("");
                setStatusFilter("active");
              }}
            />
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden md:block bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-xs tracking-wider uppercase">
                      <tr>
                        <th className="px-6 py-4">Business Detail</th>
                        <th className="px-6 py-4">Plan & Google</th>
                        <th className="px-6 py-4">Contact Info</th>
                        <th className="px-6 py-4">Hardware Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredBusinesses.map((biz) => (
                        <tr
                          key={biz.id}
                          onClick={() => handleOpenDetails(biz)}
                          className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                                {biz.logoUrl ? (
                                  <img
                                    src={biz.logoUrl}
                                    alt=""
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = "";
                                    }}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Store size={18} className="text-slate-400" />
                                )}
                              </div>
                              <div>
                                <p className="font-bold text-slate-900 truncate max-w-[240px] group-hover:text-blue-600 transition-colors">
                                  {biz.businessName || "Unnamed Business"}
                                </p>
                                <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[240px]">
                                  {displayValue(biz.category)}
                                  {biz.businessType ? ` · ${biz.businessType}` : ""}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100 mb-1 block w-fit shadow-3xs">
                              {biz.planTier || "SMART"}
                            </span>
                            {biz.isVerified ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-semibold mt-0.5">
                                <CheckCircle2 size={12} /> Google Linked
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 font-semibold mt-0.5">
                                <Clock size={12} /> Pending
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-semibold text-slate-900 text-[13px]">
                              {displayValue(biz.ownerName)}
                            </p>
                            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                              <Phone size={12} className="text-slate-400 shrink-0" />{" "}
                              {biz.whatsappNumber}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border shadow-3xs ${getHardwareBadgeStyle(
                                biz.shippingStatus
                              )}`}
                            >
                              <Package size={13} className="shrink-0" />
                              {biz.shippingStatus || "in-production"}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div
                              className="flex items-center justify-end gap-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                onClick={() => handleOpenEdit(biz)}
                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => setDeactivatingBusiness(biz)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                title="Deactivate"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* MOBILE CARDS */}
              <div className="block md:hidden space-y-4">
                {filteredBusinesses.map((biz) => (
                  <div
                    key={biz.id}
                    onClick={() => handleOpenDetails(biz)}
                    className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3.5 hover:border-blue-450/40 transition-all cursor-pointer relative"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center overflow-hidden shrink-0 shadow-2xs">
                          {biz.logoUrl ? (
                            <img
                              src={biz.logoUrl}
                              alt=""
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "";
                              }}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Store size={18} className="text-slate-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm truncate max-w-[180px]">
                            {biz.businessName || "Unnamed Business"}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-[180px]">
                            {displayValue(biz.category)}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-1.5 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => handleOpenEdit(biz)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors cursor-pointer"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => setDeactivatingBusiness(biz)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-2.5 gap-x-2 pt-1 border-t border-slate-100">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                          Plan & Google
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
                            {biz.planTier || "SMART"}
                          </span>
                          {biz.isVerified ? (
                            <CheckCircle2 size={12} className="text-emerald-500" />
                          ) : (
                            <Clock size={12} className="text-amber-500" />
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                          Hardware Status
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getHardwareBadgeStyle(
                            biz.shippingStatus
                          )}`}
                        >
                          <Package size={10} />
                          {biz.shippingStatus || "in-production"}
                        </span>
                      </div>

                      <div className="col-span-2">
                        <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                          Contact Owner
                        </span>
                        <p className="text-xs font-semibold text-slate-800 mt-0.5">
                          {displayValue(biz.ownerName)}
                        </p>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <Phone size={10} /> {biz.whatsappNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* ── DEACTIVATION CONFIRMATION MODAL ── */}
      {deactivatingBusiness && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-3.5 border border-red-100 shadow-3xs">
                <AlertTriangle size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-950">Deactivate Client?</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                This business will be deactivated and marked as not onboarded.
                The database record will not be permanently deleted.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDeactivatingBusiness(null)}
                disabled={deactivateLoading}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:opacity-55"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeactivate}
                disabled={deactivateLoading}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs disabled:bg-red-400 cursor-pointer"
              >
                {deactivateLoading && <Loader2 size={13} className="animate-spin" />}
                Deactivate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── DETAIL RENDER COMPONENTS & LAYOUT HELPERS ──

// Aligned Details section card (2-col grid on desktop, 1-col on mobile)
function DetailSection({ title, children }) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-3xs space-y-4">
      <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2.5">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6">
        {children}
      </div>
    </div>
  );
}

// Inline label-value row element
function DetailItem({ label, value, isUrl = false, isFullWidth = false }) {
  const displayVal = (val) => {
    if (val === null || val === undefined || val === "") {
      return "Not provided";
    }
    return String(val);
  };

  const formattedVal = displayVal(value);
  const isProvided = formattedVal !== "Not provided";

  return (
    <div className={`${isFullWidth ? "col-span-full" : ""} flex flex-col`}>
      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
        {label}
      </span>
      {isUrl && isProvided ? (
        <a
          href={formattedVal.startsWith("http") ? formattedVal : `https://${formattedVal}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1 break-all w-fit mt-0.5"
        >
          <Globe size={12} className="shrink-0 text-blue-400" />
          {formattedVal}
        </a>
      ) : (
        <span
          className={`text-xs font-semibold break-words leading-normal mt-0.5 block ${
            isProvided ? "text-slate-900" : "text-slate-400 italic"
          }`}
        >
          {formattedVal}
        </span>
      )}
    </div>
  );
}

// Custom Toggle Switch component (looks like tailwind UI switch)
function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none shadow-3xs ${
        checked ? "bg-blue-600" : "bg-slate-200"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

// Empty state view
function EmptyState({ isSearch, onClear }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center max-w-lg mx-auto shadow-2xs mt-8">
      {isSearch ? (
        <div className="w-12 h-12 bg-slate-50 text-slate-400 border border-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3.5 shadow-3xs">
          <FileSearch size={22} />
        </div>
      ) : (
        <div className="w-12 h-12 bg-slate-50 text-slate-400 border border-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3.5 shadow-3xs">
          <Store size={22} />
        </div>
      )}
      <h3 className="text-base font-bold text-slate-900">
        {isSearch ? "No businesses found" : "No businesses yet"}
      </h3>
      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
        {isSearch
          ? "We couldn't find any clients matching your search query or status filter."
          : "Get started by onboarding and configuring your first client business."}
      </p>
      {isSearch && (
        <button
          onClick={onClear}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

// Skeletons
function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="hidden md:block bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="h-12 bg-slate-50 border-b flex items-center px-6">
          <div className="h-3 bg-slate-200 rounded-md w-24 animate-pulse" />
        </div>
        <div className="divide-y divide-slate-100">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="px-6 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-1/4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 animate-pulse" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3 bg-slate-200 rounded-md w-3/4 animate-pulse" />
                  <div className="h-2.5 bg-slate-100 rounded-md w-1/2 animate-pulse" />
                </div>
              </div>
              <div className="w-1/5 space-y-1.5">
                <div className="h-3 bg-slate-100 rounded-md w-1/2 animate-pulse" />
                <div className="h-2.5 bg-slate-100 rounded-md w-1/3 animate-pulse" />
              </div>
              <div className="w-1/5 space-y-1.5">
                <div className="h-3 bg-slate-200 rounded-md w-2/3 animate-pulse" />
                <div className="h-2.5 bg-slate-100 rounded-md w-1/2 animate-pulse" />
              </div>
              <div className="w-1/6">
                <div className="h-6 bg-slate-100 rounded-full w-24 animate-pulse" />
              </div>
              <div className="w-10 h-6 bg-slate-50 rounded-md animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      <div className="block md:hidden space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 animate-pulse" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 bg-slate-200 rounded-md w-1/2 animate-pulse" />
                <div className="h-2.5 bg-slate-100 rounded-md w-1/3 animate-pulse" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
              <div className="space-y-1">
                <div className="h-2 bg-slate-100 rounded-md w-1/3 animate-pulse" />
                <div className="h-3 bg-slate-200 rounded-md w-2/3 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="h-2 bg-slate-100 rounded-md w-1/3 animate-pulse" />
                <div className="h-3 bg-slate-200 rounded-md w-2/3 animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
