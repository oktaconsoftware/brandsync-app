"use client";

import React from "react";
import { AlertCircle, ArrowUpRight } from "lucide-react";

/**
 * Clean, editor-only configuration banner shown when a business has not yet configured
 * their Google Review link in the QR Panel.
 */
export default function ReviewCtaEditorNotice({ className = "" }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-500 text-xs font-medium text-center ${className}`}
    >
      <AlertCircle size={14} className="shrink-0 text-amber-500" />
      <span>Configure Google Review destination in QR Panel to activate live button.</span>
      <a
        href="/dashboard/reviews/qr-manager"
        target="_blank"
        rel="noopener noreferrer"
        className="underline font-semibold hover:opacity-80 inline-flex items-center gap-0.5 text-amber-500"
      >
        Open QR Panel <ArrowUpRight size={12} />
      </a>
    </div>
  );
}
