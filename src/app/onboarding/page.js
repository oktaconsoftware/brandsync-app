"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Globe, ShieldCheck, ArrowRight , ArrowLeft  } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { BasicForm, ProForm, BusinessForm } from "./forms";

export default function OnboardingPage() {
  const router = useRouter();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // State: null = No choice, true = Google Link, false = Shield Mode
  const [hasGoogleLink, setHasGoogleLink] = useState(null); 

  useEffect(() => {
    async function loadPlan() {
      try {
        const res = await fetch("/api/plan/select");
        const data = await res.json();
        
        if (res.ok && data.plan) {
          setPlan(data.plan.toLowerCase());
        } else {
          router.replace("/plans");
        }
      } catch (err) {
        router.replace("/plans");
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    }
    loadPlan();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] flex-col gap-5 font-['Poppins',sans-serif]">
        <Loader2 className="animate-spin text-[#3956BC]" size={28} />
        <p className="text-[14px] font-semibold text-slate-400">Initializing Engine</p>
      </div>
    );
  }

  // STEP 1: Node Selection
  if (hasGoogleLink === null) {
    return (
      <main className="min-h-screen bg-[#F8FAFC]  flex items-center justify-center p-6 font-['Poppins',sans-serif]">
        <div className="max-w-xl w-full text-center space-y-10 animate-in fade-in zoom-in duration-500">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold text-slate-900 ">Infrastructure Setup</h1>
            <p className="text-[12px] font-base text-slate-400 ">Step 01: Node Selection</p>
          </div>

          <div className="grid gap-4 ">
            <SelectionCard 
              icon={<Globe size={24} />}
              title="I have a Google Business Link"
              desc="Directly sync your NFC stands with your Google Review page."
              onClick={() => setHasGoogleLink(true)}
            />
            <SelectionCard 
              icon={<ShieldCheck size={24} />}
              title="No Google Link (Shield Mode)"
              desc="Collect reviews internally. We'll help you sync with Google later."
              onClick={() => setHasGoogleLink(false)}
            />
          </div>
        </div>
      </main>
    );
  }

  // STEP 2: Detailed Onboarding Form
// STEP 2: Detailed Onboarding Form Terminal
return (
  <main className="min-h-screen bg-[#F1F5F9] py-8 px-4 font-['Poppins',sans-serif] text-[10px] selection:bg-[#3956BC] selection:text-white">
    {/* Architectural Background Grid */}
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
         style={{ backgroundImage: `radial-gradient(#3956BC 0.5px, transparent 0.5px)`, backgroundSize: '20px 20px' }} />
    
    <Toaster position="top-center" />
    
    <div className="max-w-7xl mx-auto relative z-10">
      
      {/* --- CONSOLE HEADER --- */}
     
<div className="mb-8 flex flex-col gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
  {/* Left Side: Hierarchy & Title */}
  <div className="flex flex-col items-start gap-2 px-3 md:px-0">
    {/* Breadcrumb / Protocol Info */}
    <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium sm:gap-3">
      <div className="rounded-md bg-slate-800 px-2 py-0.5 font-semibold text-white">
        Terminal Step 02
      </div>
      <div className="h-px w-6 bg-slate-200 sm:w-8" />
      <span className="text-slate-400">Node Configuration Protocol</span>
    </div>
    
    {/* Main Heading */}
    <h1 className="text-xl font-bold tracking-tight text-gray-950 sm:text-2xl md:text-3xl">
      Configure <span className="text-blue-600">basic</span> Package
    </h1>
  </div>

  {/* Right Side: Actions & Status */}
  <div className="flex flex-wrap items-center justify-between gap-4 px-3 md:px-0 border-t border-slate-100 pt-4 md:border-none md:pt-0">
    {/* Action Button */}
    <button 
      onClick={() => setHasGoogleLink(null)}
      className="group flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900 shadow-sm"
    >
      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
    </button>
    
    {/* Divider (Hidden on Mobile) */}
    <div className="hidden h-8 w-px bg-slate-200 md:block" />
    
    {/* Status Info (Adaptive layout) */}
    <div className="flex flex-row items-center gap-2 text-left md:flex-col md:items-end md:gap-0 md:text-right">
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Auth Status:
      </span>
      <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 md:bg-transparent md:p-0 md:text-emerald-500">
        Verified Merchant
      </span>
    </div>
  </div>
</div>
      {/* --- FORM DEPLOYMENT ZONE --- */}
      <div className="  overflow-hidden">
        {/* Module ID Bar */}
        <div className=" py-2  flex items-center gap-2">
           <div className="w-2 h-2" />
           <span className="text-[10px] font-semibold  ">
            Active : <span className="text-blue-400 text-[12px]">{plan.toUpperCase()}</span> Logic v1.0
           </span>
        </div>

        <div >
          {plan === "basic" && <BasicForm plan={plan} hasGoogle={hasGoogleLink} />}
          {plan === "pro" && <ProForm plan={plan} hasGoogle={hasGoogleLink} />}
          {plan === "business" && <BusinessForm plan={plan} hasGoogle={hasGoogleLink} />}
        </div>
      </div>

      {/* --- TECHNICAL FOOTER --- */}
      <div className="mt-6 flex justify-center">
        <p className="text-[12px] font-base text-slate-400 ">
          End To End Infrastructure Deployment Protocol Engaged
        </p>
      </div>

    </div>
  </main>
);
}

function SelectionCard({ icon, title, desc, onClick }) {
  return (
    <button 
      onClick={onClick}
      className="group cursor-pointer flex items-center gap-6 p-6 bg-white border border-slate-100 rounded-[2rem] text-left transition-all hover:shadow-2xl hover:shadow-blue-900/5 hover:border-blue-100 active:scale-[0.98]"
    >
      <div className="p-4 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-[#3956BC] group-hover:text-white transition-colors">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-slate-800 ">{title}</h3>
        <p className="text-[12px] text-slate-400 font-medium mt-1 leading-relaxed">{desc}</p>
      </div>
      <ArrowRight size={20} className="text-slate-200 group-hover:text-[#3956BC] transition-colors" />
    </button>
  );
}