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
} from "lucide-react";

export default function MarketersSection({ initialMarketers = [] }) {
  const [view, setView] = useState("list"); // 'list' or 'add' (reused for edit)
  const [editingId, setEditingId] = useState(null); // Tracks if we are editing an existing marketer
  const [allMarketers, setAllMarketers] = useState(initialMarketers);
  const [loading, setLoading] = useState(initialMarketers.length === 0);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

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
    async function fetchMarketers() {
      try {
        const response = await fetch("/api/admin/marketers");
        const data = await response.json();

        if (response.ok) {
          setAllMarketers(data.marketers || []);
        }
      } catch (err) {
        console.error("Failed to load marketers:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMarketers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const cleaned = value.replace(/\D/g, "").slice(0, 10);
      setFormData({ ...formData, [name]: cleaned });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Open form for adding new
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

  // Open form for editing existing
  const handleOpenEdit = (marketer) => {
    setEditingId(marketer.id);
    setFormData({
      name: marketer.name || "",
      email: marketer.email || "",
      password: "", // Leave blank unless they want to change it
      profitSharingPercentage: String(marketer.profitSharingPercentage || "0"),
      profilePicture: marketer.profilePicture || "",
      upiId: marketer.upiId || "",
      phone: marketer.phone || "",
    });
    setError("");
    setView("add");
  };

  // Handle Submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setError("");
    
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      setError("Mobile number must be exactly 10 digits and contain only numbers.");
      setActionLoading(false);
      return;
    }
    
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
        throw new Error(data.message || "Failed to save marketing agent.");
      }

      if (editingId) {
        // Update item in list
        setAllMarketers((prev) =>
          prev.map((m) => (m.id === editingId ? data.marketer : m))
        );
      } else {
        // Append new item to list
        setAllMarketers((prev) => [...prev, data.marketer]);
      }

      setView("list");
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Delete Action
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this marketer?")) return;

    try {
      const response = await fetch(`/api/admin/marketers?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete marketer.");
      }

      setAllMarketers((prev) => prev.filter((user) => user.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // ── VIEW 2: ADD/EDIT MARKETER FORM ──
  if (view === "add") {
    return (
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-xl">
        <button
          onClick={() => {
            setView("list");
            setEditingId(null);
            setError("");
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> Back to Marketing Team
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-slate-900">
              {editingId ? "Edit Marketer" : "Add New Marketer"}
            </h1>
            <p className="text-sm text-slate-500">
              {editingId
                ? "Update account details and commission setup for this marketing member."
                : "Create login credentials and commission setup for a new marketing team member."}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}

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
                Profit Sharing (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="5"
                max="80"
                name="profitSharingPercentage"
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

            <div className="pt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setView("list");
                  setEditingId(null);
                  setError("");
                }}
                className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {actionLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Saving...
                  </>
                ) : (
                  <>
                    <UserPlus size={16} /> {editingId ? "Update Marketer" : "Create Marketer"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ── VIEW 1: MARKETERS TABLE LIST ──
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Marketing Team</h2>
          <p className="text-sm text-slate-500">
            Add marketing agents and manage their platform access and profit
            shares.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 flex items-center gap-2 cursor-pointer transition-colors"
        >
          <Plus size={16} /> Add Marketer
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">Agent Details</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">UPI ID</th>
              <th className="px-6 py-4">Profit Share</th>
              <th className="px-6 py-4">Date Added</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-12 text-center text-slate-500"
                >
                  <Loader2
                    size={24}
                    className="mx-auto animate-spin text-blue-600 mb-2"
                  />
                  <p className="text-sm text-slate-500">Loading marketers...</p>
                </td>
              </tr>
            ) : allMarketers.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-12 text-center text-slate-500"
                >
                  <Users size={32} className="mx-auto text-slate-300 mb-3" />
                  <p className="font-medium text-slate-900">
                    No marketers added yet.
                  </p>
                </td>
              </tr>
            ) : (
              allMarketers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {user.profilePicture ? (
                        <img
                          src={user.profilePicture}
                          alt=""
                          className="w-9 h-9 rounded-full object-cover border border-slate-200"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-xs border border-purple-100">
                          {user.name?.[0]?.toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-slate-900">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                        {user.phone && <p className="text-[11px] text-slate-400 font-mono mt-0.5">{user.phone}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-100">
                      {user.role}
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
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(user)}
                        title="Edit Marketer"
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        title="Delete Marketer"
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
    </div>
  );
}