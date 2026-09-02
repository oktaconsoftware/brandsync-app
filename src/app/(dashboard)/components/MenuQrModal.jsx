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
  Sparkles,
  Utensils,
  Printer,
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
  const [downloadingStandee, setDownloadingStandee] = useState(false);
  const standeeRef = useRef(null);

  if (!isOpen) return null;

  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://brandsync.oktacon.com";

  const publicUrl = `${origin}/menu/${slug || "demo"}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    toast.success("Public Menu Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadQrPng = () => {
    try {
      const svgElement = document.getElementById("menu-qr-svg");
      if (!svgElement) return;

      const svgData = new XMLSerializer().serializeToString(svgElement);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        canvas.width = 1000;
        canvas.height = 1000;
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, 1000, 1000);
        ctx.drawImage(img, 100, 100, 800, 800);

        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        const cleanName = (businessName || "Menu").replace(/\s+/g, "-");
        downloadLink.download = `${cleanName}-Menu-QR.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
        toast.success("QR Code downloaded as PNG!");
      };

      img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
    } catch (err) {
      console.error("QR download error:", err);
      toast.error("Failed to download QR code image");
    }
  };

  const handleDownloadStandee = async () => {
    try {
      const element = standeeRef.current;
      if (!element) return;

      setDownloadingStandee(true);
      const toastId = toast.loading("Generating Table Standee PDF...");

      const { jsPDF } = await import("jspdf");
      const htmlToImage = await import("html-to-image");

      const imgData = await htmlToImage.toPng(element, {
        backgroundColor: "#ffffff",
        pixelRatio: 3,
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [148, 210], // A5 Table Standee Format
        compress: true,
      });

      pdf.addImage(imgData, "PNG", 0, 0, 148, 210, undefined, "FAST");
      const cleanName = (businessName || "Menu").replace(/\s+/g, "-");
      pdf.save(`${cleanName}-Table-Standee.pdf`);
      toast.success("Printable Table Standee downloaded!", { id: toastId });
    } catch (err) {
      console.error("Standee download error:", err);
      toast.error("Failed to generate standee");
    } finally {
      setDownloadingStandee(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-[99999] overflow-y-auto pb-20 sm:pb-6">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <QrCode size={18} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Digital Menu Table Standee
              </h3>
              <p className="text-xs text-slate-500">
                Printable A5 Table Display &amp; QR Scanner
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          {/* REALISTIC ACRYLIC TABLE STANDEE PREVIEW */}
          <div className="relative mx-auto max-w-[270px] w-full flex flex-col items-center">
            {/* STANDEE CARD CONTAINER */}
            <div
              ref={standeeRef}
              className="w-full bg-white border-[5px] border-slate-900 rounded-t-2xl p-5 shadow-2xl flex flex-col items-center text-center relative overflow-hidden select-none"
            >
              {/* ACRYLIC GLASS REFLECTION */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none z-10" />

              {/* TOP BRANDING */}
              <div className="space-y-1 mb-3">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={businessName}
                    className="h-10 w-auto object-contain mx-auto mb-1"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center mx-auto mb-1 font-bold text-sm">
                    <Utensils size={20} />
                  </div>
                )}
                <h4 className="text-sm font-black text-slate-900 tracking-tight uppercase leading-tight">
                  {businessName || "Our Restaurant"}
                </h4>
                <p className="text-[9px] font-bold text-blue-600 uppercase tracking-widest">
                  Digital Food &amp; Beverage Menu
                </p>
              </div>

              {/* QR CODE DISPLAY */}
              <div className="bg-slate-50 p-3 rounded-xl border-2 border-slate-200 shadow-xs flex flex-col items-center space-y-2 mb-3">
                <QRCodeSVG
                  id="menu-qr-svg"
                  value={publicUrl}
                  size={150}
                  level="H"
                  includeMargin={false}
                />
                <div className="bg-slate-900 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-400" /> SCAN ME
                </div>
              </div>

              {/* BOTTOM SCAN INSTRUCTIONS */}
              <div className="text-center space-y-0.5">
                <p className="text-xs font-bold text-slate-900">
                  Point phone camera to scan
                </p>
                <p className="text-[9px] text-slate-500 font-medium">
                  Instant live menu • No app required
                </p>
              </div>
            </div>

            {/* REALISTIC ACRYLIC / WOODEN TABLE STANDEE BASE */}
            <div className="w-[108%] h-5 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 rounded-b-xl shadow-xl border-t-2 border-slate-500 relative flex items-center justify-center">
              <div className="w-1/3 h-1 bg-slate-400/40 rounded-full" />
            </div>
          </div>

          {/* PUBLIC MENU LINK BOX */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Public Menu Web Link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-mono focus:outline-none select-all truncate"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition shrink-0"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition shrink-0"
                title="Open Live Menu Page"
              >
                <ExternalLink size={14} /> Open
              </a>
            </div>
          </div>

          {/* DOWNLOAD ACTION BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadQrPng}
              className="w-full py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Download size={15} /> Download QR PNG
            </button>

            <button
              type="button"
              onClick={handleDownloadStandee}
              disabled={downloadingStandee}
              className="w-full py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              {downloadingStandee ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Printer size={15} />
              )}
              Table Standee PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
