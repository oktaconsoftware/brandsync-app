"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Link, CheckCircle, ArrowRight, Loader2, Globe } from "lucide-react";
import toast from "react-hot-toast";

export default function VerifyBusinessBox() {
  const [url, setUrl] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleVerify = async () => {
    if (!url.includes("google.com")) {
      toast.error("Please enter a valid Google Review link");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/business/link-google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ googleReviewUrl: url }),
      });

      if (res.ok) {
        setIsSuccess(true);
        toast.success("Identity Verified!");
        
        // Wait 2 seconds so the user sees the success UI, then refresh
        setTimeout(() => {
          router.refresh();
        }, 2000);
      } else {
        throw new Error();
      }
    } catch (err) {
      toast.error("Verification failed. Check your link.");
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-emerald-50 border-2 border-emerald-200 p-10 rounded-[2.5rem] text-center animate-in zoom-in-95 duration-500">
        <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-200">
          <CheckCircle size={32} />
        </div>
        <h2 className="text-2xl font-[700] text-emerald-900 tracking-tighter">System Live!</h2>
        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em] mt-2">
          Switching from Internal to Google Mode...
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-white border border-slate-200 p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 mb-10">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
        <Globe size={150} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
        <div className="bg-[#3957BB]/5 text-[#3957BB] p-4 rounded-3xl mb-6">
          <Link size={28} />
        </div>
        
        <h3 className="text-2xl md:text-3xl font-[700] text-slate-900 tracking-tighter leading-tight mb-3">
          Finalize your <span className="text-[#3957BB]">Google Integration</span>
        </h3>
        <p className="text-slate-500 text-sm font-medium mb-8">
          Your NFC cards are currently in <b className="text-slate-800">Internal Mode</b>. 
          Paste your live Google Review link below to unlock direct Google redirects.
        </p>

        <div className="w-full flex flex-col md:flex-row gap-3">
          <input 
            type="url" 
            placeholder="https://search.google.com/local/writereview?placeid=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-sm font-semibold outline-none focus:border-[#3957BB] focus:bg-white transition-all shadow-inner"
          />
          <button 
            onClick={handleVerify}
            disabled={loading || !url}
            className="bg-[#3957BB] text-white px-10 py-4 rounded-2xl text-[11px] font-[700] uppercase tracking-[0.2em] shadow-xl shadow-blue-900/20 hover:bg-slate-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <>Verify & Go Live <ArrowRight size={16} /></>}
          </button>
        </div>
        
        <p className="mt-6 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
          No hidden fees • Instant sync across all physical tags
        </p>
      </div>
    </div>
  );
}