// "use client";

// import { useEffect, useRef, useState } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import { toPng } from "html-to-image";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   Check,
//   Copy,
//   Download,
//   ExternalLink,
//   Eye,
//   Image as ImageIcon,
//   Link as LinkIcon,
//   Loader2,
//   Palette,
//   Printer,
//   ShieldAlert,
//   SlidersHorizontal,
//   Sparkles,
//   Star,
//   Type,
//   Upload,
//   Zap,
// } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// const EASE = [0.22, 0.61, 0.36, 1];

// const containerVariants = {
//   hidden: {},
//   show: {
//     transition: {
//       staggerChildren: 0.09,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 26 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.65,
//       ease: EASE,
//     },
//   },
// };

// const googleColors = ["#4285F4", "#34A853", "#FBBC05", "#EA4335"];

// const textureStyles = {
//   dots: {
//     backgroundImage:
//       "radial-gradient(circle at 1px 1px, rgba(59,130,246,0.18) 1px, transparent 0)",
//     backgroundSize: "18px 18px",
//   },
//   waves: {
//     backgroundImage:
//       "repeating-radial-gradient(circle at 50% 50%, rgba(59,130,246,0.13) 0 2px, transparent 2px 16px)",
//     backgroundSize: "130px 130px",
//   },
//   grid: {
//     backgroundImage:
//       "linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)",
//     backgroundSize: "22px 22px",
//   },
// };

// export default function QRManager() {
//   const [business, setBusiness] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [uploading, setUploading] = useState(false);
//   const [texture, setTexture] = useState("dots");
//   const [activeMobileTab, setActiveMobileTab] = useState("preview");
//   const [origin, setOrigin] = useState("");

//   const standyRef = useRef(null);
//   const fileInputRef = useRef(null);

//   useEffect(() => {
//     setOrigin(window.location.origin);
//   }, []);

//   useEffect(() => {
//     async function fetchBusiness() {
//       try {
//         const res = await fetch("/api/business/me");
//         if (!res.ok) throw new Error("Failed to fetch business node");

//         const data = await res.json();
//         setBusiness(data);
//       } catch (err) {
//         console.error("Failed to load business node", err);
//         toast.error("Could not sync with business node");
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchBusiness();
//   }, []);

//   const themeColor = business?.brandColor || "#3b82f6";
//   const isShieldMode = !business?.isVerified || !business?.googleReviewUrl;
//   const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || origin || "http://localhost:3000").replace(/\/$/, "");
//   const bridgeUrl = `${baseUrl}/r/${business?.id || "loading"}`;

//   const updateParameter = async (field, value) => {
//     setBusiness((prev) => ({ ...(prev || {}), [field]: value }));

//     try {
//       const res = await fetch("/api/business/update", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ [field]: value }),
//       });

//       if (!res.ok) throw new Error(`Failed to sync ${field}`);
//     } catch (err) {
//       console.error(err);
//       toast.error(`Failed to sync ${field}`);
//     }
//   };

//   const handleLogoUpload = async (event) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     if (file.size > 1024 * 1024) {
//       toast.error("Logo must be under 1MB");
//       return;
//     }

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

//         if (!res.ok) throw new Error("Logo sync failed");

//         setBusiness((prev) => ({ ...(prev || {}), logoUrl: base64String }));
//         toast.success("Visual identity updated");
//       } catch (err) {
//         console.error(err);
//         toast.error("Logo sync failed");
//       } finally {
//         setUploading(false);
//       }
//     };

//     reader.readAsDataURL(file);
//   };

//   const copyBridgeUrl = async () => {
//     try {
//       await navigator.clipboard.writeText(bridgeUrl);
//       toast.success("Bridge URL copied");
//     } catch {
//       toast.error("Could not copy link");
//     }
//   };

//   const downloadFullStandy = async () => {
//     if (!standyRef.current) return;

//     const toastId = toast.loading("Preparing print file...");

//     try {
//       const dataUrl = await toPng(standyRef.current, {
//         quality: 1,
//         pixelRatio: 4,
//         backgroundColor: "#ffffff",
//         cacheBust: true,
//       });

//       const link = document.createElement("a");
//       link.download = `${business?.legalName || business?.name || "google-review-standee"}-print-ready.png`;
//       link.href = dataUrl;
//       link.click();

//       toast.success("Print-ready standee exported", { id: toastId });
//     } catch (err) {
//       console.error(err);
//       toast.error("Export failed. Try again.", { id: toastId });
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#f8fafc]">
//         <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md">
//           <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_65%)]" />
//           <Loader2 className="relative animate-spin text-[#3b82f6]" size={30} />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#f8fafc] pb-24 font-sans text-[#0f172a] md:pb-12">
//       <Toaster position="top-right" />

//       <div className="pointer-events-none fixed inset-0 -z-10">
//         <div className="absolute left-[-12%] top-[-14%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_63%)] blur-2xl" />
//         <div className="absolute right-[-10%] top-[18%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.10),transparent_62%)] blur-2xl" />
//         <div className="absolute bottom-[-16%] left-[25%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08),transparent_64%)] blur-2xl" />
//       </div>

//       <MobileTabs activeMobileTab={activeMobileTab} setActiveMobileTab={setActiveMobileTab} />

//       <motion.main
//         variants={containerVariants}
//         initial="hidden"
//         animate="show"
//         className="mx-auto max-w-7xl space-y-6 p-4 md:space-y-8 md:p-8 lg:p-10"
//       >
//         <motion.header
//           variants={itemVariants}
//           className="relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white/80 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md md:p-7 lg:p-8"
//         >
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(59,130,246,0.10),transparent_34%),radial-gradient(circle_at_88%_15%,rgba(234,179,8,0.10),transparent_28%)]" />

//           <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//             <div className="max-w-3xl">
//               <PremiumBadge>Google review print console</PremiumBadge>

//               <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl md:text-6xl">
//                 Build a premium QR <span className="font-serif font-normal italic text-[#3b82f6]">standee</span> in seconds.
//               </h1>

//               <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">
//                 Design, preview, and export a print-ready Google Review QR standee that routes customers through your smart business node.
//               </p>
//             </div>

//             <div
//               className={`inline-flex w-fit items-center gap-2 rounded-xl border px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
//                 isShieldMode
//                   ? "border-red-200 bg-red-50 text-red-500"
//                   : "border-emerald-200 bg-emerald-50 text-emerald-600"
//               }`}
//             >
//               {isShieldMode ? <ShieldAlert size={15} /> : <Check size={15} />}
//               {isShieldMode ? "handoff required" : "google sync active"}
//             </div>
//           </div>
//         </motion.header>

//         <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
//           <motion.section
//             variants={itemVariants}
//             className={`lg:sticky lg:top-8 lg:col-span-5 ${activeMobileTab === "preview" ? "block" : "hidden md:block"}`}
//           >
//             <GlassPanel className="p-4 md:p-5">
//               <div className="mb-4 flex items-center justify-between gap-3">
//                 <div>
//                   <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-[#3b82f6]">
//                     live output
//                   </p>
//                   <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0f172a]">
//                     Standee preview
//                   </h2>
//                 </div>

//                 <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
//                   PNG / 4x
//                 </div>
//               </div>

//               <div className="flex justify-center rounded-[1.5rem] border border-black/5 bg-[#f8fafc] p-4 shadow-inner md:p-6">
//                 <GoogleReviewStandee business={business} bridgeUrl={bridgeUrl} standyRef={standyRef} texture={texture} />
//               </div>

//               <motion.button
//                 type="button"
//                 onClick={downloadFullStandy}
//                 whileHover={{ y: -2 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="group mt-5 hidden w-full items-center justify-center gap-2 rounded-xl bg-[#3b82f6] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-600 md:flex"
//               >
//                 Export print file
//                 <Download className="transition-transform duration-200 group-hover:translate-y-0.5" size={17} />
//               </motion.button>
//             </GlassPanel>
//           </motion.section>

//           <motion.section
//             variants={containerVariants}
//             className={`space-y-4 lg:col-span-7 ${activeMobileTab === "configure" ? "block" : "hidden md:block"}`}
//           >
//             <motion.div variants={itemVariants}>
//               <GlassPanel>
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <SectionTitle icon={<LinkIcon size={16} />} eyebrow="routing" title="Live routing node" />

//                   <a
//                     href={`/r/${business?.id || ""}`}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="group inline-flex items-center gap-1.5 rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#3b82f6] transition-all duration-200 hover:bg-[#3b82f6]/15"
//                   >
//                     test link
//                     <ExternalLink className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={12} />
//                   </a>
//                 </div>

//                 <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
//                   <code className="min-w-0 truncate font-mono text-[11px] font-semibold text-slate-600">{bridgeUrl}</code>
//                   <button
//                     type="button"
//                     onClick={copyBridgeUrl}
//                     className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition-all duration-200 hover:bg-slate-50 hover:text-[#3b82f6]"
//                     aria-label="Copy bridge URL"
//                   >
//                     <Copy size={15} />
//                   </button>
//                 </div>
//               </GlassPanel>
//             </motion.div>

//             <motion.div variants={itemVariants}>
//               <GlassPanel>
//                 <SectionTitle icon={<ImageIcon size={16} />} eyebrow="identity" title="Visual identity" />

//                 <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
//                   <button
//                     type="button"
//                     onClick={() => fileInputRef.current?.click()}
//                     className="group relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#3b82f6]/30 bg-[#3b82f6]/10 transition-all duration-200 hover:bg-[#3b82f6]/15"
//                   >
//                     <input
//                       ref={fileInputRef}
//                       type="file"
//                       onChange={handleLogoUpload}
//                       className="hidden"
//                       accept="image/*"
//                     />

//                     {business?.logoUrl ? (
//                       <img src={business.logoUrl} className="h-full w-full object-contain p-2" alt="Business logo" />
//                     ) : (
//                       <Upload className="text-[#3b82f6] transition-transform duration-200 group-hover:-translate-y-0.5" size={22} />
//                     )}

//                     {uploading && (
//                       <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
//                         <Loader2 className="animate-spin text-[#3b82f6]" size={18} />
//                       </div>
//                     )}
//                   </button>

//                   <ConfigInput
//                     label="Public display name"
//                     value={business?.legalName || ""}
//                     onChange={(value) => updateParameter("legalName", value)}
//                     placeholder="Business name shown on standee"
//                   />
//                 </div>
//               </GlassPanel>
//             </motion.div>

//             <motion.div variants={itemVariants}>
//               <GlassPanel>
//                 <SectionTitle icon={<Zap size={16} />} eyebrow="handoff" title="Google review destination" />

//                 <div className="mt-4">
//                   <ConfigInput
//                     label="Final Google review link"
//                     value={business?.googleReviewUrl || ""}
//                     onChange={(value) => updateParameter("googleReviewUrl", value)}
//                     placeholder="Paste your Google Maps review URL here"
//                   />
//                 </div>
//               </GlassPanel>
//             </motion.div>

//             <motion.div variants={itemVariants}>
//               <GlassPanel>
//                 <SectionTitle icon={<Type size={16} />} eyebrow="copy" title="Standee messaging" />

//                 <div className="mt-4">
//                   <ConfigInput
//                     label="Bottom tagline"
//                     value={business?.standTagline || ""}
//                     onChange={(value) => updateParameter("standTagline", value)}
//                     placeholder="e.g. Scan to share your experience"
//                   />
//                 </div>
//               </GlassPanel>
//             </motion.div>

//             <motion.div variants={itemVariants}>
//               <GlassPanel>
//                 <SectionTitle icon={<Palette size={16} />} eyebrow="style" title="Ambient texture" />

//                 <div className="mt-4 grid gap-2 sm:grid-cols-3">
//                   <TextureButton active={texture === "dots"} label="Soft dots" onClick={() => setTexture("dots")} />
//                   <TextureButton active={texture === "waves"} label="Halo waves" onClick={() => setTexture("waves")} />
//                   <TextureButton active={texture === "grid"} label="Clean grid" onClick={() => setTexture("grid")} />
//                 </div>
//               </GlassPanel>
//             </motion.div>

//             <motion.div variants={itemVariants}>
//               <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200/60 bg-white/95 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md">
//                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(59,130,246,0.08),transparent_35%)]" />

//                 <div className="relative">
//                   <SectionTitle icon={<Printer size={16} />} eyebrow="production" title="Print specifications" />

//                   <div className="mt-5 grid grid-cols-2 gap-4">
//                     <ProductionSpec label="Material" value="4mm PVC / Acrylic" />
//                     <ProductionSpec label="Profile" value={business?.category || "Google Reviews"} />
//                     <ProductionSpec label="Export" value="High-res PNG" />
//                     <ProductionSpec label="Technology" value="Smart QR routing" />
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.section>
//         </div>
//       </motion.main>

//       <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/60 bg-white/90 p-4 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.16)] backdrop-blur-md md:hidden">
//         <button
//           type="button"
//           onClick={downloadFullStandy}
//           className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b82f6] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 active:scale-[0.98]"
//         >
//           Export print file
//           <Download className="transition-transform duration-200 group-hover:translate-y-0.5" size={17} />
//         </button>
//       </div>
//     </div>
//   );
// }

// function GoogleReviewStandee({ business, bridgeUrl, standyRef, texture }) {
//   const displayName = business?.legalName || business?.name || "Your Business";
//   const tagline = business?.standTagline || "Scan to share your experience";

//   return (
//     <div
//       ref={standyRef}
//       className="relative flex h-[465px] w-[295px] flex-col overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.14)] sm:h-[520px] sm:w-[335px]"
//     >
//       <div className="absolute inset-0 bg-white" />
//       <div className="absolute inset-0 opacity-70" style={textureStyles[texture] || textureStyles.dots} />
//       <div className="absolute -left-24 -top-24 h-60 w-60 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.18),transparent_62%)]" />
//       <div className="absolute -right-24 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.16),transparent_62%)]" />
//       <div className="absolute bottom-[-90px] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08),transparent_64%)]" />

//       <div className="absolute left-0 top-0 z-20 flex h-1.5 w-full">
//         {googleColors.map((color) => (
//           <div key={color} className="h-full flex-1" style={{ backgroundColor: color }} />
//         ))}
//       </div>

//       <div className="relative z-10 flex h-full min-h-0 w-full flex-col items-center">
//         <div className="w-full shrink-0 px-5 pt-5 text-center sm:pt-6">
//           <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1.5">
//             <span className="relative flex h-2 w-2">
//               <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-50" />
//               <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3b82f6]" />
//             </span>
//             <span className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-[#3b82f6]">
//               Google Review
//             </span>
//           </div>

//           <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/70 bg-white p-3 shadow-[0_14px_35px_-12px_rgba(0,0,0,0.25)] sm:h-16 sm:w-16">
//             {business?.logoUrl ? (
//               <img src={business.logoUrl} alt="Business logo" className="h-full w-full object-contain" />
//             ) : (
//               <span className="font-display text-3xl font-bold leading-none text-[#4285F4]">G</span>
//             )}
//           </div>

//           <div className="mb-1.5 flex items-center justify-center gap-0.5">
//             {Array.from({ length: 5 }).map((_, index) => (
//               <Star key={index} size={13} className="fill-[#eab308] text-[#eab308] drop-shadow-sm sm:h-3.5 sm:w-3.5" />
//             ))}
//           </div>

//           <h2 className="font-display text-[15px] font-bold leading-[1.12] tracking-tight text-[#0f172a] sm:text-[18px]">
//             Scan to Rate Us on{" "}
//             <span className="font-bold tracking-[-0.06em]">
//               <span className="text-[#4285F4]">G</span>
//               <span className="text-[#EA4335]">o</span>
//               <span className="text-[#FBBC05]">o</span>
//               <span className="text-[#4285F4]">g</span>
//               <span className="text-[#34A853]">l</span>
//               <span className="text-[#EA4335]">e</span>
//             </span>
//           </h2>

//           <p className="mx-auto mt-1 max-w-[245px] truncate text-[12px] font-semibold leading-relaxed text-[#64748b] sm:text-[13px]">
//             {displayName}
//           </p>
//         </div>

//         <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col items-center justify-center px-7 py-2">
//           <div className="relative flex h-[174px] w-[174px] shrink-0 items-center justify-center sm:h-[212px] sm:w-[212px]">
//             <div className="absolute inset-[-12px] rounded-[30px] bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.14),transparent_68%)]" />

//             <StandeeCorner className="-left-2.5 -top-2.5 border-l-[#ef4444] border-t-[#ef4444]" />
//             <StandeeCorner className="-right-2.5 -top-2.5 rotate-90 border-l-[#3b82f6] border-t-[#3b82f6]" />
//             <StandeeCorner className="-bottom-2.5 -right-2.5 rotate-180 border-l-[#22c55e] border-t-[#22c55e]" />
//             <StandeeCorner className="-bottom-2.5 -left-2.5 -rotate-90 border-l-[#eab308] border-t-[#eab308]" />

//             <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[24px] border border-slate-200/70 bg-white p-4 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.24)] sm:p-5">
//               <QRCodeCanvas
//                 value={bridgeUrl}
//                 size={512}
//                 level="H"
//                 includeMargin={false}
//                 fgColor="#0f172a"
//                 bgColor="#ffffff"
//                 style={{
//                   width: "100%",
//                   height: "100%",
//                   display: "block",
//                 }}
//               />
//             </div>
//           </div>

          
//         </div>

//         <div className="relative z-10 w-full shrink-0 px-5 pb-4 text-center sm:pb-5">
//           <p className="select-none font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-slate-500 sm:text-[9px]">
//             {tagline}
//           </p>

//           <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
//             <Sparkles size={12} className="text-[#3b82f6]" />
//             <span className="font-mono font-bold uppercase tracking-[0.16em]">powered by Brandsync</span>
//           </div>
//         </div>
//       </div>

//       <div className="absolute bottom-0 left-0 z-20 flex h-1.5 w-full">
//         {googleColors.map((color) => (
//           <div key={color} className="h-full flex-1" style={{ backgroundColor: color }} />
//         ))}
//       </div>
//     </div>
//   );
// }

// function MobileTabs({ activeMobileTab, setActiveMobileTab }) {
//   return (
//     <div className="sticky top-0 z-40 flex gap-2 border-b border-slate-200/60 bg-white/90 p-3.5 shadow-sm backdrop-blur-md md:hidden">
//       <button
//         type="button"
//         onClick={() => setActiveMobileTab("preview")}
//         className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
//           activeMobileTab === "preview"
//             ? "bg-[#3b82f6] text-white shadow-sm"
//             : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
//         }`}
//       >
//         <Eye size={16} /> Preview
//       </button>

//       <button
//         type="button"
//         onClick={() => setActiveMobileTab("configure")}
//         className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
//           activeMobileTab === "configure"
//             ? "bg-[#3b82f6] text-white shadow-sm"
//             : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
//         }`}
//       >
//         <SlidersHorizontal size={16} /> Configure
//       </button>
//     </div>
//   );
// }

// function PremiumBadge({ children }) {
//   return (
//     <div className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#3b82f6]">
//       <span className="relative flex h-2 w-2">
//         <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-50" />
//         <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3b82f6]" />
//       </span>
//       {children}
//     </div>
//   );
// }

// function GlassPanel({ children, className = "" }) {
//   return (
//     <div
//       className={`rounded-[1.5rem] border border-slate-200/60 bg-white/80 p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// function SectionTitle({ icon, eyebrow, title }) {
//   return (
//     <div className="flex items-center gap-3">
//       <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">
//         {icon}
//       </div>
//       <div>
//         <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-[#3b82f6]">{eyebrow}</p>
//         <h3 className="font-display text-base font-bold tracking-tight text-[#0f172a]">{title}</h3>
//       </div>
//     </div>
//   );
// }

// function ConfigInput({ label, value, onChange, placeholder }) {
//   return (
//     <div className="w-full space-y-1.5">
//       <label className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-slate-500">{label}</label>
//       <input
//         type="text"
//         value={value}
//         placeholder={placeholder}
//         onChange={(event) => onChange(event.target.value)}
//         className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6]/40 focus:bg-white focus:ring-4 focus:ring-[#3b82f6]/10"
//       />
//     </div>
//   );
// }

// function TextureButton({ active, label, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`rounded-xl border px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-all duration-200 ${
//         active
//           ? "border-[#3b82f6]/30 bg-[#3b82f6] text-white shadow-sm"
//           : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
//       }`}
//     >
//       {label}
//     </button>
//   );
// }

// function ProductionSpec({ label, value }) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
//       <p className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-slate-500">{label}</p>
//       <p className="mt-1 truncate text-[13px] font-semibold text-[#0f172a]">{value}</p>
//     </div>
//   );
// }

// function GoogleLetter() {
//   return (
//     <span className="font-display text-5xl font-bold leading-none tracking-tight">
//       <span className="text-[#4285F4]">G</span>
//     </span>
//   );
// }

// function GoogleWordmark({ className = "" }) {
//   return (
//     <div className={`font-display font-bold leading-none tracking-[-0.08em] ${className}`} aria-label="Google">
//       <span className="text-[#4285F4]">G</span>
//       <span className="text-[#EA4335]">o</span>
//       <span className="text-[#FBBC05]">o</span>
//       <span className="text-[#4285F4]">g</span>
//       <span className="text-[#34A853]">l</span>
//       <span className="text-[#EA4335]">e</span>
//     </div>
//   );
// }

// function StandeeCorner({ className = "" }) {
//   return <span className={`absolute z-20 h-9 w-9 rounded-tl-xl border-l-[4px] border-t-[4px] ${className}`} />;
// }


export const dynamic = "force-dynamic";

import { db } from "@/db";
import { locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import QRManagerClient from "./QRManagerClient";
import { MapPin } from "lucide-react";
import Link from "next/link";

export default async function QRManagerPage({ searchParams }) {
  const session = await auth();
  if (!session?.user?.id) return null;

  // Wait for searchParams (Next.js 15 requirement)
  const resolvedParams = await searchParams;
  const initialLocationId = resolvedParams?.location || null;

  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
  }

  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id));

  if (businessLocations.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center bg-white rounded-2xl border border-slate-200 shadow-sm mt-10">
        <MapPin size={48} className="mx-auto text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">No Locations Found</h2>
        <p className="text-sm text-slate-500 mb-6">You need to add at least one location before generating QR codes.</p>
        <Link 
          href="/dashboard/reviews" 
          className="px-6 py-3 bg-[#3956BC] text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
        >
          Go to Dashboard to Add Location
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto font-['Poppins',sans-serif] animate-in fade-in duration-500">
      <QRManagerClient 
        locations={businessLocations} 
        initialLocationId={initialLocationId} 
        businessName={userBusiness.businessName}
      />
    </div>
  );
}