"use client";

import React, { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  X,
  Copy,
  Check,
  ExternalLink,
  Download,
  QrCode,
  Utensils,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

export default function MenuQrModal({
  isOpen,
  onClose,
  businessName,
  logoUrl,
  slug,
}) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const standeeRef = useRef(null);

  if (!isOpen) {
    return null;
  }

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://brandsync.oktacon.com";

  const publicUrl = `${origin}/menu/${slug || "demo"}`;

  const cleanFileName =
    String(businessName || "Digital-Menu")
      .trim()
      .replace(/[^a-zA-Z0-9-_]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "Digital-Menu";

  /* =====================================================
     COPY MENU LINK
  ===================================================== */
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      toast.success("Menu link copied!");

      window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (error) {
      console.error("Copy link error:", error);
      toast.error("Could not copy menu link.");
    }
  };

  /* =====================================================
     DOWNLOAD FULL FLAT STANDEE PNG
  ===================================================== */
  const handleDownloadStandee = async () => {
    if (downloading) return;

    const element = standeeRef.current;
    if (!element) {
      toast.error("Printable standee is not available.");
      return;
    }

    try {
      setDownloading(true);
      const toastId = toast.loading("Preparing printable standee...");
      const { toPng } = await import("html-to-image");

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      await new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      });

      const width = element.scrollWidth;
      const height = element.scrollHeight;

      const pngDataUrl = await toPng(element, {
        width,
        height,
        pixelRatio: 4,
        backgroundColor: "#FFFFFF",
        cacheBust: true,
        skipFonts: false,
        style: {
          margin: "0",
          transform: "none",
        },
      });

      const downloadLink = document.createElement("a");
      downloadLink.download = `${cleanFileName}-Table-Standee.png`;
      downloadLink.href = pngDataUrl;

      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      toast.success("Printable standee downloaded!", { id: toastId });
    } catch (error) {
      console.error("Standee download error:", error);
      toast.error("Failed to create printable standee.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="
        fixed inset-0 z-[99999] flex items-center justify-center
        overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-4
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* =================================================
          MODAL
      ================================================= */}
      <div className="my-auto flex max-h-[94vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        
        {/* =================================================
            HEADER
        ================================================= */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <QrCode size={18} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-slate-950 sm:text-base">
                QR Standee
              </h3>
              <p className="mt-0.5 truncate text-[10px] text-slate-500 sm:text-xs">
                Printable digital menu QR display
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
          >
            <X size={18} />
          </button>
        </div>

        {/* =================================================
            CONTENT
        ================================================= */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          
          {/* =================================================
              PRINTABLE FLAT STANDEE PREVIEW
          ================================================= */}
          <div className="flex justify-center bg-slate-100/50 p-4 rounded-xl border border-slate-100 mb-5">
            <div
              ref={standeeRef}
              className="relative flex w-[280px] max-w-full flex-col items-center overflow-hidden border border-slate-200 bg-white text-center select-none shadow-sm"
              style={{ aspectRatio: "148 / 210" }}
            >
              {/* INNER BORDER */}
              <div className="pointer-events-none absolute inset-2 z-20 border border-slate-200" />

              {/* CONTENT WRAPPER */}
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-4 py-6">
                
                {/* --- 1. TOP: LOGO & NAME --- */}
                <div className="flex w-full flex-col items-center gap-2">
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt=""
                      aria-hidden="true"
                      crossOrigin="anonymous"
                      className="h-12 w-auto max-w-[160px] object-contain"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white">
                      <Utensils size={22} />
                    </div>
                  )}

                  {businessName && (
                    <h2 className="line-clamp-2 max-w-[90%] break-words text-center text-lg font-black leading-tight tracking-tight text-slate-950">
                      {businessName}
                    </h2>
                  )}
                </div>

                {/* --- 2. MIDDLE: QR CODE --- */}
                <div className="relative mt-2 flex w-full flex-col items-center justify-center">
                  <div className="shrink-0 rounded-2xl border-2 border-slate-100 bg-white p-2.5 shadow-sm">
                    <QRCodeSVG
                      id="menu-qr-svg"
                      value={publicUrl}
                      size={150} // Reduced from 205 to prevent overflow
                      level="H"
                      includeMargin={false}
                      bgColor="#FFFFFF"
                      fgColor="#111827"
                    />
                  </div>
                  
                  {/* Overlapping Scan Badge */}
                  <div className="absolute -bottom-3 rounded-full border-2 border-white bg-slate-950 px-5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-sm">
                    Scan Menu
                  </div>
                </div>

                {/* --- 3. BOTTOM: INSTRUCTIONS --- */}
                <div className="mt-4 flex flex-col items-center gap-3">
                  <div className="text-center">
                    <p className="text-xs font-bold leading-tight text-slate-900">
                      Scan with your phone camera
                    </p>
                    <p className="mt-0.5 text-[9px] leading-relaxed text-slate-500">
                      Open the live digital menu instantly.
                    </p>
                  </div>
                  
                  {/* Bottom Accent */}
                  <div className="h-1 w-12 shrink-0 rounded-full bg-slate-900" />
                </div>

              </div>
            </div>
          </div>

          {/* =================================================
              PUBLIC MENU LINK
          ================================================= */}
          <div>
            <label
              htmlFor="public-menu-url"
              className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
            >
              Public Menu Link
            </label>
            <div className="flex min-w-0 gap-2">
              <input
                id="public-menu-url"
                type="text"
                readOnly
                value={publicUrl}
                onFocus={(event) => event.target.select()}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-[10px] font-mono text-slate-700 outline-none"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 text-[11px] font-bold text-blue-700 transition hover:bg-blue-100"
              >
                {copied ? (
                  <>
                    <Check size={14} /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* =================================================
              ACTION BUTTONS
          ================================================= */}
          <a
            href={publicUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <ExternalLink size={15} />
            Open Live Menu
          </a>

          <button
            type="button"
            onClick={handleDownloadStandee}
            disabled={downloading}
            className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {downloading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Creating Standee...
              </>
            ) : (
              <>
                <Download size={16} />
                Download Standee
              </>
            )}
          </button>

          {/* =================================================
              INFO
          ================================================= */}
          <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-[10px] leading-relaxed text-blue-900">
            <strong>Printable PNG:</strong> The downloaded file contains only the flat
            standee artwork with your logo, business name, QR code, and scan instruction.
          </div>
        </div>
      </div>
    </div>
  );
}