"use client";

import { useState } from "react";
import { 
  Loader2, Clock, Zap, Check, ArrowRight, 
  MessageSquare, ShieldCheck, ImageIcon,
  ArrowLeft, Cpu, QrCode, SmartphoneNfc, BarChart3,
  ShieldAlert, FileText, Settings2, Instagram, Facebook, Globe,
  BellRing, Gift, CalendarClock, Truck
} from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export function ProForm({ plan, hasGoogle }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  
  const [form, setForm] = useState({
    // IDENTITY & SOCIAL
    legalName: "",
    category: "Restaurant",
    googleReviewUrl: "",
    whatsappNumber: "",
    instagramUrl: "",
    facebookUrl: "",
    websiteUrl: "",
    
    // AI PARAMETERS
    openTime: "10:30", 
    closeTime: "21:00",
    aiLanguage: "English",
    revisitDays: "30",
    ownerPrivateWhatsapp: "",
    cooldownPeriod: "30",
    
    // LOGISTICS & BRANDING
    shippingAddress: "",
    shippingPincode: "",
    standTagline: "Tap to Review",
    brandColor: "#10B981", // Emerald for Pro
    logoUrl: "", 
    
    // TOGGLES
    enableSmartReminders: true,
    enableFestivalGreetings: true,
    enableDrySpellProtection: true,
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
        toast.success("Growth Infrastructure Online");
        router.push("/dashboard");
      }
    } catch (err) {
      toast.error("Initialization error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto min-h-[750px] bg-white border border-slate-200 shadow-sm flex flex-col lg:flex-row overflow-hidden font-['Poppins',sans-serif]">
      
      {/* --- LEFT SIDEBAR: ENGINEERING SPECS --- */}
      <aside className="lg:w-[380px] bg-slate-50 border-r border-slate-200 p-8 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-900 flex items-center justify-center shadow-lg shadow-emerald-100">
              <Zap size={20} className="text-[#10B981]" fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-slate-900 uppercase tracking-tight">Empire Console</span>
              <span className="text-[10px] font-bold text-[#10B981] uppercase tracking-[0.2em]">₹799 Smart AI Growth</span>
            </div>
          </div>

          <nav className="space-y-6">
            <Step num={1} title="Identity" subtitle="Social & Asset Mapping" active={activeStep === 1} done={activeStep > 1} />
            <Step num={2} title="Automation" subtitle="AI Repeat Engine" active={activeStep === 2} done={activeStep > 2} />
            <Step num={3} title="Logistics" subtitle="NFC & PVC Hub" active={activeStep === 3} done={activeStep > 3} />
          </nav>

          <div className="pt-4 space-y-4 animate-in fade-in duration-500">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2">Active Module Specs</div>
            
            {activeStep === 1 && (
              <>
                <FeatureBrief icon={<Globe size={14}/>} title="Identity Sync" desc="Building your 1,000+ customer asset database automatically from every scan." />
                <FeatureBrief icon={<BarChart3 size={14}/>} title="Sentiment IQ" desc="AI reads every review to categorize staff behavior and wait-time insights." />
              </>
            )}
            
            {activeStep === 2 && (
              <>
                <FeatureBrief icon={<CalendarClock size={14}/>} title="Revisit Trigger" desc="AI identifies customers inactive for 30-90 days and invites them back automatically." />
                <FeatureBrief icon={<ShieldAlert size={14}/>} title="Negative Shield" desc="Priority alert sent to your phone for 1-2 star feedback before it goes public." />
              </>
            )}
            
            {activeStep === 3 && (
              <>
                <FeatureBrief icon={<SmartphoneNfc size={14}/>} title="NFC Empire Card" desc="High-Frequency PVC Smart Card for instant 'Magic' review experiences." />
                <FeatureBrief icon={<Truck size={14}/>} title="Elite Logistics" desc="Printing your custom 5x7 PVC stand and programming the NTAG215 node." />
              </>
            )}
          </div>
        </div>

        <div className="pt-6">
           <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Reporting</span>
                <span className="text-[12px] font-semibold">Monthly ROI Summary</span>
              </div>
              <FileText size={16} className="text-[#10B981]" />
           </div>
        </div>
      </aside>

      {/* --- RIGHT CONTENT: INTERFACE --- */}
      <section className="flex-1 flex flex-col bg-white">
        <form onSubmit={onSubmit} className="flex flex-col h-full">
          
          <div className="flex-1 p-8 md:p-14 flex flex-col justify-center overflow-y-auto max-h-[85vh]">
            <div className="max-w-[550px] w-full mx-auto">
              
              {activeStep === 1 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-6">
                  <Header title="Identity & Assets" />
                  
                  <div className="grid grid-cols-2 gap-5">
                    <InputGroup label="Legal Business Name" value={form.legalName} onChange={v => setForm({...form, legalName: v})} placeholder="Maps Name" />
                    <SelectGroup label="Category" value={form.category} onChange={v => setForm({...form, category: v})} options={["Restaurant", "Salon", "Clinic", "Retail", "Gym", "Cafe"]} />
                  </div>

                  <ImageUpload label="Branding Asset (Logo)" value={form.logoUrl} onChange={val => setForm({...form, logoUrl: val})} />

                  <div className="p-5 bg-slate-50 border border-slate-200 space-y-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Digital Presence (Optional)</label>
                    <div className="grid grid-cols-2 gap-4">
                      <InputGroup label="Instagram" leftIcon={<Instagram size={14} />} value={form.instagramUrl} onChange={v => setForm({...form, instagramUrl: v})} placeholder="profile link" />
                      <InputGroup label="Facebook" leftIcon={<Facebook size={14} />} value={form.facebookUrl} onChange={v => setForm({...form, facebookUrl: v})} placeholder="page link" />
                    </div>
                    <InputGroup label="Official Website" leftIcon={<Globe size={14} />} value={form.websiteUrl} onChange={v => setForm({...form, websiteUrl: v})} placeholder="www.business.com" />
                  </div>

                  <InputGroup label="Official WhatsApp Number" value={form.whatsappNumber} onChange={v => setForm({...form, whatsappNumber: v})} placeholder="+91..." />
                </div>
              )}

              {activeStep === 2 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
                  <Header title="AI Engine Parameters" />
                  
                  <div className="grid grid-cols-2 gap-5">
                    <SelectGroup label="AI Automation Language" value={form.aiLanguage} onChange={v => setForm({...form, aiLanguage: v})} options={["English", "Hindi", "Marathi", "Hinglish"]} />
                    <SelectGroup label="Revisit Cycle" value={form.revisitDays} onChange={v => setForm({...form, revisitDays: v})} options={["30 Days", "45 Days", "60 Days"]} />
                  </div>

                  <div className="p-6 bg-slate-900 border-l-4 rounded-md border-[#10B981] space-y-4">
                     <div className="flex items-center gap-2">
                        <ShieldAlert size={16} className="text-[#10B981]" />
                        <label className="text-[12px] font-semibold text-white uppercase tracking-wider">Negative Shield Number</label>
                     </div>
                     <input required value={form.ownerPrivateWhatsapp} onChange={e => setForm({...form, ownerPrivateWhatsapp: e.target.value})} placeholder="WhatsApp for private feedback alerts" className="h-11 px-4 w-full bg-slate-800 text-white outline-none font-medium text-[12px] border border-slate-700 focus:border-[#10B981] transition-all" />
                  </div>

                  <div className="grid grid-cols-1 gap-3 ">
                     <AutomationToggle icon={<Gift size={16}/>} title="Festival Greetings" desc="Auto-reach Diwali/Eid seasonal greeting" active={form.enableFestivalGreetings} onClick={() => setForm({...form, enableFestivalGreetings: !form.enableFestivalGreetings})} />
                     <AutomationToggle icon={<CalendarClock size={16}/>} title="Dry Spell Protection" desc="Boost requests if reviews drop to zero" active={form.enableDrySpellProtection} onClick={() => setForm({...form, enableDrySpellProtection: !form.enableDrySpellProtection})} />
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
                  <Header title="Hardware Logistics" />
                  
                  <div className="grid grid-cols-2 gap-5">
                    <div className="flex items-center justify-between px-4 h-11 bg-slate-50 border border-slate-200">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-tighter">Theme Color</span>
                      <input type="color" value={form.brandColor} onChange={e => setForm({...form, brandColor: e.target.value})} className="w-7 h-7 cursor-pointer border-none bg-transparent" />
                    </div>
                    <InputGroup label="PVC Stand Tagline" value={form.standTagline} onChange={v => setForm({...form, standTagline: v})} placeholder="Tap to Rate" />
                  </div>

                 <div className="space-y-5">
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
      Shipping Endpoint
    </label>
    <textarea 
      required 
      value={form.shippingAddress} 
      onChange={e => setForm({...form, shippingAddress: e.target.value})} 
      placeholder="Doorstep address for hardware delivery..." 
      className="w-full p-4 bg-slate-50 outline-none font-medium text-[12px] min-h-[100px] border border-slate-200 focus:border-[#10B981] transition-all rounded-md" 
    />
  </div>
  <InputGroup 
    label="Postal Pincode" 
    value={form.shippingPincode} 
    onChange={v => setForm({...form, shippingPincode: v})} 
    placeholder="400001" 
  />
</div>

                  <div className="p-6 bg-slate-50 border border-slate-200 border-dashed space-y-3">
                    <div className="flex items-center gap-2">
                      <Truck size={16} className="text-slate-900" />
                      <p className="text-[12px] font-semibold text-slate-900 uppercase">Package Inventory</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <InstructionItem text="1x Industrial PVC Stand" />
                        <InstructionItem text="1x NTAG215 Smart Card" />
                        <InstructionItem text="Dynamic QR Routing" />
                        <InstructionItem text="Elite Support Setup" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* --- FOOTER ACTION BAR --- */}
     <div className="p-8 border-t border-slate-100 bg-slate-50/30">
  <div className="max-w-[550px] mx-auto flex items-center justify-between">
    <button 
      type="button" 
      onClick={prevStep} 
      disabled={activeStep === 1} 
      className="flex items-center gap-2 cursor-pointer text-[12px] font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all uppercase tracking-widest"
    >
      <ArrowLeft size={16} /> Back
    </button>
    
    <div className="flex items-center">
      {activeStep < 3 ? (
        <button 
          type="button" 
          onClick={nextStep} 
          className="flex cursor-pointer items-center gap-2 bg-slate-900 text-white px-10 py-4 text-[12px] font-semibold uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl rounded-md"
        >
          Next Stage <ArrowRight size={16} />
        </button>
      ) : (
        /* INCREASED WIDTH DEPLOY BUTTON */
        <button 
          type="submit" 
          disabled={loading} 
          className="flex items-center p-6 cursor-pointer justify-center gap-3 bg-[#10B981] text-white px-20 py-4 text-[12px] font-semibold uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl disabled:opacity-50 min-w-[280px] rounded-md"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <>Deploy Pro System <Zap size={16} fill="currentColor"/></>
          )}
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

{/* --- COMPONENT ATOMS --- */}

function Step({ num, title, subtitle, active, done }) {
  return (
    <div className="flex items-center gap-4 group cursor-default">
      <div className={`w-8 h-8 flex items-center rounded-md justify-center text-[12px] font-bold transition-all border ${active ? 'bg-white border-[#10B981] text-[#10B981] shadow-md' : done ? 'bg-[#10B981] border-[#10B981] text-white' : 'bg-transparent border-slate-200 text-slate-300'}`}>
        {done ? <Check size={14} strokeWidth={3} /> : num}
      </div>
      <div>
        <p className={`text-[13px] font-semibold uppercase tracking-widest ${active ? 'text-slate-900' : 'text-slate-300'}`}>{title}</p>
        <p className="text-[10px] font-base text-slate-400 uppercase tracking-tighter leading-none mt-1">{subtitle}</p>
      </div>
    </div>
  );
}

function FeatureBrief({ icon, title, desc }) {
  return (
    <div className="p-4 bg-white border border-slate-200">
      <div className="flex items-center gap-2 mb-1 text-[#10B981]">
        {icon}
        <span className="text-[12px] font-semibold uppercase tracking-tight">{title}</span>
      </div>
      <p className="text-[10px] text-slate-500 font-base leading-relaxed">{desc}</p>
    </div>
  );
}

function InputGroup({ label, placeholder, value, onChange, type = "text", leftIcon }) {
  return (
    <div className="flex flex-col  gap-1.5 w-full relative">
      {label && <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] ml-1">{label}</label>}
      <div className="relative">
        {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300">{leftIcon}</div>}
        <input 
          required={label && !label.toLowerCase().includes("optional")}
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`h-11 w-full bg-slate-100 rounded-md outline-none font-medium text-[12px] text-slate-900 border border-transparent focus:border-[#10B981] transition-all ${leftIcon ? 'pl-9' : 'pl-4'}`} 
        />
      </div>
    </div>
  );
}

function SelectGroup({ label, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-1.5 flex-1">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] ml-1">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="h-11 rounded-md px-4 bg-slate-100 outline-none font-medium text-[12px] text-slate-900 border border-transparent focus:border-[#10B981] transition-all cursor-pointer appearance-none">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function AutomationToggle({ icon, title, desc, active, onClick }) {
  return (
    <div className="flex items-center rounded-md justify-between p-4 bg-white border border-slate-200 transition-all hover:border-[#10B981]/30 shadow-sm">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-md ${active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
          {icon}
        </div>
        <div>
           <p className="text-[12px] font-semibold text-slate-700 uppercase tracking-tight leading-none">{title}</p>
           <p className="text-[9px] font-base text-slate-400 mt-1 uppercase tracking-tighter">{desc}</p>
        </div>
      </div>
      
      {/* --- CORRECTED TOGGLE BUTTON --- */}
      <button 
        type="button" 
        onClick={onClick} 
        className={`w-10 h-5 rounded-full relative transition-colors duration-300 ease-in-out outline-none ${active ? 'bg-[#10B981]' : 'bg-slate-200'}`}
      >
        <div 
          className={`absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm transition-all duration-300 ease-in-out ${
            active ? 'left-6' : 'left-1'
          }`} 
        />
      </button>
    </div>
  );
}

function Header({ title }) {
  return (
    <div className="mb-6">
      <h2 className="text-[20px] font-bold text-slate-900 tracking-tight uppercase leading-none">{title}</h2>
      <div className="w-12 h-1 bg-[#10B981] mt-3" />
    </div>
  );
}

function InstructionItem({ text }) {
  return (
    <div className="flex items-center gap-2">
      <Check size={12} className="text-[#10B981]" strokeWidth={3} />
      <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-tight">{text}</p>
    </div>
  );
}

function ImageUpload({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      toast.error("Format must be PNG or JPG");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] ml-1">{label}</label>
      <div className="flex items-center gap-5 p-5 bg-slate-50 border border-slate-200 border-dashed hover:border-[#10B981] transition-all group relative">
        {value ? (
          <img src={value} className="w-16 h-12 object-contain bg-white border border-slate-200" alt="Preview" />
        ) : (
          <div className="w-12 h-12 bg-white flex items-center justify-center text-slate-300 border border-slate-100">
             <ImageIcon size={20} />
          </div>
        )}
        <div className="flex-1">
          <p className="text-[12px] font-semibold text-slate-600 leading-none uppercase">Upload Logo</p>
          <p className="text-[10px] text-slate-400 font-base mt-1 uppercase tracking-tighter">Required for printing</p>
        </div>
        <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
      </div>
    </div>
  );
}