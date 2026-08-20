"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Users,
  Edit,
  Trash2,
  ArrowLeft,
  UserPlus,
  Loader2,
  Share2,
  ChevronRight,
  Building,
  FolderTree,
  User,
  Eye,
} from "lucide-react";
import toast from "react-hot-toast";
import MemberIdCard from "../marketing/components/MemberIdCard";
import IdCardPreviewModal from "../marketing/components/modals/IdCardPreviewModal";

export default function MarketersSection({ initialMarketers = [] }) {
  const [view, setView] = useState("list"); // 'list', 'add', or 'hierarchy'
  const [editingId, setEditingId] = useState(null);
  const [allDirectors, setAllDirectors] = useState(initialMarketers);
  const [loading, setLoading] = useState(initialMarketers.length === 0);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  // Hierarchy states
  const [selectedDirector, setSelectedDirector] = useState(null);
  const [hierarchyData, setHierarchyData] = useState(null);
  const [hierarchyLoading, setHierarchyLoading] = useState(false);

  // Share & ID Pass modal state
  const [shareModalData, setShareModalData] = useState(null);
  const [previewDirector, setPreviewDirector] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    profitSharingPercentage: "0",
    profilePicture: "",
    upiId: "",
    phone: "",
  });

  useEffect(() => {
    fetchDirectors();
  }, []);

  const fetchDirectors = async () => {
    try {
      const response = await fetch("/api/admin/marketers");
      const data = await response.json();

      if (response.ok) {
        const list = data.marketers || [];
        // Strictly filter for mdirector records as requested
        setAllDirectors(list.filter((m) => m.role === "mdirector"));
      }
    } catch (err) {
      console.error("Failed to load directors:", err);
    } finally {
      setLoading(false);
    }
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
      console.error("Failed to fetch hierarchy:", err);
      toast.error("Failed to fetch team hierarchy.");
    } finally {
      setHierarchyLoading(false);
    }
  };

  const handleRowClick = (director, e) => {
    // Prevent triggering row click if action buttons or share are clicked
    if (e.target.closest("button") || e.target.closest("a")) return;
    setSelectedDirector(director);
    setView("hierarchy");
    fetchHierarchy(director.id);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const cleaned = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, [name]: cleaned });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      profitSharingPercentage: "0",
      profilePicture: "",
      upiId: "",
      phone: "",
    });
    setError("");
    setView("add");
  };

  const handleOpenEdit = (marketer, e) => {
    e.stopPropagation();
    setEditingId(marketer.id);
    setFormData({
      name: marketer.name || "",
      email: marketer.email || "",
      password: "",
      profitSharingPercentage: String(marketer.profitSharingPercentage || "0"),
      profilePicture: marketer.profilePicture || "",
      upiId: marketer.upiId || "",
      phone: marketer.phone || "",
    });
    setError("");
    setView("add");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setError("");

    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      const errMsg = "Mobile number must be exactly 10 digits and contain only numbers.";
      setError(errMsg);
      toast.error(errMsg);
      setActionLoading(false);
      return;
    }

    const toastId = toast.loading(editingId ? "Updating Marketing Director..." : "Creating Marketing Director...");
    try {
      const endpoint = "/api/admin/marketers";
      const method = editingId ? "PUT" : "POST";
      const bodyPayload = editingId ? { ...formData, id: editingId } : formData;

      const response = await fetch(endpoint, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save marketing director.");
      }

      if (editingId) {
        setAllDirectors((prev) =>
          prev.map((m) => (m.id === editingId ? data.marketer : m))
        );
        toast.success("Marketing Director updated successfully", { id: toastId });
      } else {
        setAllDirectors((prev) => [...prev, data.marketer]);
        toast.success("Marketing Director created successfully", { id: toastId });
      }

      setView("list");
      setEditingId(null);
    } catch (err) {
      setError(err.message);
      toast.error(err.message || "Failed to save marketing director.", { id: toastId });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this Marketing Director?")) return;

    const toastId = toast.loading("Deleting Marketing Director...");
    try {
      const response = await fetch(`/api/admin/marketers?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete director.");
      }

      setAllDirectors((prev) => prev.filter((user) => user.id !== id));
      toast.success("Marketing Director deleted successfully", { id: toastId });
    } catch (err) {
      toast.error(err.message || "Failed to delete director.", { id: toastId });
    }
  };

  // ── VIEW 3: HIERARCHY VIEW ──
  if (view === "hierarchy" && selectedDirector) {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-5xl mx-auto px-4 sm:px-6">
        <button
          onClick={() => {
            setView("list");
            setSelectedDirector(null);
            setHierarchyData(null);
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> Back to Marketing Directors
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3">
              {selectedDirector.profilePicture ? (
                <img
                  src={selectedDirector.profilePicture}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover border border-slate-200"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-base border border-blue-100">
                  {selectedDirector.name?.[0]?.toUpperCase()}
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  {selectedDirector.name}
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                    Director Team
                  </span>
                </h1>
                <p className="text-sm text-slate-500">{selectedDirector.email} {selectedDirector.phone ? `• ${selectedDirector.phone}` : ""}</p>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-left sm:text-right">
              <p className="text-xs text-slate-400 font-medium">Director Profit Share</p>
              <p className="text-lg font-bold text-slate-800">{selectedDirector.profitSharingPercentage}%</p>
            </div>
          </div>

          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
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
            <div className="space-y-4 pl-2 sm:pl-4 border-l-2 border-blue-100 mt-2">
              {/* Director Root Node */}
              <div className="bg-blue-50/60 border border-blue-100 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    <Building size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{hierarchyData.director.name} <span className="text-xs font-normal text-slate-500">({hierarchyData.director.email})</span></p>
                    <p className="text-xs text-blue-700 font-medium">Marketing Director</p>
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
                      <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                        <Users size={14} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{manager.name} <span className="text-xs font-normal text-slate-500">({manager.email})</span></p>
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
                          <p className="font-medium text-slate-900 text-xs sm:text-sm">{exec.name} <span className="text-xs font-normal text-slate-500">({exec.email})</span></p>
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
                      <p className="font-bold text-slate-900 text-sm">{exec.name} <span className="text-xs font-normal text-slate-500">({exec.email})</span></p>
                      <p className="text-xs text-slate-600 font-medium">Marketing Executive (Direct)</p>
                    </div>
                  </div>
                  <span className="text-xs bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-semibold w-fit">
                    Share: {exec.profitSharingPercentage}%
                  </span>
                </div>
              ))}

              {hierarchyData.managers?.length === 0 && hierarchyData.executives?.length === 0 && (
                <div className="p-6 bg-slate-50 rounded-xl text-center border border-dashed border-slate-200 ml-4">
                  <p className="text-sm text-slate-500 italic">No sub-team members assigned under this Director yet.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── VIEW 2: ADD/EDIT MARKETER FORM ──
  if (view === "add") {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-4xl mx-auto px-4 sm:px-0">
        <button
          onClick={() => {
            setView("list");
            setEditingId(null);
            setError("");
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> Back to Marketing Directors
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-slate-900">
              {editingId ? "Edit Marketing Director" : "Add New Marketing Director"}
            </h1>
            <p className="text-sm text-slate-500">
              {editingId
                ? "Update account details and commission setup for this Marketing Director."
                : "Create login credentials and profit share setup for a new Marketing Director (parentId = null)."}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Form (Left side) */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {editingId ? "New Password (Leave blank to keep current)" : "Temporary Password *"}
                </label>
                <input
                  type="password"
                  name="password"
                  {...(!editingId ? { required: true } : {})}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  UPI ID (Optional)
                </label>
                <input
                  type="text"
                  name="upiId"
                  value={formData.upiId}
                  onChange={handleChange}
                  placeholder="username@upi"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mobile Number (Optional)
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Must be exactly 10 digits containing only numbers (e.g. 9898989898)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Profit Sharing (%) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="5"
                  max="80"
                  name="profitSharingPercentage"
                  required
                  value={formData.profitSharingPercentage}
                  onChange={handleChange}
                  placeholder="5 - 80"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <p className="text-xs text-red-500 mt-1">
                  Enter a value between 5% to 80%
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Profile Picture URL (Optional)
                </label>
                <input
                  type="url"
                  name="profilePicture"
                  value={formData.profilePicture}
                  onChange={handleChange}
                  placeholder="https://example.com/avatar.jpg"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="pt-4 flex flex-col-reverse sm:flex-row justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setView("list");
                    setEditingId(null);
                    setError("");
                  }}
                  className="w-full sm:w-auto px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {actionLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <UserPlus size={16} /> {editingId ? "Update Director" : "Create Director"}
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Live ID Card Preview (Right side) */}
            <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8 bg-slate-50/50 rounded-2xl p-4 overflow-hidden">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                Live Director Pass Preview
              </p>
              <div className="scale-[0.82] min-[375px]:scale-[0.9] sm:scale-100 origin-center shrink-0">
                <MemberIdCard
                  name={formData.name}
                  email={formData.email}
                  phone={formData.phone}
                  role="mdirector"
                  memberId={editingId}
                  profitSharingPercentage={formData.profitSharingPercentage}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── VIEW 1: MARKETERS TABLE LIST (DIRECTORS ONLY) ──
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Marketing Directors</h2>
          <p className="text-sm text-slate-500">
            Click on any Director row to examine their complete nested team hierarchy.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <Plus size={16} /> Add Marketing Director
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Agent Details</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">UPI ID</th>
                <th className="px-6 py-4">Profit Share</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4 text-center">Share</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                    <Loader2 size={24} className="mx-auto animate-spin text-blue-600 mb-2" />
                    <p className="text-sm text-slate-500">Loading marketing directors...</p>
                  </td>
                </tr>
              ) : allDirectors.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                    <Users size={32} className="mx-auto text-slate-300 mb-3" />
                    <p className="font-medium text-slate-900">No Marketing Directors added yet.</p>
                  </td>
                </tr>
              ) : (
                allDirectors.map((user) => (
                  <tr
                    key={user.id}
                    onClick={(e) => handleRowClick(user, e)}
                    className="hover:bg-blue-50/40 cursor-pointer transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {user.profilePicture ? (
                          <img
                            src={user.profilePicture}
                            alt=""
                            className="w-9 h-9 rounded-full object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-100">
                            {user.name?.[0]?.toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                            {user.name}
                            <ChevronRight size={14} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                          </p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                          {user.phone && <p className="text-[11px] text-slate-400 font-mono mt-0.5">{user.phone}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                        Marketing Director
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs font-mono">
                      {user.upiId || "—"}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">
                      {user.profitSharingPercentage}%
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-xs">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShareModalData(user);
                        }}
                        title="Share Credentials"
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1 text-xs font-medium"
                      >
                        <Share2 size={16} /> Share
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewDirector(user);
                          }}
                          title="Preview & Download Director ID Card"
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={(e) => handleOpenEdit(user, e)}
                          title="Edit Director"
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={(e) => handleDelete(user.id, e)}
                          title="Delete Director"
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card List View */}
        <div className="block md:hidden divide-y divide-slate-100">
          {loading ? (
            <div className="p-8 text-center text-slate-500">
              <Loader2 size={24} className="mx-auto animate-spin text-blue-600 mb-2" />
              <p className="text-sm">Loading marketing directors...</p>
            </div>
          ) : allDirectors.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              <Users size={32} className="mx-auto text-slate-300 mb-2" />
              <p className="font-semibold text-sm">No Marketing Directors added yet.</p>
            </div>
          ) : (
            allDirectors.map((user) => (
              <div
                key={user.id}
                onClick={(e) => handleRowClick(user, e)}
                className="p-4 space-y-4 bg-white hover:bg-slate-50/50 cursor-pointer transition-colors active:bg-slate-100"
              >
                {/* Header: Avatar, Name/Email and Actions */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {user.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt=""
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-100 shrink-0">
                        {user.name?.[0]?.toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate leading-tight flex items-center gap-1">
                        {user.name}
                        <ChevronRight size={14} className="text-slate-400 shrink-0" />
                      </h4>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewDirector(user);
                      }}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg cursor-pointer"
                      title="Director ID Card"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShareModalData(user);
                      }}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer"
                      title="Share credentials"
                    >
                      <Share2 size={16} />
                    </button>
                    <button
                      onClick={(e) => handleOpenEdit(user, e)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={(e) => handleDelete(user.id, e)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Info Grid details */}
                <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-405 uppercase font-bold tracking-wider mb-0.5">
                      Role
                    </span>
                    <span className="inline-flex px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-bold uppercase tracking-wider border border-blue-100">
                      Marketing Director
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px] text-slate-405 uppercase font-bold tracking-wider mb-0.5">
                      Profit Share
                    </span>
                    <span className="text-slate-900 font-bold text-xs bg-slate-100 px-2 py-0.5 rounded border border-slate-150">
                      {user.profitSharingPercentage}%
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px] text-slate-405 uppercase font-bold tracking-wider mb-0.5">
                      UPI ID
                    </span>
                    <span className="text-slate-700 font-mono text-xs block truncate max-w-[130px]">
                      {user.upiId || "—"}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px] text-slate-405 uppercase font-bold tracking-wider mb-0.5">
                      Date Added
                    </span>
                    <span className="text-slate-500 font-semibold text-xs block">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>

                  {user.phone && (
                    <div className="col-span-2">
                      <span className="block text-[10px] text-slate-405 uppercase font-bold tracking-wider mb-0.5">
                        Mobile Number
                      </span>
                      <span className="text-slate-750 font-mono text-xs block">
                        {user.phone}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Share Credential Modal */}
      {shareModalData && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl max-w-md w-full space-y-4 shadow-xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-slate-900">Share Director Credentials</h3>
              <button
                onClick={() => setShareModalData(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>
            <div className="space-y-1.5 text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 font-mono text-xs">
              <p><strong>Name:</strong> {shareModalData.name}</p>
              <p><strong>Email:</strong> {shareModalData.email}</p>
              <p><strong>Role:</strong> Marketing Director</p>
              <p><strong>Profit Share:</strong> {shareModalData.profitSharingPercentage}%</p>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  const text = `BrandSync Marketing Director Credentials\nName: ${shareModalData.name}\nEmail: ${shareModalData.email}\nRole: Marketing Director\nProfit Share: ${shareModalData.profitSharingPercentage}%`;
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

      {/* ID Card Pass Preview Modal */}
      <IdCardPreviewModal
        previewMember={previewDirector}
        setPreviewMember={setPreviewDirector}
      />
    </div>
  );
}