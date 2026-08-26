
// // "use client";

// // import { useState } from "react";
// // import Image from "next/image";
// // import {
// //   ArrowRight,
// //   Globe,
// //   Shield,
// //   ExternalLink,
// //   ArrowLeft,
// //   Link as LinkIcon,
// // } from "lucide-react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { BasicForm } from "./forms/BusinessDetailsForm"; // Adjust import path as needed

// // // ================= ANIMATION VARIANTS =================
// // const EASE = [0.22, 0.61, 0.36, 1];

// // const containerVariants = {
// //   hidden: {},
// //   show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
// //   exit: { opacity: 0, transition: { duration: 0.3, ease: EASE } },
// // };

// // const itemVariants = {
// //   hidden: { opacity: 0, y: 20 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// // };

// // const viewVariants = {
// //   hidden: { opacity: 0, y: 15, scale: 0.98 },
// //   show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
// //   exit: { opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.3, ease: EASE } },
// // };

// // export default function OnboardingPage() {
// //   // UI States: "selection" | "enter_link" | "instructions" | "form"
// //   const [view, setView] = useState("selection");
// //   const [hasGoogle, setHasGoogle] = useState(false);
// //   const [googleLink, setGoogleLink] = useState("");

// //   // Official Google Business Profile Creation Link
// //   const GMB_CREATE_LINK =
// //     "https://business.google.com/create/new?gmbsrc=in-en-z-z-z-gmb-s-z-u~bgcmhp-hom_hr-u&hl=en&skipLandingPage&skipPagesList=1&cbl=hr&cbp=hom&cbt=now&service=ome&original_intent=GMB&omec=MgIBAjosZ21ic3JjPWluLWVuLXotei16LWdtYi1zLXotdX5iZ2NtaHAtaG9tX2hyLXVAAUoTCPilzdvJvZUDFU3pyQMd8I4SFA%3D%3D";

// //   // Handle successful link submission
// //   const handleLinkSubmit = (e) => {
// //     e.preventDefault();
// //     if (googleLink.trim().length > 5) {
// //       setHasGoogle(true);
// //       setView("form");
// //     }
// //   };

// //   // Handle continuation without a Google link (Shield Mode)
// //   const handleShieldMode = () => {
// //     setHasGoogle(false);
// //     setGoogleLink("");
// //     setView("form");
// //   };

// //   return (
// //     <div className="min-h-[100dvh] bg-[#f8fafc] w-full font-['Inter',sans-serif] selection:bg-[#3b82f6]/20 selection:text-[#0f172a] relative overflow-hidden flex flex-col">
      
// //       {/* Desktop Ambient Glow */}
// //       <div 
// //         className="hidden md:block absolute inset-0 pointer-events-none" 
// //         style={{ background: "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.06), transparent 60%)" }} 
// //         aria-hidden="true" 
// //       />

// //       <AnimatePresence mode="wait">
        
// //         {/* ==========================================
// //             1. SELECTION SCREEN
// //         ========================================== */}
// //         {view === "selection" && (
// //           <motion.div 
// //             key="selection"
// //             variants={viewVariants}
// //             initial="hidden"
// //             animate="show"
// //             exit="exit"
// //             className="flex-1 flex flex-col items-center justify-center p-5 sm:p-6 w-full relative z-10"
// //           >
// //             <motion.div variants={containerVariants} className="w-full max-w-xl">
// //               <div className="text-center space-y-3 mb-10 sm:mb-12">
// //                 <motion.span variants={itemVariants} className="inline-block font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-[#3b82f6]/10 border border-[#3b82f6]/20 px-3 py-1.5 rounded-full">
// //                   Step 01: Node Selection
// //                 </motion.span>
// //                 <motion.h1 variants={itemVariants} className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0f172a] leading-[1.08]">
// //                   Infrastructure <span className="font-serif font-normal italic text-[#3b82f6]">Setup</span>
// //                 </motion.h1>
// //                 <motion.p variants={itemVariants} className="text-[14.5px] md:text-[16px] text-[#64748b] leading-relaxed max-w-sm mx-auto">
// //                   Choose how you want to connect your local presence to the BrandSync network.
// //                 </motion.p>
// //               </div>

// //               <div className="space-y-4">
// //                 <motion.button
// //                   variants={itemVariants}
// //                   onClick={() => setView("enter_link")}
// //                   className="w-full group bg-white md:bg-white/80 md:backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 rounded-[24px] shadow-sm md:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.15)] hover:border-[#3b82f6]/30 transition-all duration-300 flex items-center justify-between text-left active:bg-slate-50"
// //                 >
// //                   <div className="flex items-center gap-4 sm:gap-5">
// //                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#3b82f6]/10 text-[#3b82f6] rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
// //                       <Globe size={24} strokeWidth={2.5} />
// //                     </div>
// //                     <div>
// //                       <h3 className="text-[16px] sm:text-[18px] font-display font-bold text-[#0f172a] tracking-tight group-hover:text-[#3b82f6] transition-colors">
// //                         I have a Google Business Link
// //                       </h3>
// //                       <p className="text-[13px] sm:text-[14px] text-[#64748b] mt-1 leading-relaxed">
// //                         Directly sync your NFC stands with your Google Review page.
// //                       </p>
// //                     </div>
// //                   </div>
// //                   <ArrowRight className="text-slate-300 group-hover:text-[#3b82f6] group-hover:translate-x-1 transition-all duration-300 shrink-0 hidden sm:block" />
// //                 </motion.button>

// //                 <motion.button
// //                   variants={itemVariants}
// //                   onClick={() => setView("instructions")}
// //                   className="w-full group bg-white md:bg-white/80 md:backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 rounded-[24px] shadow-sm md:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(234,179,8,0.15)] hover:border-[#eab308]/30 transition-all duration-300 flex items-center justify-between text-left active:bg-slate-50"
// //                 >
// //                   <div className="flex items-center gap-4 sm:gap-5">
// //                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-100 text-[#64748b] group-hover:bg-[#eab308]/10 group-hover:text-[#eab308] rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 group-hover:scale-110">
// //                       <Shield size={24} strokeWidth={2.5} />
// //                     </div>
// //                     <div>
// //                       <h3 className="text-[16px] sm:text-[18px] font-display font-bold text-[#0f172a] tracking-tight">
// //                         No Google Link (Shield Mode)
// //                       </h3>
// //                       <p className="text-[13px] sm:text-[14px] text-[#64748b] mt-1 leading-relaxed">
// //                         Collect reviews internally. We'll help you sync with Google later.
// //                       </p>
// //                     </div>
// //                   </div>
// //                   <ArrowRight className="text-slate-300 group-hover:text-[#eab308] group-hover:translate-x-1 transition-all duration-300 shrink-0 hidden sm:block" />
// //                 </motion.button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}

// //         {/* ==========================================
// //             2. ENTER LINK SCREEN
// //         ========================================== */}
// //         {view === "enter_link" && (
// //           <motion.div 
// //             key="enter_link"
// //             variants={viewVariants}
// //             initial="hidden"
// //             animate="show"
// //             exit="exit"
// //             className="flex-1 flex flex-col md:items-center md:justify-center relative z-10 w-full md:p-6"
// //           >
// //             {/* MOBILE APP HEADER */}
// //             <div className="md:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200/60 sticky top-0 z-50 shrink-0">
// //               <button onClick={() => setView("selection")} className="p-2 -ml-2 text-[#64748b] hover:text-[#0f172a] transition-colors">
// //                 <ArrowLeft size={20} />
// //               </button>
// //               <span className="font-display font-bold text-[#0f172a] text-[16px] ml-2 tracking-tight">Connect Profile</span>
// //             </div>

// //             <div className="flex-1 flex flex-col w-full md:max-w-4xl md:bg-white/95 md:backdrop-blur-md md:border border-slate-200/60 md:p-10 md:rounded-[32px] md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-[#f8fafc]">
              
// //               {/* DESKTOP HEADER */}
// //               <button onClick={() => setView("selection")} className="hidden md:flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b] hover:text-[#3b82f6] transition-colors mb-8 group w-fit">
// //                 <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
// //               </button>

// //               <div className="hidden md:block mb-8">
// //                 <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] mb-2">
// //                   Connect Google Profile
// //                 </h2>
// //                 <p className="text-[14px] sm:text-[15px] text-[#64748b] leading-relaxed">
// //                   Paste your Google Maps review link below so our system can route customers directly to it.
// //                 </p>
// //               </div>

// //               <form onSubmit={handleLinkSubmit} className="flex-1 flex flex-col h-full">
                
// //                 {/* SCROLLABLE CONTENT */}
// //                 <div className="flex-1 overflow-y-auto px-5 py-6 md:p-0">
// //                   {/* Removed background, borders, and shadows on mobile to look native */}
// //                   <div className="mb-8 md:mb-10 md:p-6 md:bg-slate-50 md:border md:border-slate-200/60 md:rounded-[24px]">
// //                     <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b] mb-5 flex items-center gap-2">
// //                       <Shield size={14} className="text-[#3b82f6]" /> How to find your review link
// //                     </h3>

// //                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //                       {[
// //                         { img: "/assets/LinkStep1.png", step: "Step 1", text: "Search \"My Business\" on Google and click on \"View Profile\"." },
// //                         { img: "/assets/LinkStep2.png", step: "Step 2", text: "Click on the \"Ask For Reviews\" button in the dashboard." },
// //                         { img: "/assets/LinkStep3.png", step: "Step 3", text: "Copy that displayed link and paste it into the field below." }
// //                       ].map((item, idx) => (
// //                         <div key={idx} className="flex flex-col gap-3">
// //                           <div className="w-full aspect-[4/3] bg-slate-100 border border-slate-200/80 rounded-xl overflow-hidden shadow-sm relative flex items-center justify-center">
// //                             <span className="absolute text-[#64748b] font-mono text-[10px]">[Image: {item.step}]</span>
// //                             <img src={item.img} alt={item.text} className="w-full h-full object-cover relative z-10" onError={(e) => e.target.style.display = 'none'} />
// //                           </div>
// //                           <p className="text-[13px] text-[#64748b] leading-relaxed">
// //                             <span className="font-bold text-[#0f172a]">{item.step}:</span> {item.text}
// //                           </p>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   </div>

// //                   <div className="relative">
// //                     <LinkIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
// //                     <input
// //                       type="url"
// //                       required
// //                       value={googleLink}
// //                       onChange={(e) => setGoogleLink(e.target.value)}
// //                       placeholder="https://g.page/r/..."
// //                       className="w-full h-14 pl-12 pr-4 bg-white md:bg-slate-50 border border-slate-200/80 rounded-xl outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all font-medium text-[#0f172a] placeholder:text-[#94a3b8] shadow-sm md:shadow-none"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* PINNED FOOTER ACTION */}
// //                 <div className="p-5 md:p-0 md:mt-8 bg-white md:bg-transparent border-t border-slate-200/60 md:border-0 shrink-0 pb-safe">
// //                   <button type="submit" className="w-full h-14 bg-[#3b82f6] text-[#ffffff] font-bold rounded-xl hover:bg-blue-600 transition-all shadow-[0_4px_14px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 group">
// //                     Save & Continue
// //                     <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
// //                   </button>
// //                 </div>

// //               </form>
// //             </div>
// //           </motion.div>
// //         )}

// //         {/* ==========================================
// //             3. INSTRUCTIONS SCREEN
// //         ========================================== */}
// //         {view === "instructions" && (
// //           <motion.div 
// //             key="instructions"
// //             variants={viewVariants}
// //             initial="hidden"
// //             animate="show"
// //             exit="exit"
// //             className="flex-1 flex flex-col md:items-center md:justify-center relative z-10 w-full md:p-6"
// //           >
// //             {/* MOBILE APP HEADER */}
// //             <div className="md:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200/60 sticky top-0 z-50 shrink-0">
// //               <button onClick={() => setView("selection")} className="p-2 -ml-2 text-[#64748b] hover:text-[#0f172a] transition-colors">
// //                 <ArrowLeft size={20} />
// //               </button>
// //               <span className="font-display font-bold text-[#0f172a] text-[16px] ml-2 tracking-tight">Setup Profile</span>
// //             </div>

// //             <div className="flex-1 flex flex-col w-full md:max-w-4xl md:bg-white/95 md:backdrop-blur-md md:border border-slate-200/60 md:p-10 md:rounded-[32px] md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-[#f8fafc]">
              
// //               {/* DESKTOP HEADER */}
// //               <div className="hidden md:block shrink-0 mb-8">
// //                 <button onClick={() => setView("selection")} className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b] hover:text-[#3b82f6] transition-colors mb-6 group w-fit">
// //                   <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
// //                 </button>
// //                 <div className="flex items-center gap-3 mb-3">
// //                   <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/10 text-[#3b82f6] flex items-center justify-center shrink-0">
// //                     <Shield size={20} strokeWidth={2.5} />
// //                   </div>
// //                   <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
// //                     Setup Google Profile
// //                   </h2>
// //                 </div>
// //                 <p className="text-[14px] sm:text-[15px] text-[#64748b] leading-relaxed max-w-2xl">
// //                   Without a Google Business account, you cannot collect public reviews. Follow these steps to create your profile and get your review link.
// //                 </p>
// //               </div>

// //               {/* SCROLLABLE STEPS CONTENT (Card removed on mobile) */}
// //               <div className="flex-1 overflow-y-auto px-5 py-6 md:p-8 md:bg-slate-50/50 md:rounded-[24px] md:border md:border-slate-200/60 mb-6 custom-scrollbar">
// //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  
// //                   {/* COLUMN 1 */}
// //                   <div className="flex flex-col gap-6 sm:gap-8">
// //                     {[
// //                       { title: "Open Google Business", text: "Visit Google Business Profile and sign in using the official Google account associated with your business." },
// //                       { title: "Select or Create", text: "Choose your existing Business Profile or create a new one by entering your business details & complete verification." },
// //                       { title: "Open Reviews", text: "After signing in, navigate to your Business Profile dashboard and open the Ask for Reviews section." }
// //                     ].map((step, idx) => (
// //                       <div key={idx} className="flex items-start gap-4">
// //                         <span className="w-8 h-8 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-[#3b82f6]/20">
// //                           {idx + 1}
// //                         </span>
// //                         <div>
// //                           <p className="text-[15px] font-bold text-[#0f172a] tracking-tight">{step.title}</p>
// //                           <p className="text-[13.5px] text-[#64748b] font-medium mt-1.5 leading-relaxed">{step.text}</p>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>

// //                   {/* COLUMN 2 */}
// //                   <div className="flex flex-col gap-6 sm:gap-8">
// //                     {[
// //                       { title: "Copy Review Link", text: "Click Copy Link to copy your unique Google review link that customers can use to leave a review." },
// //                       { title: "Paste the Link", text: "Return to the previous step in this application and paste the copied Google review link into the required field." }
// //                     ].map((step, idx) => (
// //                       <div key={idx} className="flex items-start gap-4">
// //                         <span className="w-8 h-8 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-[#3b82f6]/20">
// //                           {idx + 4}
// //                         </span>
// //                         <div>
// //                           <p className="text-[15px] font-bold text-[#0f172a] tracking-tight">{step.title}</p>
// //                           <p className="text-[13.5px] text-[#64748b] font-medium mt-1.5 leading-relaxed">{step.text}</p>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* PINNED FOOTER ACTIONS */}
// //               <div className="p-5 md:p-0 bg-white md:bg-transparent border-t border-slate-200/60 md:border-0 shrink-0 flex flex-col sm:flex-row gap-3 md:gap-4 pb-safe">
// //                 <a 
// //                   href={GMB_CREATE_LINK} 
// //                   target="_blank" 
// //                   rel="noopener noreferrer"
// //                   className="w-full sm:w-1/2 h-14 bg-white border border-slate-200 text-[#0f172a] font-semibold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-[14.5px] shadow-sm"
// //                 >
// //                   Create Business Profile <ExternalLink size={16} className="text-[#64748b]" />
// //                 </a>

// //                 <button 
// //                   onClick={() => setView("enter_link")} 
// //                   className="w-full sm:w-1/2 h-14 bg-[#3b82f6] text-[#ffffff] font-semibold rounded-xl hover:bg-blue-600 transition-colors shadow-sm shadow-[#3b82f6]/20 flex items-center justify-center text-[14.5px]"
// //                 >
// //                   I have my link now
// //                 </button>
// //               </div>
// //             </div>
// //           </motion.div>
// //         )}

// //         {/* ==========================================
// //             4. MAIN FORM RENDER
// //         ========================================== */}
// //         {view === "form" && (
// //           <motion.div 
// //             key="form"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             transition={{ duration: 0.5 }}
// //             className="w-full min-h-screen"
// //           >
// //             <BasicForm plan="basic" hasGoogle={hasGoogle} initialGoogleLink={googleLink} />
// //           </motion.div>
// //         )}

// //       </AnimatePresence>
// //     </div>
// //   );
// // }







// // "use client";

// // import { useState, useEffect } from "react";
// // import Image from "next/image";
// // import { signOut } from "next-auth/react"; // 🚀 Added for secure sign-out
// // import {
// //   ArrowRight,
// //   Globe,
// //   Shield,
// //   ExternalLink,
// //   ArrowLeft,
// //   Link as LinkIcon,
// // } from "lucide-react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { BusinessForm } from "./forms/BusinessDetailsForm"; 

// // // ================= ANIMATION VARIANTS =================
// // const EASE = [0.22, 0.61, 0.36, 1];

// // const containerVariants = {
// //   hidden: {},
// //   show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
// //   exit: { opacity: 0, transition: { duration: 0.3, ease: EASE } },
// // };

// // const itemVariants = {
// //   hidden: { opacity: 0, y: 20 },
// //   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// // };

// // const viewVariants = {
// //   hidden: { opacity: 0, y: 15, scale: 0.98 },
// //   show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
// //   exit: { opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.3, ease: EASE } },
// // };

// // const DRAFT_KEY = "brandsync:onboarding:draft:v1";

// // export default function OnboardingPage() {
// //   // UI States: "selection" | "enter_link" | "instructions" | "form"
// //   const [view, setView] = useState("selection");
// //   const [hasGoogle, setHasGoogle] = useState(false);
// //   const [googleLink, setGoogleLink] = useState("");

// //   // Official Google Business Profile Creation Link
// //   const GMB_CREATE_LINK =
// //     "https://business.google.com/create/new?gmbsrc=in-en-z-z-z-gmb-s-z-u~bgcmhp-hom_hr-u&hl=en&skipLandingPage&skipPagesList=1&cbl=hr&cbp=hom&cbt=now&service=ome&original_intent=GMB&omec=MgIBAjosZ21ic3JjPWluLWVuLXotei16LWdtYi1zLXotdX5iZ2NtaHAtaG9tX2hyLXVAAUoTCPilzdvJvZUDFU3pyQMd8I4SFA%3D%3D";

// //   // 🚀 Restore state if they refresh the page
// //   useEffect(() => {
// //     try {
// //       const draft = JSON.parse(window.localStorage.getItem(DRAFT_KEY));
// //       if (draft && draft.googleReviewUrl) {
// //         setGoogleLink(draft.googleReviewUrl);
// //         setHasGoogle(draft.isGoogleRegistered);
// //       }
// //     } catch {}
// //   }, []);

// //   // Handle successful link submission
// //   const handleLinkSubmit = (e) => {
// //     e.preventDefault();
// //     if (googleLink.trim().length > 5) {
// //       setHasGoogle(true);
      
// //       // Save to draft to survive page refreshes
// //       try {
// //         const existingDraft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || "{}");
// //         window.localStorage.setItem(DRAFT_KEY, JSON.stringify({
// //           ...existingDraft,
// //           googleReviewUrl: googleLink,
// //           isGoogleRegistered: true
// //         }));
// //       } catch(err) {}

// //       setView("form");
// //     }
// //   };

// //   // Handle continuation without a Google link (Shield Mode)
// //   const handleShieldMode = () => {
// //     setHasGoogle(false);
// //     setGoogleLink("");
    
// //     // Save state to draft
// //     try {
// //       const existingDraft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || "{}");
// //       window.localStorage.setItem(DRAFT_KEY, JSON.stringify({
// //         ...existingDraft,
// //         googleReviewUrl: "",
// //         isGoogleRegistered: false
// //       }));
// //     } catch(err) {}

// //     setView("form");
// //   };

// //   return (
// //     <div className="min-h-[100dvh] bg-[#f8fafc] w-full font-['Inter',sans-serif] selection:bg-[#3b82f6]/20 selection:text-[#0f172a] relative overflow-hidden flex flex-col">
      
// //       {/* Desktop Ambient Glow */}
// //       <div 
// //         className="hidden md:block absolute inset-0 pointer-events-none" 
// //         style={{ background: "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.06), transparent 60%)" }} 
// //         aria-hidden="true" 
// //       />

// //       {/* 🚀 NEW: SECURE SIGN OUT BUTTON */}
// //       <div className="absolute top-4 right-4 md:top-6 md:right-8 z-50">
// //         <button 
// //           onClick={() => {
// //             try { window.localStorage.removeItem(DRAFT_KEY); } catch(e) {}
// //             signOut({ callbackUrl: "/" }); // Send them back to your main auth/landing page
// //           }} 
// //           className="group flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-full shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer"
// //         >
// //           <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-red-500 transition-colors" />
// //           <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.1em] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
// //             Wrong Account? Sign Out
// //           </span>
// //         </button>
// //       </div>

// //       <AnimatePresence mode="wait">
        
// //         {/* ==========================================
// //             1. SELECTION SCREEN
// //         ========================================== */}
// //         {view === "selection" && (
// //           <motion.div 
// //             key="selection"
// //             variants={viewVariants}
// //             initial="hidden"
// //             animate="show"
// //             exit="exit"
// //             className="flex-1 flex flex-col items-center justify-center p-5 sm:p-6 w-full relative z-10"
// //           >
// //             <motion.div variants={containerVariants} className="w-full max-w-xl mt-12 md:mt-0">
// //               <div className="text-center space-y-3 mb-10 sm:mb-12">
// //                 <motion.span variants={itemVariants} className="inline-block font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-[#3b82f6]/10 border border-[#3b82f6]/20 px-3 py-1.5 rounded-full">
// //                   Step 01: Node Selection
// //                 </motion.span>
// //                 <motion.h1 variants={itemVariants} className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0f172a] leading-[1.08]">
// //                   Infrastructure <span className="font-serif font-normal italic text-[#3b82f6]">Setup</span>
// //                 </motion.h1>
// //                 <motion.p variants={itemVariants} className="text-[14.5px] md:text-[16px] text-[#64748b] leading-relaxed max-w-sm mx-auto">
// //                   Choose how you want to connect your local presence to the BrandSync network.
// //                 </motion.p>
// //               </div>

// //               <div className="space-y-4">
// //                 <motion.button
// //                   variants={itemVariants}
// //                   onClick={() => setView("enter_link")}
// //                   className="w-full group bg-white md:bg-white/80 md:backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 rounded-[24px] shadow-sm md:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.15)] hover:border-[#3b82f6]/30 transition-all duration-300 flex items-center justify-between text-left active:bg-slate-50"
// //                 >
// //                   <div className="flex items-center gap-4 sm:gap-5">
// //                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#3b82f6]/10 text-[#3b82f6] rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
// //                       <Globe size={24} strokeWidth={2.5} />
// //                     </div>
// //                     <div>
// //                       <h3 className="text-[16px] sm:text-[18px] font-display font-bold text-[#0f172a] tracking-tight group-hover:text-[#3b82f6] transition-colors">
// //                         I have a Google Business Link
// //                       </h3>
// //                       <p className="text-[13px] sm:text-[14px] text-[#64748b] mt-1 leading-relaxed">
// //                         Directly sync your NFC stands with your Google Review page.
// //                       </p>
// //                     </div>
// //                   </div>
// //                   <ArrowRight className="text-slate-300 group-hover:text-[#3b82f6] group-hover:translate-x-1 transition-all duration-300 shrink-0 hidden sm:block" />
// //                 </motion.button>

// //                 <motion.button
// //                   variants={itemVariants}
// //                   onClick={handleShieldMode} // 🚀 FIXED: Now correctly bypasses to the form
// //                   className="w-full group bg-white md:bg-white/80 md:backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 rounded-[24px] shadow-sm md:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(234,179,8,0.15)] hover:border-[#eab308]/30 transition-all duration-300 flex items-center justify-between text-left active:bg-slate-50"
// //                 >
// //                   <div className="flex items-center gap-4 sm:gap-5">
// //                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-100 text-[#64748b] group-hover:bg-[#eab308]/10 group-hover:text-[#eab308] rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 group-hover:scale-110">
// //                       <Shield size={24} strokeWidth={2.5} />
// //                     </div>
// //                     <div>
// //                       <h3 className="text-[16px] sm:text-[18px] font-display font-bold text-[#0f172a] tracking-tight">
// //                         No Google Link (Shield Mode)
// //                       </h3>
// //                       <p className="text-[13px] sm:text-[14px] text-[#64748b] mt-1 leading-relaxed">
// //                         Collect reviews internally. We'll help you sync with Google later.
// //                       </p>
// //                     </div>
// //                   </div>
// //                   <ArrowRight className="text-slate-300 group-hover:text-[#eab308] group-hover:translate-x-1 transition-all duration-300 shrink-0 hidden sm:block" />
// //                 </motion.button>
// //               </div>

// //               <div className="mt-6 text-center">
// //                 <button onClick={() => setView("instructions")} className="text-[13px] font-semibold text-[#64748b] hover:text-[#3b82f6] transition-colors underline underline-offset-4">
// //                   I don't know how to find my Google link
// //                 </button>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}

// //         {/* ==========================================
// //             2. ENTER LINK SCREEN
// //         ========================================== */}
// //         {view === "enter_link" && (
// //           <motion.div 
// //             key="enter_link"
// //             variants={viewVariants}
// //             initial="hidden"
// //             animate="show"
// //             exit="exit"
// //             className="flex-1 flex flex-col md:items-center md:justify-center relative z-10 w-full md:p-6"
// //           >
// //             {/* MOBILE APP HEADER */}
// //             <div className="md:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200/60 sticky top-0 z-50 shrink-0">
// //               <button onClick={() => setView("selection")} className="p-2 -ml-2 text-[#64748b] hover:text-[#0f172a] transition-colors">
// //                 <ArrowLeft size={20} />
// //               </button>
// //               <span className="font-display font-bold text-[#0f172a] text-[16px] ml-2 tracking-tight">Connect Profile</span>
// //             </div>

// //             <div className="flex-1 flex flex-col w-full md:max-w-4xl md:bg-white/95 md:backdrop-blur-md md:border border-slate-200/60 md:p-10 md:rounded-[32px] md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-[#f8fafc]">
              
// //               {/* DESKTOP HEADER */}
// //               <button onClick={() => setView("selection")} className="hidden md:flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b] hover:text-[#3b82f6] transition-colors mb-8 group w-fit">
// //                 <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
// //               </button>

// //               <div className="hidden md:block mb-8">
// //                 <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] mb-2">
// //                   Connect Google Profile
// //                 </h2>
// //                 <p className="text-[14px] sm:text-[15px] text-[#64748b] leading-relaxed">
// //                   Paste your Google Maps review link below so our system can route customers directly to it.
// //                 </p>
// //               </div>

// //               <form onSubmit={handleLinkSubmit} className="flex-1 flex flex-col h-full">
                
// //                 {/* SCROLLABLE CONTENT */}
// //                 <div className="flex-1 overflow-y-auto px-5 py-6 md:p-0">
// //                   <div className="mb-8 md:mb-10 md:p-6 md:bg-slate-50 md:border md:border-slate-200/60 md:rounded-[24px]">
// //                     <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b] mb-5 flex items-center gap-2">
// //                       <Shield size={14} className="text-[#3b82f6]" /> How to find your review link
// //                     </h3>

// //                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //                       {[
// //                         { img: "/assets/LinkStep1.png", step: "Step 1", text: "Search \"My Business\" on Google and click on \"View Profile\"." },
// //                         { img: "/assets/LinkStep2.png", step: "Step 2", text: "Click on the \"Ask For Reviews\" button in the dashboard." },
// //                         { img: "/assets/LinkStep3.png", step: "Step 3", text: "Copy that displayed link and paste it into the field below." }
// //                       ].map((item, idx) => (
// //                         <div key={idx} className="flex flex-col gap-3">
// //                           <div className="w-full aspect-[4/3] bg-slate-100 border border-slate-200/80 rounded-xl overflow-hidden shadow-sm relative flex items-center justify-center">
// //                             <span className="absolute text-[#64748b] font-mono text-[10px]">[Image: {item.step}]</span>
// //                             <img src={item.img} alt={item.text} className="w-full h-full object-cover relative z-10" onError={(e) => e.target.style.display = 'none'} />
// //                           </div>
// //                           <p className="text-[13px] text-[#64748b] leading-relaxed">
// //                             <span className="font-bold text-[#0f172a]">{item.step}:</span> {item.text}
// //                           </p>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   </div>

// //                   <div className="relative">
// //                     <LinkIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
// //                     <input
// //                       type="url"
// //                       required
// //                       value={googleLink}
// //                       onChange={(e) => setGoogleLink(e.target.value)}
// //                       placeholder="https://g.page/r/..."
// //                       className="w-full h-14 pl-12 pr-4 bg-white md:bg-slate-50 border border-slate-200/80 rounded-xl outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all font-medium text-[#0f172a] placeholder:text-[#94a3b8] shadow-sm md:shadow-none"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* PINNED FOOTER ACTION */}
// //                 <div className="p-5 md:p-0 md:mt-8 bg-white md:bg-transparent border-t border-slate-200/60 md:border-0 shrink-0 pb-safe">
// //                   <button type="submit" className="w-full h-14 bg-[#3b82f6] text-[#ffffff] font-bold rounded-xl hover:bg-blue-600 transition-all shadow-[0_4px_14px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 group">
// //                     Save & Continue
// //                     <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
// //                   </button>
// //                 </div>

// //               </form>
// //             </div>
// //           </motion.div>
// //         )}

// //         {/* ==========================================
// //             3. INSTRUCTIONS SCREEN
// //         ========================================== */}
// //         {view === "instructions" && (
// //           <motion.div 
// //             key="instructions"
// //             variants={viewVariants}
// //             initial="hidden"
// //             animate="show"
// //             exit="exit"
// //             className="flex-1 flex flex-col md:items-center md:justify-center relative z-10 w-full md:p-6"
// //           >
// //             {/* MOBILE APP HEADER */}
// //             <div className="md:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200/60 sticky top-0 z-50 shrink-0">
// //               <button onClick={() => setView("selection")} className="p-2 -ml-2 text-[#64748b] hover:text-[#0f172a] transition-colors">
// //                 <ArrowLeft size={20} />
// //               </button>
// //               <span className="font-display font-bold text-[#0f172a] text-[16px] ml-2 tracking-tight">Setup Profile</span>
// //             </div>

// //             <div className="flex-1 flex flex-col w-full md:max-w-4xl md:bg-white/95 md:backdrop-blur-md md:border border-slate-200/60 md:p-10 md:rounded-[32px] md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-[#f8fafc]">
              
// //               {/* DESKTOP HEADER */}
// //               <div className="hidden md:block shrink-0 mb-8">
// //                 <button onClick={() => setView("selection")} className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b] hover:text-[#3b82f6] transition-colors mb-6 group w-fit">
// //                   <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
// //                 </button>
// //                 <div className="flex items-center gap-3 mb-3">
// //                   <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/10 text-[#3b82f6] flex items-center justify-center shrink-0">
// //                     <Shield size={20} strokeWidth={2.5} />
// //                   </div>
// //                   <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
// //                     Setup Google Profile
// //                   </h2>
// //                 </div>
// //                 <p className="text-[14px] sm:text-[15px] text-[#64748b] leading-relaxed max-w-2xl">
// //                   Without a Google Business account, you cannot collect public reviews. Follow these steps to create your profile and get your review link.
// //                 </p>
// //               </div>

// //               {/* SCROLLABLE STEPS CONTENT */}
// //               <div className="flex-1 overflow-y-auto px-5 py-6 md:p-8 md:bg-slate-50/50 md:rounded-[24px] md:border md:border-slate-200/60 mb-6 custom-scrollbar">
// //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  
// //                   {/* COLUMN 1 */}
// //                   <div className="flex flex-col gap-6 sm:gap-8">
// //                     {[
// //                       { title: "Open Google Business", text: "Visit Google Business Profile and sign in using the official Google account associated with your business." },
// //                       { title: "Select or Create", text: "Choose your existing Business Profile or create a new one by entering your business details & complete verification." },
// //                       { title: "Open Reviews", text: "After signing in, navigate to your Business Profile dashboard and open the Ask for Reviews section." }
// //                     ].map((step, idx) => (
// //                       <div key={idx} className="flex items-start gap-4">
// //                         <span className="w-8 h-8 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-[#3b82f6]/20">
// //                           {idx + 1}
// //                         </span>
// //                         <div>
// //                           <p className="text-[15px] font-bold text-[#0f172a] tracking-tight">{step.title}</p>
// //                           <p className="text-[13.5px] text-[#64748b] font-medium mt-1.5 leading-relaxed">{step.text}</p>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>

// //                   {/* COLUMN 2 */}
// //                   <div className="flex flex-col gap-6 sm:gap-8">
// //                     {[
// //                       { title: "Copy Review Link", text: "Click Copy Link to copy your unique Google review link that customers can use to leave a review." },
// //                       { title: "Paste the Link", text: "Return to the previous step in this application and paste the copied Google review link into the required field." }
// //                     ].map((step, idx) => (
// //                       <div key={idx} className="flex items-start gap-4">
// //                         <span className="w-8 h-8 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-[#3b82f6]/20">
// //                           {idx + 4}
// //                         </span>
// //                         <div>
// //                           <p className="text-[15px] font-bold text-[#0f172a] tracking-tight">{step.title}</p>
// //                           <p className="text-[13.5px] text-[#64748b] font-medium mt-1.5 leading-relaxed">{step.text}</p>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* PINNED FOOTER ACTIONS */}
// //               <div className="p-5 md:p-0 bg-white md:bg-transparent border-t border-slate-200/60 md:border-0 shrink-0 flex flex-col sm:flex-row gap-3 md:gap-4 pb-safe">
// //                 <a 
// //                   href={GMB_CREATE_LINK} 
// //                   target="_blank" 
// //                   rel="noopener noreferrer"
// //                   className="w-full sm:w-1/2 h-14 bg-white border border-slate-200 text-[#0f172a] font-semibold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-[14.5px] shadow-sm"
// //                 >
// //                   Create Business Profile <ExternalLink size={16} className="text-[#64748b]" />
// //                 </a>

// //                 <button 
// //                   onClick={() => setView("enter_link")} 
// //                   className="w-full sm:w-1/2 h-14 bg-[#3b82f6] text-[#ffffff] font-semibold rounded-xl hover:bg-blue-600 transition-colors shadow-sm shadow-[#3b82f6]/20 flex items-center justify-center text-[14.5px]"
// //                 >
// //                   I have my link now
// //                 </button>
// //               </div>
// //             </div>
// //           </motion.div>
// //         )}

// //         {/* ==========================================
// //             4. MAIN FORM RENDER
// //         ========================================== */}
// //         {view === "form" && (
// //           <motion.div 
// //             key="form"
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             transition={{ duration: 0.5 }}
// //             className="w-full min-h-screen"
// //           >
// //             {/* 🚀 FIXED: Removed plan="basic" */}
// //             <BusinessForm hasGoogle={hasGoogle} initialGoogleLink={googleLink} />
// //           </motion.div>
// //         )}

// //       </AnimatePresence>
// //     </div>
// //   );
// // }

// "use client";

// import { useState, useEffect, Suspense } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Image from "next/image";
// import { signOut } from "next-auth/react"; 
// import {
//   ArrowRight,
//   Globe,
//   Shield,
//   ExternalLink,
//   ArrowLeft,
//   Link as LinkIcon,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import {BusinessForm } from "./forms/BusinessDetailsForm"; 

// // ================= ANIMATION VARIANTS =================
// const EASE = [0.22, 0.61, 0.36, 1];

// const containerVariants = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
//   exit: { opacity: 0, transition: { duration: 0.3, ease: EASE } },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// };

// const viewVariants = {
//   hidden: { opacity: 0, y: 15, scale: 0.98 },
//   show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
//   exit: { opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.3, ease: EASE } },
// };

// const DRAFT_KEY = "brandsync:onboarding:draft:v1";

// function OnboardingContent() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
  
//   const view = searchParams.get("view") || "selection";
  
//   // 🚀 FIX: Improved setView to handle history replacement and clean URLs
//   const setView = (newView, useReplace = false) => {
//     const params = new URLSearchParams(searchParams.toString());
    
//     if (newView === "selection") {
//       params.delete("view"); // Keeps the URL clean (just /onboarding)
//     } else {
//       params.set("view", newView);
//     }
    
//     // Clean up form step parameters if backing out of the form
//     if (newView !== "form") {
//       params.delete("step");
//     }
    
//     const newUrl = params.toString() ? `?${params.toString()}` : "/onboarding";
    
//     if (useReplace) {
//       router.replace(newUrl); // Overwrites history (prevents back-button loops)
//     } else {
//       router.push(newUrl); // Adds to history
//     }
//   };

//   const [hasGoogle, setHasGoogle] = useState(false);
//   const [googleLink, setGoogleLink] = useState("");

//   const GMB_CREATE_LINK =
//     "https://business.google.com/create/new?gmbsrc=in-en-z-z-z-gmb-s-z-u~bgcmhp-hom_hr-u&hl=en&skipLandingPage&skipPagesList=1&cbl=hr&cbp=hom&cbt=now&service=ome&original_intent=GMB&omec=MgIBAjosZ21ic3JjPWluLWVuLXotei16LWdtYi1zLXotdX5iZ2NtaHAtaG9tX2hyLXVAAUoTCPilzdvJvZUDFU3pyQMd8I4SFA%3D%3D";

//   useEffect(() => {
//     try {
//       const draft = JSON.parse(window.localStorage.getItem(DRAFT_KEY));
//       if (draft && draft.googleReviewUrl) {
//         setGoogleLink(draft.googleReviewUrl);
//         setHasGoogle(draft.isGoogleRegistered);
//       }
//     } catch {}
//   }, []);

//   const handleLinkSubmit = (e) => {
//     e.preventDefault();
//     if (googleLink.trim().length > 5) {
//       setHasGoogle(true);
      
//       try {
//         const existingDraft = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || "{}");
//         window.localStorage.setItem(DRAFT_KEY, JSON.stringify({
//           ...existingDraft,
//           googleReviewUrl: googleLink,
//           isGoogleRegistered: true
//         }));
//       } catch(err) {}

//       // 🚀 FIX: Pass 'true' to replace the enter_link screen in the browser history
//       setView("form", true); 
//     }
//   };

//   return (
//     <div className="min-h-[100dvh] bg-[#f8fafc] w-full font-['Inter',sans-serif] selection:bg-[#3b82f6]/20 selection:text-[#0f172a] relative overflow-hidden flex flex-col">
      
//       <div 
//         className="hidden md:block absolute inset-0 pointer-events-none" 
//         style={{ background: "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.06), transparent 60%)" }} 
//         aria-hidden="true" 
//       />

// <div className="absolute top-4 right-4 md:top-8 md:right-3 z-50">
//         <button 
//           onClick={async () => {
//             // 1. Clear all temporary onboarding data
//             try { 
//               window.localStorage.removeItem(DRAFT_KEY); 
//               window.sessionStorage.removeItem("pending_signup");
//             } catch(e) {}
            
//             // 2. Safely destroy the NextAuth session in the background
//             await signOut({ redirect: false });
            
//             // 3. FORCE a hard redirect to the auth page
//             window.location.href = "/auth"; 
//           }} 
//           className="group flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-full shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer"
//         >
//           <div className="w-1.5 h-1.5 rounded-full bg-rose-300 group-hover:bg-red-500 transition-colors" />
//           <span className="font-poppins text-[9px] md:text-[10px]  font-base text-red-600 group-hover:text-slate-800 transition-colors">
//             Wrong Account? Sign Out
//           </span>
//         </button>
//       </div>

//       <AnimatePresence mode="wait">
        
//         {/* ==========================================
//             1. SELECTION SCREEN
//         ========================================== */}
//         {view === "selection" && (
//           <motion.div 
//             key="selection"
//             variants={viewVariants}
//             initial="hidden"
//             animate="show"
//             exit="exit"
//             className="flex-1 flex flex-col items-center justify-center p-5 sm:p-6 w-full relative z-10"
//           >
//             <motion.div variants={containerVariants} className="w-full max-w-xl mt-12 md:mt-0">
//               <div className="text-center space-y-3 mb-10 sm:mb-12">
//                 <motion.span variants={itemVariants} className="inline-block font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-[#3b82f6]/10 border border-[#3b82f6]/20 px-3 py-1.5 rounded-full">
//                   Step 01: Node Selection
//                 </motion.span>
//                 <motion.h1 variants={itemVariants} className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0f172a] leading-[1.08]">
//                   Infrastructure <span className="font-serif font-normal italic text-[#3b82f6]">Setup</span>
//                 </motion.h1>
//                 <motion.p variants={itemVariants} className="text-[14.5px] md:text-[16px] text-[#64748b] leading-relaxed max-w-sm mx-auto">
//                   Choose how you want to connect your local presence to the BrandSync network.
//                 </motion.p>
//               </div>

//               <div className="space-y-4">
//                 <motion.button
//                   variants={itemVariants}
//                   onClick={() => setView("enter_link")}
//                   className="w-full group bg-white md:bg-white/80 md:backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 rounded-[24px] shadow-sm md:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.15)] hover:border-[#3b82f6]/30 transition-all duration-300 flex items-center justify-between text-left active:bg-slate-50"
//                 >
//                   <div className="flex items-center gap-4 sm:gap-5">
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#3b82f6]/10 text-[#3b82f6] rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
//                       <Globe size={24} strokeWidth={2.5} />
//                     </div>
//                     <div>
//                       <h3 className="text-[16px] sm:text-[18px] font-display font-bold text-[#0f172a] tracking-tight group-hover:text-[#3b82f6] transition-colors">
//                         I have a Google Business Link
//                       </h3>
//                       <p className="text-[13px] sm:text-[14px] text-[#64748b] mt-1 leading-relaxed">
//                         Directly sync your NFC stands with your Google Review page.
//                       </p>
//                     </div>
//                   </div>
//                   <ArrowRight className="text-slate-300 group-hover:text-[#3b82f6] group-hover:translate-x-1 transition-all duration-300 shrink-0 hidden sm:block" />
//                 </motion.button>

//                 <motion.button
//                   variants={itemVariants}
//                   onClick={() => setView("instructions")} 
//                   className="w-full group bg-white md:bg-white/80 md:backdrop-blur-md border border-slate-200/80 p-5 sm:p-6 rounded-[24px] shadow-sm md:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(234,179,8,0.15)] hover:border-[#eab308]/30 transition-all duration-300 flex items-center justify-between text-left active:bg-slate-50"
//                 >
//                   <div className="flex items-center gap-4 sm:gap-5">
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-100 text-[#64748b] group-hover:bg-[#eab308]/10 group-hover:text-[#eab308] rounded-2xl flex items-center justify-center transition-all duration-300 shrink-0 group-hover:scale-110">
//                       <Shield size={24} strokeWidth={2.5} />
//                     </div>
//                     <div>
//                       <h3 className="text-[16px] sm:text-[18px] font-display font-bold text-[#0f172a] tracking-tight">
//                         I don't have a Google Link
//                       </h3>
//                       <p className="text-[13px] sm:text-[14px] text-[#64748b] mt-1 leading-relaxed">
//                         Learn how to set up your business on Google and get a link.
//                       </p>
//                     </div>
//                   </div>
//                   <ArrowRight className="text-slate-300 group-hover:text-[#eab308] group-hover:translate-x-1 transition-all duration-300 shrink-0 hidden sm:block" />
//                 </motion.button>
//               </div>

//             </motion.div>
//           </motion.div>
//         )}

//         {/* ==========================================
//             2. ENTER LINK SCREEN
//         ========================================== */}
//         {view === "enter_link" && (
//           <motion.div 
//             key="enter_link"
//             variants={viewVariants}
//             initial="hidden"
//             animate="show"
//             exit="exit"
//             className="flex-1 flex flex-col md:items-center md:justify-center relative z-10 w-full md:p-6"
//           >
//             {/* MOBILE APP HEADER */}
//             <div className="md:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200/60 sticky top-0 z-50 shrink-0">
//               <button onClick={() => setView("selection")} className="p-2 -ml-2 text-[#64748b] hover:text-[#0f172a] transition-colors">
//                 <ArrowLeft size={20} />
//               </button>
//               <span className="font-display font-bold text-[#0f172a] text-[16px] ml-2 tracking-tight">Connect Profile</span>
//             </div>

//             <div className="flex-1 flex flex-col w-full md:max-w-4xl md:bg-white/95 md:backdrop-blur-md md:border border-slate-200/60 md:p-10 md:rounded-[32px] md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-[#f8fafc]">
              
//               {/* DESKTOP HEADER */}
//               <button onClick={() => setView("selection")} className="hidden md:flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b] hover:text-[#3b82f6] transition-colors mb-8 group w-fit">
//                 <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
//               </button>

//               <div className="hidden md:block mb-8">
//                 <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] mb-2">
//                   Connect Google Profile
//                 </h2>
//                 <p className="text-[14px] sm:text-[15px] text-[#64748b] leading-relaxed">
//                   Paste your Google Maps review link below so our system can route customers directly to it.
//                 </p>
//               </div>

//               <form onSubmit={handleLinkSubmit} className="flex-1 flex flex-col h-full">
                
//                 {/* SCROLLABLE CONTENT */}
//                 <div className="flex-1 overflow-y-auto px-5 py-6 md:p-0">
//                   <div className="mb-8 md:mb-10 md:p-6 md:bg-slate-50 md:border md:border-slate-200/60 md:rounded-[24px]">
//                     <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b] mb-5 flex items-center gap-2">
//                       <Shield size={14} className="text-[#3b82f6]" /> How to find your review link
//                     </h3>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                       {[
//                         { img: "/assets/LinkStep1.png", step: "Step 1", text: "Search \"My Business\" on Google and click on \"View Profile\"." },
//                         { img: "/assets/LinkStep2.png", step: "Step 2", text: "Click on the \"Ask For Reviews\" button in the dashboard." },
//                         { img: "/assets/LinkStep3.png", step: "Step 3", text: "Copy that displayed link and paste it into the field below." }
//                       ].map((item, idx) => (
//                         <div key={idx} className="flex flex-col gap-3">
//                           <div className="w-full aspect-[4/3] bg-slate-100 border border-slate-200/80 rounded-xl overflow-hidden shadow-sm relative flex items-center justify-center">
//                             <span className="absolute text-[#64748b] font-mono text-[10px]">[Image: {item.step}]</span>
//                             <img src={item.img} alt={item.text} className="w-full h-full object-cover relative z-10" onError={(e) => e.target.style.display = 'none'} />
//                           </div>
//                           <p className="text-[13px] text-[#64748b] leading-relaxed">
//                             <span className="font-bold text-[#0f172a]">{item.step}:</span> {item.text}
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="relative">
//                     <LinkIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
//                     <input
//                       type="url"
//                       required
//                       value={googleLink}
//                       onChange={(e) => setGoogleLink(e.target.value)}
//                       placeholder="https://g.page/r/..."
//                       className="w-full h-14 pl-12 pr-4 bg-white md:bg-slate-50 border border-slate-200/80 rounded-xl outline-none focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/20 transition-all font-medium text-[#0f172a] placeholder:text-[#94a3b8] shadow-sm md:shadow-none"
//                     />
//                   </div>
//                 </div>

//                 {/* PINNED FOOTER ACTION */}
//                 <div className="p-5 md:p-0 md:mt-8 bg-white md:bg-transparent border-t border-slate-200/60 md:border-0 shrink-0 pb-safe">
//                   <button type="submit" className="w-full h-14 bg-[#3b82f6] text-[#ffffff] font-bold rounded-xl hover:bg-blue-600 transition-all shadow-[0_4px_14px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 group">
//                     Save & Continue
//                     <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
//                   </button>
//                 </div>

//               </form>
//             </div>
//           </motion.div>
//         )}

//         {/* ==========================================
//             3. INSTRUCTIONS SCREEN
//         ========================================== */}
//         {view === "instructions" && (
//           <motion.div 
//             key="instructions"
//             variants={viewVariants}
//             initial="hidden"
//             animate="show"
//             exit="exit"
//             className="flex-1 flex flex-col md:items-center md:justify-center relative z-10 w-full md:p-6"
//           >
//             {/* MOBILE APP HEADER */}
//             <div className="md:hidden flex items-center h-14 px-4 bg-white border-b border-slate-200/60 sticky top-0 z-50 shrink-0">
//               <button onClick={() => setView("selection")} className="p-2 -ml-2 text-[#64748b] hover:text-[#0f172a] transition-colors">
//                 <ArrowLeft size={20} />
//               </button>
//               <span className="font-display font-bold text-[#0f172a] text-[16px] ml-2 tracking-tight">Setup Profile</span>
//             </div>

//             <div className="flex-1 flex flex-col w-full md:max-w-4xl md:bg-white/95 md:backdrop-blur-md md:border border-slate-200/60 md:p-10 md:rounded-[32px] md:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] bg-[#f8fafc]">
              
//               {/* DESKTOP HEADER */}
//               <div className="hidden md:block shrink-0 mb-8">
//                 <button onClick={() => setView("selection")} className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b] hover:text-[#3b82f6] transition-colors mb-6 group w-fit">
//                   <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
//                 </button>
//                 <div className="flex items-center gap-3 mb-3">
//                   <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/10 text-[#3b82f6] flex items-center justify-center shrink-0">
//                     <Shield size={20} strokeWidth={2.5} />
//                   </div>
//                   <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
//                     Setup Google Profile
//                   </h2>
//                 </div>
//                 <p className="text-[14px] sm:text-[15px] text-[#64748b] leading-relaxed max-w-2xl">
//                   Without a Google Business account, you cannot collect public reviews. Follow these steps to create your profile and get your review link.
//                 </p>
//               </div>

//               {/* SCROLLABLE STEPS CONTENT */}
//               <div className="flex-1 overflow-y-auto px-5 py-6 md:p-8 md:bg-slate-50/50 md:rounded-[24px] md:border md:border-slate-200/60 mb-6 custom-scrollbar">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  
//                   {/* COLUMN 1 */}
//                   <div className="flex flex-col gap-6 sm:gap-8">
//                     {[
//                       { title: "Open Google Business", text: "Visit Google Business Profile and sign in using the official Google account associated with your business." },
//                       { title: "Select or Create", text: "Choose your existing Business Profile or create a new one by entering your business details & complete verification." },
//                       { title: "Open Reviews", text: "After signing in, navigate to your Business Profile dashboard and open the Ask for Reviews section." }
//                     ].map((step, idx) => (
//                       <div key={idx} className="flex items-start gap-4">
//                         <span className="w-8 h-8 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-[#3b82f6]/20">
//                           {idx + 1}
//                         </span>
//                         <div>
//                           <p className="text-[15px] font-bold text-[#0f172a] tracking-tight">{step.title}</p>
//                           <p className="text-[13.5px] text-[#64748b] font-medium mt-1.5 leading-relaxed">{step.text}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* COLUMN 2 */}
//                   <div className="flex flex-col gap-6 sm:gap-8">
//                     {[
//                       { title: "Copy Review Link", text: "Click Copy Link to copy your unique Google review link that customers can use to leave a review." },
//                       { title: "Paste the Link", text: "Return to the previous step in this application and paste the copied Google review link into the required field." }
//                     ].map((step, idx) => (
//                       <div key={idx} className="flex items-start gap-4">
//                         <span className="w-8 h-8 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[13px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-[#3b82f6]/20">
//                           {idx + 4}
//                         </span>
//                         <div>
//                           <p className="text-[15px] font-bold text-[#0f172a] tracking-tight">{step.title}</p>
//                           <p className="text-[13.5px] text-[#64748b] font-medium mt-1.5 leading-relaxed">{step.text}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* PINNED FOOTER ACTIONS */}
//               <div className="p-5 md:p-0 bg-white md:bg-transparent border-t border-slate-200/60 md:border-0 shrink-0 flex flex-col sm:flex-row gap-3 md:gap-4 pb-safe">
//                 <a 
//                   href={GMB_CREATE_LINK} 
//                   target="_blank" 
//                   rel="noopener noreferrer"
//                   className="w-full sm:w-1/2 h-14 bg-white border border-slate-200 text-[#0f172a] font-semibold rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-[14.5px] shadow-sm"
//                 >
//                   Create Business Profile <ExternalLink size={16} className="text-[#64748b]" />
//                 </a>

//                 <button 
//                   onClick={() => setView("enter_link")} 
//                   className="w-full sm:w-1/2 h-14 bg-[#3b82f6] text-[#ffffff] font-semibold rounded-xl hover:bg-blue-600 transition-colors shadow-sm shadow-[#3b82f6]/20 flex items-center justify-center text-[14.5px]"
//                 >
//                   I have my link now
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* ==========================================
//             4. MAIN FORM RENDER
//         ========================================== */}
//         {view === "form" && (
//           <motion.div 
//             key="form"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.5 }}
//             className="w-full min-h-screen"
//           >
//             <BusinessForm hasGoogle={hasGoogle} initialGoogleLink={googleLink} />
//           </motion.div>
//         )}

//       </AnimatePresence>
//     </div>
//   );
// }

// export default function OnboardingPage() {
//   return (
//     <Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" />}>
//       <OnboardingContent />
//     </Suspense>
//   );
// }


"use client";

import {
  useEffect,
  useState,
  Suspense,
} from "react";
import { signOut } from "next-auth/react";
import {
  LogOut,
} from "lucide-react";
import { BusinessForm } from "./forms/BusinessDetailsForm";

const DRAFT_KEY =
  "brandsync:onboarding:draft:v1";

function OnboardingContent() {
  const [googleLink, setGoogleLink] =
    useState("");

  const [hasGoogle, setHasGoogle] =
    useState(false);

  /* =========================================================
     RESTORE EXISTING DRAFT
  ========================================================= */

  useEffect(() => {
    try {
      const raw =
        window.localStorage.getItem(
          DRAFT_KEY
        );

      if (!raw) {
        return;
      }

      const draft =
        JSON.parse(raw);

      if (draft?.googleReviewUrl) {
        setGoogleLink(
          draft.googleReviewUrl
        );
      }

      setHasGoogle(
        Boolean(
          draft?.isGoogleRegistered
        )
      );
    } catch (error) {
      console.warn(
        "ONBOARDING_DRAFT_READ_ERROR:",
        error
      );
    }
  }, []);

  /* =========================================================
     SIGN OUT
  ========================================================= */

  const handleSignOut =
    async () => {
      try {
        window.localStorage.removeItem(
          DRAFT_KEY
        );

        window.sessionStorage.removeItem(
          "pending_signup"
        );

        window.sessionStorage.removeItem(
          "pending_ref"
        );
      } catch (error) {
        console.warn(
          "ONBOARDING_STORAGE_CLEAR_ERROR:",
          error
        );
      }

      await signOut({
        redirect: false,
      });

      window.location.href =
        "/auth";
    };

  return (
    <div
      className="
        min-h-[100dvh]
        w-full
        bg-[#f8fafc]
        font-['Inter',sans-serif]
        text-[#0f172a]
      "
    >

      <main className="w-full">
        <div
          className="
            mx-auto
            w-full
            max-w-7xl
            px-3
            py-5
            sm:px-5
            sm:py-7
            md:px-6
            md:py-8
            lg:px-8
            lg:py-10
          "
        >
          <BusinessForm
            hasGoogle={
              hasGoogle
            }
            initialGoogleLink={
              googleLink
            }
          />
        </div>
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-[#f8fafc]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-b-[#3b82f6]" />
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}