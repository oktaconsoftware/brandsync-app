"use client";

import { useState } from "react";
import { 
  Loader2, Clock, Zap, Check, ArrowRight, 
  MessageSquare, ShieldCheck, ImageIcon,
  ArrowLeft, Cpu, QrCode, SmartphoneNfc, BarChart3,
  ShieldAlert, FileText, Settings2, Instagram, Facebook, Globe
} from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export function BasicForm({ plan, hasGoogle }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  
  const [form, setForm] = useState({
    legalName: "",
    category: "Restaurant",
    googleReviewUrl: "",
    whatsappNumber: "",
    // New Social Fields
    instagramUrl: "",
    facebookUrl: "",
    websiteUrl: "",
    openTime: "10:30", 
    closeTime: "21:00",
    shippingAddress: "",
    standTagline: "Scan to Review",
    brandColor: "#50A2FF",
    logoUrl: "", 
    isGoogleRegistered: hasGoogle, 
  });

  const nextStep = () => setActiveStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setActiveStep(prev => Math.max(prev - 1, 1));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (activeStep < 3) return nextStep();
    
    setLoading(true);
    try {
      const res = await fetch("/api/onboarding/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan, hasGoogle: hasGoogle }), 
      });
      
      if (res.ok) {
        toast.success("Infrastructure deployed successfully");
        router.push("/dashboard");
      } else {
        toast.error("Deployment interruption");
      }
    } catch (err) {
      toast.error("Error during initialization");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto min-h-[720px] bg-white border border-slate-200 rounded-md shadow-sm flex flex-col lg:flex-row overflow-hidden font-['Poppins',sans-serif]">
      
      {/* --- LEFT SIDEBAR --- */}
      <aside className="lg:w-[380px] bg-slate-50 border-r border-slate-200 p-8 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-900 rounded-md flex items-center justify-center shadow-lg shadow-blue-100">
              <Cpu size={22} className="text-[#50A2FF]" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-slate-900 leading-none">Booster Module</span>
              <span className="text-[12px] font-semibold text-[#50A2FF] mt-1">₹399 Smart Engine</span>
            </div>
          </div>

          <nav className="space-y-6">
            <Step num={1} title="Identity" subtitle="Social & CID Mapping" active={activeStep === 1} done={activeStep > 1} />
            <Step num={2} title="Parameters" subtitle="AI Automation Logic" active={activeStep === 2} done={activeStep > 2} />
            <Step num={3} title="Hardware" subtitle="NFC & QR Fulfillment" active={activeStep === 3} done={activeStep > 3} />
          </nav>

          <div className="pt-4 space-y-4 animate-in fade-in duration-500">
            <div className="text-[14px] font-semibold text-slate-400 mb-2">Module Specs</div>
            
            {activeStep === 1 && (
              <>
                <FeatureBrief icon={<Globe size={14}/>} title="Social Sync" desc="Connect handles so AI can invite reviewers to follow your social pages automatically." />
                <FeatureBrief icon={<BarChart3 size={14}/>} title="Growth Velocity" desc="Tracks real-time review volume and calculates your local search authority." />
              </>
            )}
            
            {activeStep === 2 && (
              <>
                <FeatureBrief icon={<Clock size={14}/>} title="Safe-Send Protocol" desc="System queues evening visits and triggers requests at 10:30 AM to maximize open rates." />
                <FeatureBrief icon={<ShieldAlert size={14}/>} title="Reputation Shield" desc="1-2 star ratings trigger priority WhatsApp alerts to you before they hit Google." />
              </>
            )}
            
            {activeStep === 3 && (
              <>
                <FeatureBrief icon={<SmartphoneNfc size={14}/>} title="NFC Empire Node" desc="Configuring 1 High-Frequency NTAG215 card for magic 'Tap-to-Review' customer experiences." />
                <FeatureBrief icon={<QrCode size={14}/>} title="Dynamic QR Stand" desc="Programming a 4x6 durable PVC stand for your billing counter with auto-routing logic." />
              </>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200">
           <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-md">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400">Monthly Analytics</span>
                <span className="text-[12px] font-semibold text-slate-700">AI ROI PDF Summary</span>
              </div>
              <FileText size={16} className="text-[#50A2FF]" />
           </div>
        </div>
      </aside>

      {/* --- RIGHT CONTENT --- */}
      <section className="flex-1 flex flex-col bg-white">
        <form onSubmit={onSubmit} className="flex flex-col h-full">
          
          <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
            <div className="max-w-[550px] w-full mx-auto">
              
              {activeStep === 1 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-5">
                  <Header title="Business Identity" />
                       <p className="text-[12px] text-slate-500 font-base leading-relaxed">
                    Initializing 1-Location license. Every entry maps to a unique Google Maps CID for precise automation.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <InputGroup 
                      label="Legal Business Name" 
                      value={form.legalName} 
                      onChange={v => setForm({...form, legalName: v})} 
                      placeholder="maps name" 
                    />
                     <SelectGroup label="Business Category" value={form.category} onChange={v => setForm({...form, category: v})} options={["Restaurant", "Salon", "Clinic", "Retail", "Gym", "Cafe"]} />
                  </div>

                  <ImageUpload 
                    label="Master Brand Logo" 
                    value={form.logoUrl} 
                    onChange={val => setForm({...form, logoUrl: val})} 
                  />
<div className="p-4 bg-slate-50 rounded-md border border-slate-100 space-y-4">
  <div className="text-[12px] font-semibold text-slate-500 flex items-center gap-2">
    <Zap size={14} className="text-[#50A2FF]" /> Social Media Integration (Optional)
  </div>
  
  <div className="grid grid-cols-2 gap-4">
    <InputGroup 
      label="Instagram Link" 
      leftIcon={<Instagram size={14} />}
      value={form.instagramUrl} 
      onChange={v => setForm({...form, instagramUrl: v})} 
      placeholder="instagram.com/..." 
    />
    
    <InputGroup 
      label="Facebook Link" 
      leftIcon={<Facebook size={14} />}
      value={form.facebookUrl} 
      onChange={v => setForm({...form, facebookUrl: v})} 
      placeholder="facebook.com/..." 
    />
  </div>

  <InputGroup 
    label="Official Website" 
    leftIcon={<Globe size={14} />}
    value={form.websiteUrl} 
    onChange={v => setForm({...form, websiteUrl: v})} 
    placeholder="www.yourbusiness.com" 
  />
</div>

                  <InputGroup label="WhatsApp Contact Number" value={form.whatsappNumber} onChange={v => setForm({...form, whatsappNumber: v})} placeholder="+91 9119422727" />

                  {hasGoogle && (
                    <InputGroup 
                      label="Google Business Destination Link" 
                      value={form.googleReviewUrl} 
                      onChange={v => setForm({...form, googleReviewUrl: v})} 
                      placeholder="https://g.page/r/..." 
                    />
                  )}
                </div>
              )}

              {activeStep === 2 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
                  <Header title="System Parameters" />
                  <div className="p-8 bg-slate-50 rounded-md border border-slate-200 space-y-8">
                    <div className="flex items-center gap-3">
                      <Settings2 size={18} className="text-[#50A2FF]" />
                      <div>
                        <p className="text-[14px] font-bold text-slate-800">Safe-Send & AI Architect</p>
                        <p className="text-[12px] text-slate-400">Time-gate requests to maintain a spam-free reputation.</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/60">
                      <InputGroup label="System Wake Time" type="time" value={form.openTime} onChange={v => setForm({...form, openTime: v})} />
                      <InputGroup label="System Sleep Time" type="time" value={form.closeTime} onChange={v => setForm({...form, closeTime: v})} />
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-white border border-blue-100 rounded-md">
                      <Check size={16} className="text-emerald-500" />
                      <span className="text-[12px] font-medium text-slate-600">AI-Assisted Review Architect active</span>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
                  <Header title="Fulfillment Logistics" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between px-4 h-11 bg-slate-50 rounded-md border border-slate-200">
                      <span className="text-[14px] font-semibold text-slate-500">Node Theme</span>
                      <input type="color" value={form.brandColor} onChange={e => setForm({...form, brandColor: e.target.value})} className="w-8 h-8 rounded-sm cursor-pointer border-none bg-transparent" />
                    </div>
                    <InputGroup label="PVC Stand Tagline" value={form.standTagline} onChange={v => setForm({...form, standTagline: v})} placeholder="Tap to Rate" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[14px] font-medium text-slate-600">Hardware Shipping Address</label>
                    <textarea required value={form.shippingAddress} onChange={e => setForm({...form, shippingAddress: e.target.value})} placeholder="Where should we ship your hardware?" className="w-full p-4 bg-slate-50 rounded-md outline-none font-medium text-[12px] min-h-[120px] border border-slate-200 focus:border-[#50A2FF] transition-all resize-none" />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="p-8 border-t border-slate-100 bg-slate-50/30">
            <div className="max-w-[550px] mx-auto flex items-center justify-between">
              <button 
                type="button" 
                onClick={prevStep} 
                disabled={activeStep === 1} 
                className="flex items-center gap-2 cursor-pointer text-[12px] font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all"
              >
                <ArrowLeft size={16} /> Back
              </button>
              
              <div className="flex gap-4">
                {activeStep < 3 ? (
                  <button 
                    type="button" 
                    onClick={nextStep} 
                    className="flex cursor-pointer items-center gap-2 bg-[#50A2FF] text-white px-8 py-3.5 rounded-md text-[14px] font-semibold hover:bg-slate-900 transition-all shadow-lg shadow-blue-100"
                  >
                    Continue Phase <ArrowRight size={16} />
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    disabled={loading} 
                    className="flex items-center gap-2 bg-slate-900 text-white px-10 py-3.5 rounded-md text-[14px] font-semibold hover:bg-[#50A2FF] transition-all shadow-xl disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <>Initialize System <Zap size={16} fill="currentColor"/></>}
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

function ImageUpload({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file || !['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      if (file) toast.error("Format must be PNG or JPG");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-medium text-slate-600 ml-1">{label}</label>
      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-md border border-slate-200 border-dashed hover:border-[#50A2FF] transition-all group relative">
        {value ? (
          <img src={value} className="w-12 h-12 rounded-sm object-cover border border-slate-200" alt="Preview" />
        ) : (
          <div className="w-12 h-12 rounded-sm bg-blue-100 flex items-center justify-center text-[#50A2FF] border border-blue-200">
             <ImageIcon size={22} />
          </div>
        )}
        <div className="flex-1">
          <p className="text-[12px] font-semibold text-slate-700">Set brand identity</p>
          <p className="text-[10px] text-slate-400 font-medium">Used for stand printing (PNG/JPG)</p>
        </div>
        <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
      </div>
    </div>
  );
}

function Step({ num, title, subtitle, active, done }) {
  return (
    <div className="flex items-center gap-4 group cursor-default">
      <div className={`w-9 h-9 rounded-md flex items-center justify-center text-[14px] font-bold transition-all border ${active ? 'bg-white border-[#50A2FF] text-[#50A2FF] shadow-md' : done ? 'bg-[#50A2FF] border-[#50A2FF] text-white' : 'bg-transparent border-slate-100 text-slate-300'}`}>
        {done ? <Check size={16} strokeWidth={3} /> : num}
      </div>
      <div>
        <p className={`text-[14px] font-semibold ${active ? 'text-slate-900' : 'text-slate-300'}`}>{title}</p>
        <p className="text-[12px] font-base text-slate-300">{subtitle}</p>
      </div>
    </div>
  );
}

function FeatureBrief({ icon, title, desc }) {
  return (
    <div className="p-4 bg-white/60 backdrop-blur-sm rounded-md border border-blue-100/50">
      <div className="flex items-center gap-2 mb-1.5 text-[#50A2FF]">
        {icon}
        <span className="text-[14px] font-semibold">{title}</span>
      </div>
      <p className="text-[12px] text-slate-400  font-base">{desc}</p>
    </div>
  );
}

function InputGroup({ label, placeholder, value, onChange, type = "text", className = "", leftIcon }) {
  return (
    <div className="flex flex-col gap-1.5 w-full relative">
      <label className="text-[14px] font-medium text-slate-600 ml-1">{label}</label>
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {leftIcon}
          </div>
        )}
        <input 
          required={!label.toLowerCase().includes("optional") && !label.toLowerCase().includes("link")}
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`h-11 w-full bg-slate-50 rounded-md outline-none font-medium text-[12px] text-slate-900 border border-transparent focus:border-[#50A2FF] transition-all ${leftIcon ? 'pl-9' : 'pl-4'} ${className}`} 
        />
      </div>
    </div>
  );
}

function SelectGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-1.5 flex-1">
      <label className="text-[14px] font-medium text-slate-600 ml-1">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="h-11 px-4 bg-slate-50 rounded-md outline-none font-medium text-[12px] text-slate-900 border border-transparent focus:border-[#50A2FF] transition-all cursor-pointer">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Header({ title }) {
  return (
    <div className="mb-4">
      <h2 className="text-[12px] font-base text-slate-400">Configuration Module</h2>
      <h3 className="text-[24px] font-bold text-slate-900 leading-none mt-1">{title}</h3>
      <div className="w-12 h-1.5 bg-[#50A2FF] rounded-full mt-3" />
    </div>
  );
}