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
      toast.error("Failed to generate standee", { id: toastId });
    } finally {
      setDownloadingStandee(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-[99999] overflow-y-auto pb-20 sm:pb-6">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[90vh] my-auto">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <QrCode size={18} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Digital Menu QR Code
              </h3>
              <p className="text-xs text-slate-500">
                Scan to view menu on any smartphone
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
          {/* QR CODE CARD DISPLAY */}
          <div className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-5 text-center">
            <div className="bg-white p-4 rounded-xl shadow-md border border-slate-200 mb-3">
              <QRCodeSVG
                id="menu-qr-svg"
                value={publicUrl}
                size={180}
                level="H"
                includeMargin={false}
              />
            </div>
            <p className="text-xs font-semibold text-slate-800 flex items-center gap-1">
              <Sparkles size={13} className="text-amber-500" />
              Scan QR to view menu instantly
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Works on iPhone, Android camera, or any browser scanner.
            </p>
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

        {/* HIDDEN OFFSCREEN STANDEE ELEMENT FOR PRINT / PDF CAPTURE */}
        <div className="absolute top-[-9999px] left-[-9999px] pointer-events-none">
          <div
            ref={standeeRef}
            className="w-[148mm] h-[210mm] bg-white p-8 flex flex-col justify-between items-center text-center font-sans border-8 border-slate-900 select-none relative overflow-hidden"
          >
            {/* Top Branding */}
            <div className="space-y-2">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={businessName}
                  className="h-16 w-auto object-contain mx-auto mb-2"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto mb-2">
                  <Utensils size={28} />
                </div>
              )}
              <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
                {businessName || "Our Restaurant"}
              </h2>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Digital Food &amp; Beverage Menu
              </p>
            </div>

            {/* QR Code Frame */}
            <div className="bg-slate-50 p-6 rounded-2xl border-2 border-slate-200 shadow-md flex flex-col items-center space-y-3">
              <QRCodeSVG value={publicUrl} size={220} level="H" />
              <div className="bg-slate-900 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={12} className="text-amber-400" /> Scan to view menu
              </div>
            </div>

            {/* Bottom Instructions */}
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-700">
                1. Open Camera &rarr; 2. Point at QR &rarr; 3. Tap Link
              </p>
              <p className="text-[10px] text-slate-400">
                Powered by BrandSync AI Digital Menu Platform
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
