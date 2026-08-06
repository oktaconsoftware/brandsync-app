// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { 
//   Save, Smartphone, Globe, Loader2, Palette, ShieldCheck, 
//   Zap, Cpu, Link as LinkIcon, Building2, Clock, Rocket,
//   Lock, CheckCircle2, ShieldAlert, Instagram, Facebook,
//   MousePointer2, Globe2, User, MapPin, Languages, MessageSquare
// } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// export default function SettingsPage() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);
//   const [plan, setPlan] = useState("Basic");

//   // Mapping exactly to your Drizzle Schema
//   const [form, setForm] = useState({
//     name: "",
//     legalName: "",
//     ownerName: "",
//     whatsappNumber: "",
//     category: "Restaurant",
//     managerName: "",
//     instagramUrl: "",
//     facebookUrl: "",
//     websiteUrl: "",
//     googleReviewUrl: "",
//     isVerified: false,
//     isNewBusiness: false,
//     shippingAddress: "",
//     standTagline: "Tap to Rate our Service",
//     brandColor: "#3956BC",
//     logoUrl: "",
//     openTime: "10:00",
//     closeTime: "21:00",
//     aiLanguage: "English",
//     revisitDays: 30,
//     usePersonalization: true,
//     ownerPrivateWhatsapp: "",
//     fullAutopilot: false,
//     locationTwoName: "",
//     locationTwoUrl: "",
//   });

//   useEffect(() => {
//     async function loadSettings() {
//       try {
//         const res = await fetch("/api/business/me");
//         const data = await res.json();
//         if (res.ok && data) {
//           setForm(prev => ({
//             ...prev,
//             ...data,
//             revisitDays: data.revisitDays || 30 
//           }));
//           setPlan(data.plan || "Basic");
//         }
//       } catch (err) {
//         toast.error("System node offline");
//       } finally {
//         setFetching(false);
//       }
//     }
//     loadSettings();
//   }, []);

//   const handleUpdate = async (e) => {
//     if (e) e.preventDefault();
//     setLoading(true);

//     // Automation: Auto-Verify Sync
//     const autoVerify = form.googleReviewUrl && form.googleReviewUrl.length > 10;

//     try {
//       const res = await fetch("/api/business/update", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...form,
//           isVerified: autoVerify,
//           revisitDays: parseInt(form.revisitDays)
//         }),
//       });

//       if (res.ok) {
//         setForm(prev => ({ ...prev, isVerified: autoVerify }));
//         toast.success("Protocol sync complete", { 
//           style: { background: '#0f172a', color: '#fff', fontSize: '12px', borderRadius: '12px' } 
//         });
//         router.refresh();
//       }
//     } catch (err) {
//       toast.error("Protocol sync failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const isLocked = (requiredPlan) => {
//     const currentPlan = plan?.toLowerCase();
//     if (requiredPlan === "Pro" && currentPlan === "basic") return true;
//     if (requiredPlan === "Empire" && (currentPlan === "basic" || currentPlan === "pro")) return true;
//     return false;
//   };

//   if (fetching) return (
//     <div className="h-screen flex items-center justify-center bg-[#f8fafc]">
//       <Loader2 className="animate-spin text-slate-300" size={32} />
//     </div>
//   );

//   return (
//     <div className="p-6 md:p-10 font-['Poppins',sans-serif] bg-[#f8fafc] min-h-screen">
//       <Toaster />
//       <div className="max-w-6xl mx-auto space-y-8">
        
//         {/* HEADER AREA */}
//         <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-8">
//           <div className="space-y-1">
//             <h1 className="text-[20px] font-semibold text-slate-900 flex items-center gap-2.5">
//               <Cpu size={22} style={{ color: form.brandColor }} /> 
//               Infrastructure Console
//             </h1>
//             <div className="flex items-center gap-3">
//                <p className="text-[12px] text-slate-500 font-medium">
//                  Plan Level: <span style={{ color: form.brandColor }}>{plan}</span>
//                </p>
//                <div className="h-3 w-px bg-slate-300" />
//                <div className={`flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[10px] font-semibold transition-colors ${form.isVerified ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
//                   {form.isVerified ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
//                   {form.isVerified ? 'Verified Node' : 'Shield Active'}
//                </div>
//             </div>
//           </div>
//           <button
//             onClick={handleUpdate}
//             disabled={loading}
//             className="px-10 py-3.5 rounded-2xl text-[13px] font-semibold text-white transition-all active:scale-[0.98] shadow-xl hover:shadow-2xl flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//             style={{ backgroundColor: form.brandColor }}
//           >
//             {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} 
//             Apply changes
//           </button>
//         </header>

//         <div className="grid lg:grid-cols-12 gap-8 items-start">
          
//           {/* LEFT COLUMN */}
//           <div className="lg:col-span-7 space-y-8">
            
//             <ConfigSection title="Routing & Sync Mode" icon={<LinkIcon size={18} />} badge="Sync">
//                <div className="space-y-5">
//                   <InputBox label="Google review url" value={form.googleReviewUrl} onChange={v => setForm({...form, googleReviewUrl: v})} placeholder="https://search.google.com/..." />
                  
//                   <div className="flex items-center justify-between p-6 bg-[#0f172a] rounded-[24px] text-white shadow-lg border border-slate-800">
//                     <div className="space-y-0.5">
//                       <p className="text-[13px] font-semibold">Shield Mode (New Business)</p>
//                       <p className="text-[10px] text-slate-400 font-medium">Intercept low ratings before they hit Google</p>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => setForm({ ...form, isNewBusiness: !form.isNewBusiness })}
//                       className={`w-12 h-6.5 rounded-full relative transition-all cursor-pointer ${form.isNewBusiness ? '' : 'bg-slate-700'}`}
//                       style={{ backgroundColor: form.isNewBusiness ? form.brandColor : undefined }}
//                     >
//                       <div className={`absolute top-1 w-4.5 h-4.5 bg-white rounded-full transition-all ${form.isNewBusiness ? 'left-6.5' : 'left-1'}`} />
//                     </button>
//                   </div>
//                </div>
//             </ConfigSection>

//             <ConfigSection title="Digital identity" icon={<Building2 size={18} />} badge="Identity">
//                <div className="grid md:grid-cols-2 gap-6">
//                   <InputBox label="Business Name" value={form.name} onChange={v => setForm({...form, name: v})} />
//                   <InputBox label="Exact Legal (Google) Name" value={form.legalName} onChange={v => setForm({...form, legalName: v})} />
                  
//                   <InputBox label="Business WhatsApp" value={form.whatsappNumber} onChange={v => setForm({...form, whatsappNumber: v})} />
//                   <InputBox label="Manager Name" value={form.managerName} onChange={v => setForm({...form, managerName: v})} />
//                   <div className="space-y-2">
//                     <label className="text-[11px] font-semibold text-slate-400 tracking-wide ml-1">Business Category</label>
//                     <select 
//                       value={form.category}
//                       onChange={(e) => setForm({...form, category: e.target.value})}
//                       className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white cursor-pointer"
//                     >
//                       <option value="Restaurant">Restaurant</option>
//                       <option value="Clinic">Clinic</option>
//                       <option value="Retail">Retail Store</option>
//                       <option value="Service">Service Business</option>
//                     </select>
//                   </div>
//                </div>
//             </ConfigSection>

//             <ConfigSection title="Web presence" icon={<Globe2 size={18} />} badge="Social">
//                <div className="grid md:grid-cols-2 gap-6">
//                   <InputBox label="Website URL" icon={<Globe size={14}/>} value={form.websiteUrl} onChange={v => setForm({...form, websiteUrl: v})} />
//                   <InputBox label="Instagram Link" icon={<Instagram size={14}/>} value={form.instagramUrl} onChange={v => setForm({...form, instagramUrl: v})} />
//                   <InputBox label="Facebook Link" icon={<Facebook size={14}/>} value={form.facebookUrl} onChange={v => setForm({...form, facebookUrl: v})} />
//                </div>
//             </ConfigSection>
//           </div>

//           {/* RIGHT COLUMN */}
//           <div className="lg:col-span-5 space-y-8">
            
//             <ConfigSection 
//               title="Intelligence Engine Sync" 
//               icon={<Zap size={18} />} 
//               badge={
//                 <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full">
//                   {isLocked("Pro") && <Lock size={10} className="text-slate-400" />}
//                   <span>Pro Level</span>
//                 </div>
//               }
//             >
//                <div className={`space-y-6 transition-opacity duration-500 ${isLocked("Pro") ? 'opacity-60 pointer-events-none' : 'opacity-100'}`}>
//                   <div className="grid grid-cols-2 gap-4">
//                     <InputBox label="Ai language" icon={<Languages size={14}/>} value={form.aiLanguage} onChange={v => setForm({...form, aiLanguage: v})} disabled={isLocked("Pro")} />
//                     <InputBox label="Revisit days" type="number" value={form.revisitDays} onChange={v => setForm({...form, revisitDays: v})} disabled={isLocked("Pro")} />
//                   </div>
//                   <InputBox label="Negative shield whatsapp" value={form.ownerPrivateWhatsapp} onChange={v => setForm({...form, ownerPrivateWhatsapp: v})} disabled={isLocked("Pro")} />
//                   <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
//                       <span className="text-[11px] font-semibold text-slate-500">Personalization AI</span>
//                       <button 
//                         type="button"
//                         onClick={() => setForm({...form, usePersonalization: !form.usePersonalization})} 
//                         disabled={isLocked("Pro")}
//                         className={`text-[11px] font-bold cursor-pointer transition-colors ${form.usePersonalization ? 'text-emerald-600' : 'text-slate-400'}`}
//                       >
//                         {form.usePersonalization ? "Enabled" : "Disabled"}
//                       </button>
//                   </div>
//                </div>
//             </ConfigSection>

//             <div className="bg-white border border-slate-200 rounded-[32px] p-7 shadow-sm space-y-6">
//                <div className="flex items-center gap-2.5">
//                   <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400"><Clock size={18} /></div>
//                   <h3 className="text-[15px] font-semibold text-slate-800 tracking-tight">Logistics & Hours</h3>
//                </div>
//                <div className="grid grid-cols-2 gap-5">
//                   <InputBox label="Open Time" type="time" value={form.openTime} onChange={v => setForm({...form, openTime: v})} />
//                   <InputBox label="Close Time" type="time" value={form.closeTime} onChange={v => setForm({...form, closeTime: v})} />
//                </div>
//                <InputBox label="Shipping Address" icon={<MapPin size={14}/>} value={form.shippingAddress} onChange={v => setForm({...form, shippingAddress: v})} />
               
//                <div className="space-y-4 pt-4 border-t border-slate-50">
//                   <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-slate-50 relative group">
//                     <div className="flex items-center gap-4">
//                       <div className="w-12 h-12 rounded-xl shadow-inner border-2 border-white transition-transform group-hover:scale-110 cursor-pointer" style={{ backgroundColor: form.brandColor }} />
//                       <div className="flex flex-col">
//                         <span className="text-[12px] font-semibold text-slate-700">Accent Color</span>
//                         <span className="text-[10px] font-mono text-slate-400">{form.brandColor.toUpperCase()}</span>
//                       </div>
//                     </div>
//                     <input 
//                       type="color" 
//                       value={form.brandColor} 
//                       onChange={e => setForm({...form, brandColor: e.target.value})} 
//                       className="w-10 h-10 cursor-pointer absolute right-5 opacity-0" 
//                     />
//                     <MousePointer2 size={14} className="text-slate-300" />
//                   </div>
//                   <InputBox label="Stand display tagline" value={form.standTagline} onChange={v => setForm({...form, standTagline: v})} />
//                </div>
//             </div>

//             <ConfigSection 
//               title="Empire Expansion" 
//               icon={<Rocket size={18} />} 
//               badge={
//                 <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full">
//                   {isLocked("Empire") && <Lock size={10} className="text-slate-400" />}
//                   <span>Empire Level</span>
//                 </div>
//               }
//             >
//                {isLocked("Empire") ? (
//                  <LockedOverlay plan="Empire" />
//                ) : (
//                  <div className="space-y-5">
//                     <InputBox label="Second Location Name" value={form.locationTwoName} onChange={v => setForm({...form, locationTwoName: v})} />
//                     <InputBox label="Second Location Maps URL" value={form.locationTwoUrl} onChange={v => setForm({...form, locationTwoUrl: v})} />
//                     <div className="p-4 bg-slate-900 rounded-2xl flex items-center justify-between">
//                        <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Full Autopilot</span>
//                        <button 
//                         type="button"
//                         onClick={() => setForm({...form, fullAutopilot: !form.fullAutopilot})} 
//                         className={`w-11 h-6 rounded-full relative transition-all cursor-pointer ${form.fullAutopilot ? 'bg-blue-500' : 'bg-slate-700'}`}
//                        >
//                           <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${form.fullAutopilot ? 'left-6' : 'left-1'}`} />
//                        </button>
//                     </div>
//                  </div>
//                )}
//             </ConfigSection>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // --- HELPER COMPONENTS ---

// function ConfigSection({ title, icon, badge, children }) {
//   return (
//     <div className="bg-white border border-slate-200 rounded-[35px] p-8 shadow-sm space-y-7">
//       <div className="flex items-center justify-between border-b border-slate-50 pb-5">
//         <div className="flex items-center gap-3 text-slate-800">
//           <span className="p-2 bg-slate-50 rounded-xl text-slate-400">{icon}</span>
//           <h3 className="text-[16px] font-semibold tracking-tight">{title}</h3>
//         </div>
//         <div className="text-[10px] font-semibold bg-slate-50 border border-slate-100 px-3 py-1 rounded-full text-slate-500">
//           {badge}
//         </div>
//       </div>
//       <div className="animate-in fade-in duration-500">{children}</div>
//     </div>
//   );
// }

// function InputBox({ label, value, onChange, type = "text", placeholder = "", disabled = false, icon }) {
//   return (
//     <div className="space-y-2 relative">
//       <div className="flex items-center gap-2 ml-1">
//         {icon}
//         <label className="text-[11px] font-semibold text-slate-400 tracking-wide">{label}</label>
//       </div>
//       <div className="relative group">
//         <input
//           disabled={disabled}
//           type={type}
//           value={value || ""}
//           placeholder={placeholder}
//           onChange={(e) => onChange(e.target.value)}
//           className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none transition-all 
//             ${disabled ? 'opacity-50 cursor-not-allowed bg-slate-100' : 'focus:bg-white focus:border-slate-400 group-hover:border-slate-300 cursor-pointer'}`}
//         />
//       </div>
//     </div>
//   );
// }

// function LockedOverlay({ plan }) {
//   return (
//     <div className="py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center space-y-3">
//        <div className="p-3 bg-white rounded-full shadow-sm">
//          <Lock className="text-slate-400" size={20} />
//        </div>
//        <p className="text-[11px] font-medium text-slate-400 text-center px-8 leading-relaxed">
//          Feature locked. Upgrade to <span className="text-blue-600 font-semibold">{plan} Level</span> to access expansion tools.
//        </p>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Save, Smartphone, Globe, Loader2, Palette, ShieldCheck, 
  Zap, Cpu, Link as LinkIcon, Building2, Clock, Rocket,
  Lock, CheckCircle2, ShieldAlert, Instagram, Facebook,
  MousePointer2, Globe2, User, MapPin, Languages, MessageSquare, PlusCircle
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [plan, setPlan] = useState("Basic");

  // New states for Location Management
  const [locations, setLocations] = useState([]);
  const [newLocName, setNewLocName] = useState("");
  const [newLocUrl, setNewLocUrl] = useState("");
  const [addingLoc, setAddingLoc] = useState(false);

  // Mapping exactly to your Drizzle Schema
  const [form, setForm] = useState({
    name: "",
    legalName: "",
    ownerName: "",
    whatsappNumber: "",
    category: "Restaurant",
    managerName: "",
    instagramUrl: "",
    facebookUrl: "",
    websiteUrl: "",
    googleReviewUrl: "",
    isVerified: false,
    isNewBusiness: false,
    shippingAddress: "",
    standTagline: "Tap to Rate our Service",
    brandColor: "#3956BC",
    logoUrl: "",
    openTime: "10:00",
    closeTime: "21:00",
    aiLanguage: "English",
    revisitDays: 30,
    usePersonalization: true,
    ownerPrivateWhatsapp: "",
    fullAutopilot: false,
    locationTwoName: "",
    locationTwoUrl: "",
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        // Fetch both business settings and locations in parallel
        const [bizRes, locRes] = await Promise.all([
          fetch("/api/business/me").catch(() => null),
          fetch("/api/locations").catch(() => null)
        ]);

        if (bizRes && bizRes.ok) {
          const data = await bizRes.json();
          if (data) {
            setForm(prev => ({
              ...prev,
              ...data,
              revisitDays: data.revisitDays || 30 
            }));
            setPlan(data.plan || "Basic");
          }
        }

        if (locRes && locRes.ok) {
          const locData = await locRes.json();
          setLocations(locData || []);
        }
      } catch (err) {
        toast.error("System node offline");
      } finally {
        setFetching(false);
      }
    }
    loadSettings();
  }, []);

  const handleUpdate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    // Automation: Auto-Verify Sync
    const autoVerify = form.googleReviewUrl && form.googleReviewUrl.length > 10;

    try {
      const res = await fetch("/api/business/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          isVerified: autoVerify,
          revisitDays: parseInt(form.revisitDays)
        }),
      });

      if (res.ok) {
        setForm(prev => ({ ...prev, isVerified: autoVerify }));
        toast.success("Protocol sync complete", { 
          style: { background: '#0f172a', color: '#fff', fontSize: '12px', borderRadius: '12px' } 
        });
        router.refresh();
      }
    } catch (err) {
      toast.error("Protocol sync failed");
    } finally {
      setLoading(false);
    }
  };

  // Handler for adding a new location
  const handleAddLocation = async (e) => {
    e.preventDefault();
    if (!newLocName) return toast.error("Branch name is required", { style: { fontSize: '12px' }});
    
    setAddingLoc(true);
    try {
      const res = await fetch("/api/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: newLocName, 
          googleReviewLink: newLocUrl || form.googleReviewUrl 
        }),
      });

      if (res.ok) {
        const newLocation = await res.json();
        setLocations(prev => [...prev, newLocation]);
        setNewLocName("");
        setNewLocUrl("");
        toast.success("Branch added successfully", { style: { fontSize: '12px' }});
        router.refresh();
      } else {
        toast.error("Failed to add branch");
      }
    } catch (error) {
      toast.error("Error adding branch");
    } finally {
      setAddingLoc(false);
    }
  };

  const isLocked = (requiredPlan) => {
    const currentPlan = plan?.toLowerCase();
    if (requiredPlan === "Pro" && currentPlan === "basic") return true;
    if (requiredPlan === "Empire" && (currentPlan === "basic" || currentPlan === "pro")) return true;
    return false;
  };

  if (fetching) return (
    <div className="h-screen flex items-center justify-center bg-[#f8fafc]">
      <Loader2 className="animate-spin text-slate-300" size={32} />
    </div>
  );

  return (
    <div className="p-6 md:p-10 font-['Poppins',sans-serif] bg-[#f8fafc] min-h-screen">
      <Toaster />
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER AREA */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-8">
          <div className="space-y-1">
            <h1 className="text-[20px] font-semibold text-slate-900 flex items-center gap-2.5">
              <Cpu size={22} style={{ color: form.brandColor }} /> 
              Infrastructure Console
            </h1>
            <div className="flex items-center gap-3">
               <p className="text-[12px] text-slate-500 font-medium">
                 Plan Level: <span style={{ color: form.brandColor }}>{plan}</span>
               </p>
               <div className="h-3 w-px bg-slate-300" />
               <div className={`flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[10px] font-semibold transition-colors ${form.isVerified ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                  {form.isVerified ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
                  {form.isVerified ? 'Verified Node' : 'Shield Active'}
               </div>
            </div>
          </div>
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="px-10 py-3.5 rounded-2xl text-[13px] font-semibold text-white transition-all active:scale-[0.98] shadow-xl hover:shadow-2xl flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: form.brandColor }}
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} 
            Apply changes
          </button>
        </header>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-8">
            
            <ConfigSection title="Routing & Sync Mode" icon={<LinkIcon size={18} />} badge="Sync">
               <div className="space-y-5">
                  <InputBox label="Google review url" value={form.googleReviewUrl} onChange={v => setForm({...form, googleReviewUrl: v})} placeholder="https://search.google.com/..." />
                  
                  <div className="flex items-center justify-between p-6 bg-[#0f172a] rounded-[24px] text-white shadow-lg border border-slate-800">
                    <div className="space-y-0.5">
                      <p className="text-[13px] font-semibold">Shield Mode (New Business)</p>
                      <p className="text-[10px] text-slate-400 font-medium">Intercept low ratings before they hit Google</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, isNewBusiness: !form.isNewBusiness })}
                      className={`w-12 h-6.5 rounded-full relative transition-all cursor-pointer ${form.isNewBusiness ? '' : 'bg-slate-700'}`}
                      style={{ backgroundColor: form.isNewBusiness ? form.brandColor : undefined }}
                    >
                      <div className={`absolute top-1 w-4.5 h-4.5 bg-white rounded-full transition-all ${form.isNewBusiness ? 'left-6.5' : 'left-1'}`} />
                    </button>
                  </div>
               </div>
            </ConfigSection>

              {/* NEW: BRANCH LOCATIONS MANAGER */}
            <ConfigSection title="Branch Locations" icon={<MapPin size={18} />} badge="Locations">
              <div className="space-y-6">
                
                {/* Add Location Form */}
                <form onSubmit={handleAddLocation} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2 relative group">
                      <label className="text-[11px] font-semibold text-slate-400 tracking-wide ml-1">Branch Name</label>
                      <input
                        type="text"
                        value={newLocName}
                        onChange={(e) => setNewLocName(e.target.value)}
                        placeholder="e.g., Main Branch / Store #1"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-[14px] text-[13px] font-medium outline-none transition-all focus:border-slate-400 group-hover:border-slate-300"
                      />
                    </div>
                    <div className="space-y-2 relative group">
                      <label className="text-[11px] font-semibold text-slate-400 tracking-wide ml-1">Google Review URL</label>
                      <input
                        type="url"
                        value={newLocUrl}
                        onChange={(e) => setNewLocUrl(e.target.value)}
                        placeholder="Optional: Specific branch URL"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-[14px] text-[13px] font-medium outline-none transition-all focus:border-slate-400 group-hover:border-slate-300"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={addingLoc}
                    className="w-full py-3 bg-slate-900 text-white text-[13px] font-semibold rounded-[14px] hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {addingLoc ? <Loader2 size={16} className="animate-spin" /> : <PlusCircle size={16} />}
                    Add Branch Location
                  </button>
                </form>

                {/* Locations List */}
                <div className="space-y-3">
                  {locations.length === 0 ? (
                    <p className="text-[12px] font-medium text-slate-400 text-center py-4">No branches added yet.</p>
                  ) : (
                    locations.map((loc, idx) => (
                      <div key={loc.id || idx} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 text-[#3956BC] rounded-lg">
                            <MapPin size={16} />
                          </div>
                          <div>
                            <h4 className="text-[13px] font-bold text-slate-800">{loc.name}</h4>
                            <p className="text-[11px] text-slate-400 truncate max-w-[200px] md:max-w-[300px]">
                              {loc.googleReviewLink || "Using default link"}
                            </p>
                          </div>
                        </div>
                        <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                          Active
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            </ConfigSection>

            <ConfigSection title="Digital identity" icon={<Building2 size={18} />} badge="Identity">
               <div className="grid md:grid-cols-2 gap-6">
                  <InputBox label="Business Name" value={form.name} onChange={v => setForm({...form, name: v})} />
                  <InputBox label="Exact Legal (Google) Name" value={form.legalName} onChange={v => setForm({...form, legalName: v})} />
                  
                  <InputBox label="Business WhatsApp" value={form.whatsappNumber} onChange={v => setForm({...form, whatsappNumber: v})} />
                  <InputBox label="Manager Name" value={form.managerName} onChange={v => setForm({...form, managerName: v})} />
                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold text-slate-400 tracking-wide ml-1">Business Category</label>
                    <select 
                      value={form.category}
                      onChange={(e) => setForm({...form, category: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white cursor-pointer"
                    >
                      <option value="Restaurant">Restaurant</option>
                      <option value="Clinic">Clinic</option>
                      <option value="Retail">Retail Store</option>
                      <option value="Service">Service Business</option>
                    </select>
                  </div>
               </div>
            </ConfigSection>

            <ConfigSection title="Web presence" icon={<Globe2 size={18} />} badge="Social">
               <div className="grid md:grid-cols-2 gap-6">
                  <InputBox label="Website URL" icon={<Globe size={14}/>} value={form.websiteUrl} onChange={v => setForm({...form, websiteUrl: v})} />
                  <InputBox label="Instagram Link" icon={<Instagram size={14}/>} value={form.instagramUrl} onChange={v => setForm({...form, instagramUrl: v})} />
                  <InputBox label="Facebook Link" icon={<Facebook size={14}/>} value={form.facebookUrl} onChange={v => setForm({...form, facebookUrl: v})} />
               </div>
            </ConfigSection>

          

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 space-y-8">
            
            <ConfigSection 
              title="Intelligence Engine Sync" 
              icon={<Zap size={18} />} 
              badge={
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full">
                  {isLocked("Pro") && <Lock size={10} className="text-slate-400" />}
                  <span>Pro Level</span>
                </div>
              }
            >
               <div className={`space-y-6 transition-opacity duration-500 ${isLocked("Pro") ? 'opacity-60 pointer-events-none' : 'opacity-100'}`}>
                  <div className="grid grid-cols-2 gap-4">
                    <InputBox label="Ai language" icon={<Languages size={14}/>} value={form.aiLanguage} onChange={v => setForm({...form, aiLanguage: v})} disabled={isLocked("Pro")} />
                    <InputBox label="Revisit days" type="number" value={form.revisitDays} onChange={v => setForm({...form, revisitDays: v})} disabled={isLocked("Pro")} />
                  </div>
                  <InputBox label="Negative shield whatsapp" value={form.ownerPrivateWhatsapp} onChange={v => setForm({...form, ownerPrivateWhatsapp: v})} disabled={isLocked("Pro")} />
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-500">Personalization AI</span>
                      <button 
                        type="button"
                        onClick={() => setForm({...form, usePersonalization: !form.usePersonalization})} 
                        disabled={isLocked("Pro")}
                        className={`text-[11px] font-bold cursor-pointer transition-colors ${form.usePersonalization ? 'text-emerald-600' : 'text-slate-400'}`}
                      >
                        {form.usePersonalization ? "Enabled" : "Disabled"}
                      </button>
                  </div>
               </div>
            </ConfigSection>

            <div className="bg-white border border-slate-200 rounded-[32px] p-7 shadow-sm space-y-6">
               <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400"><Clock size={18} /></div>
                  <h3 className="text-[15px] font-semibold text-slate-800 tracking-tight">Logistics & Hours</h3>
               </div>
               <div className="grid grid-cols-2 gap-5">
                  <InputBox label="Open Time" type="time" value={form.openTime} onChange={v => setForm({...form, openTime: v})} />
                  <InputBox label="Close Time" type="time" value={form.closeTime} onChange={v => setForm({...form, closeTime: v})} />
               </div>
               <InputBox label="Shipping Address" icon={<MapPin size={14}/>} value={form.shippingAddress} onChange={v => setForm({...form, shippingAddress: v})} />
               
               <div className="space-y-4 pt-4 border-t border-slate-50">
                  <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-slate-50 relative group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl shadow-inner border-2 border-white transition-transform group-hover:scale-110 cursor-pointer" style={{ backgroundColor: form.brandColor }} />
                      <div className="flex flex-col">
                        <span className="text-[12px] font-semibold text-slate-700">Accent Color</span>
                        <span className="text-[10px] font-mono text-slate-400">{form.brandColor.toUpperCase()}</span>
                      </div>
                    </div>
                    <input 
                      type="color" 
                      value={form.brandColor} 
                      onChange={e => setForm({...form, brandColor: e.target.value})} 
                      className="w-10 h-10 cursor-pointer absolute right-5 opacity-0" 
                    />
                    <MousePointer2 size={14} className="text-slate-300" />
                  </div>
                  <InputBox label="Stand display tagline" value={form.standTagline} onChange={v => setForm({...form, standTagline: v})} />
               </div>
            </div>

            <ConfigSection 
              title="Empire Expansion" 
              icon={<Rocket size={18} />} 
              badge={
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full">
                  {isLocked("Empire") && <Lock size={10} className="text-slate-400" />}
                  <span>Empire Level</span>
                </div>
              }
            >
               {isLocked("Empire") ? (
                 <LockedOverlay plan="Empire" />
               ) : (
                 <div className="space-y-5">
                    <InputBox label="Second Location Name" value={form.locationTwoName} onChange={v => setForm({...form, locationTwoName: v})} />
                    <InputBox label="Second Location Maps URL" value={form.locationTwoUrl} onChange={v => setForm({...form, locationTwoUrl: v})} />
                    <div className="p-4 bg-slate-900 rounded-2xl flex items-center justify-between">
                       <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Full Autopilot</span>
                       <button 
                        type="button"
                        onClick={() => setForm({...form, fullAutopilot: !form.fullAutopilot})} 
                        className={`w-11 h-6 rounded-full relative transition-all cursor-pointer ${form.fullAutopilot ? 'bg-blue-500' : 'bg-slate-700'}`}
                       >
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${form.fullAutopilot ? 'left-6' : 'left-1'}`} />
                       </button>
                    </div>
                 </div>
               )}
            </ConfigSection>

          </div>
        </div>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS ---

function ConfigSection({ title, icon, badge, children }) {
  return (
    <div className="bg-white border border-slate-200 rounded-[35px] p-8 shadow-sm space-y-7">
      <div className="flex items-center justify-between border-b border-slate-50 pb-5">
        <div className="flex items-center gap-3 text-slate-800">
          <span className="p-2 bg-slate-50 rounded-xl text-slate-400">{icon}</span>
          <h3 className="text-[16px] font-semibold tracking-tight">{title}</h3>
        </div>
        <div className="text-[10px] font-semibold bg-slate-50 border border-slate-100 px-3 py-1 rounded-full text-slate-500">
          {badge}
        </div>
      </div>
      <div className="animate-in fade-in duration-500">{children}</div>
    </div>
  );
}

function InputBox({ label, value, onChange, type = "text", placeholder = "", disabled = false, icon }) {
  return (
    <div className="space-y-2 relative">
      <div className="flex items-center gap-2 ml-1">
        {icon}
        <label className="text-[11px] font-semibold text-slate-400 tracking-wide">{label}</label>
      </div>
      <div className="relative group">
        <input
          disabled={disabled}
          type={type}
          value={value || ""}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none transition-all 
            ${disabled ? 'opacity-50 cursor-not-allowed bg-slate-100' : 'focus:bg-white focus:border-slate-400 group-hover:border-slate-300 cursor-pointer'}`}
        />
      </div>
    </div>
  );
}

function LockedOverlay({ plan }) {
  return (
    <div className="py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center space-y-3">
       <div className="p-3 bg-white rounded-full shadow-sm">
         <Lock className="text-slate-400" size={20} />
       </div>
       <p className="text-[11px] font-medium text-slate-400 text-center px-8 leading-relaxed">
         Feature locked. Upgrade to <span className="text-blue-600 font-semibold">{plan} Level</span> to access expansion tools.
       </p>
    </div>
  );
}