"use client";

import { useState, useEffect, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toPng } from "html-to-image";
import { 
  Download, Copy, Loader2, Printer, Check, Smartphone, 
  Zap, Cpu, ShieldAlert, Upload, ShieldCheck, Image as ImageIcon, Palette, Type, Layers, Link as LinkIcon, ExternalLink
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function QRManager() {
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [texture, setTexture] = useState("dots"); 
  const standyRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    async function fetchBusiness() {
      try {
        const res = await fetch("/api/business/me");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setBusiness(data);
      } catch (err) {
        console.error("failed to load system nodes");
        toast.error("Could not sync with business node");
      } finally {
        setLoading(false);
      }
    }
    fetchBusiness();
  }, []);

  const themeColor = business?.brandColor || "#50A2FF";
  const isShieldMode = !business?.isVerified || !business?.googleReviewUrl;
  
  // ⚡ DYNAMIC ROUTING LOGIC
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
  const bridgeUrl = `${baseUrl}/r/${business?.id || "loading"}`;

  const updateParameter = async (field, value) => {
    setBusiness(prev => ({ ...prev, [field]: value }));
    try {
      const res = await fetch("/api/business/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });
      if (!res.ok) throw new Error();
    } catch (err) {
      toast.error(`Failed to sync ${field}`);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.size > 1024 * 1024) return toast.error("Logo must be under 1MB");
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result;
      setUploading(true);
      try {
        const res = await fetch("/api/business/update", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ logoUrl: base64String }),
        });
        if (res.ok) {
          setBusiness(prev => ({ ...prev, logoUrl: base64String }));
          toast.success("Identity Updated");
        }
      } catch (err) {
        toast.error("Sync failed");
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const downloadFullStandy = async () => {
    if (!standyRef.current) return;
    const toastId = toast.loading("optimizing export...");
    try {
      const dataUrl = await toPng(standyRef.current, { 
        quality: 1.0, 
        pixelRatio: 4, 
        backgroundColor: "#ffffff" 
      });
      const link = document.createElement("a");
      link.download = `${business?.name || 'node'}-print-ready.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Industrial Standy Exported!", { id: toastId });
    } catch (err) {
      toast.error("Export protocol failed", { id: toastId });
    }
  };

  if (loading) return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh]">
      <Loader2 className="animate-spin text-slate-300" size={32} />
    </div>
  );

  return (
    <div className="p-8 md:p-12 animate-in fade-in duration-700 font-['Poppins',sans-serif] bg-[#f8fafc]">
      <Toaster />
      
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-[18px] font-semibold text-slate-900 tracking-tight">Hardware Production Console</h1>
            <p className="text-[10px] mt-1 text-slate-400 font-medium tracking-wide uppercase">
              INDUSTRIAL PRINT ENGINE // NODE CID: {business?.id}
            </p>
          </div>
          <div className={`px-4 py-2 rounded-md flex items-center gap-2 border ${isShieldMode ? 'bg-amber-50 border-amber-100 text-amber-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'}`}>
            {isShieldMode ? <ShieldAlert size={14}/> : <Check size={14}/>}
            <span className="text-[10px] font-semibold">{isShieldMode ? 'shield protocol active' : 'verified google sync'}</span>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: THE LIVE STANDY MOCKUP */}
         <div className="lg:col-span-5 flex flex-col items-center sticky top-4">
  <div ref={standyRef} className="relative w-[340px] h-[510px] bg-white flex flex-col items-center border border-slate-200 overflow-hidden shadow-2xl">
    
    {/* TOP INDUSTRIAL LINE - Sharp Edges */}
    <div className="absolute top-0 left-0 w-full h-1.5 flex shrink-0 z-20">
      <div className="h-full flex-1" style={{ backgroundColor: themeColor }} />
      <div className="h-full w-16 bg-slate-900" />
    </div>

    {/* HEADER SECTION - Enlarged Image, No Background Style */}
    <div className="w-full h-48 flex flex-col items-center justify-center relative border-b border-slate-100 overflow-hidden pt-6">
      <div className="relative z-10 flex flex-col items-center gap-3">
        {business?.logoUrl ? (
          /* LARGE LOGO CONTAINER */
          <div className="w-28 h-28 bg-white flex items-center justify-center p-1 overflow-hidden">
            <img 
              src={business.logoUrl} 
              alt="Logo" 
              className="max-w-full max-h-full object-contain" 
            />
          </div>
        ) : (
          <div className="w-20 h-20 bg-white flex items-center justify-center border border-slate-100">
             <Zap size={40} style={{ color: themeColor }} fill={themeColor} />
          </div>
        )}
        
        
      </div>
    </div>

    {/* QR SECTION - Simplified, No Texture */}
    <div className="flex-1 w-full flex flex-col items-center justify-center relative px-10">
      <div className="relative">
        <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: themeColor }} />
        <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: themeColor }} />
        
        <div className="bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-50 relative z-10">
          <QRCodeCanvas value={bridgeUrl} size={160} level={"H"} fgColor="#0f172a" />
        </div>
      </div>
    </div>

    {/* FOOTER TEXT */}
    <div className="pb-8 px-8 text-center w-full">
      <div className="flex items-center justify-center gap-3 mb-3">
          <div className="h-[1px] flex-1 bg-slate-100" />
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.15em] flex items-center gap-1.5">
            <Smartphone size={10} /> Scan Logic Active
          </span>
          <div className="h-[1px] flex-1 bg-slate-100" />
      </div>
      <p className="text-slate-900 text-[14px] font-semibold tracking-tight leading-tight uppercase">
        {business?.standTagline || "Tap to Share Experience"}
      </p>
    </div>

    {/* INDUSTRIAL BRAND FOOTER */}
    <div className="w-full bg-[#0f172a] text-white flex flex-col items-center py-3">
      <div className="flex items-center justify-center gap-2">
          <Cpu size={12} style={{ color: themeColor }} />
          <p className="text-[10px] font-base tracking-widest text-white/70 uppercase">Powered By BrandSync_Engine</p>
      </div>
    </div>
  </div>

  {/* DOWNLOAD BUTTON - Zero Radius */}
  <button 
    onClick={downloadFullStandy} 
    className="mt-8 w-full py-4 text-[12px] font-semibold text-white transition-all shadow-lg hover:brightness-110 active:scale-95 flex items-center justify-center gap-3" 
    style={{ backgroundColor: themeColor }}
  >
    <Download size={18} /> Export Industrial Print File
  </button>
</div>

          {/* RIGHT: CONFIGURATION CONSOLE */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 🔗 LIVE ROUTING PREVIEW */}
            <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm space-y-4">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-900">
                    <LinkIcon size={16} />
                    <h3 className="text-[14px] font-semibold">Live Routing Node</h3>
                  </div>
                  <a href={`/r/${business?.id}`} target="_blank" className="flex items-center gap-1 text-[10px] font-bold text-blue-500 uppercase hover:underline">
                    Test Local Form <ExternalLink size={10} />
                  </a>
               </div>
               <div className="p-4 bg-slate-900 rounded-md border border-slate-800 flex items-center justify-between">
                  <code className="text-[11px] text-emerald-400 font-mono truncate mr-4">{bridgeUrl}</code>
                  <button onClick={() => { navigator.clipboard.writeText(bridgeUrl); toast.success("Bridge URL Copied"); }} className="p-2 hover:bg-white/10 rounded-md transition-colors shrink-0">
                    <Copy size={14} className="text-slate-400" />
                  </button>
               </div>
            </div>

            {/* Visual Identity */}
            <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm space-y-6">
               <div className="flex items-center gap-2 text-slate-900">
                 <ImageIcon size={16} />
                 <h3 className="text-[14px] font-semibold">Visual Identity</h3>
               </div>
               <div className="flex items-center gap-6">
                  <div onClick={() => fileInputRef.current.click()} className="w-20 h-20 border-2 border-dashed border-slate-200 rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all">
                    <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
                    {business?.logoUrl ? <img src={business.logoUrl} className="w-full h-full object-contain p-1" /> : <Upload size={20} className="text-slate-400" />}
                  </div>
                  <div className="flex-1 space-y-4">
                    <ConfigInput label="Public Display Name" value={business?.legalName || ""} onChange={v => updateParameter("legalName", v)} />
                  </div>
               </div>
            </div>

            {/* Destination */}
            <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-900">
                <Zap size={16} />
                <h3 className="text-[14px] font-semibold">Handoff Configuration</h3>
              </div>
              <ConfigInput 
                label="Final Google Review Link" 
                value={business?.googleReviewUrl || ""} 
                onChange={v => updateParameter("googleReviewUrl", v)} 
                placeholder="Paste your Google Maps Review URL here" 
              />
            </div>

            {/* Messaging */}
            <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-900">
                <Type size={16} />
                <h3 className="text-[14px] font-semibold">Messaging Console</h3>
              </div>
              <ConfigInput label="Stand Tagline" value={business?.standTagline || ""} onChange={v => updateParameter("standTagline", v)} />
            </div>

            {/* Aesthetics & Specs */}
            <div className="bg-white p-6 rounded-md border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-2 text-slate-900">
                <Palette size={16} />
                <h3 className="text-[14px] font-semibold">Industrial Aesthetics</h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <TextureBtn active={texture === "dots"} label="Technical Dots" onClick={() => setTexture("dots")} />
                <TextureBtn active={texture === "topo"} label="Topo Waves" onClick={() => setTexture("topo")} />
                <TextureBtn active={texture === "grid"} label="Blueprint Grid" onClick={() => setTexture("grid")} />
              </div>
             
            </div>

            <div className="bg-[#0f172a] p-8 rounded-md text-white">
               <h3 className="text-[14px] font-semibold mb-6 flex items-center gap-2" style={{ color: themeColor }}><Printer size={16} /> Node Specifications</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10">
                  <ProductionSpec label="Material" value="4mm Industrial High-Density PVC" />
                  <ProductionSpec label="AI Logic Profile" value={business?.category || "General Services"} />
                  <ProductionSpec label="Resolution" value="4000x6000px High-Res Export" />
                  <ProductionSpec label="Technology" value="Dual-Core (NFC + Dynamic QR)" />
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function ConfigInput({ label, value, onChange, placeholder }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{label}</label>
      <input 
        type="text" 
        value={value} 
        placeholder={placeholder} 
        onChange={e => onChange(e.target.value)} 
        className="w-full h-10 px-4 bg-slate-50 border-none rounded-md text-[12px] font-medium outline-none focus:ring-1 focus:ring-slate-200 transition-all" 
      />
    </div>
  );
}

function TextureBtn({ active, label, onClick }) {
  return (
    <button onClick={onClick} className={`h-10 rounded-md text-[10px] font-semibold transition-all border ${active ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}>
      {label}
    </button>
  );
}

function ProductionSpec({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{label}</p>
      <p className="text-[12px] font-semibold mt-1 text-slate-300">{value}</p>
    </div>
  );
}