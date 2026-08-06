
"use client";

import { useState, useEffect } from "react";
import { QrCode, Download, Link as LinkIcon, CheckCircle2, MapPin, Printer, Star, Settings2, Type, LayoutTemplate, Palette } from "lucide-react";

export default function QRManagerClient({ locations, initialLocationId, businessName }) {
  const [selectedLocId, setSelectedLocId] = useState(initialLocationId || locations[0]?.id);
  const [baseUrl, setBaseUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // --- NEW: Advanced Customization State ---
  const [qrColor, setQrColor] = useState("4285F4"); // Default Google Blue
  const [sourceTag, setSourceTag] = useState(""); // Placement tracking
  const [customName, setCustomName] = useState(businessName || "Our Business");
  const [standeeBg, setStandeeBg] = useState("bg-white"); // Options: bg-white, bg-slate-50, bg-blue-50/30
  const [standeeLayout, setStandeeLayout] = useState("modern"); // Options: modern (curved), classic (squared)

  const activeLocation = locations.find(loc => loc.id === selectedLocId) || locations[0];

  useEffect(() => {
    setBaseUrl(window.location.origin);
    if (businessName && customName === "Our Business") {
      setCustomName(businessName);
    }
  }, [businessName, customName]);

  // Appends a clean source tag if the user typed one (e.g., ?src=table-4)
  const gatewayUrl = `${baseUrl}/review/${activeLocation?.id}${
    sourceTag ? `?src=${encodeURIComponent(sourceTag.toLowerCase().replace(/\s+/g, '-'))}` : ""
  }`;
  
  // Clean QR Code without center logo, using QuickChart
  const qrImageUrl = `https://quickchart.io/qr?text=${encodeURIComponent(gatewayUrl)}&size=500&margin=2&dark=${qrColor}`;

  const copyLink = () => {
    navigator.clipboard.writeText(gatewayUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const downloadQR = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch(qrImageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      link.download = `${customName.replace(/\s+/g, '_')}_QR.png`;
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

  if (!baseUrl) return null;

  return (
    <div className="space-y-6 md:space-y-8 font-['Poppins',sans-serif]">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 md:mb-3">
          <QrCode size={14} /> Smart QR System
        </div>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-900">QR Code Manager</h1>
        <p className="text-sm md:text-base text-slate-500 mt-1">Design modern Google-style QR standees for your shop.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        
        {/* LEFT COLUMN: Controls & Settings */}
        <div className="lg:col-span-5 space-y-4 md:space-y-6">
          <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 md:space-y-6">
            
            {/* Location Selector & Placement */}
            <div className="space-y-4">
              <div>
                <label className="text-sm md:text-base font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <MapPin size={16} className="text-[#4285F4]" /> Select Location
                </label>
                <select 
                  value={selectedLocId} 
                  onChange={(e) => setSelectedLocId(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm md:text-base font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#4285F4]"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Design Customization */}
            <div className="pt-4 md:pt-5 border-t border-slate-100">
              <label className="text-sm md:text-base font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Settings2 size={18} className="text-slate-500" /> Standee Design
              </label>
              
              <div className="space-y-4">
                {/* Business Name Override */}
                <div>
                  <span className="text-xs md:text-sm font-medium text-slate-500 flex items-center gap-1.5 mb-2"><Type size={14}/> Display Name</span>
                  <input 
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm md:text-base font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#4285F4]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Layout Selector */}
                  <div>
                    <span className="text-xs md:text-sm font-medium text-slate-500 flex items-center gap-1.5 mb-2"><LayoutTemplate size={14}/> Layout</span>
                    <div className="flex bg-slate-50 border border-slate-200 rounded-lg p-1">
                      <button 
                        onClick={() => setStandeeLayout("modern")}
                        className={`flex-1 py-1.5 text-xs md:text-sm font-medium rounded-md transition-colors ${standeeLayout === "modern" ? "bg-white shadow-sm text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
                      >
                        Modern
                      </button>
                      <button 
                        onClick={() => setStandeeLayout("classic")}
                        className={`flex-1 py-1.5 text-xs md:text-sm font-medium rounded-md transition-colors ${standeeLayout === "classic" ? "bg-white shadow-sm text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
                      >
                        Classic
                      </button>
                    </div>
                  </div>

                  {/* Background Selector */}
                  <div>
                    <span className="text-xs md:text-sm font-medium text-slate-500 flex items-center gap-1.5 mb-2"><Palette size={14}/> Background</span>
                    <div className="flex gap-2">
                      <button onClick={() => setStandeeBg("bg-white")} className={`w-8 h-8 rounded-full bg-white border-2 transition-all ${standeeBg === "bg-white" ? 'border-[#4285F4] shadow-sm' : 'border-slate-200'}`} title="Pure White" />
                      <button onClick={() => setStandeeBg("bg-slate-50")} className={`w-8 h-8 rounded-full bg-slate-100 border-2 transition-all ${standeeBg === "bg-slate-50" ? 'border-[#4285F4] shadow-sm' : 'border-slate-200'}`} title="Light Gray" />
                      <button onClick={() => setStandeeBg("bg-blue-50/50")} className={`w-8 h-8 rounded-full bg-blue-50 border-2 transition-all ${standeeBg === "bg-blue-50/50" ? 'border-[#4285F4] shadow-sm' : 'border-slate-200'}`} title="Subtle Blue" />
                    </div>
                  </div>
                </div>

                {/* QR Color */}
                <div>
                  <span className="text-xs md:text-sm font-medium text-slate-500 mb-2 block">QR Code Color</span>
                  <div className="flex gap-3">
                    <button onClick={() => setQrColor("4285F4")} className={`w-8 h-8 rounded-full bg-[#4285F4] ${qrColor === "4285F4" ? 'ring-2 ring-[#4285F4] ring-offset-2' : ''}`} title="Google Blue" />
                    <button onClick={() => setQrColor("000000")} className={`w-8 h-8 rounded-full bg-black ${qrColor === "000000" ? 'ring-2 ring-black ring-offset-2' : ''}`} title="Classic Black" />
                    <button onClick={() => setQrColor("34A853")} className={`w-8 h-8 rounded-full bg-[#34A853] ${qrColor === "34A853" ? 'ring-2 ring-[#34A853] ring-offset-2' : ''}`} title="Google Green" />
                  </div>
                </div>
              </div>
            </div>

            {/* Gateway Link Details */}
            <div className="pt-4 md:pt-5 border-t border-slate-100">
              <label className="text-sm md:text-base font-semibold text-slate-900 mb-2 block">Direct Gateway Link</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-lg text-xs md:text-sm font-medium text-slate-600">
                  {gatewayUrl}
                </div>
                <button 
                  onClick={copyLink}
                  className="p-2.5 bg-slate-900 text-white rounded-lg hover:bg-[#4285F4] transition-colors shrink-0"
                >
                  {copied ? <CheckCircle2 size={16} className="text-emerald-400" /> : <LinkIcon size={16} />}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 md:pt-6">
              <button 
                onClick={downloadQR}
                disabled={isDownloading}
                className="w-full py-3.5 bg-[#4285F4] text-white rounded-xl font-semibold text-sm md:text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-[0.98] transition-all disabled:opacity-70"
              >
                {isDownloading ? "Downloading..." : <><Download size={18} /> Download QR Code</>}
              </button>
            </div>
            
          </div>
        </div>

        {/* RIGHT COLUMN: Official Google Style Print Preview */}
        <div className="lg:col-span-7">
          <div className="bg-slate-100/60 p-6 md:p-8 rounded-2xl border border-slate-200 h-full min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
            
            <div className="absolute top-3 left-4 md:top-4 md:left-4 flex items-center gap-2 text-slate-400 text-[10px] md:text-xs font-semibold uppercase tracking-widest">
              <Printer size={14} /> Live Standee Preview
            </div>

            {/* Modern Google Standee Container */}
            <div className={`mt-6 w-full max-w-[260px] md:max-w-[300px] ${standeeBg} ${standeeLayout === 'modern' ? 'rounded-[2rem]' : 'rounded-xl'} shadow-2xl shadow-slate-300/80 relative overflow-hidden border border-slate-200 flex flex-col items-center p-6 md:p-8 transition-all duration-300`}>
              
              {/* Google Brand Element (Top Dots) */}
              <div className="flex gap-1.5 mb-5 md:mb-6">
                <div className="w-2 h-2 rounded-full bg-[#4285F4]"></div>
                <div className="w-2 h-2 rounded-full bg-[#EA4335]"></div>
                <div className="w-2 h-2 rounded-full bg-[#FBBC04]"></div>
                <div className="w-2 h-2 rounded-full bg-[#34A853]"></div>
              </div>

              {/* Headline */}
              <h3 className="font-semibold text-lg md:text-xl text-slate-900 tracking-tight mb-2 text-center leading-snug">
                Review us on<br/>Google
              </h3>
              
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={20} className="fill-[#FBBC04] text-[#FBBC04]" />
                ))}
              </div>

              {/* QR Code Container */}
              <div className={`p-2 bg-white border border-slate-100 ${standeeLayout === 'modern' ? 'rounded-2xl' : 'rounded-lg'} shadow-sm mb-5 w-full aspect-square flex items-center justify-center`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={qrImageUrl} 
                  alt="QR Code" 
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              
              {/* Footer text (Custom Name) */}
              <p className="text-center font-semibold text-slate-900 text-sm md:text-base px-2 truncate w-full">
                {customName || "Our Business"}
              </p>
              
              <div className="flex items-center gap-2 mt-2 md:mt-3 text-slate-400">
                <span className="text-[9px] md:text-[10px] font-semibold tracking-widest uppercase">Scan with camera</span>
              </div>

            </div>

            {/* Base shadow effect */}
            <div className="w-[200px] md:w-[240px] h-3 md:h-4 bg-black/10 blur-xl rounded-[100%] mt-3 md:mt-4"></div>

          </div>
        </div>

      </div>
    </div>
  );
}