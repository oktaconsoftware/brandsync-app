"use client";

import { useState } from "react";
import { 
  Building2, Globe, Zap, MapPin, Loader2, 
  MessageSquare, Clock, ShieldCheck, 
  Palette, Truck, Languages, Check, ChevronRight,
  Settings2, Rocket, ShieldAlert, Info, ImageIcon,
  Terminal, Cpu, ArrowLeft, ArrowRight, Server
} from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export function BusinessForm({ plan, hasGoogle }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  
  const [form, setForm] = useState({
    name: "", legalName: "", category: "Restaurant",
    googleReviewUrl: "", whatsappNumber: "",
    openTime: "10:00", closeTime: "21:00",
    aiLanguage: "English", revisitDays: "30",
    usePersonalization: true, ownerPrivateWhatsapp: "",
    shippingAddress: "", standTagline: "Scan to Review or send feedback",
    brandColor: "#0F172A", locationTwoName: "",
    locationTwoUrl: "", fullAutopilot: true,
    logoUrl: "", 
    isGoogleRegistered: hasGoogle
  });

  const nextStep = () => setActiveStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setActiveStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/onboarding/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan, hasGoogle: hasGoogle }),
      });
      if (res.ok) {
        toast.success("Empire Infrastructure Activated!");
        router.push("/dashboard");
      }
    } catch (err) {
      toast.error("Deployment failed.");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="max-w-7xl mx-auto min-h-[680px] bg-white border border-slate-200 rounded-md shadow-sm flex flex-col lg:flex-row overflow-hidden font-['Poppins',sans-serif]">
      
      {/* --- LEFT: EMPIRE SYSTEM TERMINAL --- */}
      <aside className="lg:w-[320px] bg-slate-50 border-r border-slate-200 p-8 flex flex-col justify-between shrink-0">
        <div className="space-y-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-900 rounded-md flex items-center justify-center shadow-lg">
              <Rocket size={18} className="text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-slate-900 leading-none">Empire Business Console</span>
              <span className="text-[10px] font-base text-slate-400 mt-1 ">v2.6_Enterprise</span>
            </div>
          </div>

          <nav className="space-y-8">
            <Step num={1} title="Identity" subtitle="Master Branding" active={activeStep === 1} done={activeStep > 1} />
            <Step num={2} title="Intelligence" subtitle="AI & Retention" active={activeStep === 2} done={activeStep > 2} />
            <Step num={3} title="Hardware" subtitle="Branding & PVC" active={activeStep === 3} done={activeStep > 3} />
            <Step num={4} title="Expansion" subtitle="Multi-Node Setup" active={activeStep === 4} done={activeStep > 4} />
          </nav>
        </div>

        <div className="space-y-4 pt-10 border-t border-slate-200">
          <div className="p-4 bg-[#0f172a] rounded-md border border-slate-800 shadow-inner">
            <div className="flex items-center gap-2 mb-2">
              <Terminal size={14} className="text-[#3956BC]" />
              <p className="text-[12px] font-semibold text-slate-400  ">System Mode</p>
            </div>
            <p className="text-[10px] text-[#2BD4E4] font-base ">
              {hasGoogle ? "● Verified_Sync_Active" : "● Empire_Shield_Active"}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 font-base  ">Instance: Global Core South</p>
        </div>
      </aside>

      {/* --- CENTER: DATA ENTRY FIELD --- */}
      <section className="flex-1 flex flex-col bg-white">
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          
          <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
            <div className="max-w-[550px] w-full mx-auto">
              {activeStep === 1 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-6">
                  <Header title="Business Identity" />
                  <InputGroup label="Empire Group Name" value={form.name} onChange={v => setForm({...form, name: v})} placeholder="e.g. Landmark Hospitality" />
                  
                  <ImageUpload 
                    label="Master Brand Asset (Logo)" 
                    value={form.logoUrl} 
                    onChange={val => setForm({...form, logoUrl: val})} 
                  />

                  <InputGroup label="Google Maps Registered Name" value={form.legalName} onChange={v => setForm({...form, legalName: v})} placeholder="Official Storefront Name" />
                  
                  <div className="grid grid-cols-2 gap-6">
                      <SelectGroup label="Primary Sector" value={form.category} onChange={v => setForm({...form, category: v})} options={["Restaurant", "Clinic", "Retail", "Salon"]} />
                      <InputGroup label="Main WhatsApp Logic" value={form.whatsappNumber} onChange={v => setForm({...form, whatsappNumber: v})} placeholder="+91..." />
                  </div>

                        {hasGoogle ? (
                                    <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                                      <InputGroup label="Primary Review Link" value={form.googleReviewUrl} onChange={v => setForm({...form, googleReviewUrl: v})} placeholder="https://g.page/r/..." />
                                    </div>
                                  ) : (
                                    <div className="p-6 bg-slate-900 rounded-[2rem] border border-slate-800 animate-in zoom-in-95 duration-500">
                                      <div className="flex items-center gap-3 mb-3">
                                         <ShieldCheck size={18} className="text-[#10B981]" />
                                         <p className="text-[14px] font-semibold text-white ">Pro Shield Protocol</p>
                                      </div>
                                      <p className="text-[13px] text-slate-400 font-medium mb-4">
                                        Google profile not found. We will collect Pro-tier detailed feedback internally until your Google listing is verified.
                                      </p>
                                      <div className="space-y-2 pt-1 border-t border-white/5">
                                          <InstructionItem text="Complete setup to receive hardware" />
                                          <InstructionItem text="Add Google link later in settings" />
                                      </div>
                                    </div>
                                  )}
                </div>
              )}

              {activeStep === 2 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
                  <Header title="Intelligence Parameters" />
                  <div className="grid grid-cols-2 gap-6">
                    <SelectGroup label="AI Logic Language" value={form.aiLanguage} onChange={v => setForm({...form, aiLanguage: v})} options={["English", "Hindi", "Marathi", "Hinglish"]} />
                    <SelectGroup label="Retention Pulse" value={form.revisitDays} onChange={v => setForm({...form, revisitDays: v})} options={["30 Days", "60 Days", "90 Days"]} />
                  </div>
                  <InputGroup label="Owner Emergency Alert (Negative Shield)" value={form.ownerPrivateWhatsapp} onChange={v => setForm({...form, ownerPrivateWhatsapp: v})} placeholder="Direct alert number" />
                  
                  <div className="flex items-center justify-between p-5 bg-slate-50 rounded-md border border-slate-200">
                    <div>
                        <p className="text-[12px] font-semibold text-slate-900">Personalized Greetings</p>
                        <p className="text-[10px] font-medium text-slate-400 mt-0.5">Automate Customer Name Injections</p>
                    </div>
                    <Toggle active={form.usePersonalization} onClick={() => setForm({...form, usePersonalization: !form.usePersonalization})} />
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-6">
                  <Header title="Hardware Specifications" />
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center justify-between px-4 h-11 bg-slate-50 rounded-md border border-slate-200">
                      <span className="text-[14px] font-[500] text-slate-500">Brand Color</span>
                      <input type="color" value={form.brandColor} onChange={e => setForm({...form, brandColor: e.target.value})} className="w-8 h-8 rounded-sm cursor-pointer border-none bg-transparent" />
                    </div>
                    <InputGroup label="Hardware Tagline" value={form.standTagline} onChange={v => setForm({...form, standTagline: v})} placeholder="Tap to Rate" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-[500] text-slate-500">Global Shipping Address</label>
                    <textarea required value={form.shippingAddress} onChange={e => setForm({...form, shippingAddress: e.target.value})} placeholder="Location for Empire hardware node delivery" className="w-full p-4 bg-slate-50 rounded-md outline-none font-medium text-[12px] min-h-[120px] border border-slate-200 focus:border-[#3956BC] transition-all resize-none" />
                  </div>
                </div>
              )}

              {activeStep === 4 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-6">
                  <Header title="Expansion Protocol" />
                  <div className="p-6 bg-[#0f172a] rounded-md text-white border border-slate-800 shadow-xl space-y-5">
                    <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                        <Server size={14} className="text-[#2BD4E4]" />
                        <span className="text-[10px] font-semibold   text-[#2BD4E4]">Secondary Node Config</span>
                    </div>
                    <InputGroup label="Secondary Branch Name" dark value={form.locationTwoName} onChange={v => setForm({...form, locationTwoName: v})} />
                    <InputGroup label="Secondary Review Link" dark value={form.locationTwoUrl} onChange={v => setForm({...form, locationTwoUrl: v})} />
                  </div>
                  
                  <div className="flex items-center justify-between p-5 bg-blue-50 rounded-md border border-blue-100">
                    <div>
                        <p className="text-[12px] font-semibold text-[#3956BC]">AI Autopilot Deployment</p>
                        <p className="text-[10px] font-medium text-blue-400 mt-0.5">Enable autonomous messaging cycles</p>
                    </div>
                    <Toggle active={form.fullAutopilot} onClick={() => setForm({...form, fullAutopilot: !form.fullAutopilot})} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* PERSISTENT ACTIONS FOOTER */}
          <div className="p-8 border-t border-slate-100 bg-slate-50/30">
            <div className="max-w-[550px] mx-auto flex items-center justify-between">
              <button type="button" onClick={prevStep} disabled={activeStep === 1} className="text-[14px] flex items-center gap-3 font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all "><ArrowLeft size={16} />Back</button>
              <div className="flex gap-4">
                {activeStep < 4 ? (
                  <button type="button" onClick={nextStep} className="flex items-center gap-3 bg-[#3956BC] text-white px-8 py-3 rounded-md text-[13px] font-semibold   hover:bg-slate-900 transition-all ">
                    Next Phase <ArrowRight size={16} />
                  </button>
                ) : (
                  <button type="submit" disabled={loading} className="flex items-center gap-3 bg-slate-900 text-white px-10 py-3 rounded-md text-[11px] font-semibold   hover:bg-[#3956BC] transition-all shadow-xl">
                    {loading ? <Loader2 className="animate-spin" size={16} /> : <>Deploy_Empire <Zap size={14} fill="currentColor"/></>}
                  </button>
                )}
              </div>
            </div>
          </div>
        </form>
      </section>

     
    </div>
  );
}

{/* --- HELPER COMPONENTS --- */}

function Step({ num, title, subtitle, active, done }) {
  return (
    <div className="flex items-center gap-4 group cursor-default">
      <div className={`w-9 h-9 rounded-md flex items-center justify-center text-[12px] font-semibold transition-all border ${active ? 'bg-white border-[#3956BC] text-[#3956BC] shadow-md' : done ? 'bg-[#3956BC] border-[#3956BC] text-white' : 'bg-transparent border-slate-200 text-slate-300'}`}>
        {done ? <Check size={16} strokeWidth={3} /> : num}
      </div>
      <div className="flex flex-col">
        <p className={`text-[14px] font-semibold   ${active ? 'text-slate-900' : 'text-slate-400'}`}>{title}</p>
        <p className="text-[10px] font-base text-slate-400  ">{subtitle}</p>
      </div>
    </div>
  );
}

function Header({ title }) {
  return (
    <div className="mb-10">
      <h2 className="text-[24px] font-semibold text-slate-900  ">{title}</h2>
      <div className="w-12 h-1.5 bg-[#3956BC] rounded-full mt-2" />
    </div>
  );
}

function InputGroup({ label, placeholder, value, onChange, type = "text", dark }) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className={`text-[14px] font-[500]   ${dark ? 'text-slate-500' : 'text-slate-400'}`}>{label}</label>
      <input 
        required
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`h-11 px-4 rounded-md outline-none font-medium text-[12px] transition-all ${dark ? 'bg-white/5 border border-white/10 text-white focus:border-[#2BD4E4]' : 'bg-slate-50 border border-slate-200 text-slate-900 focus:border-[#3956BC]'}`} 
      />
    </div>
  );
}

function SelectGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-2 flex-1">
      <label className="text-[14px] font-[500] text-slate-400">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="h-11 px-4 bg-slate-50 rounded-md outline-none font-medium text-[12px] text-slate-900 border border-slate-200 focus:border-[#3956BC] transition-all cursor-pointer">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Toggle({ active, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`w-10 h-5 rounded-full relative transition-all ${active ? 'bg-[#3956BC]' : 'bg-slate-300'}`}>
      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all shadow-sm ${active ? 'right-1' : 'left-1'}`} />
    </button>
  );
}



function ImageUpload({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-[500]  text-slate-400 ">{label}</label>
      <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-md border border-blue-400 border-dashed hover:border-[#3956BC] transition-all relative">
        {value ? (
          <img src={value} className="w-22 h-12 rounded-sm object-cover border border-slate-200 shadow-sm" alt="Preview" />
        ) : (
          <div className="w-12 h-12 rounded-sm bg-white flex items-center justify-center text-slate-200 border border-slate-200">
             <ImageIcon size={20} />
          </div>
        )}
        <div className="flex-1">
          <p className="text-[13px] font-semibold text-slate-700  leading-none">Select image</p>
          <p className="text-[11px] text-slate-400 font-semibold  mt-1.5">Enterprise (PNG/JPG)</p>
        </div>
        <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
      </div>
    </div>
  );
}

function InstructionItem({ text }) {
  return (
    <div className="flex items-center gap-2">
      <Check size={12} className="text-[#10B981]" />
      <p className="text-[12px] font-base  text-slate-500 ">{text}</p>
    </div>
  );
}