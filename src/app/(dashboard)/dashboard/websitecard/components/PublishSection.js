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
  return (
    <div className="space-y-6">
      {/* TOP DASHBOARD BANNER */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 text-blue-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
              <Globe size={12} /> Website Builder
            </span>
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                status === "published"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-amber-500/20 text-amber-400"
              }`}
            >
              {status === "published" ? "● Live Published" : "○ Draft Mode"}
            </span>

            {/* AUTO SAVE STATUS INDICATOR */}
            {autoSaveStatus === "saving" && (
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                <Loader2 size={11} className="animate-spin" /> Saving...
              </span>
            )}
            {autoSaveStatus === "saved" && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                <Check size={11} /> Saved
              </span>
            )}
            {autoSaveStatus === "error" && (
              <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                <AlertTriangle size={11} /> Failed to save
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            {business?.businessName || "Your Website"}
          </h1>
          <p className="text-xs text-slate-300 max-w-xl">
            Configure your professional website sections on the left and see real-time updates in the live preview on the right. Changes save automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 z-10">
          <button
            onClick={() => onSave(status)}
            disabled={saving}
            className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-black text-xs flex items-center gap-2 transition disabled:opacity-50 border border-white/10"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            Save Draft
          </button>
          <button
            onClick={onPublishToggle}
            disabled={publishing}
            className={`px-6 py-3 rounded-2xl text-xs font-black flex items-center gap-2 shadow-lg transition disabled:opacity-50 ${
              status === "published"
                ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                : "bg-emerald-500 text-white hover:bg-emerald-600"
            }`}
          >
            {publishing ? (
              <Loader2 size={15} className="animate-spin" />
            ) : status === "published" ? (
              <>Unpublish Website</>
            ) : (
              <><Globe size={15} /> Publish Website</>
            )}
          </button>
        </div>
      </div>

      {/* PUBLISHED SUCCESS STATE & PUBLIC URL CARD */}
      {status === "published" ? (
        <div className="bg-gradient-to-r from-emerald-900/90 via-teal-900 to-slate-900 border border-emerald-500/40 rounded-3xl p-6 text-white shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
                <CheckCircle2 size={20} className="text-emerald-400" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">Website Published Successfully! 🎉</h3>
                <p className="text-xs text-emerald-200">Your website is live and publicly accessible to visitors.</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-emerald-400 text-slate-950 font-black text-[10px] uppercase tracking-wider rounded-full self-start sm:self-center">
              Status: Published
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 bg-black/40 border border-white/10 rounded-2xl p-3">
            <Globe size={16} className="text-emerald-400 shrink-0 ml-1 hidden sm:block" />
            <input
              type="text"
              readOnly
              value={publicUrl}
              className="w-full bg-transparent text-xs font-mono text-emerald-300 outline-none select-all"
            />
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={onCopyUrl}
                className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition"
              >
                <Copy size={13} /> Copy URL
              </button>
              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition border border-white/10"
              >
                <ExternalLink size={13} /> Open Website
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-500/30 rounded-3xl p-5 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Globe size={18} />
            </div>
            <div>
              <p className="text-xs font-black text-amber-300">Website Status: Draft Mode</p>
              <p className="text-[11px] text-slate-400">All changes save automatically. Click "Publish Website" to make it live for visitors.</p>
            </div>
          </div>
          <button
            onClick={onPublishToggle}
            disabled={publishing}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black shrink-0 transition"
          >
            Publish Now
          </button>
        </div>
      )}
    </div>
  );
}
