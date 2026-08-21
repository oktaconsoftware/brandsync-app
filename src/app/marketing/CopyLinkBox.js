"use client";

import { useState, useEffect } from "react";
import { Copy, Check, Megaphone } from "lucide-react";
import toast from "react-hot-toast";

export default function CopyLinkBox({ marketingCode, marketerName }) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const nameQuery = marketerName ? `&name=${encodeURIComponent(marketerName)}` : "";
  const path = `/auth?ref=${marketingCode || ""}${nameQuery}&mode=signup`;
  const referralLink = origin ? `${origin}${path}` : path;

  const handleCopy = async () => {
    try {
      const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${path}` : referralLink;
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      toast.success("Referral link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy link.");
    }
  };

  return (
    <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm p-5 sm:p-6 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:border-slate-300">
      <div className="absolute right-0 top-0 opacity-[0.03] translate-x-4 -translate-y-4 pointer-events-none">
        <Megaphone size={140} />
      </div>

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <h3 className="font-semibold text-slate-900 text-base sm:text-lg">Your Unique Signup Link</h3>
          <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
            Share this link with clients. Any signups tracked via this link are credited to your account and sub-teams automatically.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
          <div className="flex-1 md:w-64 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-mono text-slate-600 truncate select-all leading-tight flex items-center">
            {referralLink}
          </div>
          <button
            onClick={handleCopy}
            className="h-11 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 active:scale-95 transition-all shrink-0 cursor-pointer shadow-sm shadow-blue-500/10 border border-blue-600"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>
    </div>
  );
}