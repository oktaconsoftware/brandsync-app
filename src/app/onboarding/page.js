// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { Loader2, Globe, ShieldCheck, ArrowRight , ArrowLeft  } from "lucide-react";
// import { Toaster } from "react-hot-toast";
// import { BasicForm, ProForm, BusinessForm } from "./forms";

// export default function OnboardingPage() {
//   const router = useRouter();
//   const [plan, setPlan] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // State: null = No choice, true = Google Link, false = Shield Mode
//   const [hasGoogleLink, setHasGoogleLink] = useState(null);

//   useEffect(() => {
//     async function loadPlan() {
//       try {
//         const res = await fetch("/api/plan/select");
//         const data = await res.json();

//         if (res.ok && data.plan) {
//           setPlan(data.plan.toLowerCase());
//         } else {
//           router.replace("/plans");
//         }
//       } catch (err) {
//         router.replace("/plans");
//       } finally {
//         setTimeout(() => setLoading(false), 800);
//       }
//     }
//     loadPlan();
//   }, [router]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] flex-col gap-5 font-['Poppins',sans-serif]">
//         <Loader2 className="animate-spin text-[#3956BC]" size={28} />
//         <p className="text-[14px] font-semibold text-slate-400">Initializing Engine</p>
//       </div>
//     );
//   }

//   // STEP 1: Node Selection
//   if (hasGoogleLink === null) {
//     return (
//       <main className="min-h-screen bg-[#F8FAFC]  flex items-center justify-center p-6 font-['Poppins',sans-serif]">
//         <div className="max-w-xl w-full text-center space-y-10 animate-in fade-in zoom-in duration-500">
//           <div className="space-y-3">
//             <h1 className="text-3xl font-semibold text-slate-900 ">Infrastructure Setup</h1>
//             <p className="text-[12px] font-base text-slate-400 ">Step 01: Node Selection</p>
//           </div>

//           <div className="grid gap-4 ">
//             <SelectionCard
//               icon={<Globe size={24} />}
//               title="I have a Google Business Link"
//               desc="Directly sync your NFC stands with your Google Review page."
//               onClick={() => setHasGoogleLink(true)}
//             />
//             <SelectionCard
//               icon={<ShieldCheck size={24} />}
//               title="No Google Link (Shield Mode)"
//               desc="Collect reviews internally. We'll help you sync with Google later."
//               onClick={() => setHasGoogleLink(false)}
//             />
//           </div>
//         </div>
//       </main>
//     );
//   }

//   // STEP 2: Detailed Onboarding Form
// // STEP 2: Detailed Onboarding Form Terminal
// return (
//   <main className="min-h-screen bg-[#F1F5F9] py-8 px-4 font-['Poppins',sans-serif] text-[10px] selection:bg-[#3956BC] selection:text-white">
//     {/* Architectural Background Grid */}
//     <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
//          style={{ backgroundImage: `radial-gradient(#3956BC 0.5px, transparent 0.5px)`, backgroundSize: '20px 20px' }} />

//     <Toaster position="top-center" />

//     <div className="max-w-7xl mx-auto relative z-10">

//       {/* --- CONSOLE HEADER --- */}

// <div className="mb-8 flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
//   {/* Left Side: Hierarchy & Title */}
//   <div className="flex flex-col items-start gap-2 px-3 md:px-0">
//     {/* Breadcrumb / Protocol Info */}
//     <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium sm:gap-3">
//       <div className="rounded-md bg-slate-800 px-2 py-0.5 font-semibold text-white">
//         Terminal Step 02
//       </div>
//       <div className="h-px w-6 bg-slate-200 sm:w-8" />
//       <span className="text-slate-400">Node Configuration Protocol</span>
//     </div>

//     {/* Main Heading */}
//     <h1 className="text-xl font-bold tracking-tight text-gray-950 sm:text-2xl md:text-3xl">
//       Configure <span className="text-blue-600">basic</span> Package
//     </h1>
//   </div>

//   {/* Right Side: Actions & Status */}
//   <div className="flex flex-wrap items-center justify-between gap-4 px-3 md:px-0 border-t border-slate-100 pt-4 md:border-none md:pt-0">
//     {/* Action Button */}
//     <button
//       onClick={() => setHasGoogleLink(null)}
//       className="group flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900 shadow-sm"
//     >
//       <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
//     </button>

//     {/* Divider (Hidden on Mobile) */}
//     <div className="hidden h-8 w-px bg-slate-200 md:block" />

//     {/* Status Info (Adaptive layout) */}
//     <div className="flex flex-row items-center gap-2 text-left md:flex-col md:items-end md:gap-0 md:text-right">
//       <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
//         Auth Status:
//       </span>
//       <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 md:bg-transparent md:p-0 md:text-emerald-500">
//         Verified Merchant
//       </span>
//     </div>
//   </div>
// </div>
//       {/* --- FORM DEPLOYMENT ZONE --- */}
//       <div className="  overflow-hidden">
//         {/* Module ID Bar */}
//         <div className=" py-2  flex items-center gap-2">
//            <div className="w-2 h-2" />
//            <span className="text-[10px] font-semibold  ">
//             Active : <span className="text-blue-400 text-[12px]">{plan.toUpperCase()}</span> Logic v1.0
//            </span>
//         </div>

//         <div >
//           {plan === "basic" && <BasicForm plan={plan} hasGoogle={hasGoogleLink} />}
//           {plan === "pro" && <ProForm plan={plan} hasGoogle={hasGoogleLink} />}
//           {plan === "business" && <BusinessForm plan={plan} hasGoogle={hasGoogleLink} />}
//         </div>
//       </div>

//       {/* --- TECHNICAL FOOTER --- */}
//       <div className="mt-6 flex justify-center">
//         <p className="text-[12px] font-base text-slate-400 ">
//           End To End Infrastructure Deployment Protocol Engaged
//         </p>
//       </div>

//     </div>
//   </main>
// );
// }

// function SelectionCard({ icon, title, desc, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className="group cursor-pointer flex items-center gap-6 p-6 bg-white border border-slate-100 rounded-[2rem] text-left transition-all hover:shadow-2xl hover:shadow-blue-900/5 hover:border-blue-100 active:scale-[0.98]"
//     >
//       <div className="p-4 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
//         {icon}
//       </div>
//       <div className="flex-1">
//         <h3 className="font-semibold text-slate-800 ">{title}</h3>
//         <p className="text-[12px] text-slate-400 font-medium mt-1 leading-relaxed">{desc}</p>
//       </div>
//       <ArrowRight size={20} className="text-slate-200 group-hover:text-[#3956BC] transition-colors" />
//     </button>
//   );
// }
//This Code is commented by Aditya Salokhe
"use client";

import { useState } from "react";
import {
  ArrowRight,
  Globe,
  Shield,
  ExternalLink,
  ArrowLeft,
  Link as LinkIcon,
} from "lucide-react";
import { BasicForm } from "./forms/BasicForm";
// Note: If you have ProForm or BusinessForm, import them here.

export default function OnboardingPage() {
  // UI States: "selection" | "enter_link" | "instructions" | "form"
  const [view, setView] = useState("selection");
  const [hasGoogle, setHasGoogle] = useState(false);
  const [googleLink, setGoogleLink] = useState("");

  // Official Google Business Profile Creation Link
  const GMB_CREATE_LINK =
    "https://business.google.com/create/new?gmbsrc=in-en-z-z-z-gmb-s-z-u~bgcmhp-hom_hr-u&hl=en&skipLandingPage&skipPagesList=1&cbl=hr&cbp=hom&cbt=now&service=ome&original_intent=GMB&omec=MgIBAjosZ21ic3JjPWluLWVuLXotei16LWdtYi1zLXotdX5iZ2NtaHAtaG9tX2hyLXVAAUoTCPilzdvJvZUDFU3pyQMd8I4SFA%3D%3D";

  // Handle successful link submission
  const handleLinkSubmit = (e) => {
    e.preventDefault();
    if (googleLink.trim().length > 5) {
      setHasGoogle(true);
      setView("form"); // Move to main form
    }
  };

  // Handle continuation without a Google link (Shield Mode)
  const handleShieldMode = () => {
    setHasGoogle(false);
    setGoogleLink("");
    setView("form"); // Move to main form
  };

  // ==========================================
  // 4. MAIN FORM RENDER (Unchanged original form)
  // ==========================================
  if (view === "form") {
    // We pass the collected link via 'initialGoogleLink' prop.
    // Your BasicForm design remains exactly as it was.
    return (
      <BasicForm
        plan="basic"
        hasGoogle={hasGoogle}
        initialGoogleLink={googleLink}
      />
    );
  }

  // ==========================================
  // 1. SELECTION SCREEN (Initial View)
  // ==========================================
  if (view === "selection") {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-6 font-['Poppins',sans-serif]">
        <div className="max-w-2xl w-full text-center space-y-2 mb-10">
          <h1 className="text-3xl font-semibold text-slate-900 ">
            Infrastructure Setup
          </h1>
          <p className="text-[12px] font-base text-slate-400 ">
            Step 01: Node Selection
          </p>
        </div>

        <div className="w-full max-w-xl space-y-4">
          <button
            onClick={() => setView("enter_link")}
            className="w-full group bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-[#3956BC]/40 transition-all flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-blue-50 text-[#3956BC] rounded-full flex items-center justify-center shrink-0">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-[#3956BC] transition-colors">
                  I have a Google Business Link
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Directly sync your NFC stands with your Google Review page.
                </p>
              </div>
            </div>
            <ArrowRight className="text-slate-300 group-hover:text-[#3956BC] group-hover:translate-x-1 transition-all shrink-0" />
          </button>

          <button
            onClick={() => setView("instructions")}
            className="w-full group bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-amber-400/40 transition-all flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-slate-100 text-slate-500 group-hover:bg-amber-50 group-hover:text-amber-500 rounded-full flex items-center justify-center transition-colors shrink-0">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  No Google Link (Shield Mode)
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Collect reviews internally. We'll help you sync with Google
                  later.
                </p>
              </div>
            </div>
            <ArrowRight className="text-slate-300 group-hover:text-amber-500 group-hover:translate-x-1 transition-all shrink-0" />
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. ENTER LINK SCREEN
  // =========================================
  if (view === "enter_link") {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-6 font-['Poppins',sans-serif]">
        {/* Changed max-w-lg to max-w-3xl to comfortably fit the 3 images side-by-side */}
        <div className="w-full max-w-3xl bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
          <button
            onClick={() => setView("selection")}
            className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-slate-800 transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft size={16} /> Back
          </button>

          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Connect Google Profile
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Paste your Google Maps review link below so our system can route
            customers directly to it.
          </p>

          {/* NEW VISUAL GUIDE SECTION */}
          <div className="mb-8 p-5 bg-slate-50 border border-slate-100 rounded-xl">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Shield size={16} className="text-[#3956BC]" /> How to find your
              review link
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Step 1 */}
              <div className="flex flex-col gap-2">
                <div className="w-full aspect-[4/3] bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
                  <img
                    src="/assets/LinkStep1.png"
                    alt="Step 1: Search mybusiness"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  <span className="font-bold text-[#3956BC]">Step 1:</span>{" "}
                  Search "My Business" on Google and click on "View Profile"
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col gap-2">
                <div className="w-full aspect-[4/3] bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
                  <img
                    src="/assets/LinkStep2.png"
                    alt="Step 2: Ask for reviews"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  <span className="font-bold text-[#3956BC]">Step 2:</span>{" "}
                  Click on the "Ask For Reviews" button
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col gap-2">
                <div className="w-full aspect-[4/3] bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
                  <img
                    src="/assets/LinkStep3.png"
                    alt="Step 3: Copy link"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  <span className="font-bold text-[#3956BC]">Step 3:</span> Copy
                  that displayed link and paste it below
                </p>
              </div>
            </div>
          </div>
          {/* END OF VISUAL GUIDE SECTION */}

          <form onSubmit={handleLinkSubmit} className="space-y-6">
            <div className="relative">
              <LinkIcon
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="url"
                required
                value={googleLink}
                onChange={(e) => setGoogleLink(e.target.value)}
                placeholder="https://g.page/r/..."
                className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all font-medium text-slate-800"
              />
            </div>
            <button
              type="submit"
              className="w-full h-14 bg-[#3956BC] text-white font-bold rounded-xl hover:bg-slate-900 transition-colors shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              Save & Continue
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==========================================
  // 3. INSTRUCTIONS SCREEN (Setup Google) - Custom Sequence Layout
  // ==========================================
  if (view === "instructions") {
    return (
      <div className="h-screen w-full bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-6 font-['Poppins',sans-serif] overflow-hidden">
        
        <div className="w-full max-w-5xl max-h-full flex flex-col bg-white border border-slate-200 p-6 md:p-8 rounded-2xl shadow-sm">
          
          {/* HEADER SECTION */}
          <div className="shrink-0">
            <button onClick={() => setView("selection")} className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-slate-800 transition-colors mb-4 cursor-pointer w-fit">
              <ArrowLeft size={16} /> Back
            </button>

            <div className="flex items-center gap-3 mb-2">
              <Shield size={24} className="text-[#3956BC]" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">Setup Google Profile</h2>
            </div>
            <p className="text-xs md:text-sm text-slate-500 mb-4">
              Without a Google Business account, you cannot complete onboarding or collect public reviews. Follow these steps to create your profile and get your review link.
            </p>
          </div>

          {/* STEPS SECTION (Custom Column Layout) */}
          <div className="flex-1 overflow-y-auto min-h-0 bg-slate-50 p-5 md:p-6 rounded-xl border border-slate-100 mb-5">
            
            <div className="flex flex-col md:flex-row gap-5 md:gap-8">
              
              {/* --- COLUMN 1 (Steps 1, 2, 3) --- */}
              <div className="flex-1 flex flex-col gap-5 md:gap-6">
                {/* Step 1 */}
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#3956BC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Open Google Business Profile</p>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 leading-relaxed">Visit Google Business Profile and sign in using the official Google account associated with your business.</p>
                  </div>
                </div>
                
                {/* Step 2 */}
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#3956BC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Select or Create Profile</p>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 leading-relaxed">Choose your existing Business Profile or create a new one by entering your business details & complete verification.</p>
                  </div>
                </div>
                
                {/* Step 3 */}
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#3956BC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Open the Reviews Section</p>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 leading-relaxed">After signing in, navigate to your Business Profile dashboard and open the Ask for Reviews or Get More Reviews section.</p>
                  </div>
                </div>
              </div>

              {/* --- COLUMN 2 (Steps 4, 5) --- */}
              <div className="flex-1 flex flex-col gap-5 md:gap-6">
                {/* Step 4 */}
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#3956BC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">4</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Copy Your Review Link</p>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 leading-relaxed">Click Copy Link to copy your unique Google review link that customers can use to leave a review.</p>
                  </div>
                </div>
                
                {/* Step 5 */}
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-100 text-[#3956BC] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">5</span>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Paste the Review Link</p>
                    <p className="text-[13px] text-slate-600 font-medium mt-1 leading-relaxed">Return to the previous step in the application and paste the copied Google review link into the required field.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* FOOTER BUTTONS */}
          <div className="shrink-0 flex flex-col sm:flex-row gap-4">
            <a 
              href={GMB_CREATE_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-1/2 h-12 md:h-14 bg-white border-2 border-[#3956BC] text-[#3956BC] font-bold rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
            >
              Create Business Profile <ExternalLink size={18} />
            </a>

            <button onClick={() => setView("enter_link")} className="w-full sm:w-1/2 h-12 md:h-14 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg cursor-pointer text-sm md:text-base">
              I have my link now
            </button>
          </div>

        </div>
      </div>
    );
  }
}