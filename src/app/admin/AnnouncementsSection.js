"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Megaphone,
  Edit,
  Trash2,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AnnouncementsSection({ initialAnnouncements = [] }) {
  const [view, setView] = useState("list"); // 'list', 'add', or 'edit'
  const [allAnnouncements, setAllAnnouncements] = useState(initialAnnouncements);
  const [loading, setLoading] = useState(initialAnnouncements.length === 0);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Form state structured for announcements
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    type: "announcement",
    ctaLabel: "",
    ctaHref: "",
    startsAt: new Date().toISOString().slice(0, 16),
    endsAt: "",
    isActive: true,
  });

  // Fetch announcements on component mount to ensure table stays updated
  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        const response = await fetch("/api/admin/announcements");
        const data = await response.json();

        if (response.ok) {
          setAllAnnouncements(data.announcements || data || []);
        }
      } catch (err) {
        console.error("Failed to load announcements:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAnnouncements();
  }, []);

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  // Handle Open Create View
  const handleOpenCreate = () => {
    if (allAnnouncements.length >= 5) {
      toast.error("Maximum limit of 5 announcements reached. Please delete or edit an existing announcement.");
      return;
    }
    setEditingId(null);
    setFormData({
      title: "",
      message: "",
      type: "announcement",
      ctaLabel: "",
      ctaHref: "",
      startsAt: new Date().toISOString().slice(0, 16),
      endsAt: "",
      isActive: true,
    });
    setError("");
    setView("add");
  };

  // Handle Open Edit View
  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      title: item.title || "",
      message: item.message || "",
      type: item.type || "announcement",
      ctaLabel: item.ctaLabel || "",
      ctaHref: item.ctaHref || "",
      startsAt: item.startsAt ? new Date(item.startsAt).toISOString().slice(0, 16) : "",
      endsAt: item.endsAt ? new Date(item.endsAt).toISOString().slice(0, 16) : "",
      isActive: item.isActive ?? true,
    });
    setError("");
    setView("edit");
  };

  // Handle Form Submission (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setError("");

    const endpoint = editingId
      ? `/api/admin/announcements/${editingId}`
      : "/api/admin/announcements";
    const method = editingId ? "PUT" : "POST";

    const toastId = toast.loading(editingId ? "Updating announcement..." : "Creating announcement...");
    try {
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Failed to save announcement.");
      }

      // Update state instantly and switch back to table view
      if (editingId) {
        setAllAnnouncements((prev) =>
          prev.map((item) => (item.id === editingId ? (data.announcement || data) : item))
        );
        toast.success("Announcement updated successfully", { id: toastId });
      } else {
        setAllAnnouncements((prev) => [...prev, data.announcement || data]);
        toast.success("Announcement created successfully", { id: toastId });
      }

      setView("list");
      setEditingId(null);
    } catch (err) {
      setError(err.message);
      toast.error(err.message || "Failed to save announcement.", { id: toastId });
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Delete Action
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return;

    const toastId = toast.loading("Deleting announcement...");
    try {
      const response = await fetch(`/api/admin/announcements/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete announcement.");
      }

      setAllAnnouncements((prev) => prev.filter((item) => item.id !== id));
      toast.success("Announcement deleted successfully", { id: toastId });
    } catch (err) {
      toast.error(err.message || "Failed to delete announcement.", { id: toastId });
    }
  };

  const formatDateString = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? dateStr : date.toLocaleDateString();
  };

  // ── VIEW 2 & 3: FULL-WIDTH RESPONSIVE ADD / EDIT FORM (INTACT UI STYLE) ──
  if (view === "add" || view === "edit") {
    const isEditing = view === "edit";
    return (
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <button
          onClick={() => {
            setView("list");
            setError("");
            setEditingId(null);
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> Back to Dashboard Announcements
        </button>

        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-10 w-full">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {isEditing ? "Edit Announcement" : "Create Announcement"}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Fill in the parameters below for the dashboard broadcast.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                name="title"
                required
                maxLength={180}
                value={formData.title}
                onChange={handleChange}
                placeholder="Announcement title"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Message *
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Detailed announcement message..."
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Type *
                </label>
                <input
                  type="text"
                  name="type"
                  required
                  maxLength={30}
                  value={formData.type}
                  onChange={handleChange}
                  placeholder="e.g. announcement"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Status
                </label>
                <select
                  name="isActive"
                  value={formData.isActive ? "true" : "false"}
                  onChange={(e) =>
                    setFormData({ ...formData, isActive: e.target.value === "true" })
                  }
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  CTA Label
                </label>
                <input
                  type="text"
                  name="ctaLabel"
                  maxLength={60}
                  value={formData.ctaLabel}
                  onChange={handleChange}
                  placeholder="e.g. Learn More"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  CTA Link (Href)
                </label>
                <input
                  type="text"
                  name="ctaHref"
                  value={formData.ctaHref}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Starts At
                </label>
                <input
                  type="datetime-local"
                  name="startsAt"
                  value={formData.startsAt}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Ends At (Optional)
                </label>
                <input
                  type="datetime-local"
                  name="endsAt"
                  value={formData.endsAt}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setView("list");
                  setError("");
                  setEditingId(null);
                }}
                className="w-full sm:w-auto px-6 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-md shadow-blue-500/20"
              >
                {actionLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Saving...
                  </>
                ) : (
                  <>{isEditing ? "Save Changes" : "Create Announcement"}</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ── VIEW 1: FULL-PAGE RESPONSIVE ANNOUNCEMENTS TABLE PAGE ──
  return (
    <div className="animate-in fade-in duration-300 w-full min-h-screen px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Modern Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wide uppercase text-blue-300">
              <Megaphone size={14} /> Broadcast System
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Announcements Dashboard</h1>
            <p className="text-slate-300 text-sm max-w-xl">
              Publish alerts, banner notifications, and updates to user dashboards seamlessly.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Slot counter badge */}
            <div className="hidden sm:flex flex-col items-end bg-white/5 border border-white/10 px-4 py-2 rounded-2xl backdrop-blur-md">
              <span className="text-xs text-slate-400 font-medium">Capacity Used</span>
              <span className="text-sm font-bold text-white">
                {allAnnouncements.length} <span className="text-slate-400 font-normal">/ 5 Slots</span>
              </span>
            </div>

            <button
              onClick={handleOpenCreate}
              disabled={allAnnouncements.length >= 5}
              className={`w-full sm:w-auto px-5 py-3 rounded-2xl text-sm font-bold flex items-center justify-center gap-2.5 shadow-lg transition-all duration-200 transform active:scale-95 ${
                allAnnouncements.length >= 5
                  ? "bg-slate-800/80 text-slate-500 border border-slate-700 cursor-not-allowed shadow-none"
                  : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25 cursor-pointer"
              }`}
            >
              <Plus size={18} className="stroke-[2.5]" />
              {allAnnouncements.length >= 5 ? "Limit Reached (5/5)" : "New Announcement"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white border border-slate-200/80 rounded-3xl shadow-sm overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Announcement</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Action Link (CTA)</th>
                <th className="px-6 py-4">Active Schedule</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-20 text-center">
                    <Loader2 size={32} className="mx-auto animate-spin text-blue-600 mb-3" />
                    <p className="text-sm font-medium text-slate-600">Loading active broadcasts...</p>
                  </td>
                </tr>
              ) : allAnnouncements.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-20 text-center">
                    <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 border border-blue-100 shadow-inner">
                      <Megaphone size={28} />
                    </div>
                    <p className="font-bold text-slate-800 text-base">No announcements found</p>
                    <p className="text-slate-400 text-sm mt-1 max-w-sm mx-auto">
                      Get started by creating your first broadcast announcement using the button above.
                    </p>
                  </td>
                </tr>
              ) : (
                allAnnouncements.map((item) => (
                  <tr key={item.id} className="group hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-5 max-w-xs">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs border border-indigo-100/80 shadow-sm flex-shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                          <Megaphone size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 tracking-tight truncate group-hover:text-blue-600 transition-colors">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 truncate mt-0.5 leading-relaxed">
                            {item.message}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/60 shadow-2xs">
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      {item.ctaLabel ? (
                        <a
                          href={item.ctaHref || "#"}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100/80 transition-colors"
                        >
                          {item.ctaLabel} ↗
                        </a>
                      ) : (
                        <span className="text-slate-400 font-medium text-xs">No CTA</span>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-xs space-y-0.5">
                        <div className="font-semibold text-slate-800">
                          From: {formatDateString(item.startsAt)}
                        </div>
                        <div className="text-slate-400">
                          To: {formatDateString(item.endsAt)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                          item.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60 shadow-2xs"
                            : "bg-slate-100 text-slate-500 border border-slate-200/60"
                        }`}
                      >
                        {item.isActive ? <CheckCircle2 size={13} className="text-emerald-600" /> : <XCircle size={13} />}
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(item)}
                          title="Edit Announcement"
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all cursor-pointer"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          title="Delete Announcement"
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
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
              <p className="text-sm">Loading broadcasts...</p>
            </div>
          ) : allAnnouncements.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              <Megaphone size={28} className="mx-auto text-slate-300 mb-2" />
              <p className="font-semibold text-sm">No announcements found</p>
            </div>
          ) : (
            allAnnouncements.map((item) => (
              <div key={item.id} className="p-4 space-y-4 bg-white">
                {/* Header: Title, Icon, Actions */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs border border-indigo-100/80 shadow-sm shrink-0">
                      <Megaphone size={18} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate leading-tight">
                        {item.title}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60 shadow-3xs"
                            : "bg-slate-105 text-slate-500 border border-slate-250"
                        }`}
                      >
                        {item.isActive ? "● Active" : "● Inactive"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleOpenEdit(item)}
                      className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition cursor-pointer"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Announcement Message */}
                <p className="text-xs text-slate-600 leading-relaxed break-words px-1">
                  {item.message}
                </p>

                {/* Info Grid details */}
                <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
                      Type
                    </span>
                    <span className="inline-flex px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-semibold border border-slate-200/60 shadow-3xs">
                      {item.type}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
                      Action Link (CTA)
                    </span>
                    {item.ctaLabel ? (
                      <a
                        href={item.ctaHref || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-semibold"
                      >
                        {item.ctaLabel} ↗
                      </a>
                    ) : (
                      <span className="text-slate-400 italic text-[11px]">None</span>
                    )}
                  </div>

                  <div className="col-span-2">
                    <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
                      Active Schedule
                    </span>
                    <div className="text-[11px] text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100 flex flex-col gap-0.5">
                      <span><strong>Starts:</strong> {formatDateString(item.startsAt)}</span>
                      <span><strong>Ends:</strong> {formatDateString(item.endsAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}