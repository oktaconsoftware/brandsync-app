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
  Mail,
  Phone,
  Briefcase,
  Eye,
  Shield,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import SupportIdCard from "./SupportIdCard";
import SupportIdCardModal from "./SupportIdCardModal";

export default function SupportPersonSection() {
  const [view, setView] = useState("list"); // 'list' or 'add'
  const [editingId, setEditingId] = useState(null);
  const [supportPersons, setSupportPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewPerson, setPreviewPerson] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    password: "",
    designation: "General",
  });

  const fetchSupportPersons = async () => {
    try {
      const res = await fetch("/api/admin/support");
      const result = await res.json();
      if (result.success) {
        setSupportPersons(result.data || []);
      }
    } catch (err) {
      console.error("Failed to fetch support staff", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupportPersons();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobileNo") {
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
      mobileNo: "",
      password: "",
      designation: "General",
    });
    setError("");
    setView("add");
  };

  const handleOpenEdit = (person, e) => {
    e?.stopPropagation?.();
    setEditingId(person.id);
    setFormData({
      name: person.name || "",
      email: person.email || "",
      mobileNo: person.mobileNo || "",
      password: "",
      designation: person.designation || "General",
    });
    setError("");
    setView("add");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setError("");

    if (formData.mobileNo && !/^\d{10}$/.test(formData.mobileNo)) {
      const errMsg = "Mobile number must be exactly 10 digits and contain only numbers.";
      setError(errMsg);
      toast.error(errMsg);
      setActionLoading(false);
      return;
    }

    const toastId = toast.loading(
      editingId ? "Updating Support Account..." : "Creating Support Account..."
    );

    try {
      const method = editingId ? "PUT" : "POST";
      const payload = editingId ? { id: editingId, ...formData } : formData;

      const res = await fetch("/api/admin/support", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.success) {
        toast.success(
          editingId
            ? "Support person updated successfully"
            : "Support person created successfully",
          { id: toastId }
        );
        fetchSupportPersons();
        setView("list");
        setEditingId(null);
      } else {
        const errMsg = result.error || "Operation failed";
        setError(errMsg);
        toast.error(errMsg, { id: toastId });
      }
    } catch (err) {
      console.error("Error submitting support form", err);
      toast.error("An unexpected error occurred.", { id: toastId });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e?.stopPropagation?.();
    if (!confirm("Are you sure you want to delete this support staff member?")) return;
    const toastId = toast.loading("Deleting support staff...");
    try {
      const res = await fetch(`/api/admin/support?id=${id}`, { method: "DELETE" });
      const result = await res.json();
      if (result.success) {
        setSupportPersons((prev) => prev.filter((p) => p.id !== id));
        toast.success("Support staff member deleted successfully", { id: toastId });
      } else {
        toast.error(result.error || "Failed to delete", { id: toastId });
      }
    } catch (err) {
      console.error("Failed to delete", err);
      toast.error("Failed to delete support staff member.", { id: toastId });
    }
  };

  // ── VIEW 2: ADD / EDIT SUPPORT PERSON FORM ──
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
          <ArrowLeft size={16} /> Back to Support Management
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-slate-900">
              {editingId ? "Edit Support Person" : "Add New Support Person"}
            </h1>
            <p className="text-sm text-slate-500">
              {editingId
                ? "Update credentials, designation, and contact details for this support staff."
                : "Create login credentials and designate role category for a new support staff member."}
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
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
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
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  name="mobileNo"
                  required
                  value={formData.mobileNo}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Designation / Role Category *
                </label>
                <select
                  name="designation"
                  required
                  value={formData.designation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 bg-white cursor-pointer"
                >
                  <option value="General">General Support</option>
                  <option value="Software">Software Support</option>
                  <option value="Technical">Technical Support</option>
                  <option value="Finance">Finance Support</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {editingId
                    ? "New Password (Leave blank to keep current)"
                    : "Temporary Password *"}
                </label>
                <input
                  type="password"
                  name="password"
                  {...(!editingId ? { required: true } : {})}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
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
                      <UserPlus size={16} />{" "}
                      {editingId ? "Update Account" : "Create Account"}
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Live ID Card Preview (Right side) */}
            <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8 bg-slate-50/50 rounded-2xl p-4 overflow-hidden">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                Live Support Pass Preview
              </p>
              <div className="scale-[0.82] min-[375px]:scale-[0.9] sm:scale-100 origin-center shrink-0">
                <SupportIdCard
                  name={formData.name}
                  mobileNo={formData.mobileNo}
                  designation={formData.designation}
                  id={editingId}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── VIEW 1: SUPPORT PERSONS TABLE LIST ──
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Support Staff Management</h2>
          <p className="text-sm text-slate-500">
            Manage support staff accounts, credentials, and role-based ID passes.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <Plus size={16} /> Add Support Person
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Staff Details</th>
                <th className="px-6 py-4">Designation</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Role Tier</th>
                <th className="px-6 py-4">Date Added</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <Loader2 size={24} className="mx-auto animate-spin text-blue-600 mb-2" />
                    <p className="text-sm text-slate-500">Loading support staff...</p>
                  </td>
                </tr>
              ) : supportPersons.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <Users size={32} className="mx-auto text-slate-300 mb-3" />
                    <p className="font-medium text-slate-900">No Support Staff members added yet.</p>
                  </td>
                </tr>
              ) : (
                supportPersons.map((person) => (
                  <tr
                    key={person.id}
                    className="hover:bg-blue-50/40 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-100">
                          {person.name?.[0]?.toUpperCase() || "U"}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {person.name}
                          </p>
                          <p className="text-xs text-slate-500">{person.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        <Briefcase size={12} className="text-slate-400" />
                        {person.designation}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-700 text-xs font-mono">
                      {person.mobileNo ? `+91 ${person.mobileNo}` : "—"}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100 inline-flex items-center gap-1">
                        <Shield size={11} /> {person.role || "support"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-xs">
                      {person.createdAt
                        ? new Date(person.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setPreviewPerson(person)}
                          title="Preview & Download Support ID Card"
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={(e) => handleOpenEdit(person, e)}
                          title="Edit Support Person"
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={(e) => handleDelete(person.id, e)}
                          title="Delete Support Person"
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
              <p className="text-sm">Loading support staff...</p>
            </div>
          ) : supportPersons.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              <Users size={32} className="mx-auto text-slate-300 mb-3" />
              <p className="font-medium text-slate-900">No Support Staff members added yet.</p>
            </div>
          ) : (
            supportPersons.map((person) => (
              <div key={person.id} className="p-4 space-y-3 bg-white">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-100 shrink-0">
                      {person.name?.[0]?.toUpperCase() || "U"}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{person.name}</p>
                      <p className="text-xs text-slate-500">{person.email}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                    {person.designation}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 text-slate-600">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Contact</span>
                    {person.mobileNo ? `+91 ${person.mobileNo}` : "—"}
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Role Tier</span>
                    <span className="text-emerald-700 font-semibold">{person.role || "support"}</span>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => setPreviewPerson(person)}
                    className="flex-1 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold hover:bg-emerald-100 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Eye size={14} /> ID Card
                  </button>
                  <button
                    onClick={(e) => handleOpenEdit(person, e)}
                    className="flex-1 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-200 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={(e) => handleDelete(person.id, e)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Support ID Card Pass Modal */}
      <SupportIdCardModal
        previewPerson={previewPerson}
        setPreviewPerson={setPreviewPerson}
        allSupport={supportPersons}
      />
    </div>
  );
}