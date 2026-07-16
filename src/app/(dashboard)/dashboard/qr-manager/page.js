// "use client";

// import { useState, useEffect, useRef } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import { toPng } from "html-to-image";
// import { 
//   Download, Copy, Loader2, Printer, Check, Smartphone, 
//   Zap, Cpu, ShieldAlert, Upload, Image as ImageIcon, Palette, Type, Link as LinkIcon, ExternalLink, Eye, Sliders
// } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// export default function QRManager() {
//   const [business, setBusiness] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [uploading, setUploading] = useState(false);
//   const [texture, setTexture] = useState("dots"); 
//   const [activeMobileTab, setActiveMobileTab] = useState("preview");
//   const standyRef = useRef(null);
//   const fileInputRef = useRef(null);

//   useEffect(() => {
//     async function fetchBusiness() {
//       try {
//         const res = await fetch("/api/business/me");
//         if (!res.ok) throw new Error("Failed to fetch");
//         const data = await res.json();
//         setBusiness(data);
//       } catch (err) {
//         console.error("failed to load system nodes");
//         toast.error("Could not sync with business node");
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchBusiness();
//   }, []);

//   const themeColor = business?.brandColor || "#50A2FF";
//   const isShieldMode = !business?.isVerified || !business?.googleReviewUrl;
  
//   const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
//   const bridgeUrl = `${baseUrl}/r/${business?.id || "loading"}`;

//   const updateParameter = async (field, value) => {
//     setBusiness(prev => ({ ...prev, [field]: value }));
//     try {
//       const res = await fetch("/api/business/update", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ [field]: value }),
//       });
//       if (!res.ok) throw new Error();
//     } catch (err) {
//       toast.error(`Failed to sync ${field}`);
//     }
//   };

//   const handleLogoUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file || file.size > 1024 * 1024) return toast.error("Logo must be under 1MB");
//     const reader = new FileReader();
//     reader.onloadend = async () => {
//       const base64String = reader.result;
//       setUploading(true);
//       try {
//         const res = await fetch("/api/business/update", {
//           method: "PATCH",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ logoUrl: base64String }),
//         });
//         if (res.ok) {
//           setBusiness(prev => ({ ...prev, logoUrl: base64String }));
//           toast.success("Identity Updated");
//         }
//       } catch (err) {
//         toast.error("Sync failed");
//       } finally {
//         setUploading(false);
//       }
//     };
//     reader.readAsDataURL(file);
//   };

//   const downloadFullStandy = async () => {
//     if (!standyRef.current) return;
//     const toastId = toast.loading("optimizing export...");
//     try {
//       const dataUrl = await toPng(standyRef.current, { 
//         quality: 1.0, 
//         pixelRatio: 4, 
//         backgroundColor: "#ffffff" 
//       });
//       const link = document.createElement("a");
//       link.download = `${business?.name || 'node'}-print-ready.png`;
//       link.href = dataUrl;
//       link.click();
//       toast.success("Industrial Standy Exported!", { id: toastId });
//     } catch (err) {
//       toast.error("Export protocol failed", { id: toastId });
//     }
//   };

//   if (loading) return (
//     <div className="flex-1 flex items-center justify-center min-h-[60vh]">
//       <Loader2 className="animate-spin text-slate-300" size={32} />
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#f8fafc] pb-24 md:pb-12 font-['Poppins',sans-serif]">
//       <Toaster />
      
//       {/* Mobile-Native App Floating Navigation Tabs */}
//       <div className="md:hidden sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200/80 z-40 p-3.5 flex justify-center gap-2 shadow-sm">
//         <button 
//           onClick={() => setActiveMobileTab("preview")}
//           className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-[12px] font-semibold transition-all duration-200 ${
//             activeMobileTab === "preview" ? "bg-slate-900 text-white shadow-sm scale-[1.02]" : "bg-slate-50 text-slate-600 active:bg-slate-100"
//           }`}
//         >
//           <Eye size={16} /> Live Preview
//         </button>
//         <button 
//           onClick={() => setActiveMobileTab("configure")}
//           className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-[12px] font-semibold transition-all duration-200 ${
//             activeMobileTab === "configure" ? "bg-slate-900 text-white shadow-sm scale-[1.02]" : "bg-slate-50 text-slate-600 active:bg-slate-100"
//           }`}
//         >
//           <Sliders size={16} /> Configure
//         </button>
//       </div>

//       <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12 space-y-6 md:space-y-12">
        
//         {/* Header Engine Profile */}
//         <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 border-b border-slate-200/60 pb-5 md:border-none">
//           <div>
//             <h1 className="text-[20px] md:text-[24px] font-bold text-slate-900 tracking-tight">Hardware Production Console</h1>
//             <p className="text-[10px] mt-1 text-slate-400 font-medium tracking-wide uppercase font-mono break-all">
//               INDUSTRIAL PRINT ENGINE // NODE CID: {business?.id}
//             </p>
//           </div>
//           <div className={`self-start sm:self-auto px-3 py-1.5 rounded-lg flex items-center gap-2 border ${
//             isShieldMode ? 'bg-amber-50 border-amber-100 text-amber-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'
//           }`}>
//             {isShieldMode ? <ShieldAlert size={14}/> : <Check size={14}/>}
//             <span className="text-[10px] font-bold uppercase tracking-wider">{isShieldMode ? 'shield protocol active' : 'verified google sync'}</span>
//           </div>
//         </header>

//         {/* Core Layout Split Engine */}
//         <div className="grid lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-start">
          
//           {/* VIEWPORT: PREVIEW DISPLAY */}
//           <div className={`lg:col-span-5 flex flex-col items-center lg:sticky lg:top-8 ${
//             activeMobileTab === "preview" ? "block animate-fade-in" : "hidden md:flex"
//           }`}>
//             <div className="w-full flex justify-center bg-white md:bg-transparent py-8 md:py-0 rounded-2xl border border-slate-100 md:border-none shadow-sm md:shadow-none">
//               <div ref={standyRef} className="relative w-[290px] sm:w-[340px] h-[440px] sm:h-[510px] bg-white flex flex-col items-center border border-slate-200 overflow-hidden shadow-xl md:shadow-2xl scale-100 origin-top rounded-sm">
                
//                 <div className="absolute top-0 left-0 w-full h-1.5 flex shrink-0 z-20">
//                   <div className="h-full flex-1" style={{ backgroundColor: themeColor }} />
//                   <div className="h-full w-12 sm:w-16 bg-slate-900" />
//                 </div>

//                 <div className="w-full h-36 sm:h-48 flex flex-col items-center justify-center relative border-b border-slate-100 overflow-hidden pt-4 shrink-0">
//                   <div className="relative z-10 flex flex-col items-center gap-3">
//                     {business?.logoUrl ? (
//                       <div className="w-20 h-20 sm:w-28 sm:h-28 bg-white flex items-center justify-center p-1 overflow-hidden">
//                         <img 
//                           src={business.logoUrl} 
//                           alt="Logo" 
//                           className="max-w-full max-h-full object-contain" 
//                         />
//                       </div>
//                     ) : (
//                       <div className="w-14 h-14 sm:w-20 sm:h-20 bg-white flex items-center justify-center border border-slate-100">
//                          <Zap size={32} style={{ color: themeColor }} fill={themeColor} />
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex-1 w-full flex flex-col items-center justify-center relative px-6 sm:px-10">
//                   <div className="relative scale-90 sm:scale-100">
//                     <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: themeColor }} />
//                     <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: themeColor }} />
//                     <div className="bg-white p-4 sm:p-5 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-50 relative z-10">
//                       {/* Fixed Typo here: size property cleaned up flawlessly */}
//                       <QRCodeCanvas value={bridgeUrl} size={150} level={"H"} fgColor="#0f172a" />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="pb-6 sm:pb-8 px-5 sm:px-8 text-center w-full shrink-0">
//                   <div className="flex items-center justify-center gap-3 mb-2.5">
//                       <div className="h-[1px] flex-1 bg-slate-100" />
//                       <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] flex items-center gap-1.5 whitespace-nowrap">
//                         <Smartphone size={10} /> Scan Logic Active
//                       </span>
//                       <div className="h-[1px] flex-1 bg-slate-100" />
//                   </div>
//                   <p className="text-slate-900 text-[12px] sm:text-[14px] font-semibold tracking-tight leading-tight uppercase line-clamp-2">
//                     {business?.standTagline || "Tap to Share Experience"}
//                   </p>
//                 </div>

//                 <div className="w-full bg-[#0f172a] text-white flex flex-col items-center py-2.5 shrink-0">
//                   <div className="flex items-center justify-center gap-2">
//                       <Cpu size={12} style={{ color: themeColor }} />
//                       <p className="text-[9px] font-base tracking-widest text-white/70 uppercase">Powered By BrandSync_Engine</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <button 
//               onClick={downloadFullStandy} 
//               className="hidden md:flex mt-6 w-full py-4 text-[13px] font-semibold text-white transition-all shadow-md hover:brightness-105 active:scale-[0.99] items-center justify-center gap-3 rounded-xl" 
//               style={{ backgroundColor: themeColor }}
//             >
//               <Download size={18} /> Export Industrial Print File
//             </button>
//           </div>

//           {/* VIEWPORT: PARAMETERS FORM DATA */}
//           <div className={`lg:col-span-7 space-y-4 md:space-y-6 ${
//             activeMobileTab === "configure" ? "block animate-fade-in" : "hidden md:block"
//           }`}>
            
//             <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
//                <div className="flex items-center justify-between flex-wrap gap-2">
//                   <div className="flex items-center gap-2 text-slate-900">
//                     <LinkIcon size={16} className="text-slate-500" />
//                     <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Live Routing Node</h3>
//                   </div>
//                   <a href={`/r/${business?.id}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[11px] font-bold text-blue-600 uppercase hover:underline tracking-tight">
//                     Test Link <ExternalLink size={11} />
//                   </a>
//                </div>
//                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between overflow-hidden">
//                   <code className="text-[11px] text-emerald-400 font-mono truncate mr-4">{bridgeUrl}</code>
//                   <button onClick={() => { navigator.clipboard.writeText(bridgeUrl); toast.success("Bridge URL Copied"); }} className="p-2 hover:bg-white/10 rounded-lg transition-colors shrink-0">
//                     <Copy size={14} className="text-slate-400" />
//                   </button>
//                </div>
//             </div>

//             <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4 sm:space-y-6">
//                <div className="flex items-center gap-2 text-slate-900">
//                  <ImageIcon size={16} className="text-slate-500" />
//                  <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Visual Identity</h3>
//                </div>
//                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
//                   <div onClick={() => fileInputRef.current.click()} className="w-20 h-20 border-2 border-dashed border-slate-200 hover:border-slate-400 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all bg-slate-50 relative shrink-0 overflow-hidden group">
//                     <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
//                     {business?.logoUrl ? (
//                       <img src={business.logoUrl} className="w-full h-full object-contain p-2" alt="Uploaded Identity" />
//                     ) : (
//                       <Upload size={20} className="text-slate-400 group-hover:text-slate-600" />
//                     )}
//                     {uploading && (
//                       <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
//                         <Loader2 className="animate-spin text-slate-600" size={16} />
//                       </div>
//                     )}
//                   </div>
//                   <div className="w-full">
//                     <ConfigInput label="Public Display Name" value={business?.legalName || ""} onChange={v => updateParameter("legalName", v)} />
//                   </div>
//                </div>
//             </div>

//             <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
//               <div className="flex items-center gap-2 text-slate-900">
//                 <Zap size={16} className="text-slate-500" />
//                 <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Handoff Configuration</h3>
//               </div>
//               <ConfigInput 
//                 label="Final Google Review Link" 
//                 value={business?.googleReviewUrl || ""} 
//                 onChange={v => updateParameter("googleReviewUrl", v)} 
//                 placeholder="Paste your Google Maps Review URL here" 
//               />
//             </div>

//             <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
//               <div className="flex items-center gap-2 text-slate-900">
//                 <Type size={16} className="text-slate-500" />
//                 <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Messaging Console</h3>
//               </div>
//               <ConfigInput label="Stand Tagline" value={business?.standTagline || ""} onChange={v => updateParameter("standTagline", v)} placeholder="e.g., Scan to Share Experience" />
//             </div>

//             <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
//               <div className="flex items-center gap-2 text-slate-900">
//                 <Palette size={16} className="text-slate-500" />
//                 <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Industrial Aesthetics</h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
//                 <TextureBtn active={texture === "dots"} label="Technical Dots" onClick={() => setTexture("dots")} />
//                 <TextureBtn active={texture === "topo"} label="Topo Waves" onClick={() => setTexture("topo")} />
//                 <TextureBtn active={texture === "grid"} label="Blueprint Grid" onClick={() => setTexture("grid")} />
//               </div>
//             </div>

//             <div className="bg-[#0f172a] p-5 sm:p-8 rounded-2xl text-white shadow-md">
//                <h3 className="text-[13px] sm:text-[14px] font-semibold mb-5 flex items-center gap-2" style={{ color: themeColor }}>
//                  <Printer size={16} /> Node Specifications
//                </h3>
//                <div className="grid grid-cols-2 gap-y-5 gap-x-6 sm:gap-x-10">
//                   <ProductionSpec label="Material" value="4mm Industrial PVC" />
//                   <ProductionSpec label="AI Logic Profile" value={business?.category || "General Services"} />
//                   <ProductionSpec label="Resolution" value="4000x6000px High-Res" />
//                   <ProductionSpec label="Technology" value="Dual-Core (NFC + QR)" />
//                </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Floating Mobile Footer Action Drawer */}
//       <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200/80 p-4 z-40 shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
//         <button 
//           onClick={downloadFullStandy} 
//           className="w-full py-3.5 text-[13px] font-bold text-white transition-all active:scale-[0.97] flex items-center justify-center gap-2 rounded-xl shadow-sm"
//           style={{ backgroundColor: themeColor }}
//         >
//           <Download size={16} /> Export Print File
//         </button>
//       </div>
//     </div>
//   );
// }

// function ConfigInput({ label, value, onChange, placeholder }) {
//   return (
//     <div className="space-y-1.5 w-full">
//       <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{label}</label>
//       <input 
//         type="text" 
//         value={value} 
//         placeholder={placeholder} 
//         onChange={e => onChange(e.target.value)} 
//         className="w-full h-11 px-4 bg-slate-50 border border-slate-100 rounded-xl text-[13px] font-medium outline-none focus:bg-white focus:border-slate-300 transition-all text-slate-800 placeholder:text-slate-400" 
//       />
//     </div>
//   );
// }

// function TextureBtn({ active, label, onClick }) {
//   return (
//     <button onClick={onClick} className={`h-11 px-4 rounded-xl text-[12px] font-bold transition-all border ${active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-600 border-slate-200 active:bg-slate-50'}`}>
//       {label}
//     </button>
//   );
// }

// function ProductionSpec({ label, value }) {
//   return (
//     <div className="min-w-0">
//       <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{label}</p>
//       <p className="text-[13px] font-semibold mt-0.5 text-slate-200 truncate">{value}</p>
//     </div>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { toPng } from "html-to-image";
import { 
  Download, Copy, Loader2, Printer, Check, Smartphone, 
  Zap, Cpu, ShieldAlert, Upload, Image as ImageIcon, Palette, Type, Link as LinkIcon, ExternalLink, Eye, Sliders
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function QRManager() {
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [texture, setTexture] = useState("dots"); 
  const [activeMobileTab, setActiveMobileTab] = useState("preview");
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
    <div className="min-h-screen bg-[#f8fafc] pb-24 md:pb-12 font-['Poppins',sans-serif]">
      <Toaster />
      
      {/* Mobile-Native App Floating Navigation Tabs */}
      <div className="md:hidden sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200/80 z-40 p-3.5 flex justify-center gap-2 shadow-sm">
        <button 
          onClick={() => setActiveMobileTab("preview")}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-[12px] font-semibold transition-all duration-200 ${
            activeMobileTab === "preview" ? "bg-slate-900 text-white shadow-sm scale-[1.02]" : "bg-slate-50 text-slate-600 active:bg-slate-100"
          }`}
        >
          <Eye size={16} /> Live Preview
        </button>
        <button 
          onClick={() => setActiveMobileTab("configure")}
          className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-[12px] font-semibold transition-all duration-200 ${
            activeMobileTab === "configure" ? "bg-slate-900 text-white shadow-sm scale-[1.02]" : "bg-slate-50 text-slate-600 active:bg-slate-100"
          }`}
        >
          <Sliders size={16} /> Configure
        </button>
      </div>

      <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12 space-y-6 md:space-y-12">
        
        {/* Header Engine Profile */}
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 border-b border-slate-200/60 pb-5 md:border-none">
          <div>
            <h1 className="text-[20px] md:text-[24px] font-bold text-slate-900 tracking-tight">Hardware Production Console</h1>
            <p className="text-[10px] mt-1 text-slate-400 font-medium tracking-wide uppercase font-mono break-all">
              INDUSTRIAL PRINT ENGINE // NODE CID: {business?.id}
            </p>
          </div>
          <div className={`self-start sm:self-auto px-3 py-1.5 rounded-lg flex items-center gap-2 border ${
            isShieldMode ? 'bg-amber-50 border-amber-100 text-amber-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'
          }`}>
            {isShieldMode ? <ShieldAlert size={14}/> : <Check size={14}/>}
            <span className="text-[10px] font-bold uppercase tracking-wider">{isShieldMode ? 'shield protocol active' : 'verified google sync'}</span>
          </div>
        </header>

        {/* Core Layout Split Engine */}
    <div className="grid lg:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-start w-full font-sans antialiased selection:bg-slate-900/10">
  
  {/* VIEWPORT: PREVIEW DISPLAY */}
  <div className={`lg:col-span-5 flex flex-col items-center lg:sticky lg:top-8 w-full ${
    activeMobileTab === "preview" ? "block animate-fade-in" : "hidden md:flex"
  }`}>
    <div className="w-full flex justify-center bg-transparent py-4 md:py-0">
      
      {/* Flat High-Conversion Counter Standee Face (Inspired by image_2b66f5.png) */}
      <div 
        ref={standyRef} 
        className="relative w-[295px] sm:w-[335px] h-[465px] sm:h-[520px] bg-white flex flex-col items-center justify-between overflow-hidden scale-100 origin-top rounded-2xl border border-slate-200 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.05)]"
      >
        
        {/* UPPER BACKGROUND SPLASH: Flat Segmented Google Color Background */}
        <div className="absolute top-0 left-0 w-full h-24 sm:h-28 bg-transparent z-0 overflow-hidden select-none pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#FBBC05]" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-[#34A853] opacity-95 mix-blend-multiply filter blur-sm" />
          <div className="absolute inset-0 bg-black/5" />
        </div>

        {/* HEADER BRAND PORTION: Suspended Floating Google Badge Element */}
        <div className="w-full relative z-10 pt-4 flex flex-col items-center shrink-0">
          {/* Centered Circular Google Logo Shield Asset */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center p-3 shadow-md border border-slate-100 mb-2 mt-2">
            {business?.logoUrl ? (
              <img src={business.logoUrl} alt="Identity Token" className="w-full h-full object-contain" />
            ) : (
              <span className="font-black text-2xl text-[#4285F4] font-sans">G</span>
            )}
          </div>

          {/* Golden Badge Stars Row */}
          <div className="flex items-center justify-center gap-0.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#FBBC05">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          {/* Call to Action Typography Module */}
          <div className="text-center px-4 w-full">
            <h2 className="text-[13px] sm:text-[14px] font-bold text-slate-700 tracking-tight">
              Scan to Rate Us on <span className="font-extrabold"><span className="text-[#4285F4]">G</span><span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span></span>
            </h2>
            <p className="text-[13px] sm:text-[14px] font-black text-slate-900 mt-0.5 truncate max-w-[240px] mx-auto tracking-tight">
              {business?.legalName || "B-Hardy Global"}
            </p>
          </div>
        </div>

        {/* CENTRAL PORTION: Flat High-Legibility QR Code Viewport Frame */}
        <div className="flex-1 w-full flex flex-col items-center justify-center relative px-8 py-2">
          <div className="relative w-full aspect-square flex items-center justify-center max-w-[185px] sm:max-w-[215px]">
            
            {/* Split Branding Corner Accents (Direct replica from reference image) */}
            <div className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-[3px] border-l-[3px] rounded-tl-md" style={{ borderColor: "#EA4335" }} />
            <div className="absolute -top-2.5 -right-2.5 w-6 h-6 border-t-[3px] border-r-[3px] rounded-tr-md" style={{ borderColor: "#4285F4" }} />
            <div className="absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b-[3px] border-l-[3px] rounded-bl-md" style={{ borderColor: "#FBBC05" }} />
            <div className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-[3px] border-r-[3px] rounded-br-md" style={{ borderColor: "#34A853" }} />

            {/* Flat Protected White Isolation Mask Block */}
            <div className="w-full h-full p-4 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
              <QRCodeCanvas
                value={bridgeUrl}
                size={512}
                level="M" 
                includeMargin={false}
                fgColor="#0f172a" 
                bgColor="transparent"
                qrstyle="squares" 
                style={{
                  width: "100%",
                  height: "100%",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>

        {/* LOWER PORTION: Clean Footnote Metadata Info */}
        <div className="w-full flex flex-col items-center shrink-0">
          <div className="pb-4 px-5 text-center w-full">
            <p className="text-slate-400 text-[9px] font-bold tracking-widest uppercase select-none mb-1">
              {business?.standTagline || "TAP SMART PHONE ON PLATE"}
            </p>
            <div className="flex items-center justify-center gap-1 opacity-75">
              <span className="text-[8px] font-medium text-slate-400 uppercase tracking-wider">Powered By</span>
              <span className="text-[10px] font-black text-slate-800 tracking-tight lowercase flex items-center gap-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block animate-pulse" /> grexa
              </span>
            </div>
          </div>

          {/* Base Flat Segmented Ribbon */}
          <div className="w-full h-1.5 flex shrink-0">
            <div className="h-full flex-1 bg-[#4285F4]" />
            <div className="h-full flex-1 bg-[#34A853]" />
            <div className="h-full flex-1 bg-[#FBBC05]" />
            <div className="h-full flex-1 bg-[#EA4335]" />
          </div>
        </div>

      </div>
    </div>

    {/* Export Standee Print Button Component */}
    <button 
      onClick={downloadFullStandy} 
      className="hidden md:flex mt-6 w-full py-3.5 text-[13px] font-semibold text-white transition-all shadow-md hover:brightness-110 active:scale-[0.99] items-center justify-center gap-2 rounded-xl" 
      style={{ backgroundColor: themeColor }}
    >
      <Download size={16} /> Export Industrial Print File
    </button>
  </div>

  {/* VIEWPORT: PARAMETERS FORM DATA */}
  <div className={`lg:col-span-7 space-y-4 md:space-y-5 ${
    activeMobileTab === "configure" ? "block animate-fade-in" : "hidden md:block"
  }`}>
    
    <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-3">
       <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-slate-900">
            <LinkIcon size={15} className="text-slate-400" />
            <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Live Routing Node</h3>
          </div>
          <a href={`/r/${business?.id}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[11px] font-bold text-blue-600 uppercase hover:underline tracking-tight">
            Test Link <ExternalLink size={11} />
          </a>
       </div>
       <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 flex items-center justify-between overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
          <code className="text-[11px] text-emerald-400 font-mono truncate mr-4">{bridgeUrl}</code>
          <button onClick={() => { navigator.clipboard.writeText(bridgeUrl); toast.success("Bridge URL Copied"); }} className="p-2 hover:bg-white/10 rounded-lg transition-colors shrink-0">
            <Copy size={14} className="text-zinc-400" />
          </button>
       </div>
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4">
       <div className="flex items-center gap-2 text-slate-900">
         <ImageIcon size={15} className="text-slate-400" />
         <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Visual Identity</h3>
       </div>
       <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
          <div onClick={() => fileInputRef.current.click()} className="w-16 h-16 border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all bg-slate-50 relative shrink-0 overflow-hidden group shadow-inner">
            <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
            {business?.logoUrl ? (
              <img src={business.logoUrl} className="w-full h-full object-contain p-2" alt="Uploaded Profile" />
            ) : (
              <Upload size={18} className="text-slate-400 group-hover:text-slate-600" />
            )}
            {uploading && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                <Loader2 className="animate-spin text-slate-600" size={14} />
              </div>
            )}
          </div>
          <div className="w-full">
            <ConfigInput label="Public Display Name" value={business?.legalName || ""} onChange={v => updateParameter("legalName", v)} />
          </div>
       </div>
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-3">
      <div className="flex items-center gap-2 text-slate-900">
        <Zap size={15} className="text-slate-400" />
        <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Handoff Configuration</h3>
      </div>
      <ConfigInput 
        label="Final Google Review Link" 
        value={business?.googleReviewUrl || ""} 
        onChange={v => updateParameter("googleReviewUrl", v)} 
        placeholder="Paste your Google Maps Review URL here" 
      />
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-3">
      <div className="flex items-center gap-2 text-slate-900">
        <Type size={15} className="text-slate-400" />
        <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Messaging Console</h3>
      </div>
      <ConfigInput label="Stand Tagline" value={business?.standTagline || ""} onChange={v => updateParameter("standTagline", v)} placeholder="e.g., Scan to Share Experience" />
    </div>

    <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4">
      <div className="flex items-center gap-2 text-slate-900">
        <Palette size={15} className="text-slate-400" />
        <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800">Industrial Aesthetics</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <TextureBtn active={texture === "dots"} label="Technical Dots" onClick={() => setTexture("dots")} />
        <TextureBtn active={texture === "topo"} label="Topo Waves" onClick={() => setTexture("topo")} />
        <TextureBtn active={texture === "grid"} label="Blueprint Grid" onClick={() => setTexture("grid")} />
      </div>
    </div>

    <div className="bg-slate-900 p-6 sm:p-7 rounded-2xl text-white shadow-xl border border-slate-800">
       <h3 className="text-[13px] sm:text-[14px] font-bold mb-4 flex items-center gap-2" style={{ color: themeColor }}>
         <Printer size={15} /> Node Specifications
       </h3>
       <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs text-slate-400">
          <ProductionSpec label="Material" value="4mm Industrial PVC" />
          <ProductionSpec label="AI Logic Profile" value={business?.category || "General Services"} />
          <ProductionSpec label="Resolution" value="4000x6000px High-Res" />
          <ProductionSpec label="Technology" value="Dual-Core (NFC + QR)" />
       </div>
    </div>

  </div> 
</div>
      </div>

      {/* Floating Mobile Footer Action Drawer */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200/80 p-4 z-40 shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
        <button 
          onClick={downloadFullStandy} 
          className="w-full py-3.5 text-[13px] font-bold text-white transition-all active:scale-[0.97] flex items-center justify-center gap-2 rounded-xl shadow-sm"
          style={{ backgroundColor: themeColor }}
        >
          <Download size={16} /> Export Print File
        </button>
      </div>
    </div>
  );
}

function ConfigInput({ label, value, onChange, placeholder }) {
  return (
    <div className="space-y-1.5 w-full">
      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{label}</label>
      <input 
        type="text" 
        value={value} 
        placeholder={placeholder} 
        onChange={e => onChange(e.target.value)} 
        className="w-full h-11 px-4 bg-slate-50 border border-slate-100 rounded-xl text-[13px] font-medium outline-none focus:bg-white focus:border-slate-300 transition-all text-slate-800 placeholder:text-slate-400" 
      />
    </div>
  );
}

function TextureBtn({ active, label, onClick }) {
  return (
    <button onClick={onClick} className={`h-11 px-4 rounded-xl text-[12px] font-bold transition-all border ${active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-600 border-slate-200 active:bg-slate-50'}`}>
      {label}
    </button>
  );
}

function ProductionSpec({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{label}</p>
      <p className="text-[13px] font-semibold mt-0.5 text-slate-200 truncate">{value}</p>
    </div>
  );
}
