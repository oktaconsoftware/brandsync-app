"use client";

import { useState } from "react";
import { Copy, Check, Megaphone } from "lucide-react";
import toast from "react-hot-toast";

export default function CopyLinkBox({ marketingCode, marketerName }) {
  const [copied, setCopied] = useState(false);

  // Generate the unique signup link using the user's ID as the marketing code and name for tracking
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  const nameQuery = marketerName ? `&name=${encodeURIComponent(marketerName)}` : "";
  const referralLink = `${baseUrl}/auth?ref=${marketingCode}${nameQuery}&mode=signup`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast.success("Marketing link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy link.");
    }
  };

  return (
    <div className="bg-white border border-blue-50/80 rounded-3xl shadow-sm p-5 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Megaphone size={120} />
      </div>
      
      <div className="relative z-10">
        <h3 className="font-semibold text-slate-900 mb-1 text-base sm:text-lg">Your Unique Signup Link</h3>
        <p className="text-xs sm:text-sm text-slate-500 mb-4 font-normal">
          Share this link with clients. Anyone who signs up through this link will be tracked to your account.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 text-xs font-mono text-slate-600 truncate select-all leading-tight">
            {referralLink}
          </div>
          <button 
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white px-5 py-3 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>
    </div>
  );
}