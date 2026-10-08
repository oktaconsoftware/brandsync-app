"use client";

import { useState } from "react";
import { AlertTriangle, Trash2, Loader2, X, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function DeleteWebsiteModal({
  isOpen,
  onClose,
  onConfirmDelete,
  isDeleting,
  businessName,
}) {
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setErrorMessage("");
    try {
      await onConfirmDelete();
    } catch (err) {
      setErrorMessage(err.message || "Failed to delete website. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100 relative"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-website-title"
      >
        {/* TOP ACCENT LINE */}
        <div className="h-1.5 w-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500" />

        <div className="p-5 sm:p-7 space-y-5">
          {/* HEADER ROW */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 shadow-sm">
                <Trash2 size={22} className="animate-pulse" />
              </div>
              <div>
                <h3 id="delete-website-title" className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Delete Website?
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {businessName ? `for ${businessName}` : "Permanent deletion confirmation"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition disabled:opacity-40"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>
          </div>

          {/* STRONG PERMANENT WARNING BANNER */}
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-200 text-xs space-y-2 leading-relaxed">
            <div className="flex items-center gap-2 font-bold text-rose-300">
              <AlertTriangle size={15} className="shrink-0 text-rose-400" />
              <span>Permanent &amp; Irreversible Action</span>
            </div>
            <p>
              This will <strong>permanently delete this website</strong>, its configuration, catalog items, and all uploaded website images. This action cannot be undone.
            </p>
          </div>

          {/* WHAT WILL BE DELETED */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              What will be removed:
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span>Website builder configuration, theme, section content, and settings</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span>All uploaded website images &amp; gallery photos from Cloudflare R2</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span>All website products and services catalog items</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span>Public live website URL will immediately stop serving and return 404</span>
              </li>
            </ul>
          </div>

          {/* BUSINESS PRESERVATION NOTICE */}
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-2.5 text-[11px] text-slate-300">
            <ShieldAlert size={15} className="text-emerald-400 mt-0.5 shrink-0" />
            <span>
              <strong>Your business profile is safe:</strong> Your core BrandSync business account, billing details, brand posts, and other modules remain completely untouched.
            </span>
          </div>

          {/* ERROR MESSAGE DISPLAY IF ANY */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-900/50 border border-rose-500/50 text-rose-200 text-xs flex items-center gap-2">
              <AlertTriangle size={14} className="shrink-0 text-rose-300" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition disabled:opacity-50 border border-slate-700/60"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleConfirm}
              disabled={isDeleting}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition shadow-lg shadow-rose-900/40 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDeleting ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Deleting Website &amp; Assets...</span>
                </>
              ) : (
                <>
                  <Trash2 size={14} />
                  <span>Yes, Permanently Delete Website</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
