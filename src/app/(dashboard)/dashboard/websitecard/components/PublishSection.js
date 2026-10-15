"use client";

import { Capacitor, registerPlugin } from "@capacitor/core";
import toast from "react-hot-toast";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";

export default function PublishSection({
  business,
  status,
  publicUrl,
  saving,
  publishing,
  deleting,
  autoSaveStatus,
  isSetupMode = false,
  onSave,
  onPublish,
  onDeleteClick,
  onCopyUrl,
}) {
  const isPublished = status === "published";

  const handleOpenWebsite = async (e) => {
    // When running in a standard web browser (desktop or mobile browser),
    // preserve default link behavior (opens target="_blank" in a new tab).
    if (!Capacitor.isNativePlatform()) {
      return;
    }

    // On native platforms (e.g. Android app WebView), prevent standard anchor navigation
    // to strictly avoid opening or navigating the website inside the app's WebView.
    e.preventDefault();

    if (!publicUrl) {
      toast.error("Website URL is not available yet.");
      return;
    }

    try {
      // 1. Check if Capacitor Browser plugin is installed and available
      if (Capacitor.isPluginAvailable("Browser")) {
        const Browser = registerPlugin("Browser");
        await Browser.open({ url: publicUrl, windowName: "_system" });
        return;
      }

      // 2. Check if Capacitor App plugin is installed and available
      if (Capacitor.isPluginAvailable("App")) {
        const App = registerPlugin("App");
        await App.openUrl({ url: publicUrl });
        return;
      }

      // 3. Fallback when native external browser plugin is not installed:
      // Prevent in-app WebView hijack, copy the public URL, and notify the user.
      if (onCopyUrl) {
        onCopyUrl();
      } else if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(publicUrl);
        toast.success("Website URL copied successfully! 📋");
      }

      toast.error(
        "External browser plugin (@capacitor/browser) is not installed. URL copied to clipboard.",
        { duration: 4000 }
      );
    } catch (err) {
      console.error("Failed to launch external browser:", err);
      if (onCopyUrl) {
        onCopyUrl();
      }
      toast.error("Could not launch external browser. URL copied to clipboard.");
    }
  };

  if (isSetupMode) {
    return (
      <div className="w-full text-center pt-6 pb-2 sm:pt-8 sm:pb-3 space-y-2 select-none">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
          Create your digital website in Just 5 minutes..!
        </h1>
        <p className="text-sm sm:text-base text-slate-500 font-medium">
          Please select your theme from below
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800/90 shadow-sm transition-all w-full">
      {/* 1. TOP HEADER AREA - REFINED SAAS CARD HEADER */}
      <div className="p-3.5 sm:p-4.5 lg:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
        <div className="space-y-1.5 min-w-0 flex-1">
          {/* BADGES ROW */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-800/90 text-slate-300 text-[10px] font-medium tracking-wide border border-slate-700/60">
              <Globe size={11} className="text-slate-400 shrink-0" />
              <span>Website Builder</span>
            </span>

            {isSetupMode ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-medium tracking-wide border bg-blue-500/10 text-blue-400 border-blue-500/20">
                <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-blue-400 animate-pulse" />
                <span>Step 1: Choose Theme</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] font-medium tracking-wide border ${isPublished
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${isPublished ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                    }`}
                />
                <span>{isPublished ? "Live Published" : "Draft Mode"}</span>
              </span>
            )}

            {/* AUTO SAVE STATUS INDICATOR */}
            {!isSetupMode && autoSaveStatus === "saving" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-300 text-[10px] font-medium tracking-wide border border-blue-500/20">
                <Loader2 size={11} className="animate-spin shrink-0 text-blue-400" />
                <span>Saving...</span>
              </span>
            )}
            {!isSetupMode && autoSaveStatus === "saved" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-800/60 text-slate-300 text-[10px] font-medium tracking-wide border border-slate-700/50">
                <Check size={11} className="text-emerald-400 shrink-0" />
                <span>Saved</span>
              </span>
            )}
            {!isSetupMode && autoSaveStatus === "error" && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-rose-500/10 text-rose-300 text-[10px] font-medium tracking-wide border border-rose-500/20">
                <AlertTriangle size={11} className="text-rose-400 shrink-0" />
                <span>Failed to save</span>
              </span>
            )}
          </div>

          {/* HEADING & DESCRIPTION */}
          <div>
            <h1 className="text-base sm:text-lg lg:text-xl font-semibold text-slate-100 tracking-tight leading-snug break-words">
              {business?.businessName || "Your Website"}
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed max-w-2xl mt-0.5 break-words">
              {isSetupMode
                ? "Choose a theme below to start building your website. The live preview and customization options will unlock in the next step."
                : "Configure your website sections on the left and preview real-time updates on the right. Changes save automatically."}
            </p>
          </div>
        </div>

        {/* HEADER ACTION BUTTONS */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 pt-0.5 lg:pt-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onSave(status)}
            disabled={isSetupMode || saving || publishing || deleting}
            title={isSetupMode ? "Complete theme selection first" : ""}
            className="flex-1 sm:flex-initial px-3.5 py-1.5 sm:py-2 rounded-lg bg-slate-800 hover:bg-slate-700/90 text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 border border-slate-700/70 shadow-xs whitespace-nowrap"
          >
            {saving ? <Loader2 size={13} className="animate-spin shrink-0" /> : <Save size={13} className="shrink-0" />}
            <span>{isPublished ? "Save Changes" : "Save Draft"}</span>
          </button>

          {!isPublished && (
            <button
              type="button"
              onClick={onPublish}
              disabled={isSetupMode || publishing || saving || deleting}
              title={isSetupMode ? "Complete theme selection first" : ""}
              className="flex-1 sm:flex-initial px-4 py-1.5 sm:py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 shadow-xs transition-colors disabled:opacity-50 bg-emerald-600 hover:bg-emerald-500 text-white whitespace-nowrap"
            >
              {publishing ? (
                <Loader2 size={13} className="animate-spin shrink-0" />
              ) : (
                <><Globe size={13} className="shrink-0" /> <span>Publish Website</span></>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onDeleteClick}
            disabled={isSetupMode || deleting || saving || publishing}
            title={isSetupMode ? "No website to delete" : ""}
            className="flex-1 sm:flex-initial px-3.5 py-1.5 sm:py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 shadow-xs transition-colors disabled:opacity-50 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-rose-200 border border-rose-500/25 hover:border-rose-500/40 whitespace-nowrap"
          >
            {deleting ? (
              <Loader2 size={13} className="animate-spin shrink-0" />
            ) : (
              <><Trash2 size={13} className="shrink-0" /> <span>Delete Website</span></>
            )}
          </button>
        </div>
      </div>

      {/* SUBTLE DIVIDER */}
      <div className="border-t border-slate-800/70" />

      {/* 2. PUBLISHED STATUS / DRAFT STATUS AREA */}
      {isPublished ? (
        <div className="p-3.5 sm:p-4.5 bg-slate-950/40 space-y-2.5 rounded-b-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-start sm:items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <CheckCircle2 size={15} className="text-emerald-400" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-medium text-slate-100 break-words leading-tight">
                  Website Published Successfully! 🎉
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 break-words">
                  Your website is live and publicly accessible.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-medium tracking-wide border border-emerald-500/20 whitespace-nowrap self-start sm:self-center shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Status: Published</span>
            </span>
          </div>

          {/* COMPACT URL ACTION CONTAINER */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 sm:p-2">
            <div className="flex items-center gap-2 min-w-0 flex-1 px-2.5 py-1">
              <Globe size={13} className="text-emerald-400 shrink-0" />
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="w-full bg-transparent text-xs font-mono text-emerald-300 outline-none select-all truncate selection:bg-emerald-500/20"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onCopyUrl}
                className="flex-1 sm:flex-initial px-3 py-1.5 bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-xs whitespace-nowrap"
              >
                <Copy size={12} className="shrink-0" /> <span>Copy URL</span>
              </button>
              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleOpenWebsite}
                className="flex-1 sm:flex-initial px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition-colors border border-slate-700/70 hover:border-slate-600 shadow-xs whitespace-nowrap"
              >
                <ExternalLink size={12} className="shrink-0" /> <span>Open Website</span>
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3.5 sm:p-4.5 bg-slate-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-b-2xl">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5 sm:mt-0">
              <Globe size={14} />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-amber-300 break-words leading-tight">
                Website Status: Draft Mode
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5 break-words">
                All changes save automatically. Click "Publish Website" to make it live.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onPublish}
            disabled={publishing || saving || deleting}
            className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium shrink-0 transition-colors shadow-xs flex items-center justify-center gap-1.5 whitespace-nowrap disabled:opacity-50"
          >
            {publishing ? (
              <Loader2 size={13} className="animate-spin shrink-0" />
            ) : (
              <><Globe size={13} className="shrink-0" /> <span>Publish Now</span></>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
