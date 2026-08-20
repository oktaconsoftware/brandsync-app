"use client";

import { useState, useEffect } from "react";
import { UserPlus, Edit, Trash2, Shield, Briefcase, Mail, Phone, User, Lock, X, Eye } from "lucide-react";
import toast from "react-hot-toast";
import SupportIdCard from "./SupportIdCard";
import SupportIdCardModal from "./SupportIdCardModal";

export default function SupportPersonSection() {
  const [supportPersons, setSupportPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [previewPerson, setPreviewPerson] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    mobileNo: "",
    email: "",
    password: "",
    designation: "General", // Default value matching the first dropdown item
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const payload = editId ? { id: editId, ...formData } : formData;

    const toastId = toast.loading(editId ? "Updating support account..." : "Creating support account...");
    try {
      const res = await fetch("/api/admin/support", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success) {
        toast.success(editId ? "Support person updated successfully" : "Support person created successfully", { id: toastId });
        fetchSupportPersons();
        closeModal();
      } else {
        toast.error(result.error || "Operation failed", { id: toastId });
      }
    } catch (err) {
      console.error("Error submitting form", err);
      toast.error("An unexpected error occurred.", { id: toastId });
    }
  };

  const handleEdit = (person) => {
    setEditId(person.id);
    setFormData({
      name: person.name || "",
      mobileNo: person.mobileNo || "",
      email: person.email || "",
      password: "", 
      designation: person.designation || "General",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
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

  const closeModal = () => {
    setIsModalOpen(false);
    setEditId(null);
    setFormData({ name: "", mobileNo: "", email: "", password: "", designation: "General" });
  };

  return (
    <div className="relative min-h-screen p-4 sm:p-6 max-w-7xl mx-auto">
      
      {/* Main Content Container with Smooth Blur & Opacity Transition */}
      <div className={`transition-all duration-300 ease-in-out ${isModalOpen ? "filter blur-sm opacity-40 pointer-events-none select-none scale-[0.99]" : "filter blur-0 opacity-100 scale-100"}`}>
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Support Management</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage support staff accounts, credentials, and designations.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
          >
            <UserPlus size={18} /> Add Support Person
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading support staff...</div>
          ) : supportPersons.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No support persons found. Click &apos;Add Support Person&apos; to create one.</div>
          ) : (
            <div className="w-full">
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
                      <th className="p-4">Name</th>
                      <th className="p-4">Designation</th>
                      <th className="p-4">Contact</th>
                      <th className="p-4">Role</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                    {supportPersons.map((person) => (
                      <tr key={person.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                        <td className="p-4 font-medium text-gray-900 dark:text-white flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                            {person.name ? person.name.charAt(0).toUpperCase() : "U"}
                          </div>
                          <div>
                            <div>{person.name}</div>
                            <div className="text-xs text-gray-500">{person.email}</div>
                          </div>
                        </td>
                        <td className="p-4 text-gray-600 dark:text-gray-300">
                          <span className="inline-flex items-center gap-1 bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md text-xs">
                            <Briefcase size={14} /> {person.designation}
                          </span>
                        </td>
                        <td className="p-4 text-gray-600 dark:text-gray-300">
                          <div className="flex items-center gap-1 text-xs"><Phone size={13} /> {person.mobileNo}</div>
                        </td>
                        <td className="p-4 text-gray-600 dark:text-gray-300">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                            <Shield size={12} /> {person.role || "support"}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button onClick={() => setPreviewPerson(person)} className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition cursor-pointer" title="Support ID Card">
                            <Eye size={16} />
                          </button>
                          <button onClick={() => handleEdit(person)} className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition cursor-pointer" title="Edit">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(person.id)} className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition cursor-pointer" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List View */}
              <div className="block md:hidden divide-y divide-gray-100 dark:divide-gray-800">
                {supportPersons.map((person) => (
                  <div key={person.id} className="p-4 space-y-4 bg-white dark:bg-gray-900">
                    {/* Card Header: Avatar, Name, Email, Action Buttons */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm shrink-0">
                          {person.name ? person.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-gray-900 dark:text-white text-sm truncate leading-tight">
                            {person.name}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-450 truncate">
                            {person.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => setPreviewPerson(person)}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition cursor-pointer"
                          title="Support ID Card"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleEdit(person)}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition cursor-pointer"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(person.id)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Card Body details */}
                    <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 pt-3 border-t border-gray-100 dark:border-gray-850 text-xs">
                      <div>
                        <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                          Designation
                        </span>
                        <span className="inline-flex items-center gap-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded text-[11px] font-semibold border border-gray-150 dark:border-gray-750">
                          <Briefcase size={12} className="text-gray-400 shrink-0" />
                          {person.designation}
                        </span>
                      </div>

                      <div>
                        <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                          Contact No
                        </span>
                        <span className="text-gray-750 dark:text-gray-300 font-semibold text-xs flex items-center gap-1">
                          <Phone size={12} className="text-gray-400 shrink-0" />
                          {person.mobileNo}
                        </span>
                      </div>

                      <div className="col-span-2">
                        <span className="block text-[10px] text-gray-450 uppercase font-bold tracking-wider mb-0.5">
                          System Role
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-200/50">
                          <Shield size={11} className="shrink-0" />
                          {person.role || "support"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Perfectly Centered Professional Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-gray-200 animate-in fade-in zoom-in-95 duration-200 my-8">
            <div className="flex justify-between items-center p-5 border-b border-gray-200 bg-white">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {editId ? "Edit Support Person" : "Add New Support Person"}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Configure account credentials and view their live Support ID pass.
                </p>
              </div>
              <button type="button" onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-white">
              {/* Form (Left side) */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><User size={16} /></span>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><Mail size={16} /></span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Mobile No</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><Phone size={16} /></span>
                      <input
                        type="text"
                        required
                        value={formData.mobileNo}
                        onChange={(e) => setFormData({ ...formData, mobileNo: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900"
                        placeholder="+91 9876543210"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Designation / Role</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 pointer-events-none z-10"><Briefcase size={16} /></span>
                    <select
                      required
                      value={formData.designation}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900 appearance-none cursor-pointer"
                    >
                      <option value="General">General Support</option>
                      <option value="Software">Software Support</option>
                      <option value="Technical">Technical Support</option>
                      <option value="Finance">Finance Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Password {editId && <span className="text-gray-400 font-normal">(Leave blank to keep current)</span>}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><Lock size={16} /></span>
                    <input
                      type="password"
                      {...(!editId ? { required: true } : {})}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-900"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition shadow-sm cursor-pointer"
                  >
                    {editId ? "Update Account" : "Save Account"}
                  </button>
                </div>
              </form>

              {/* Live Support ID Card Preview (Right side) - Pure White */}
              <div className="flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8 bg-white rounded-2xl p-4 overflow-hidden">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Live Support Pass Preview
                </p>
                <div className="scale-[0.82] min-[375px]:scale-[0.88] sm:scale-95 origin-center shrink-0">
                  <SupportIdCard
                    name={formData.name}
                    mobileNo={formData.mobileNo}
                    designation={formData.designation}
                    id={editId}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Support ID Card Pass Modal */}
      <SupportIdCardModal
        previewPerson={previewPerson}
        setPreviewPerson={setPreviewPerson}
      />
    </div>
  );
}