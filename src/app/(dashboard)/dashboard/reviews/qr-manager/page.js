
// "use client";

// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import QRCode from "qrcode";
// import { toBlob } from "html-to-image";

// import {
//   ArrowLeft,
//   Check,
//   Type,
//   Clipboard,
//   Download,
//   Loader2,
//   Palette,
//   QrCode,
//   RefreshCw,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";

// /* =========================================================
//    CORE
// ========================================================= */
// const BRAND = "#3956BC";

// const STANDEE = {
//   width: 600,
//   height: 840,
//   physicalWidth: "127mm",
//   physicalHeight: "178mm",
//   exportWidth: 1500,
//   exportHeight: 2100,
//   label: "5 × 7 in Counter Standee",
// };

// /* =========================================================
//    THEMES
// ========================================================= */
// const THEMES = {
//   clean: {
//     id: "clean", label: "Clean White", description: "Minimal & professional",
//     bg: "#FFFFFF", text: "#111827", sub: "#64748B", line: "#E2E8F0",
//     accent: "#3956BC", qrColor: "#111827", ctaText: "#FFFFFF",
//     qr: { module: "square", finder: "square", frame: "none", badge: "standard", padding: 12, radius: 4, shadow: "0 14px 30px rgba(15,23,42,.08)" },
//     googleBar: true,
//   },
//   brand: {
//     id: "brand", label: "Brand Blue", description: "Modern & branded",
//     bg: "#F3F7FF", text: "#0F172A", sub: "#5B6B83", line: "#D7E3FF",
//     accent: "#3956BC", qrColor: "#0F172A", ctaText: "#FFFFFF",
//     qr: { module: "rounded", finder: "rounded", frame: "soft", badge: "brand", padding: 14, radius: 8, shadow: "0 18px 38px rgba(57,86,188,.14)" },
//     googleBar: true,
//   },
//   google: {
//     id: "google", label: "Google Style", description: "Clean Google-inspired",
//     bg: "#FFFFFF", text: "#202124", sub: "#5F6368", line: "#E8EAED",
//     accent: "#4285F4", qrColor: "#202124", ctaText: "#FFFFFF",
//     qr: { module: "soft", finder: "google", frame: "google", badge: "google", padding: 16, radius: 10, shadow: "0 16px 34px rgba(66,133,244,.14)" },
//     googleBar: true,
//   },
//   emerald: {
//     id: "emerald", label: "Emerald", description: "Fresh & trustworthy",
//     bg: "#F3FBF6", text: "#103421", sub: "#587565", line: "#D6EADB",
//     accent: "#16834D", qrColor: "#123B28", ctaText: "#FFFFFF",
//     qr: { module: "dot", finder: "rounded", frame: "soft", badge: "light", padding: 15, radius: 10, shadow: "0 18px 36px rgba(22,131,77,.14)" },
//     googleBar: false,
//   },
//   royal: {
//     id: "royal", label: "Royal", description: "Premium & elegant",
//     bg: "#F7F5FF", text: "#211A45", sub: "#6F678A", line: "#E3DDF8",
//     accent: "#6D4AFF", qrColor: "#231653", ctaText: "#FFFFFF",
//     qr: { module: "diamond", finder: "rounded", frame: "premium", badge: "premium", padding: 16, radius: 12, shadow: "0 20px 42px rgba(109,74,255,.18)" },
//     googleBar: false,
//   },
//   warm: {
//     id: "warm", label: "Warm", description: "Friendly & welcoming",
//     bg: "#FFF9F3", text: "#3B2517", sub: "#7D6655", line: "#F1DED0",
//     accent: "#C66B2E", qrColor: "#402516", ctaText: "#FFFFFF",
//     qr: { module: "rounded", finder: "soft", frame: "warm", badge: "light", padding: 14, radius: 9, shadow: "0 18px 36px rgba(198,107,46,.15)" },
//     googleBar: false,
//   },
//   midnight: {
//     id: "midnight", label: "Midnight", description: "Bold & premium",
//     bg: "#0B1220", text: "#FFFFFF", sub: "#A9B6C8", line: "#2A3951",
//     accent: "#5D8BFF", qrColor: "#0F172A", ctaText: "#FFFFFF",
//     qr: { module: "dot", finder: "neon", frame: "dark", badge: "dark", padding: 16, radius: 12, shadow: "0 20px 44px rgba(0,0,0,.35)" },
//     googleBar: true,
//   },
// };

// const QR_COLORS = ["#0F172A", BRAND, "#4285F4", "#16834D"];

// /* =========================================================
//    HELPERS
// ========================================================= */
// function cleanSourceTag(value) {
//   return String(value || "").trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9_-]/g, "").slice(0, 50);
// }

// function getSafeOrigin(baseUrl) {
//   const configured = String(baseUrl || "").trim().replace(/\/+$/, "");
//   if (configured) return configured;
//   if (typeof window !== "undefined") return window.location.origin;
//   return "";
// }

// /* =========================================================
//    QR DRAW
// ========================================================= */
// function drawStyledQr(canvas, value, { color = "#0F172A" } = {}) {
//   if (!canvas || !value) return;
//   const qr = QRCode.create(value, { errorCorrectionLevel: "H" });
//   const modules = qr.modules;
//   const count = modules.size;
//   const size = 1000;
//   const quiet = 58;
//   const usable = size - quiet * 2;
//   const cell = usable / count;

//   canvas.width = size;
//   canvas.height = size;
//   const ctx = canvas.getContext("2d");
//   if (!ctx) return;

//   ctx.clearRect(0, 0, size, size);
//   ctx.fillStyle = "#FFFFFF";
//   ctx.fillRect(0, 0, size, size);

//   const finderPositions = [[0, 0], [count - 7, 0], [0, count - 7]];
//   const inFinder = (row, col) => finderPositions.some(([fx, fy]) => col >= fx && col < fx + 7 && row >= fy && row < fy + 7);

//   ctx.fillStyle = color;
//   for (let row = 0; row < count; row += 1) {
//     for (let col = 0; col < count; col += 1) {
//       if (!modules.get(row, col) || inFinder(row, col)) continue;
//       const x = quiet + col * cell;
//       const y = quiet + row * cell;
//       ctx.fillRect(x, y, cell, cell);
//     }
//   }

//   const drawFinder = (fx, fy) => {
//     const x = quiet + fx * cell;
//     const y = quiet + fy * cell;
//     const outer = cell * 7;
//     ctx.fillStyle = color;
//     ctx.fillRect(x, y, outer, outer);
//     ctx.fillStyle = "#FFFFFF";
//     const middle = cell * 1.12;
//     ctx.fillRect(x + middle, y + middle, outer - middle * 2, outer - middle * 2);
//     ctx.fillStyle = color;
//     const center = cell * 2.28;
//     ctx.fillRect(x + center, y + center, outer - center * 2, outer - center * 2);
//   };
//   finderPositions.forEach(([x, y]) => drawFinder(x, y));
// }

// function StyledQr({ value, color, size, showBadge }) {
//   const canvasRef = useRef(null);
//   useEffect(() => {
//     if (!canvasRef.current || !value) return;
//     drawStyledQr(canvasRef.current, value, { color });
//   }, [value, color]);

//   return (
//     <div style={{ position: "relative", width: size, height: size, background: "#FFFFFF", flexShrink: 0 }}>
//       <canvas ref={canvasRef} width={1000} height={1000} className="block h-full w-full" />
//       {showBadge && value && (
//         <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: Math.max(42, size * 0.13), height: Math.max(42, size * 0.13), border: "5px solid white", borderRadius: "18%", background: "#FFFFFF", boxShadow: "0 4px 14px rgba(15,23,42,.12)", display: "grid", placeItems: "center" }}>
//           <img src="/Google_review.png" alt="" style={{ width: "78%", height: "78%", objectFit: "contain", display: "block" }} />
//         </div>
//       )}
//     </div>
//   );
// }

// function StandeeCanvas({ theme, accent, headline, subline, businessName, tagline, gatewayUrl, qrColor, showBadge, showSteps, innerRef }) {
//   const T = THEMES[theme] || THEMES.brand;
//   const dark = theme === "midnight";
//   const qrSize = 390;
//   const footerLogo = dark ? "/blackbglog.png" : "/whitebglogo.png";

//   return (
//     <div ref={innerRef} style={{ width: `${STANDEE.width}px`, height: `${STANDEE.height}px`, position: "relative", overflow: "hidden", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", background: theme === "brand" ? "linear-gradient(150deg,#F2F6FF 0%,#FFFFFF 74%)" : theme === "google" ? "#FFFFFF" : T.bg, color: T.text, border: `1px solid ${T.line}`, borderRadius: "0px", padding: "20px 30px 74px", fontFamily: "Manrope, Inter, system-ui, sans-serif" }}>
//       {T.googleBar && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "6px", background: "linear-gradient(90deg,#4285F4 0%,#EA4335 33%,#FBBC04 66%,#34A853 100%)" }} />}
//       <div style={{ position: "absolute", right: "-45px", top: "35px", width: "170px", height: "170px", borderRadius: "999px", background: `${accent}12`, filter: "blur(42px)", pointerEvents: "none" }} />
      
//       <div style={{ position: "relative", zIndex: 2, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
//         <img src="/Google_review.png" alt="Google Review" style={{ width: "190px", height: "120px", objectFit: "contain", display: "block" }} />
//         <div style={{ width: "100%", marginTop: "8px", textAlign: "center", color: T.text, fontSize: "42px", lineHeight: "1.1", fontWeight: 900, letterSpacing: "-0.04em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)" }}>{businessName}</div>
//         <div style={{ maxWidth: "96%", margin: "8px auto 0", textAlign: "center", color: T.text, opacity: 0.9, fontSize: "18px", lineHeight: "1.3", fontWeight: 500, letterSpacing: "-0.01em" }}>{headline}</div>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginTop: "12px" }}>
//           {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ color: "#FFB000", fontSize: "26px", lineHeight: "1", filter: "drop-shadow(0px 2px 4px rgba(255, 176, 0, 0.3))" }}>★</span>)}
//         </div>
//         {subline && <div style={{ maxWidth: "90%", margin: "12px auto 0", textAlign: "center", color: T.sub, fontSize: "15px", lineHeight: "1.4", fontWeight: 400 }}>{subline}</div>}
//         <div style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", margin: "6px auto 0", padding: "1px", background: "#FFFFFF", border: `1px solid ${T.line}`, borderRadius: "6px", boxShadow: dark ? "0 10px 24px rgba(0, 0, 0, 0.3)" : "0 10px 24px rgba(15, 23, 42, 0.08)" }}>
//           <StyledQr value={gatewayUrl} color={qrColor} size={qrSize} showBadge={showBadge} />
//         </div>
//         <div style={{ marginTop: "10px", padding: "11px 26px", minWidth: "170px", borderRadius: "999px", background: accent, color: "#fffffe", fontSize: "15px", lineHeight: "1", fontWeight: 600, textAlign: "center" }}>{tagline}</div>
//         {showSteps && <div style={{ marginTop: "9px", color: T.sub, fontSize: "10px", fontWeight: 500, lineHeight: "1" }}>1. Scan • 2. Rate • 3. Share</div>}
//       </div>

//       <div style={{ position: "absolute", left: "10px", right: "10px", bottom: "12px", paddingTop: "8px", borderTop: `1px solid ${T.line}`, display: "flex", alignItems: "center", justifyContent: "center", gap: "2px" }}>
//         <span style={{ color: T.sub, fontSize: "8px", lineHeight: "1", fontWeight: 400 }}>Powered by</span>
//         <img src={footerLogo} alt="BrandSync" style={{ width: "105px", height: "18px", objectFit: "contain", display: "block" }} />
//       </div>
//     </div>
//   );
// }

// function ThemePreview({ themeItem, active }) {
//   return (
//     <div className="relative h-[92px] overflow-hidden" style={{ background: themeItem.bg }}>
//       {themeItem.googleBar && <div className="absolute left-0 right-0 top-0 h-[2px]" style={{ background: "linear-gradient(90deg,#4285F4 0%,#EA4335 33%,#FBBC04 66%,#34A853 100%)" }} />}
//       <div className="absolute left-1/2 top-1/2 w-[62px] -translate-x-1/2 -translate-y-1/2">
//         <div className="relative overflow-hidden rounded-[7px] border shadow-sm" style={{ background: themeItem.bg, borderColor: themeItem.line }}>
//           <div className="flex flex-col items-center px-2 pb-2 pt-2">
//             <div className="mb-1 h-[5px] w-[28px] rounded-full" style={{ background: themeItem.accent }} />
//             <div className="h-[4px] w-[38px] rounded-full" style={{ background: themeItem.text }} />
//             <div className="mt-[2px] h-[2px] w-[25px] rounded-full" style={{ background: themeItem.sub, opacity: 0.5 }} />
//             <div className="mt-[3px] flex gap-[1px]">
//               {[0, 1, 2, 3, 4].map((star) => <span key={star} className="text-[5px] leading-none text-[#FBBC04]">★</span>)}
//             </div>
//             <div className="relative mt-[4px] flex items-center justify-center rounded-[4px] bg-white p-[2px] shadow-sm">
//               <div className="relative h-[28px] w-[28px]">
//                 <div className="grid h-full w-full grid-cols-7 gap-[1px]">
//                   {[1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1].map((cell, index) => (
//                     <span key={index} className="block" style={{ backgroundColor: cell ? themeItem.qrColor : "transparent", borderRadius: themeItem.qr?.module === "dot" ? "999px" : themeItem.qr?.module === "rounded" ? "1px" : "0px" }} />
//                   ))}
//                 </div>
//                 <div className="absolute left-1/2 top-1/2 grid h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2px] border border-white bg-white shadow-sm">
//                   <img src="/Google_review.png" alt="" className="h-[5px] w-[5px] object-contain" />
//                 </div>
//               </div>
//             </div>
//             <div className="mt-[4px] h-[5px] w-[32px] rounded-full" style={{ background: themeItem.accent }} />
//           </div>
//         </div>
//       </div>
//       {active && <div className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-[#3956BC] text-white shadow-sm"><Check size={11} /></div>}
//     </div>
//   );
// }

// function waitForImages(root, timeoutMs = 12000) {
//   const images = Array.from(root.querySelectorAll("img"));
//   if (!images.length) return Promise.resolve();
//   return Promise.all(images.map((img) => new Promise((resolve) => {
//     if (img.complete && img.naturalWidth > 0) { resolve(); return; }
//     let finished = false;
//     const finish = () => { if (finished) return; finished = true; img.removeEventListener("load", finish); img.removeEventListener("error", finish); resolve(); };
//     img.addEventListener("load", finish, { once: true });
//     img.addEventListener("error", finish, { once: true });
//     window.setTimeout(finish, timeoutMs);
//   })));
// }

// function waitForQrCanvas(root, timeoutMs = 12000) {
//   return new Promise((resolve) => {
//     const started = Date.now();
//     const check = () => {
//       const canvas = root.querySelector("canvas");
//       if (canvas && canvas.width > 0 && canvas.height > 0) {
//         try {
//           const ctx = canvas.getContext("2d");
//           if (ctx) {
//             const pixel = ctx.getImageData(Math.floor(canvas.width / 2), Math.floor(canvas.height / 2), 1, 1).data;
//             if (pixel && pixel.length === 4) { resolve(); return; }
//           }
//         } catch { }
//       }
//       if (Date.now() - started > timeoutMs) { resolve(); return; }
//       requestAnimationFrame(check);
//     };
//     check();
//   });
// }

// /* =========================================================
//    PAGE
// ========================================================= */
// export default function StandeeStudioPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [theme, setTheme] = useState(searchParams.get("theme") || "brand");
//   const [accent, setAccent] = useState(searchParams.get("accent") || BRAND);
//   const [qrColor, setQrColor] = useState(searchParams.get("qrColor") || "#0F172A");
//   const [showBadge, setShowBadge] = useState(searchParams.get("badge") !== "0");
//   const [showSteps, setShowSteps] = useState(searchParams.get("steps") !== "0");
//   const [headline, setHeadline] = useState(searchParams.get("headline") || "Review us on Google");
//   const [subline, setSubline] = useState(searchParams.get("subline") || "Your feedback helps our business grow.");
//   const [tagline, setTagline] = useState(searchParams.get("tagline") || "Scan to share your Review");
//   const [sourceTag, setSourceTag] = useState(searchParams.get("source") || "");
//   const [reviewToken, setReviewToken] =
//   useState("");

//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [copied, setCopied] = useState(false);
//   const [busy, setBusy] = useState(false);

//   const standeeRef = useRef(null);
//   const standeeExportRef = useRef(null);

//   const loadDashboard = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");
//       const response = await fetch("/api/dashboard", { cache: "no-store" });
//       if (response.status === 401) { router.push("/"); return; }
//       const json = await response.json();
//       if (json.error) throw new Error(json.error);
//       setData(json);
//     } catch (err) {
//       console.error("QR_STUDIO_ERROR:", err);
//       setError(err?.message || "Unable to load QR Studio.");
//     } finally {
//       setLoading(false);
//     }
//   }, [router]);

//   useEffect(() => {
//     loadDashboard();
//   }, [loadDashboard]);

//   const business = data?.business;
//   const businessName = business?.businessName || business?.name || "Your Business";
//   const baseUrl = data?.baseUrl || "";

//   /* =======================================================
//      REVIEW URL (FIXED TO USE BUSINESS ID INSTEAD OF LOCATION UUID)
//   ======================================================== */
// useEffect(() => {
//   fetch(
//     "/api/review-link",
//     {
//       cache: "no-store",
//     }
//   )
//     .then((res) => res.json())
//     .then((data) => {
//       if (data?.token) {
//         setReviewToken(
//           data.token
//         );
//       }
//     })
//     .catch(() => {});
// }, []);
// const gatewayUrl = useMemo(() => {
//   if (!reviewToken) return "";

//   const origin =
//     getSafeOrigin(baseUrl);

//   if (!origin) return "";

//   const source =
//     cleanSourceTag(sourceTag);

//   const query = source
//     ? `?src=${encodeURIComponent(source)}`
//     : "";

//   return `${origin}/review/${reviewToken}${query}`;
// }, [
//   reviewToken,
//   baseUrl,
//   sourceTag,
// ]);
//   const copyGateway = async () => {
//     if (!gatewayUrl) return;
//     try {
//       await navigator.clipboard.writeText(gatewayUrl);
//       setCopied(true);
//       window.setTimeout(() => setCopied(false), 2000);
//     } catch {
//       window.alert("Unable to copy URL.");
//     }
//   };

//   const selectTheme = (themeId) => {
//     const selected = THEMES[themeId];
//     if (!selected) return;
//     setTheme(themeId);
//     setAccent(selected.accent);
//     setQrColor(selected.qrColor);
//   };

//   const downloadStandee = async () => {
//     if (busy) return;
//     if (!gatewayUrl) { window.alert("Customer review link is not available."); return; }
//     const exportElement = standeeExportRef.current;
//     if (!exportElement) { window.alert("Standee export is not ready yet."); return; }
//     setBusy(true);

//     try {
//       if (document.fonts?.ready) { try { await document.fonts.ready; } catch { } }
//       await waitForImages(exportElement);
//       await waitForQrCanvas(exportElement);
//       await new Promise((resolve) => { requestAnimationFrame(() => { requestAnimationFrame(() => { resolve(); }); }); });

//       const rect = exportElement.getBoundingClientRect();
//       if (rect.width !== STANDEE.width || rect.height !== STANDEE.height) {
//         exportElement.style.width = `${STANDEE.width}px`;
//         exportElement.style.height = `${STANDEE.height}px`;
//       }

//       const blob = await toBlob(exportElement, {
//         cacheBust: true,
//         backgroundColor: theme === "brand" ? "#F3F7FF" : theme === "google" ? "#FFFFFF" : THEMES[theme]?.bg || "#FFFFFF",
//         width: STANDEE.width, height: STANDEE.height, canvasWidth: STANDEE.exportWidth, canvasHeight: STANDEE.exportHeight, pixelRatio: 1,
//         style: { transform: "none", transformOrigin: "top left", margin: "0", left: "0", top: "0" },
//       });

//       if (!blob || blob.size === 0) throw new Error("PNG generation failed.");

//       const safeName = String(businessName || "business").trim().replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
//       const fileName = `${safeName || "business"}_google_review_standee_5x7.png`;
//       const objectUrl = URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = objectUrl; link.download = fileName; link.style.display = "none";
//       document.body.appendChild(link); link.click(); link.remove();
//       window.setTimeout(() => { URL.revokeObjectURL(objectUrl); }, 1500);
//     } catch (exportError) {
//       console.error("STANDEE_EXPORT_ERROR:", exportError);
//       window.alert(exportError?.message || "Unable to download the standee.");
//     } finally {
//       setBusy(false);
//     }
//   };

//   if (loading) {
//     return (
//       <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
//         <div className="grid gap-5 lg:grid-cols-12">
//           <div className="order-2 h-[700px] animate-pulse rounded-[1.5rem] bg-white lg:order-1 lg:col-span-7" />
//           <div className="order-1 h-[700px] animate-pulse rounded-[1.5rem] bg-white lg:order-2 lg:col-span-5" />
//         </div>
//       </main>
//     );
//   }

//   if (error) {
//     return (
//       <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
//         <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:rounded-[2rem]">
//           <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-500">
//             <QrCode size={19} />
//           </div>
//           <h1 className="mt-4 text-xl font-semibold text-slate-900">QR Studio could not load</h1>
//           <p className="mt-2 text-sm text-slate-500">{error}</p>
//           <button type="button" onClick={loadDashboard} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium text-white">
//             <RefreshCw size={14} /> Try again
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="mx-auto w-full max-w-[1380px] overflow-x-hidden px-3 py-4 sm:px-5 sm:py-6 lg:px-8">
//       <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//         <div className="min-w-0">
//           <Link href="/dashboard/reviews" className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400 transition-colors hover:text-[#3956BC]">
//             <ArrowLeft size={13} /> Reviews
//           </Link>
//           <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Google Review QR</h1>
//           <p className="mt-1 text-xs font-normal leading-relaxed text-slate-500">Create a professional 5 × 7 in review standee.</p>
//         </div>
//       </header>

//       <section className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm sm:rounded-[2rem]">
//         <div className="grid lg:grid-cols-12">
          
//           <div className="order-2 min-w-0 lg:order-1 lg:col-span-7 lg:border-r lg:border-slate-100">
//             <div className="relative w-full">
//               <div className="flex items-center justify-between px-2 py-2 sm:px-3 sm:py-3">
//                 <p className="text-[8px] font-medium text-slate-400">Live preview</p>
//                 <button type="button" onClick={downloadStandee} disabled={busy} className="inline-flex items-center gap-1.5 rounded-xl bg-[#3956BC] px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3049A5] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:py-2.5">
//                   {busy ? <Loader2 size={13} className="animate-spin" /> : <Download size={14} />}
//                   {busy ? "Preparing..." : "Download"}
//                 </button>
//               </div>
//               <div className="flex w-full justify-center overflow-hidden bg-white px-1 pb-2 pt-1 sm:px-2 sm:pb-3 sm:pt-3 lg:px-4 lg:pb-6 lg:pt-6">
//                 <div className="relative h-[403px] w-[288px] shrink-0 sm:h-[454px] sm:w-[324px] md:h-[496px] md:w-[354px] lg:h-[538px] lg:w-[408px] xl:h-[571px] xl:w-[432px]">
//                   <div className="absolute left-1/2 top-0 -translate-x-1/2">
//                     <div className="origin-top scale-[0.48] sm:scale-[0.54] md:scale-[0.59] lg:scale-[0.64] xl:scale-[0.68]">
//                       <div ref={standeeRef} className="pointer-events-none">
//                         <StandeeCanvas theme={theme} accent={accent} headline={headline} subline={subline} businessName={businessName} tagline={tagline} gatewayUrl={gatewayUrl} qrColor={qrColor} showBadge={showBadge} showSteps={showSteps} />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
//             <div className="p-4 sm:p-6">
              
//               <div className="mt-5 border-t border-slate-100 pt-5">
//                 <div className="flex items-start justify-between gap-3">
//                   <div className="flex items-center gap-2">
//                     <div className="grid h-8 w-8 place-items-center rounded-lg bg-violet-50 text-violet-600"><Sparkles size={14} /></div>
//                     <div><h2 className="text-sm font-semibold text-slate-900">Standee theme</h2><p className="mt-0.5 text-[8px] font-medium text-slate-400">Choose a professional visual style</p></div>
//                   </div>
//                 </div>
//                 <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
//                   {Object.entries(THEMES).map(([themeId, themeItem]) => {
//                     const active = theme === themeId;
//                     return (
//                       <button key={themeId} type="button" onClick={() => selectTheme(themeId)} className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-200 ${active ? "border-[#3956BC] shadow-[0_8px_24px_rgba(57,86,188,0.14)]" : "border-slate-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"}`}>
//                         <ThemePreview themeItem={themeItem} active={active} />
//                         <div className="bg-white px-3 py-2.5">
//                           <div className="flex items-center justify-between gap-2">
//                             <p className={`truncate text-[10px] font-semibold ${active ? "text-[#3956BC]" : "text-slate-700"}`}>{themeItem.label}</p>
//                             <span className="h-4 w-4 shrink-0 rounded-full border border-white ring-1 ring-slate-200" style={{ background: themeItem.accent }} />
//                           </div>
//                           <p className="mt-0.5 truncate text-[8px] font-medium text-slate-400">{themeItem.description}</p>
//                         </div>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               <div className="mt-5 border-t border-slate-100 pt-5">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2"><QrCode size={15} className="text-slate-500" /><h2 className="text-sm font-semibold text-slate-900">QR color</h2></div>
//                   <span className="text-[8px] font-medium text-slate-400">Keep it readable</span>
//                 </div>
//                 <div className="mt-3 flex flex-wrap items-center gap-2">
//                   {QR_COLORS.map((color) => (
//                     <button key={color} type="button" onClick={() => setQrColor(color)} className={`h-7 w-7 rounded-full border-2 border-white transition-all hover:scale-105 ${qrColor === color ? "ring-2 ring-slate-400 ring-offset-1" : ""}`} style={{ backgroundColor: color }} />
//                   ))}
//                 </div>
//               </div>

//               <div className="mt-5 border-t border-slate-100 pt-5">
//                 <div className="flex items-start justify-between gap-3">
//                   <div><div className="flex items-center gap-2"><Type size={15} className="text-slate-500" /><h2 className="text-sm font-semibold text-slate-900">Standee content</h2></div><p className="mt-1 text-[9px] font-normal text-slate-400">Update the text customers see on your standee.</p></div>
//                 </div>
//                 <div className="mt-4 space-y-3">
//                   <div><label className="mb-1.5 block text-[9px] font-medium text-slate-500">Headline</label><input value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="Review us on Google" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10" /></div>
//                   <div><label className="mb-1.5 block text-[9px] font-medium text-slate-500">Supporting text</label><textarea value={subline} onChange={(e) => setSubline(e.target.value)} rows={2} placeholder="Your feedback helps our business grow." className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium leading-relaxed text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10" /></div>
//                   <div><label className="mb-1.5 block text-[9px] font-medium text-slate-500">Scan button text</label><input value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="Scan to share your Review" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10" /></div>
//                 </div>
//               </div>

//               <div className="mt-5 border-t border-slate-100 pt-5">
//                 <div className="flex items-center gap-2"><Palette size={15} className="text-slate-500" /><h2 className="text-sm font-semibold text-slate-900">Standee options</h2></div>
//                 <div className="mt-3 space-y-2">
//                   <button type="button" onClick={() => setShowBadge((v) => !v)} className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${showBadge ? "border-blue-100 bg-blue-50/50" : "border-slate-200 bg-white"}`}>
//                     <div><p className="text-[10px] font-medium text-slate-700">Google logo in QR</p><p className="mt-0.5 text-[8px] text-slate-400">Display a branded center badge.</p></div>
//                     <span className={`relative h-5 w-9 rounded-full transition-all ${showBadge ? "bg-[#3956BC]" : "bg-slate-200"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${showBadge ? "left-4" : "left-0.5"}`} /></span>
//                   </button>
//                   <button type="button" onClick={() => setShowSteps((v) => !v)} className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${showSteps ? "border-blue-100 bg-blue-50/50" : "border-slate-200 bg-white"}`}>
//                     <div><p className="text-[10px] font-medium text-slate-700">Review steps</p><p className="mt-0.5 text-[8px] text-slate-400">Show Scan · Rate · Share below the CTA.</p></div>
//                     <span className={`relative h-5 w-9 rounded-full transition-all ${showSteps ? "bg-[#3956BC]" : "bg-slate-200"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${showSteps ? "left-4" : "left-0.5"}`} /></span>
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-5 border-t border-slate-100 pt-5">
//                 <div className="rounded-xl bg-slate-50 p-3">
//                   <div className="flex items-center justify-between gap-2"><p className="text-[8px] font-medium text-slate-400">Customer review link</p><span className="text-[8px] font-medium text-emerald-600">Active</span></div>
//                   <div className="mt-1.5 flex items-center gap-2">
//                     <p className="min-w-0 flex-1 truncate text-[9px] font-medium text-slate-600">{gatewayUrl}</p>
//                     <button type="button" onClick={copyGateway} className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-all active:scale-95 ${copied ? "bg-emerald-500 text-white" : "bg-white text-slate-500 shadow-sm hover:text-[#3956BC]"}`}>
//                       {copied ? <Check size={12} /> : <Clipboard size={12} />}
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 px-3 py-2.5">
//                 <ShieldCheck size={13} className="mt-0.5 shrink-0 text-emerald-600" />
//                 <p className="text-[8px] font-medium leading-relaxed text-emerald-700">Print-ready 5 × 7 inch standee with high QR error correction for reliable scanning.</p>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       <div aria-hidden="true" style={{ position: "fixed", left: "-12000px", top: "0", width: `${STANDEE.width}px`, height: `${STANDEE.height}px`, overflow: "hidden", pointerEvents: "none", opacity: 1, zIndex: 9999, background: "#FFFFFF" }}>
//         <StandeeCanvas innerRef={standeeExportRef} theme={theme} accent={accent} headline={headline} subline={subline} businessName={businessName} tagline={tagline} gatewayUrl={gatewayUrl} qrColor={qrColor} showBadge={showBadge} showSteps={showSteps} />
//       </div>
//     </main>
//   );
// }



"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import QRCode from "qrcode";
import { toBlob } from "html-to-image";

import {
  ArrowLeft,
  Check,
  Clipboard,
  Download,
  Loader2,
  Palette,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Type,
} from "lucide-react";

/* =========================================================
   CORE
========================================================= */

const BRAND = "#3956BC";

const STANDEE = {
  width: 600,
  height: 840,

  physicalWidth: "127mm",
  physicalHeight: "178mm",

  // 5 × 7 inch at 300 DPI
  exportWidth: 1500,
  exportHeight: 2100,

  label: "5 × 7 in Counter Standee",
};

/* =========================================================
   THEMES
========================================================= */

const THEMES = {


  brand: {
    id: "brand",
    label: "Brand Blue",
    description: "Modern & branded",
    bg: "#F3F7FF",
    text: "#0F172A",
    sub: "#5B6B83",
    line: "#D7E3FF",
    accent: "#3956BC",
    qrColor: "#0F172A",
    ctaText: "#FFFFFF",
    qr: {
      module: "rounded",
      finder: "rounded",
      frame: "soft",
      badge: "brand",
      padding: 14,
      radius: 8,
      shadow: "0 18px 38px rgba(57,86,188,.14)",
    },
    googleBar: true,
  },

  google: {
    id: "google",
    label: "Google Style",
    description: "Clean Google-inspired",
    bg: "#FFFFFF",
    text: "#202124",
    sub: "#5F6368",
    line: "#E8EAED",
    accent: "#4285F4",
    qrColor: "#202124",
    ctaText: "#FFFFFF",
    qr: {
      module: "soft",
      finder: "google",
      frame: "google",
      badge: "google",
      padding: 16,
      radius: 10,
      shadow: "0 16px 34px rgba(66,133,244,.14)",
    },
    googleBar: true,
  },

  emerald: {
    id: "emerald",
    label: "Emerald",
    description: "Fresh & trustworthy",
    bg: "#F3FBF6",
    text: "#103421",
    sub: "#587565",
    line: "#D6EADB",
    accent: "#16834D",
    qrColor: "#123B28",
    ctaText: "#FFFFFF",
    qr: {
      module: "dot",
      finder: "rounded",
      frame: "soft",
      badge: "light",
      padding: 15,
      radius: 10,
      shadow: "0 18px 36px rgba(22,131,77,.14)",
    },
    googleBar: false,
  },

  royal: {
    id: "royal",
    label: "Royal",
    description: "Premium & elegant",
    bg: "#F7F5FF",
    text: "#211A45",
    sub: "#6F678A",
    line: "#E3DDF8",
    accent: "#6D4AFF",
    qrColor: "#231653",
    ctaText: "#FFFFFF",
    qr: {
      module: "diamond",
      finder: "rounded",
      frame: "premium",
      badge: "premium",
      padding: 16,
      radius: 12,
      shadow: "0 20px 42px rgba(109,74,255,.18)",
    },
    googleBar: false,
  },

  warm: {
    id: "warm",
    label: "Warm",
    description: "Friendly & welcoming",
    bg: "#FFF9F3",
    text: "#3B2517",
    sub: "#7D6655",
    line: "#F1DED0",
    accent: "#C66B2E",
    qrColor: "#402516",
    ctaText: "#FFFFFF",
    qr: {
      module: "rounded",
      finder: "soft",
      frame: "warm",
      badge: "light",
      padding: 14,
      radius: 9,
      shadow: "0 18px 36px rgba(198,107,46,.15)",
    },
    googleBar: false,
  },

  midnight: {
    id: "midnight",
    label: "Midnight",
    description: "Bold & premium",
    bg: "#0B1220",
    text: "#FFFFFF",
    sub: "#A9B6C8",
    line: "#2A3951",
    accent: "#5D8BFF",
    qrColor: "#0F172A",
    ctaText: "#FFFFFF",
    qr: {
      module: "dot",
      finder: "neon",
      frame: "dark",
      badge: "dark",
      padding: 16,
      radius: 12,
      shadow: "0 20px 44px rgba(0,0,0,.35)",
    },
    googleBar: true,
  },
};

const QR_COLORS = [
  "#0F172A",
  BRAND,
  "#4285F4",
  "#16834D",
];

/* =========================================================
   HELPERS
========================================================= */

function cleanSourceTag(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 50);
}

/*
 * Important:
 * Always prefer the deployed browser origin.
 * This prevents localhost/baseUrl problems after deployment.
 */
function getSafeOrigin(baseUrl) {
  if (typeof window !== "undefined") {
    const browserOrigin = window.location.origin;

    if (browserOrigin) {
      return browserOrigin.replace(/\/+$/, "");
    }
  }

  const configured = String(baseUrl || "")
    .trim()
    .replace(/\/+$/, "");

  return configured;
}

/* =========================================================
   QR DRAW - PREVIEW
========================================================= */

function drawStyledQr(
  canvas,
  value,
  { color = "#0F172A" } = {}
) {
  if (!canvas || !value) return;

  const qr = QRCode.create(value, {
    errorCorrectionLevel: "H",
  });

  const modules = qr.modules;
  const count = modules.size;

  const size = 1000;
  const quiet = 58;
  const usable = size - quiet * 2;
  const cell = usable / count;

  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, size, size);

  const finderPositions = [
    [0, 0],
    [count - 7, 0],
    [0, count - 7],
  ];

  const inFinder = (row, col) =>
    finderPositions.some(
      ([fx, fy]) =>
        col >= fx &&
        col < fx + 7 &&
        row >= fy &&
        row < fy + 7
    );

  ctx.fillStyle = color;

  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (
        !modules.get(row, col) ||
        inFinder(row, col)
      ) {
        continue;
      }

      const x = quiet + col * cell;
      const y = quiet + row * cell;

      ctx.fillRect(x, y, cell, cell);
    }
  }

  const drawFinder = (fx, fy) => {
    const x = quiet + fx * cell;
    const y = quiet + fy * cell;

    const outer = cell * 7;

    ctx.fillStyle = color;
    ctx.fillRect(
      x,
      y,
      outer,
      outer
    );

    ctx.fillStyle = "#FFFFFF";

    const middle = cell * 1.12;

    ctx.fillRect(
      x + middle,
      y + middle,
      outer - middle * 2,
      outer - middle * 2
    );

    ctx.fillStyle = color;

    const center = cell * 2.28;

    ctx.fillRect(
      x + center,
      y + center,
      outer - center * 2,
      outer - center * 2
    );
  };

  finderPositions.forEach(([x, y]) =>
    drawFinder(x, y)
  );
}

/* =========================================================
   HIGH-QUALITY QR PNG
   Used specifically for final PNG export
========================================================= */

async function createHighQualityQrDataUrl(
  value,
  color
) {
  if (!value) {
    throw new Error("QR URL is missing.");
  }

  return QRCode.toDataURL(value, {
    errorCorrectionLevel: "H",

    // Very high resolution QR
    width: 1400,

    // Proper quiet zone
    margin: 5,

    color: {
      dark: color || "#0F172A",
      light: "#FFFFFF",
    },
  });
}

/* =========================================================
   QR COMPONENT
========================================================= */

function StyledQr({
  value,
  color,
  size,
  showBadge,
  exportQrDataUrl,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;

    drawStyledQr(
      canvasRef.current,
      value,
      { color }
    );
  }, [value, color]);

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        background: "#FFFFFF",
        flexShrink: 0,
      }}
    >
      {exportQrDataUrl ? (
        <img
          src={exportQrDataUrl}
          alt="QR Code"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          draggable={false}
        />
      ) : (
        <canvas
          ref={canvasRef}
          width={1000}
          height={1000}
          className="block h-full w-full"
        />
      )}

      {showBadge && value && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform:
              "translate(-50%, -50%)",

            width: Math.max(
              42,
              size * 0.13
            ),

            height: Math.max(
              42,
              size * 0.13
            ),

            border:
              "5px solid white",

            borderRadius: "18%",

            background: "#FFFFFF",

            boxShadow:
              "0 4px 14px rgba(15,23,42,.12)",

            display: "grid",
            placeItems: "center",
          }}
        >
          <img
            src="/Google_review.png"
            alt=""
            style={{
              width: "78%",
              height: "78%",
              objectFit: "contain",
              display: "block",
            }}
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}

/* =========================================================
   STANDEE
========================================================= */

function StandeeCanvas({
  theme,
  accent,
  headline,
  subline,
  businessName,
  tagline,
  gatewayUrl,
  qrColor,
  showBadge,
  showSteps,
  innerRef,
  exportQrDataUrl = "",
}) {
  const T =
    THEMES[theme] || THEMES.brand;

  const dark =
    theme === "midnight";

  const qrSize = 390;

  const footerLogo = dark
    ? "/blackbglog.png"
    : "/whitebglogo.png";

  return (
    <div
      ref={innerRef}
      style={{
        width: `${STANDEE.width}px`,
        height: `${STANDEE.height}px`,

        position: "relative",
        overflow: "hidden",

        boxSizing: "border-box",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",

        background:
          theme === "brand"
            ? "linear-gradient(150deg,#F2F6FF 0%,#FFFFFF 74%)"
            : theme === "google"
              ? "#FFFFFF"
              : T.bg,

        color: T.text,

        border:
          `1px solid ${T.line}`,

        borderRadius: "0px",

        padding:
          "20px 30px 74px",

        fontFamily:
          "Manrope, Inter, system-ui, sans-serif",
      }}
    >
      {T.googleBar && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background:
              "linear-gradient(90deg,#4285F4 0%,#EA4335 33%,#FBBC04 66%,#34A853 100%)",
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          right: "-45px",
          top: "35px",
          width: "170px",
          height: "170px",
          borderRadius: "999px",
          background: `${accent}12`,
          filter: "blur(42px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <img
          src="/Google_review.png"
          alt="Google Review"
          style={{
            width: "190px",
            height: "120px",
            objectFit: "contain",
            display: "block",
          }}
          draggable={false}
        />

        <div
          style={{
            width: "100%",
            marginTop: "8px",
            textAlign: "center",
            color: T.text,
            fontSize: "42px",
            lineHeight: "1.1",
            fontWeight: 600,
            letterSpacing: "-0.04em",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {businessName}
        </div>

        <div
          style={{
            maxWidth: "96%",
            margin: "8px auto 0",
            textAlign: "center",
            color: T.text,
            opacity: 0.9,
            fontSize: "18px",
            lineHeight: "1.3",
            fontWeight: 500,
            letterSpacing: "-0.01em",
          }}
        >
          {headline}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            marginTop: "12px",
          }}
        >
          {[0, 1, 2, 3, 4].map(
            (i) => (
              <span
                key={i}
                style={{
                  color: "#FFB000",
                  fontSize: "26px",
                  lineHeight: "1",
                  filter:
                    "drop-shadow(0px 2px 4px rgba(255, 176, 0, 0.3))",
                }}
              >
                ★
              </span>
            )
          )}
        </div>

        {subline && (
          <div
            style={{
              maxWidth: "90%",
              margin: "12px auto 0",
              textAlign: "center",
              color: T.sub,
              fontSize: "15px",
              lineHeight: "1.4",
              fontWeight: 400,
            }}
          >
            {subline}
          </div>
        )}

        <div
          style={{
            display: "inline-flex",
            justifyContent: "center",
            alignItems: "center",

            margin:
              "6px auto 0",

            padding: "1px",

            background: "#FFFFFF",

            border:
              `1px solid ${T.line}`,

            borderRadius: "6px",

            boxShadow:
              dark
                ? "0 10px 24px rgba(0, 0, 0, 0.3)"
                : "0 10px 24px rgba(15, 23, 42, 0.08)",
          }}
        >
          <StyledQr
            value={gatewayUrl}
            color={qrColor}
            size={qrSize}
            showBadge={showBadge}
            exportQrDataUrl={
              exportQrDataUrl
            }
          />
        </div>

        <div
          style={{
            marginTop: "10px",
            padding: "11px 26px",
            minWidth: "170px",
            borderRadius: "999px",
            background: accent,
            color: "#fffffe",
            fontSize: "15px",
            lineHeight: "1",
            fontWeight: 600,
            textAlign: "center",
          }}
        >
          {tagline}
        </div>

        {showSteps && (
          <div
            style={{
              marginTop: "9px",
              color: T.sub,
              fontSize: "10px",
              fontWeight: 500,
              lineHeight: "1",
            }}
          >
            1. Scan • 2. Rate • 3. Share
          </div>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          left: "10px",
          right: "10px",
          bottom: "12px",
          paddingTop: "8px",

          borderTop:
            `1px solid ${T.line}`,

          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "2px",
        }}
      >
        <span
          style={{
            color: T.sub,
            fontSize: "8px",
            lineHeight: "1",
            fontWeight: 400,
          }}
        >
          Powered by
        </span>

        <img
          src={footerLogo}
          alt="BrandSync"
          style={{
            width: "105px",
            height: "18px",
            objectFit: "contain",
            display: "block",
          }}
          draggable={false}
        />
      </div>
    </div>
  );
}

/* =========================================================
   EXPORT HELPERS
========================================================= */

function waitForImages(
  root,
  timeoutMs = 12000
) {
  const images =
    Array.from(
      root.querySelectorAll("img")
    );

  if (!images.length) {
    return Promise.resolve();
  }

  return Promise.all(
    images.map(
      (img) =>
        new Promise(
          (resolve) => {
            if (
              img.complete &&
              img.naturalWidth > 0
            ) {
              resolve();
              return;
            }

            let finished = false;

            const finish = () => {
              if (finished) return;

              finished = true;

              img.removeEventListener(
                "load",
                finish
              );

              img.removeEventListener(
                "error",
                finish
              );

              resolve();
            };

            img.addEventListener(
              "load",
              finish,
              { once: true }
            );

            img.addEventListener(
              "error",
              finish,
              { once: true }
            );

            window.setTimeout(
              finish,
              timeoutMs
            );
          }
        )
    )
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function StandeeStudioPage() {
  const router =
    useRouter();

  const searchParams =
    useSearchParams();

  const [theme, setTheme] =
    useState(
      searchParams.get("theme") ||
        "brand"
    );

  const [accent, setAccent] =
    useState(
      searchParams.get("accent") ||
        BRAND
    );

  const [qrColor, setQrColor] =
    useState(
      searchParams.get("qrColor") ||
        "#0F172A"
    );

  const [showBadge, setShowBadge] =
    useState(
      searchParams.get("badge") !==
        "0"
    );

  const [showSteps, setShowSteps] =
    useState(
      searchParams.get("steps") !==
        "0"
    );

  const [headline, setHeadline] =
    useState(
      searchParams.get("headline") ||
        "Review us on Google"
    );

  const [subline, setSubline] =
    useState(
      searchParams.get("subline") ||
        "Your feedback helps our business grow."
    );

  const [tagline, setTagline] =
    useState(
      searchParams.get("tagline") ||
        "Scan to share your Review"
    );

  const [sourceTag, setSourceTag] =
    useState(
      searchParams.get("source") ||
        ""
    );

  const [reviewToken, setReviewToken] =
    useState("");

  const [data, setData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  const [busy, setBusy] =
    useState(false);

  /*
   * High-resolution QR used only
   * inside final export.
   */
  const [exportQrDataUrl, setExportQrDataUrl] =
    useState("");

  const standeeRef =
    useRef(null);

  const standeeExportRef =
    useRef(null);

  /* =======================================================
     LOAD DASHBOARD
  ======================================================= */

  const loadDashboard =
    useCallback(async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await fetch(
            "/api/dashboard",
            {
              cache: "no-store",
            }
          );

        if (
          response.status === 401
        ) {
          router.push("/");
          return;
        }

        const json =
          await response.json();

        if (json.error) {
          throw new Error(
            json.error
          );
        }

        setData(json);
      } catch (err) {
        console.error(
          "QR_STUDIO_ERROR:",
          err
        );

        setError(
          err?.message ||
            "Unable to load QR Studio."
        );
      } finally {
        setLoading(false);
      }
    }, [router]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  /* =======================================================
     BUSINESS
  ======================================================= */

  const business =
    data?.business;

  const businessName =
    business?.businessName ||
    business?.name ||
    "Your Business";

  const baseUrl =
    data?.baseUrl || "";

  /* =======================================================
     REVIEW TOKEN
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    fetch(
      "/api/review-link",
      {
        cache: "no-store",
      }
    )
      .then(
        (res) =>
          res.json()
      )
      .then((json) => {
        if (
          !cancelled &&
          json?.token
        ) {
          setReviewToken(
            json.token
          );
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     GATEWAY URL
  ======================================================= */

  const gatewayUrl =
    useMemo(() => {
      if (!reviewToken) {
        return "";
      }

      const origin =
        getSafeOrigin(
          baseUrl
        );

      if (!origin) {
        return "";
      }

      const source =
        cleanSourceTag(
          sourceTag
        );

      const query = source
        ? `?src=${encodeURIComponent(
            source
          )}`
        : "";

      return `${origin}/review/${reviewToken}${query}`;
    }, [
      reviewToken,
      baseUrl,
      sourceTag,
    ]);

  /* =======================================================
     GENERATE HIGH QUALITY EXPORT QR
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    async function generateExportQr() {
      if (!gatewayUrl) {
        setExportQrDataUrl("");
        return;
      }

      try {
        const dataUrl =
          await createHighQualityQrDataUrl(
            gatewayUrl,
            qrColor
          );

        if (!cancelled) {
          setExportQrDataUrl(
            dataUrl
          );
        }
      } catch (qrError) {
        console.error(
          "EXPORT_QR_GENERATION_ERROR:",
          qrError
        );

        if (!cancelled) {
          setExportQrDataUrl("");
        }
      }
    }

    generateExportQr();

    return () => {
      cancelled = true;
    };
  }, [
    gatewayUrl,
    qrColor,
  ]);

  /* =======================================================
     COPY
  ======================================================= */

  const copyGateway =
    async () => {
      if (!gatewayUrl) return;

      try {
        await navigator.clipboard.writeText(
          gatewayUrl
        );

        setCopied(true);

        window.setTimeout(
          () =>
            setCopied(false),
          2000
        );
      } catch {
        window.alert(
          "Unable to copy URL."
        );
      }
    };

  /* =======================================================
     THEME
  ======================================================= */

  const selectTheme =
    (themeId) => {
      const selected =
        THEMES[themeId];

      if (!selected) return;

      setTheme(themeId);
      setAccent(
        selected.accent
      );
      setQrColor(
        selected.qrColor
      );
    };

  /* =======================================================
     DOWNLOAD STANDEE
  ======================================================= */

  const downloadStandee =
    async () => {
      if (busy) return;

      if (!gatewayUrl) {
        window.alert(
          "Customer review link is not available."
        );
        return;
      }

      const exportElement =
        standeeExportRef.current;

      if (!exportElement) {
        window.alert(
          "Standee export is not ready yet."
        );
        return;
      }

      setBusy(true);

      try {
        /* ---------------------------------------------------
           Make absolutely sure the export QR exists.
        --------------------------------------------------- */

        let finalQrDataUrl =
          exportQrDataUrl;

        if (!finalQrDataUrl) {
          finalQrDataUrl =
            await createHighQualityQrDataUrl(
              gatewayUrl,
              qrColor
            );

          setExportQrDataUrl(
            finalQrDataUrl
          );
        }

        if (!finalQrDataUrl) {
          throw new Error(
            "Unable to generate QR code."
          );
        }

        /* ---------------------------------------------------
           Fonts
        --------------------------------------------------- */

        if (
          document.fonts?.ready
        ) {
          try {
            await document.fonts.ready;
          } catch {}
        }

        /* ---------------------------------------------------
           Images
        --------------------------------------------------- */

        await waitForImages(
          exportElement
        );

        /* ---------------------------------------------------
           Give browser time to render
        --------------------------------------------------- */

        await new Promise(
          (resolve) => {
            requestAnimationFrame(
              () => {
                requestAnimationFrame(
                  () => resolve()
                );
              }
            );
          }
        );

        /* ---------------------------------------------------
           Force exact output dimensions
        --------------------------------------------------- */

        exportElement.style.width =
          `${STANDEE.width}px`;

        exportElement.style.height =
          `${STANDEE.height}px`;

        /* ---------------------------------------------------
           Final PNG generation
           1500 × 2100 = 300 DPI for 5 × 7"
        --------------------------------------------------- */

        const blob =
          await toBlob(
            exportElement,
            {
              cacheBust: true,

              backgroundColor:
                theme === "brand"
                  ? "#F3F7FF"
                  : theme === "google"
                    ? "#FFFFFF"
                    : THEMES[theme]
                        ?.bg ||
                      "#FFFFFF",

              width:
                STANDEE.width,

              height:
                STANDEE.height,

              canvasWidth:
                STANDEE.exportWidth,

              canvasHeight:
                STANDEE.exportHeight,

              pixelRatio: 1,

              style: {
                transform: "none",
                transformOrigin:
                  "top left",
                margin: "0",
                left: "0",
                top: "0",
              },
            }
          );

        if (!blob || blob.size === 0) {
          throw new Error(
            "PNG generation failed."
          );
        }

        /* ---------------------------------------------------
           File name
        --------------------------------------------------- */

        const safeName =
          String(
            businessName ||
              "business"
          )
            .trim()
            .replace(
              /[^a-z0-9]+/gi,
              "_"
            )
            .replace(
              /^_+|_+$/g,
              ""
            );

        const fileName =
          `${
            safeName ||
            "business"
          }_google_review_standee_5x7.png`;

        /* ---------------------------------------------------
           Download
        --------------------------------------------------- */

        const objectUrl =
          URL.createObjectURL(
            blob
          );

        const link =
          document.createElement(
            "a"
          );

        link.href =
          objectUrl;

        link.download =
          fileName;

        link.style.display =
          "none";

        document.body.appendChild(
          link
        );

        link.click();

        link.remove();

        window.setTimeout(
          () => {
            URL.revokeObjectURL(
              objectUrl
            );
          },
          2000
        );
      } catch (
        exportError
      ) {
        console.error(
          "STANDEE_EXPORT_ERROR:",
          exportError
        );

        window.alert(
          exportError?.message ||
            "Unable to download the standee."
        );
      } finally {
        setBusy(false);
      }
    };

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="order-2 h-[700px] animate-pulse rounded-[1.5rem] bg-white lg:order-1 lg:col-span-7" />

          <div className="order-1 h-[700px] animate-pulse rounded-[1.5rem] bg-white lg:order-2 lg:col-span-5" />
        </div>
      </main>
    );
  }

  /* =======================================================
     ERROR
  ======================================================= */

  if (error) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:rounded-[2rem]">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-500">
            <QrCode size={19} />
          </div>

          <h1 className="mt-4 text-xl font-semibold text-slate-900">
            QR Studio could not load
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {error}
          </p>

          <button
            type="button"
            onClick={
              loadDashboard
            }
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-medium text-white"
          >
            <RefreshCw size={14} />
            Try again
          </button>
        </div>
      </main>
    );
  }

  /* =======================================================
     UI
  ======================================================= */

  return (
    <main className="mx-auto w-full max-w-[1380px] overflow-x-hidden px-3 py-4 sm:px-5 sm:py-6 lg:px-8">
      <header className="brand-header mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <Link
            href="/dashboard/reviews"
            className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400 transition-colors hover:text-[#3956BC]"
          >
            <ArrowLeft size={13} />
            Reviews
          </Link>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Google Review QR
          </h1>

          <p className="mt-1 text-xs font-normal leading-relaxed text-slate-500">
            Create a professional 5 × 7 in review standee.
          </p>
        </div>
      </header>

      <section className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm sm:rounded-[2rem]">
        <div className="grid lg:grid-cols-12">

          {/* =================================================
              PREVIEW
          ================================================= */}

          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7 lg:border-r lg:border-slate-100">
            <div className="relative w-full">

              <div className="flex items-center justify-between px-2 py-2 sm:px-3 sm:py-3">
                <p className="text-[8px] font-medium text-slate-400">
                  Live preview
                </p>

                <button
                  type="button"
                  onClick={downloadStandee}
                  disabled={
                    busy ||
                    !exportQrDataUrl
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#3956BC] px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3049A5] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 sm:py-2.5"
                >
                  {busy ? (
                    <Loader2
                      size={13}
                      className="animate-spin"
                    />
                  ) : (
                    <Download
                      size={14}
                    />
                  )}

                  {busy
                    ? "Preparing..."
                    : "Download"}
                </button>
              </div>

              <div className="flex w-full justify-center overflow-hidden bg-white px-1 pb-2 pt-1 sm:px-2 sm:pb-3 sm:pt-3 lg:px-4 lg:pb-6 lg:pt-6">
                <div className="relative h-[403px] w-[288px] shrink-0 sm:h-[454px] sm:w-[324px] md:h-[496px] md:w-[354px] lg:h-[538px] lg:w-[408px] xl:h-[571px] xl:w-[432px]">
                  <div className="absolute left-1/2 top-0 -translate-x-1/2">
                    <div className="origin-top scale-[0.48] sm:scale-[0.54] md:scale-[0.59] lg:scale-[0.64] xl:scale-[0.68]">

                      <div
                        ref={
                          standeeRef
                        }
                        className="pointer-events-none"
                      >
                        <StandeeCanvas
                          theme={theme}
                          accent={accent}
                          headline={headline}
                          subline={subline}
                          businessName={
                            businessName
                          }
                          tagline={tagline}
                          gatewayUrl={
                            gatewayUrl
                          }
                          qrColor={
                            qrColor
                          }
                          showBadge={
                            showBadge
                          }
                          showSteps={
                            showSteps
                          }
                        />
                      </div>

                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* =================================================
              CONTROLS
          ================================================= */}

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <div className="p-4 sm:p-6">

              {/* THEME */}

          <div className="mt-5 border-t border-slate-100 pt-4">
  <div className="flex items-center justify-between gap-3">
    <div className="flex min-w-0 items-center gap-2">
      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-600">
        <Sparkles size={13} />
      </div>

      <div className="min-w-0">
        <h2 className="truncate text-sm font-semibold text-slate-900">
          QR Theme
        </h2>

        <p className="truncate text-[8px] font-normal text-slate-400">
          Select a style for your standee
        </p>
      </div>
    </div>

    <span className="shrink-0 text-[8px] font-medium text-slate-400">
      {THEMES[theme]?.label || "Brand Blue"}
    </span>
  </div>

  <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
    {Object.entries(THEMES).map(
      ([themeId, themeItem]) => {
        const active = theme === themeId;

        return (
          <button
            key={themeId}
            type="button"
            onClick={() =>
              selectTheme(themeId)
            }
            aria-label={`Select ${themeItem.label} theme`}
            className={`group relative overflow-hidden rounded-xl border bg-white text-left transition-all duration-200 active:scale-[0.98] ${
              active
                ? "border-[#3956BC] ring-2 ring-[#3956BC]/10"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            {/* Mini QR / standee preview */}
            <div
              className="relative flex h-[72px] items-center justify-center overflow-hidden"
              style={{
                background:
                  themeItem.bg,
              }}
            >
              {/* top google bar */}
              {themeItem.googleBar && (
                <div
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg,#4285F4 0%,#EA4335 33%,#FBBC04 66%,#34A853 100%)",
                  }}
                />
              )}

              {/* mini standee */}
              <div
                className="relative flex h-[58px] w-[43px] flex-col items-center overflow-hidden rounded-[5px] border shadow-sm"
                style={{
                  background:
                    themeItem.bg,
                  borderColor:
                    themeItem.line,
                }}
              >
                {/* title */}
                <div
                  className="mt-1 h-[3px] w-[20px] rounded-full"
                  style={{
                    background:
                      themeItem.accent,
                  }}
                />

                <div
                  className="mt-[2px] h-[2px] w-[26px] rounded-full"
                  style={{
                    background:
                      themeItem.text,
                  }}
                />

                <div
                  className="mt-[2px] h-[2px] w-[18px] rounded-full opacity-50"
                  style={{
                    background:
                      themeItem.sub,
                  }}
                />

                {/* stars */}
                <div className="mt-[2px] flex gap-[1px]">
                  {[0, 1, 2, 3, 4].map(
                    (star) => (
                      <span
                        key={star}
                        className="text-[4px] leading-none text-[#FFB000]"
                      >
                        ★
                      </span>
                    )
                  )}
                </div>

                {/* mini QR */}
                <div
                  className="mt-[3px] flex items-center justify-center rounded-[3px] bg-white p-[2px]"
                  style={{
                    boxShadow:
                      themeItem.qr?.shadow ||
                      "0 2px 5px rgba(0,0,0,.08)",
                  }}
                >
                  <div
                    className="relative grid h-[21px] w-[21px] grid-cols-7 gap-[1px]"
                  >
                    {[
                      1,1,1,1,1,0,1,
                      1,0,0,0,1,1,0,
                      1,0,1,0,1,0,1,
                      1,1,0,1,0,0,1,
                      0,1,1,0,1,0,1,
                      1,0,1,1,0,1,0,
                      1,1,0,1,1,1,1,
                    ].map(
                      (cell, index) => (
                        <span
                          key={index}
                          className="block"
                          style={{
                            backgroundColor:
                              cell
                                ? themeItem.qrColor
                                : "transparent",

                            borderRadius:
                              themeItem.qr
                                ?.module ===
                              "dot"
                                ? "999px"
                                : themeItem.qr
                                      ?.module ===
                                    "rounded"
                                  ? "1px"
                                  : "0px",
                          }}
                        />
                      )
                    )}

                    {/* QR center badge */}
                    <div
                      className="absolute left-1/2 top-1/2 grid h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[1px] border border-white bg-white"
                    >
                      <img
                        src="/Google_review.png"
                        alt=""
                        className="h-[4px] w-[4px] object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div
                  className="mt-[3px] h-[3px] w-[20px] rounded-full"
                  style={{
                    background:
                      themeItem.accent,
                  }}
                />

                {/* footer */}
                <div
                  className="absolute bottom-1 h-[1px] w-[28px]"
                  style={{
                    background:
                      themeItem.line,
                  }}
                />
              </div>

              {/* selected */}
              {active && (
                <div className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#3956BC] text-white shadow-sm">
                  <Check size={9} />
                </div>
              )}
            </div>

            {/* Theme information */}
            <div className="px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/5"
                  style={{
                    background:
                      themeItem.accent,
                  }}
                />

                <p
                  className={`truncate text-[9px] font-semibold ${
                    active
                      ? "text-[#3956BC]"
                      : "text-slate-700"
                  }`}
                >
                  {themeItem.label}
                </p>
              </div>

              <p className="mt-0.5 truncate text-[7px] font-normal text-slate-400">
                {themeItem.description}
              </p>
            </div>
          </button>
        );
      }
    )}
  </div>
</div>

              {/* QR COLOR */}

              <div className="mt-5 border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <QrCode
                      size={15}
                      className="text-slate-500"
                    />

                    <h2 className="text-sm font-semibold text-slate-900">
                      QR color
                    </h2>
                  </div>

                  <span className="text-[8px] font-medium text-slate-400">
                    Keep it readable
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {QR_COLORS.map(
                    (color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() =>
                          setQrColor(
                            color
                          )
                        }
                        className={`h-7 w-7 rounded-full border-2 border-white transition-all hover:scale-105 ${
                          qrColor ===
                          color
                            ? "ring-2 ring-slate-400 ring-offset-1"
                            : ""
                        }`}
                        style={{
                          backgroundColor:
                            color,
                        }}
                      />
                    )
                  )}
                </div>
              </div>

              {/* CONTENT */}

              <div className="mt-5 border-t border-slate-100 pt-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Type
                        size={15}
                        className="text-slate-500"
                      />

                      <h2 className="text-sm font-semibold text-slate-900">
                        Standee content
                      </h2>
                    </div>

                    <p className="mt-1 text-[9px] font-normal text-slate-400">
                      Update the text customers see on your standee.
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <label className="mb-1.5 block text-[9px] font-medium text-slate-500">
                      Headline
                    </label>

                    <input
                      value={
                        headline
                      }
                      onChange={(e) =>
                        setHeadline(
                          e.target.value
                        )
                      }
                      placeholder="Review us on Google"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[9px] font-medium text-slate-500">
                      Supporting text
                    </label>

                    <textarea
                      value={
                        subline
                      }
                      onChange={(e) =>
                        setSubline(
                          e.target.value
                        )
                      }
                      rows={2}
                      placeholder="Your feedback helps our business grow."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium leading-relaxed text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[9px] font-medium text-slate-500">
                      Scan button text
                    </label>

                    <input
                      value={
                        tagline
                      }
                      onChange={(e) =>
                        setTagline(
                          e.target.value
                        )
                      }
                      placeholder="Scan to share your Review"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs font-medium text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:bg-white focus:ring-2 focus:ring-[#3956BC]/10"
                    />
                  </div>
                </div>
              </div>

              {/* OPTIONS */}

              <div className="mt-5 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2">
                  <Palette
                    size={15}
                    className="text-slate-500"
                  />

                  <h2 className="text-sm font-semibold text-slate-900">
                    Standee options
                  </h2>
                </div>

                <div className="mt-3 space-y-2">

                  <button
                    type="button"
                    onClick={() =>
                      setShowBadge(
                        (v) => !v
                      )
                    }
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${
                      showBadge
                        ? "border-blue-100 bg-blue-50/50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div>
                      <p className="text-[10px] font-medium text-slate-700">
                        Google logo in QR
                      </p>

                      <p className="mt-0.5 text-[8px] text-slate-400">
                        Display a branded center badge.
                      </p>
                    </div>

                    <span
                      className={`relative h-5 w-9 rounded-full transition-all ${
                        showBadge
                          ? "bg-[#3956BC]"
                          : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                          showBadge
                            ? "left-4"
                            : "left-0.5"
                        }`}
                      />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setShowSteps(
                        (v) => !v
                      )
                    }
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${
                      showSteps
                        ? "border-blue-100 bg-blue-50/50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div>
                      <p className="text-[10px] font-medium text-slate-700">
                        Review steps
                      </p>

                      <p className="mt-0.5 text-[8px] text-slate-400">
                        Show Scan · Rate · Share below the CTA.
                      </p>
                    </div>

                    <span
                      className={`relative h-5 w-9 rounded-full transition-all ${
                        showSteps
                          ? "bg-[#3956BC]"
                          : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                          showSteps
                            ? "left-4"
                            : "left-0.5"
                        }`}
                      />
                    </span>
                  </button>

                </div>
              </div>

              {/* LINK */}

              <div className="mt-5 border-t border-slate-100 pt-5">
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[8px] font-medium text-slate-400">
                      Customer review link
                    </p>

                    <span className="text-[8px] font-medium text-emerald-600">
                      Active
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2">
                    <p className="min-w-0 flex-1 truncate text-[9px] font-medium text-slate-600">
                      {gatewayUrl}
                    </p>

                    <button
                      type="button"
                      onClick={
                        copyGateway
                      }
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-all active:scale-95 ${
                        copied
                          ? "bg-emerald-500 text-white"
                          : "bg-white text-slate-500 shadow-sm hover:text-[#3956BC]"
                      }`}
                    >
                      {copied ? (
                        <Check
                          size={12}
                        />
                      ) : (
                        <Clipboard
                          size={12}
                        />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 px-3 py-2.5">
                <ShieldCheck
                  size={13}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />

                <p className="text-[8px] font-medium leading-relaxed text-emerald-700">
                  Print-ready 5 × 7 inch standee with high QR error correction for reliable scanning.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          HIDDEN HIGH-QUALITY EXPORT
      ===================================================== */}

      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-12000px",
          top: "0",

          width:
            `${STANDEE.width}px`,

          height:
            `${STANDEE.height}px`,

          overflow: "hidden",

          pointerEvents: "none",

          opacity: 1,

          zIndex: 9999,

          background: "#FFFFFF",
        }}
      >
        <StandeeCanvas
          innerRef={
            standeeExportRef
          }
          theme={theme}
          accent={accent}
          headline={headline}
          subline={subline}
          businessName={
            businessName
          }
          tagline={tagline}
          gatewayUrl={
            gatewayUrl
          }
          qrColor={qrColor}
          showBadge={showBadge}
          showSteps={showSteps}
          exportQrDataUrl={
            exportQrDataUrl
          }
        />
      </div>
    </main>
  );
}