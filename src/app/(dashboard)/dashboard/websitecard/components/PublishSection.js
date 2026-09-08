import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Loader2,
  Save,
} from "lucide-react";

export default function PublishSection({
  business,
  status,
  publicUrl,
  saving,
  publishing,
  autoSaveStatus,
  onSave,
  onPublishToggle,
  onCopyUrl,
}) {
  const isPublished = status === "published";

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl sm:rounded-3xl border border-slate-800/80 shadow-md overflow-hidden transition-all">
      {/* 1. TOP HEADER AREA - COMPACT & SOFT */}
      <div className="p-4 sm:p-5 lg:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          {/* BADGES ROW */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1.5 border border-slate-700/60">
              <Globe size={11} className="text-slate-400" /> Website Builder
            </span>

            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider border ${
                isPublished
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-300 border-amber-500/30"
              }`}
            >
              {isPublished ? "● Live Published" : "○ Draft Mode"}
            </span>

            {/* AUTO SAVE STATUS INDICATOR */}
            {autoSaveStatus === "saving" && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1.5 animate-pulse border border-blue-500/30">
                <Loader2 size={11} className="animate-spin" /> Saving...
              </span>
            )}
            {autoSaveStatus === "saved" && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1 border border-emerald-500/30">
                <Check size={11} /> Saved
              </span>
            )}
            {autoSaveStatus === "error" && (
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 text-[10px] font-medium uppercase tracking-wider flex items-center gap-1 border border-rose-500/30">
                <AlertTriangle size={11} /> Failed to save
              </span>
            )}
          </div>

          {/* HEADING & DESCRIPTION */}
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-100 tracking-tight">
              {business?.businessName || "Your Website"}
            </h1>
            <p className="text-xs text-slate-400 max-w-2xl mt-0.5 leading-relaxed">
              Configure your website sections on the left and preview real-time updates on the right. Changes save automatically.
            </p>
          </div>
        </div>

        {/* HEADER ACTION BUTTONS */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 pt-1 lg:pt-0">
          <button
            onClick={() => onSave(status)}
            disabled={saving}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs flex items-center justify-center gap-1.5 transition disabled:opacity-50 border border-slate-700/60 shadow-sm"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save Draft
          </button>
          <button
            onClick={onPublishToggle}
            disabled={publishing}
            className={`w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition disabled:opacity-50 ${
              isPublished
                ? "bg-amber-500 hover:bg-amber-400 text-slate-950"
                : "bg-emerald-600 hover:bg-emerald-500 text-white"
            }`}
          >
            {publishing ? (
              <Loader2 size={14} className="animate-spin" />
            ) : isPublished ? (
              <>Unpublish Website</>
            ) : (
              <><Globe size={14} /> Publish Website</>
            )}
          </button>
        </div>
      </div>

      {/* SUBTLE DIVIDER */}
      <div className="border-t border-slate-800/80" />

      {/* 2. PUBLISHED STATUS / DRAFT STATUS AREA */}
      {isPublished ? (
        <div className="p-4 sm:p-5 bg-slate-950/40 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <CheckCircle2 size={16} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-100">Website Published Successfully! 🎉</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Your website is live and publicly accessible.</p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-300 font-medium text-[10px] uppercase tracking-wider rounded-full self-start sm:self-center border border-emerald-500/25">
              Status: Published
            </span>
          </div>

          {/* COMPACT URL ACTION CONTAINER */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-slate-950/80 border border-slate-800/90 rounded-xl p-2">
            <div className="flex items-center gap-2 min-w-0 flex-1 px-2 py-0.5">
              <Globe size={14} className="text-emerald-400 shrink-0 hidden sm:block" />
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="w-full bg-transparent text-xs font-mono text-emerald-300 outline-none select-all truncate"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onCopyUrl}
                className="flex-1 sm:flex-initial px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition shadow-sm"
              >
                <Copy size={12} /> Copy URL
              </button>
              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg flex items-center justify-center gap-1.5 transition border border-slate-700/60"
              >
                <ExternalLink size={12} /> Open Website
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 bg-slate-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Globe size={16} />
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-300">Website Status: Draft Mode</p>
              <p className="text-[11px] text-slate-400 mt-0.5">All changes save automatically. Click "Publish Website" to make it live.</p>
            </div>
          </div>
          <button
            onClick={onPublishToggle}
            disabled={publishing}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium shrink-0 transition shadow-sm flex items-center justify-center gap-1.5"
          >
            {publishing ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <><Globe size={13} /> Publish Now</>
            )}
          </button>
        </div>
      )}
    </div>
  );
}


