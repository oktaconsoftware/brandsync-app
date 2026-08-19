"use client";

import { useState } from "react";

const themeStyles = {
  general: {
    card: "bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm",
    input: "w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none",
    btn: "bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
    heading: "text-lg font-bold text-gray-800 mb-4",
    label: "block text-sm font-medium text-gray-700 mb-1"
  },
  software: {
    card: "bg-white border border-indigo-100 rounded-2xl p-4 sm:p-6 shadow-sm shadow-indigo-100/30",
    input: "w-full px-4 py-2 border border-indigo-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none bg-slate-50/50",
    btn: "bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer shadow-md shadow-indigo-500/10",
    heading: "text-lg font-bold text-indigo-950 mb-4",
    label: "block text-sm font-semibold text-indigo-950 mb-1"
  },
  technical: {
    card: "bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6 text-slate-350 font-mono shadow-xl relative overflow-hidden",
    input: "w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-emerald-400 focus:ring-1 focus:ring-emerald-550 focus:border-emerald-550 focus:outline-none font-mono",
    btn: "bg-emerald-600 text-slate-955 hover:bg-emerald-500 px-6 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer font-mono active:scale-95 shadow-lg shadow-emerald-950/20",
    heading: "text-lg font-bold text-emerald-400 mb-4 border-b border-slate-800 pb-3 flex items-center gap-2",
    label: "block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider"
  },
  finance: {
    card: "bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm",
    input: "w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-600 focus:border-teal-650 focus:outline-none bg-slate-50/30",
    btn: "bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer shadow-sm",
    heading: "text-lg font-bold text-slate-800 mb-4",
    label: "block text-sm font-medium text-slate-600 mb-1"
  }
};

export default function ChangePassword({ showToast, theme = "general" }) {
  const styles = themeStyles[theme] || themeStyles.general;
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      showToast("All password fields are required.", "error");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast("New password and confirm password do not match.", "error");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch("/api/support/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update password");
      
      showToast("Password changed successfully!");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      {theme === "technical" && (
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none font-mono text-8xl font-semibold">
          &#60;&#47;&#62;
        </div>
      )}
      <h3 className={styles.heading}>
        {theme === "technical" && <span className="text-emerald-500 font-semibold">&#62;_</span>}
        Change Password
      </h3>
      
      <form onSubmit={handlePasswordUpdate} className="space-y-4">
        <div>
          <label className={styles.label}>Current Password</label>
          <input
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <div>
          <label className={styles.label}>New Password</label>
          <input
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <div>
          <label className={styles.label}>Confirm New Password</label>
          <input
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
            required
            className={styles.input}
          />
        </div>
        <button
          type="submit"
          disabled={passwordLoading}
          className={styles.btn}
        >
          {passwordLoading ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
