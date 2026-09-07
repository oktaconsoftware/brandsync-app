"use client";

import { useEffect, useState } from "react";
import { Copy, Check, Megaphone } from "lucide-react";
import toast from "react-hot-toast";

export default function CopyLinkBox({
  marketingCode,
  marketerName,
}) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const cleanMarketingCode =
    typeof marketingCode === "string"
      ? marketingCode.trim()
      : "";

  const cleanMarketerName =
    typeof marketerName === "string"
      ? marketerName.trim()
      : "";

  const params = new URLSearchParams();

  if (cleanMarketingCode) {
    params.set("ref", cleanMarketingCode);
  }

  if (cleanMarketerName) {
    params.set("name", cleanMarketerName);
  }

  params.set("mode", "signup");

  const path = `/auth?${params.toString()}`;

  const referralLink = origin
    ? `${origin}${path}`
    : path;

  const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let success = false;

    try {
      success = document.execCommand("copy");
    } catch (error) {
      console.error("COPY_FALLBACK_ERROR:", error);
    }

    document.body.removeChild(textarea);

    return success;
  };

  const handleCopy = async () => {
    if (!cleanMarketingCode) {
      toast.error("Referral code is not available.");
      return;
    }

    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${path}`
        : referralLink;

    try {
      let success = false;

      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        try {
          await navigator.clipboard.writeText(fullUrl);
          success = true;
        } catch (clipboardError) {
          console.warn(
            "Clipboard API unavailable, using fallback:",
            clipboardError
          );
        }
      }

      if (!success) {
        success = fallbackCopy(fullUrl);
      }

      if (!success) {
        throw new Error("Copy operation failed.");
      }

      setCopied(true);

      toast.success("Referral link copied!");

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("COPY_REFERRAL_LINK_ERROR:", error);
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
          <h3 className="font-semibold text-slate-900 text-base sm:text-lg">
            Your Unique Signup Link
          </h3>

          <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
            Share this link with clients. Signups through this link are
            automatically credited to your account and sub-teams.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
          <div className="flex-1 md:w-80 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs font-mono text-slate-600 truncate select-all leading-tight flex items-center">
            {cleanMarketingCode
              ? referralLink
              : "Referral code is not available"}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!cleanMarketingCode}
            className="h-11 px-5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:hover:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 active:scale-95 transition-all shrink-0 cursor-pointer shadow-sm shadow-blue-500/10 border border-blue-600 disabled:border-slate-300"
          >
            {copied ? (
              <Check size={14} />
            ) : (
              <Copy size={14} />
            )}

            {copied ? "Copied!" : "Copy Link"}
          </button>
        </div>
      </div>
    </div>
  );
}