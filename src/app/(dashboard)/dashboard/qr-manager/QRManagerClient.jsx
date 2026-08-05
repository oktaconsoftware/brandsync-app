"use client";

import { useState, useEffect } from "react";
import { QrCode, Download, Link as LinkIcon, CheckCircle2, MapPin, Printer, Sparkles } from "lucide-react";

export default function QRManagerClient({ locations, initialLocationId, businessName }) {
  const [selectedLocId, setSelectedLocId] = useState(initialLocationId || locations[0]?.id);
  const [baseUrl, setBaseUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Get the active location object
  const activeLocation = locations.find(loc => loc.id === selectedLocId) || locations[0];

  // We need to wait for the component to mount on the client to get the window.location.origin
  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const gatewayUrl = `${baseUrl}/review/${activeLocation?.id}`;
  // Using a free API to generate a crisp 500x500 QR Code instantly
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(gatewayUrl)}&margin=10`;

  const copyLink = () => {
    navigator.clipboard.writeText(gatewayUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const downloadQR = async () => {
    setIsDownloading(true);
    try {
      // Fetch the image as a blob to force a direct download instead of opening a new tab
      const response = await fetch(qrImageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      link.download = `${activeLocation?.name.replace(/\s+/g, '_')}_QRCode.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed, opening in new tab", error);
      window.open(qrImageUrl, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  if (!baseUrl) return null; // Wait for hydration

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <QrCode size={14} /> Smart QR System
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">QR Code Manager</h1>
        <p className="text-sm text-slate-500 mt-1">Generate and download QR codes to place in-store.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Controls & Settings */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            
            {/* Location Selector */}
            <div>
              <label className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                <MapPin size={16} className="text-[#3956BC]" /> Select Location
              </label>
              <select 
                value={selectedLocId} 
                onChange={(e) => setSelectedLocId(e.target.value)}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                ))}
              </select>
            </div>

            {/* Gateway Link Details */}
            <div className="pt-4 border-t border-slate-100">
              <label className="text-sm font-bold text-slate-900 mb-2 block">Direct Gateway Link</label>
              <p className="text-xs text-slate-500 mb-3">This is the exact URL your QR code points to.</p>
              
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600">
                  {gatewayUrl}
                </div>
                <button 
                  onClick={copyLink}
                  className="p-2.5 bg-slate-900 text-white rounded-lg hover:bg-[#3956BC] transition-colors shrink-0"
                  title="Copy Link"
                >
                  {copied ? <CheckCircle2 size={16} className="text-emerald-400" /> : <LinkIcon size={16} />}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6">
              <button 
                onClick={downloadQR}
                disabled={isDownloading}
                className="w-full py-4 bg-gradient-to-r from-[#3956BC] to-indigo-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-70"
              >
                {isDownloading ? (
                  "Downloading..."
                ) : (
                  <><Download size={18} /> Download High-Res QR Code</>
                )}
              </button>
              <p className="text-center text-[11px] text-slate-400 mt-3 font-medium">
                Downloads as a crisp 500x500 PNG ready for printing.
              </p>
            </div>
            
          </div>
        </div>

        {/* RIGHT COLUMN: Live Print Preview */}
        <div className="lg:col-span-7">
          <div className="bg-slate-100 p-8 rounded-2xl border border-slate-200 h-full flex flex-col items-center justify-center relative overflow-hidden">
            
            <div className="absolute top-4 left-4 flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
              <Printer size={14} /> Live Print Preview
            </div>

            {/* Simulated Acrylic Table Tent Stand */}
            <div className="mt-6 w-full max-w-[280px] bg-white rounded-t-3xl rounded-b-md shadow-2xl shadow-slate-300/50 relative overflow-hidden border border-slate-100">
              
              {/* Stand Header */}
              <div className="bg-gradient-to-br from-[#3956BC] to-indigo-700 p-6 text-center text-white relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <Sparkles size={24} className="mx-auto mb-2 text-amber-300" />
                <h3 className="font-extrabold text-xl leading-tight">Love your<br/>experience?</h3>
                <p className="text-[10px] text-blue-100 font-medium uppercase tracking-widest mt-2">Leave us a review</p>
              </div>

              {/* QR Code Area */}
              <div className="p-8 bg-white flex flex-col items-center">
                <div className="p-2 border-2 border-dashed border-slate-200 rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={qrImageUrl} 
                    alt="QR Code Preview" 
                    className="w-40 h-40 object-contain rounded-xl"
                  />
                </div>
                
                <p className="text-center font-bold text-slate-900 mt-5">
                  {businessName || "Our Shop"}
                </p>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">
                  {activeLocation?.name}
                </p>
                
                <div className="flex items-center gap-1 mt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                  <span className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">Scan with Camera</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                </div>
              </div>

              {/* Base of the stand */}
              <div className="h-4 bg-slate-200 w-full"></div>
              <div className="h-2 bg-slate-300 w-full rounded-b-md"></div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}