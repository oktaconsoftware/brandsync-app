"use client";

import { useState } from "react";
import { Copy, Check, Megaphone } from "lucide-react";
import toast from "react-hot-toast";

export default function CopyLinkBox({ marketingCode }) {
  const [copied, setCopied] = useState(false);

  // Generate the unique signup link using the user's ID as the marketing code
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  const referralLink = `${baseUrl}/auth?ref=${marketingCode}&mode=signup`;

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
    <div className="bg-white border border-blue-100 rounded-2xl shadow-sm p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Megaphone size={120} />
      </div>
      
      <div className="relative z-10">
        <h3 className="font-bold text-slate-900 mb-1 text-lg">Your Unique Signup Link</h3>
        <p className="text-sm text-slate-500 mb-4">
          Share this link with clients. Anyone who signs up through this link will be tracked to your account.
        </p>
        
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm font-mono text-slate-600 truncate select-all">
            {referralLink}
          </div>
          <button 
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shrink-0"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>
    </div>
  );
}