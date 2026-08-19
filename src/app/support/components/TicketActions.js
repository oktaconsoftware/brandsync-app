"use client";

import { Save, X } from "lucide-react";

const themeStyles = {
  general: {
    select: "px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 bg-white outline-none",
    saveBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors shadow-sm",
    cancelBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-medium transition-colors"
  },
  software: {
    select: "px-3 py-1.5 border border-indigo-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50 outline-none",
    saveBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all shadow-md shadow-indigo-650/10",
    cancelBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 border border-indigo-200 hover:bg-slate-50 text-indigo-700 rounded-xl text-xs font-semibold transition-all"
  },
  technical: {
    select: "px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-sm text-emerald-400 focus:ring-1 focus:ring-emerald-500 bg-slate-950 outline-none font-mono",
    saveBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-955 rounded-lg text-xs font-bold transition-all font-mono",
    cancelBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 hover:bg-slate-800 text-slate-400 rounded-lg text-xs font-bold transition-all font-mono"
  },
  finance: {
    select: "px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-600 focus:border-teal-600 bg-white outline-none",
    saveBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm",
    cancelBtn: "inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold transition-colors"
  }
};

export default function TicketActions({ 
  status, 
  onChangeStatus, 
  onSave, 
  onCancel, 
  isSaving, 
  theme = "general" 
}) {
  const styles = themeStyles[theme] || themeStyles.general;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={status}
        onChange={(e) => onChangeStatus(e.target.value)}
        className={styles.select}
      >
        <option value="open">Open</option>
        <option value="started">Started</option>
        <option value="in_process">In Process</option>
        <option value="closed">Closed</option>
      </select>
      <button
        onClick={onSave}
        disabled={isSaving}
        className={styles.saveBtn}
      >
        <Save size={13} />
        {isSaving ? "Saving..." : "Save"}
      </button>
      <button
        onClick={onCancel}
        className={styles.cancelBtn}
      >
        <X size={13} />
        Cancel
      </button>
    </div>
  );
}
