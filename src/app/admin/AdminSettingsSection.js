"use client";

import { useState } from "react";
import { Shield } from "lucide-react";

export function AdminSettingsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");

  // Triggered when user clicks "Update Password" on the main form
  const handleInitialSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(true); // Opens the confirmation modal dialogue
  };

  // Triggered when user clicks "Save" inside the modal dialogue
  const handleSave = () => {
    // Perform your password submission logic here using the adminPassword state
    console.log("Admin password verified/submitted:", adminPassword);
    
    // Close modal and reset field
    setIsModalOpen(false);
    setAdminPassword("");
  };

  // Triggered when user clicks "Cancel" inside the modal dialogue
  const handleCancel = () => {
    setIsModalOpen(false);
    setAdminPassword("");
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-xl">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800">Admin Security</h2>
        <p className="text-sm text-slate-500">Update your super admin credentials.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <Shield size={24} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Change Password</h3>
            <p className="text-xs text-slate-500">Ensure you use a strong, unique password.</p>
          </div>
        </div>

        <form onSubmit={handleInitialSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-900 mb-1 block">
              Current Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-900 mb-1 block">
              New Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-900 mb-1 block">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-slate-900 text-white h-10 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Update Password
          </button>
        </form>
      </div>

      {/* ── MODAL DIALOG CONTAINER ── */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-base font-bold text-slate-900 mb-1">Confirm Action</h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter admin password to proceed.
            </p>

            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-900 mb-1 block">
                Admin Password
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm focus:border-blue-500 outline-none"
                autoFocus
                required
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}