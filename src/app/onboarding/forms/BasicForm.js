// "use client";

// import { useState } from "react";
// import {
//   Loader2, Clock, Zap, Check, ArrowRight,
//   MessageSquare, ShieldCheck, ImageIcon,
//   ArrowLeft, Cpu, QrCode, SmartphoneNfc, BarChart3,
//   ShieldAlert, FileText, Settings2, Instagram, Facebook, Globe
// } from "lucide-react";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";

// export function BasicForm({ plan, hasGoogle }) {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);
//   const [activeStep, setActiveStep] = useState(1);

//   const [form, setForm] = useState({
//     legalName: "",
//     category: "Automotive",
//     googleReviewUrl: "",
//     whatsappNumber: "",
//     // New Social Fields
//     instagramUrl: "",
//     facebookUrl: "",
//     websiteUrl: "",
//     openTime: "10:30",
//     closeTime: "21:00",
//     shippingAddress: "",
//     standTagline: "Scan to Review",
//     brandColor: "#50A2FF",
//     logoUrl: "",
//     isGoogleRegistered: hasGoogle,
//   });

//   const nextStep = () => setActiveStep(prev => Math.min(prev + 1, 3));
//   const prevStep = () => setActiveStep(prev => Math.max(prev - 1, 1));

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (activeStep < 3) return nextStep();

//     setLoading(true);
//     try {
//       const res = await fetch("/api/onboarding/complete", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ ...form, plan, hasGoogle: hasGoogle }),
//       });

//       if (res.ok) {
//         toast.success("Infrastructure deployed successfully");
//         router.push("/dashboard");
//       } else {
//         toast.error("Deployment interruption");
//       }
//     } catch (err) {
//       toast.error("Error during initialization");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-7xl mx-auto min-h-[720px] bg-white border border-slate-200 rounded-md shadow-sm flex flex-col lg:flex-row overflow-hidden font-['Poppins',sans-serif]">

//       {/* --- LEFT SIDEBAR --- */}
//       <aside className="lg:w-[380px] bg-slate-50 border-r border-slate-200 p-8 flex flex-col justify-between shrink-0">
//         <div className="space-y-8">
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 bg-slate-900 rounded-md flex items-center justify-center shadow-lg shadow-blue-100">
//               <Cpu size={22} className="text-[#50A2FF]" />
//             </div>
//             <div className="flex flex-col">
//               <span className="text-[14px] font-bold text-slate-900 leading-none">Booster Module</span>
//               <span className="text-[12px] font-semibold text-[#50A2FF] mt-1">₹399 Smart Engine</span>
//             </div>
//           </div>

//           <nav className="space-y-6">
//             <Step num={1} title="Identity" subtitle="Social & CID Mapping" active={activeStep === 1} done={activeStep > 1} />
//             <Step num={2} title="Parameters" subtitle="AI Automation Logic" active={activeStep === 2} done={activeStep > 2} />
//             <Step num={3} title="Hardware" subtitle="NFC & QR Fulfillment" active={activeStep === 3} done={activeStep > 3} />
//           </nav>

//           <div className="pt-4 space-y-4 animate-in fade-in duration-500">
//             <div className="text-[14px] font-semibold text-slate-400 mb-2">Module Specs</div>

//             {activeStep === 1 && (
//               <>
//                 <FeatureBrief icon={<Globe size={14}/>} title="Social Sync" desc="Connect handles so AI can invite reviewers to follow your social pages automatically." />
//                 <FeatureBrief icon={<BarChart3 size={14}/>} title="Growth Velocity" desc="Tracks real-time review volume and calculates your local search authority." />
//               </>
//             )}

//             {activeStep === 2 && (
//               <>
//                 <FeatureBrief icon={<Clock size={14}/>} title="Safe-Send Protocol" desc="System queues evening visits and triggers requests at 10:30 AM to maximize open rates." />
//                 <FeatureBrief icon={<ShieldAlert size={14}/>} title="Reputation Shield" desc="1-2 star ratings trigger priority WhatsApp alerts to you before they hit Google." />
//               </>
//             )}

//             {activeStep === 3 && (
//               <>
//                 <FeatureBrief icon={<SmartphoneNfc size={14}/>} title="NFC Empire Node" desc="Configuring 1 High-Frequency NTAG215 card for magic 'Tap-to-Review' customer experiences." />
//                 <FeatureBrief icon={<QrCode size={14}/>} title="Dynamic QR Stand" desc="Programming a 4x6 durable PVC stand for your billing counter with auto-routing logic." />
//               </>
//             )}
//           </div>
//         </div>

//         <div className="pt-6 border-t border-slate-200">
//            <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-md">
//               <div className="flex flex-col">
//                 <span className="text-[10px] font-bold text-slate-400">Monthly Analytics</span>
//                 <span className="text-[12px] font-semibold text-slate-700">AI ROI PDF Summary</span>
//               </div>
//               <FileText size={16} className="text-[#50A2FF]" />
//            </div>
//         </div>
//       </aside>

//       {/* --- RIGHT CONTENT --- */}
//       <section className="flex-1 flex flex-col bg-white">
//         <form onSubmit={onSubmit} className="flex flex-col h-full">

//           <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
//             <div className="max-w-[550px] w-full mx-auto">

//               {activeStep === 1 && (
//                 <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-5">
//                   <Header title="Business Identity" />
//                        <p className="text-[12px] text-slate-500 font-base leading-relaxed">
//                     Initializing 1-Location license. Every entry maps to a unique Google Maps CID for precise automation.
//                   </p>

//                   <div className="grid grid-cols-2 gap-4">
//                     <InputGroup
//                       label="Legal Business Name"
//                       value={form.legalName}
//                       onChange={v => setForm({...form, legalName: v})}
//                       placeholder="maps name"
//                     />
//                      <SelectGroup label="Business Category" value={form.category} onChange={v => setForm({...form, category: v})} options={["Automotive", "Salon", "Clinic", "Retail", "Gym", "Cafe"]} />
//                   </div>

//                   <ImageUpload
//                     label="Master Brand Logo"
//                     value={form.logoUrl}
//                     onChange={val => setForm({...form, logoUrl: val})}
//                   />
// <div className="p-4 bg-slate-50 rounded-md border border-slate-100 space-y-4">
//   <div className="text-[12px] font-semibold text-slate-500 flex items-center gap-2">
//     <Zap size={14} className="text-[#50A2FF]" /> Social Media Integration (Optional)
//   </div>

//   <div className="grid grid-cols-2 gap-4">
//     <InputGroup
//       label="Instagram Link"
//       leftIcon={<Instagram size={14} />}
//       value={form.instagramUrl}
//       onChange={v => setForm({...form, instagramUrl: v})}
//       placeholder="instagram.com/..."
//     />

//     <InputGroup
//       label="Facebook Link"
//       leftIcon={<Facebook size={14} />}
//       value={form.facebookUrl}
//       onChange={v => setForm({...form, facebookUrl: v})}
//       placeholder="facebook.com/..."
//     />
//   </div>

//   <InputGroup
//     label="Official Website"
//     leftIcon={<Globe size={14} />}
//     value={form.websiteUrl}
//     onChange={v => setForm({...form, websiteUrl: v})}
//     placeholder="www.yourbusiness.com"
//   />
// </div>

//                   <InputGroup label="WhatsApp Contact Number" value={form.whatsappNumber} onChange={v => setForm({...form, whatsappNumber: v})} placeholder="+91 9119422727" />

//                   {hasGoogle && (
//                     <InputGroup
//                       label="Google Business Destination Link"
//                       value={form.googleReviewUrl}
//                       onChange={v => setForm({...form, googleReviewUrl: v})}
//                       placeholder="https://g.page/r/..."
//                     />
//                   )}
//                 </div>
//               )}

//               {activeStep === 2 && (
//                 <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
//                   <Header title="System Parameters" />
//                   <div className="p-8 bg-slate-50 rounded-md border border-slate-200 space-y-8">
//                     <div className="flex items-center gap-3">
//                       <Settings2 size={18} className="text-[#50A2FF]" />
//                       <div>
//                         <p className="text-[14px] font-bold text-slate-800">Safe-Send & AI Architect</p>
//                         <p className="text-[12px] text-slate-400">Time-gate requests to maintain a spam-free reputation.</p>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/60">
//                       <InputGroup label="System Wake Time" type="time" value={form.openTime} onChange={v => setForm({...form, openTime: v})} />
//                       <InputGroup label="System Sleep Time" type="time" value={form.closeTime} onChange={v => setForm({...form, closeTime: v})} />
//                     </div>

//                     <div className="flex items-center gap-3 p-4 bg-white border border-blue-100 rounded-md">
//                       <Check size={16} className="text-emerald-500" />
//                       <span className="text-[12px] font-medium text-slate-600">AI-Assisted Review Architect active</span>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {activeStep === 3 && (
//                 <div className="animate-in fade-in slide-in-from-right-2 duration-300 space-y-8">
//                   <Header title="Fulfillment Logistics" />
//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="flex items-center justify-between px-4 h-11 bg-slate-50 rounded-md border border-slate-200">
//                       <span className="text-[14px] font-semibold text-slate-500">Node Theme</span>
//                       <input type="color" value={form.brandColor} onChange={e => setForm({...form, brandColor: e.target.value})} className="w-8 h-8 rounded-sm cursor-pointer border-none bg-transparent" />
//                     </div>
//                     <InputGroup label="PVC Stand Tagline" value={form.standTagline} onChange={v => setForm({...form, standTagline: v})} placeholder="Tap to Rate" />
//                   </div>
//                   <div className="flex flex-col gap-2">
//                     <label className="text-[14px] font-medium text-slate-600">Hardware Shipping Address</label>
//                     <textarea required value={form.shippingAddress} onChange={e => setForm({...form, shippingAddress: e.target.value})} placeholder="Where should we ship your hardware?" className="w-full p-4 bg-slate-50 rounded-md outline-none font-medium text-[12px] min-h-[120px] border border-slate-200 focus:border-[#50A2FF] transition-all resize-none" />
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="p-8 border-t border-slate-100 bg-slate-50/30">
//             <div className="max-w-[550px] mx-auto flex items-center justify-between">
//               <button
//                 type="button"
//                 onClick={prevStep}
//                 disabled={activeStep === 1}
//                 className="flex items-center gap-2 cursor-pointer text-[12px] font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all"
//               >
//                 <ArrowLeft size={16} /> Back
//               </button>

//               <div className="flex gap-4">
//                 {activeStep < 3 ? (
//                   <button
//                     type="button"
//                     onClick={nextStep}
//                     className="flex cursor-pointer items-center gap-2 bg-[#50A2FF] text-white px-8 py-3.5 rounded-md text-[14px] font-semibold hover:bg-slate-900 transition-all shadow-lg shadow-blue-100"
//                   >
//                     Continue Phase <ArrowRight size={16} />
//                   </button>
//                 ) : (
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="flex items-center gap-2 bg-slate-900 text-white px-10 py-3.5 rounded-md text-[14px] font-semibold hover:bg-[#50A2FF] transition-all shadow-xl disabled:opacity-50"
//                   >
//                     {loading ? <Loader2 className="animate-spin" size={18} /> : <>Initialize System <Zap size={16} fill="currentColor"/></>}
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </form>
//       </section>
//     </div>
//   );
// }

// {/* --- HELPER COMPONENTS --- */}

// function ImageUpload({ label, value, onChange }) {
//   const handleFile = (e) => {
//     const file = e.target.files[0];
//     if (!file || !['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
//       if (file) toast.error("Format must be PNG or JPG");
//       return;
//     }
//     const reader = new FileReader();
//     reader.onloadend = () => onChange(reader.result);
//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="flex flex-col gap-2">
//       <label className="text-[14px] font-medium text-slate-600 ml-1">{label}</label>
//       <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-md border border-slate-200 border-dashed hover:border-[#50A2FF] transition-all group relative">
//         {value ? (
//           <img src={value} className="w-12 h-12 rounded-sm object-cover border border-slate-200" alt="Preview" />
//         ) : (
//           <div className="w-12 h-12 rounded-sm bg-blue-100 flex items-center justify-center text-[#50A2FF] border border-blue-200">
//              <ImageIcon size={22} />
//           </div>
//         )}
//         <div className="flex-1">
//           <p className="text-[12px] font-semibold text-slate-700">Set brand identity</p>
//           <p className="text-[10px] text-slate-400 font-medium">Used for stand printing (PNG/JPG)</p>
//         </div>
//         <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
//       </div>
//     </div>
//   );
// }

// function Step({ num, title, subtitle, active, done }) {
//   return (
//     <div className="flex items-center gap-4 group cursor-default">
//       <div className={`w-9 h-9 rounded-md flex items-center justify-center text-[14px] font-bold transition-all border ${active ? 'bg-white border-[#50A2FF] text-[#50A2FF] shadow-md' : done ? 'bg-[#50A2FF] border-[#50A2FF] text-white' : 'bg-transparent border-slate-100 text-slate-300'}`}>
//         {done ? <Check size={16} strokeWidth={3} /> : num}
//       </div>
//       <div>
//         <p className={`text-[14px] font-semibold ${active ? 'text-slate-900' : 'text-slate-300'}`}>{title}</p>
//         <p className="text-[12px] font-base text-slate-300">{subtitle}</p>
//       </div>
//     </div>
//   );
// }

// function FeatureBrief({ icon, title, desc }) {
//   return (
//     <div className="p-4 bg-white/60 backdrop-blur-sm rounded-md border border-blue-100/50">
//       <div className="flex items-center gap-2 mb-1.5 text-[#50A2FF]">
//         {icon}
//         <span className="text-[14px] font-semibold">{title}</span>
//       </div>
//       <p className="text-[12px] text-slate-400  font-base">{desc}</p>
//     </div>
//   );
// }

// function InputGroup({ label, placeholder, value, onChange, type = "text", className = "", leftIcon }) {
//   return (
//     <div className="flex flex-col gap-1.5 w-full relative">
//       <label className="text-[14px] font-medium text-slate-600 ml-1">{label}</label>
//       <div className="relative">
//         {leftIcon && (
//           <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
//             {leftIcon}
//           </div>
//         )}
//         <input
//           required={!label.toLowerCase().includes("optional") && !label.toLowerCase().includes("link")}
//           type={type}
//           value={value}
//           onChange={e => onChange(e.target.value)}
//           placeholder={placeholder}
//           className={`h-11 w-full bg-slate-50 rounded-md outline-none font-medium text-[12px] text-slate-900 border border-transparent focus:border-[#50A2FF] transition-all ${leftIcon ? 'pl-9' : 'pl-4'} ${className}`}
//         />
//       </div>
//     </div>
//   );
// }

// function SelectGroup({ label, options, value, onChange }) {
//   return (
//     <div className="flex flex-col gap-1.5 flex-1">
//       <label className="text-[14px] font-medium text-slate-600 ml-1">{label}</label>
//       <select value={value} onChange={e => onChange(e.target.value)} className="h-11 px-4 bg-slate-50 rounded-md outline-none font-medium text-[12px] text-slate-900 border border-transparent focus:border-[#50A2FF] transition-all cursor-pointer">
//         {options.map(o => <option key={o} value={o}>{o}</option>)}
//       </select>
//     </div>
//   );
// }

// function Header({ title }) {
//   return (
//     <div className="mb-4">
//       <h2 className="text-[12px] font-base text-slate-400">Configuration Module</h2>
//       <h3 className="text-[24px] font-bold text-slate-900 leading-none mt-1">{title}</h3>
//       <div className="w-12 h-1.5 bg-[#50A2FF] rounded-full mt-3" />
//     </div>
//   );
// }

// This Code is Commented By Aditya Salokhe
// "use client";

// import { useState, useEffect } from "react";
// import {
//   Loader2, Zap, Check, ArrowRight, ArrowLeft,
//   Cpu, QrCode, SmartphoneNfc, BarChart3,
//   ShieldAlert, FileText, Settings2, Instagram, Facebook,
//   Globe, Clock, ImageIcon, ChevronDown, Shield,
//   MessageSquare, Sparkles, MapPin, Building2, User,
//   Phone, Mail, Briefcase, AlignLeft, Star, Truck,
//   CheckCircle2, Lock
// } from "lucide-react";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";

// // ─── STEP CONFIG
// const STEPS = [
//   { num: 1, title: "Profile",  subtitle: "Brand & contact" },
//   { num: 2, title: "Location", subtitle: "Address & look"  },
//   { num: 3, title: "AI Setup", subtitle: "Hours & alerts"  },
//   { num: 4, title: "Hardware", subtitle: "Review & ship"   },
// ];
// const categoryOptions = [
//   "Automotive",
//   "Business Support & Supplies",
//   "Computers & Electronics",
//   "Construction & Contractors",
//   "Education",
//   "Entertainment",
//   "Food & Dining",
//   "Health & Medicine",
//   "Home & Garden",
//   "Legal & Financial",
//   "Manufacturing, Wholesale & Distribution",
//   "Merchants (Retail)",
//   "Miscellaneous",
//   "Personal Care & Services",
//   "Real Estate",
//   "Travel & Transportation",
// ];
// const subcategoryOptions = {
//   "Automotive": [
//     "Auto Accessories",
//     "Auto Dealers – New",
//     "Auto Dealers – Used",
//     "Detail & Carwash",
//     "Gas Stations",
//     "Motorcycle Sales & Repair",
//     "Rental & Leasing",
//     "Service, Repair & Parts",
//     "Towing",
//   ],
//   "Business Support & Supplies": [
//     "Consultants",
//     "Employment Agency",
//     "Marketing & Communications",
//     "Office Supplies",
//     "Printing & Publishing",
//   ],
//   "Computers & Electronics": [
//     "Computer Programming & Support",
//     "Consumer Electronics & Accessories",
//   ],
//   "Construction & Contractors": [
//     "Architects, Landscape Architects, Engineers & Surveyors",
//     "Blasting & Demolition",
//     "Building Materials & Supplies",
//     "Construction Companies",
//     "Electricians",
//     "Engineer, Survey",
//     "Environmental Assessments",
//     "Inspectors",
//     "Plaster & Concrete",
//     "Plumbers",
//     "Roofers",
//   ],
//   "Education": [
//     "Adult & Continuing Education",
//     "Early Childhood Education",
//     "Educational Resources",
//     "Other Educational",
//   ],
//   "Entertainment": [
//     "Artists, Writers",
//     "Event Planners & Supplies",
//     "Golf Courses",
//     "Movies",
//     "Productions",
//   ],
//   "Food & Dining": [
//     "Desserts, Catering & Supplies",
//     "Fast Food & Carry Out",
//     "Grocery, Beverage & Tobacco",
//     "Restaurants",
//   ],
//   "Health & Medicine": [
//     "Acupuncture",
//     "Assisted Living & Home Health Care",
//     "Audiologist",
//     "Chiropractic",
//     "Clinics & Medical Centers",
//     "Dental",
//     "Diet & Nutrition",
//     "Laboratory, Imaging & Diagnostic",
//     "Massage Therapy",
//     "Mental Health",
//     "Nurse",
//     "Optical",
//     "Pharmacy, Drug & Vitamin Stores",
//     "Physical Therapy",
//     "Physicians & Assistants",
//     "Podiatry",
//     "Social Worker",
//     "Animal Hospital",
//     "Veterinary & Animal Surgeons",
//   ],
//   "Home & Garden": [
//     "Antiques & Collectibles",
//     "Cleaning",
//     "Crafts, Hobbies & Sports",
//     "Flower Shops",
//     "Home Furnishings",
//     "Home Goods",
//     "Home Improvements & Repairs",
//     "Landscape & Lawn Service",
//     "Pest Control",
//     "Pool Supplies & Service",
//     "Security System & Services",
//   ],
//   "Legal & Financial": [
//     "Accountants",
//     "Attorneys",
//     "Financial Institutions",
//     "Financial Services",
//     "Insurance",
//     "Other Legal",
//   ],
//   "Manufacturing, Wholesale & Distribution": [
//     "Distribution, Import/Export",
//     "Manufacturing",
//     "Wholesale",
//   ],
//   "Merchants (Retail)": [
//     "Cards & Gifts",
//     "Clothing & Accessories",
//     "Department Stores, Sporting Goods",
//     "General",
//     "Jewelry",
//     "Shoes",
//   ],
//   "Miscellaneous": [
//     "Civic Groups",
//     "Funeral Service Providers & Cemeteries",
//     "Miscellaneous",
//     "Utility Companies",
//   ],
//   "Personal Care & Services": [
//     "Animal Care & Supplies",
//     "Barber & Beauty Salons",
//     "Beauty Supplies",
//     "Dry Cleaners & Laundromats",
//     "Exercise & Fitness",
//     "Massage & Body Works",
//     "Nail Salons",
//     "Shoe Repairs",
//     "Tailors",
//   ],
//   "Real Estate": [
//     "Agencies & Brokerage",
//     "Agents & Brokers",
//     "Apartment & Home Rental",
//     "Mortgage Broker & Lender",
//     "Property Management",
//     "Title Company",
//   ],
//   "Travel & Transportation": [
//     "Hotel, Motel & Extended Stay",
//     "Moving & Storage",
//     "Packaging & Shipping",
//     "Transportation",
//     "Travel & Tourism",
//   ],
// };

// // ─── SIDEBAR FEATURE BRIEFS PER STEP
// const STEP_FEATURES = {
//   1: [
//     { icon: <Globe size={14} />,     title: "Social Sync",  desc: "AI invites reviewers to follow your Instagram & Facebook after every visit." },
//     { icon: <BarChart3 size={14} />, title: "CID Mapping",  desc: "Maps to a unique Google Maps CID for precise automation targeting." },
//   ],
//   2: [
//     { icon: <MapPin size={14} />,    title: "Geo-Precision", desc: "Pincode routes hardware to your exact location, no delays." },
//     { icon: <Sparkles size={14} />,  title: "Brand Identity",desc: "Your logo & color get printed onto your NFC stand in-house." },
//   ],
//   3: [
//     { icon: <Clock size={14} />,      title: "Smart Messaging",   desc: "Messages queue and fire only within your active hours." },
//     { icon: <ShieldAlert size={14} />,title: "Reputation Shield", desc: "1–2 star ratings alert you on WhatsApp before going public." },
//   ],
//   4: [
//     { icon: <SmartphoneNfc size={14} />, title: "NFC Stand", desc: "One NTAG215 card, tap-to-review ready out of the box." },
//     { icon: <QrCode size={14} />,        title: "QR Stand",  desc: "4×6 durable PVC stand with built-in auto-routing." },
//   ],
// };

// // ─── MAIN COMPONENT
// export function BasicForm({ plan, hasGoogle }) {
//   const router  = useRouter();
//   const [loading,    setLoading]    = useState(false);
//   const [activeStep, setActiveStep] = useState(1);
//   const [lastSaved,  setLastSaved]  = useState("Just now");

//   const [form, setForm] = useState({
//     businessName:    "",
//     ownerName:       "",
//     category:        "Automotive",
//     industry:        "Auto Accessories",
//     businessType: "Service Based",
//     description:     "",
//     logoUrl:         "",
//     instagramUrl:    "",
//     facebookUrl:     "",
//     websiteUrl:      "",
//     whatsappNumber:  "",
//     businessPhone:   "",
//     emailAddress:    "",
//     shippingAddress:  "",
//     city:             "",
//     state:            "",
//     shippingPincode:  "",
//     googleMapsUrl:    "",
//     googleReviewUrl:  "",
//     brandColor:       "#3956BC",
//     standTagline:     "Scan to Review",
//     openTime:                   "10:00",
//     closeTime:                  "21:00",
//     aiLanguage:                 "English",
//     revisitDays:                30,
//     ownerPrivateWhatsapp:       "",
//     enableSmartReminders:       true,
//     enableFestivalGreetings:    true,
//     enableDrySpellProtection:   true,
//     cooldownPeriod:             30,
//     usePersonalization:         true,
//     isGoogleRegistered: hasGoogle,
//   });

//   const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

//   // Auto-save simulation
//   useEffect(() => {
//     setLastSaved("Saving...");
//     const timeout = setTimeout(() => setLastSaved("Saved just now"), 800);
//     return () => clearTimeout(timeout);
//   }, [form]);

//   const nextStep = () => setActiveStep(s => Math.min(s + 1, 4));
//   const prevStep = () => setActiveStep(s => Math.max(s - 1, 1));
//   const progressPercent = Math.round(((activeStep - 1) / 3) * 100);

//   // Explicitly handled submission function to prevent accidental triggers
//   const handleFinalSubmit = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/onboarding/complete", {
//         method:  "POST",
//         headers: { "Content-Type": "application/json" },
//         body:    JSON.stringify({ ...form, plan, hasGoogle }),
//       });

//       if (res.ok) {
//         toast.success("Setup finished successfully");
//         router.push("/dashboard");
//       } else {
//         toast.error("Setup interrupted — please retry");
//       }
//     } catch {
//       toast.error("Network error during setup");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full   sm:py-10 ">
//     <div
//       className="max-w-7xl mx-auto min-h-[640px] sm:min-h-[740px]  flex flex-col lg:flex-row overflow-hidden ring-1 ring-black/[0.03]"
//       style={{ fontFamily: "'Poppins', sans-serif" }}
//     >
//       {/* ── LEFT SIDEBAR ── */}
//       <aside className="lg:w-[300px] xl:w-[340px] bg-[#3956BC] border-b lg:border-b-0 lg:border-r border-slate-200 p-5 sm:p-6 lg:p-8 flex flex-col justify-between shrink-0 relative overflow-hidden">
//         {/* ambient glow */}
//         <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64  bg-[#5571E3]/25 blur-[90px]" />
//         <div className="pointer-events-none absolute bottom-0 left-0 w-48 h-48  bg-amber-400/10 blur-[80px]" />
//         <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:18px_18px]" />

//         <div className="space-y-5 lg:space-y-7 relative">
//           <div className="flex items-center justify-between pb-5 lg:pb-6 border-b border-white/[0.08]">
//             <div className="flex items-center gap-3">

//               <div className="min-w-0">
//                 <img src="assets/logobrandsync.png" alt="logobrandsync" className="w-60 h-20" />
//                 <p className="text-[10px] sm:text-[11px] font-semibold text-amber-300 mt-1 truncate">
//                   {plan === "pro" ? "₹799 Pro Setup" : "₹399 Smart Setup"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           <nav className="grid grid-cols-4 gap-1.5 lg:grid-cols-1 lg:gap-3.5 relative">
//             <div className="hidden lg:block absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-white/15 via-white/10 to-transparent -z-0" />
//             {STEPS.map(s => (
//               <StepIndicator
//                 key={s.num}
//                 num={s.num}
//                 title={s.title}
//                 subtitle={s.subtitle}
//                 active={activeStep === s.num}
//                 done={activeStep > s.num}
//               />
//             ))}
//           </nav>

//           <div className="hidden lg:block space-y-2.5 pt-1 animate-in fade-in duration-500">
//             <p className="text-[10px] font-bold text-blue-200/50 uppercase tracking-[0.15em]">
//               Module Specs
//             </p>
//             {STEP_FEATURES[activeStep].map(f => (
//               <FeatureBrief key={f.title} icon={f.icon} title={f.title} desc={f.desc} />
//             ))}
//           </div>
//         </div>

//         {/* Premium Side Summary */}
//         <div className="hidden lg:block pt-5 mt-5 border-t border-white/10 space-y-3.5 relative">
//           <div className="space-y-1.5">
//             <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
//               <CheckCircle2 size={13} className="text-emerald-400 shrink-0" /> {hasGoogle ? "Google connected" : "Google pending"}
//             </div>
//             <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
//               <CheckCircle2 size={13} className="text-emerald-400 shrink-0" /> Hardware included
//             </div>
//             <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
//               <CheckCircle2 size={13} className="text-emerald-400 shrink-0" /> AI ready
//             </div>
//           </div>

//           <div className="flex items-center justify-between p-3.5 bg-white/[0.06] backdrop-blur border border-white/10 rounded-xl">
//             <div>
//               <p className="text-[9px] font-bold text-blue-200/50 uppercase tracking-wider">Plan</p>
//               <p className="text-[12px] font-bold text-white">BrandSync {plan === "pro" ? "Pro" : "Smart"}</p>
//             </div>
//             <div className="text-right">
//               <p className="text-[9px] font-bold text-blue-200/50 uppercase tracking-wider">Setup time</p>
//               <p className="text-[12px] font-semibold text-amber-300">&lt; 2 min</p>
//             </div>
//           </div>
//         </div>
//       </aside>

//       {/* ── RIGHT CONTENT ── */}
//       <section className="flex-1 flex flex-col  min-w-0 relative">
//         {/* Top Header: Progress & Save Status */}
//         <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100 z-10 overflow-hidden">
//           <div
//             className="h-full bg-gradient-to-r from-[#3956BC] to-[#5571E3] transition-all duration-700 ease-in-out shadow-[0_0_8px_rgba(57,86,188,0.5)]"
//             style={{ width: `${progressPercent}%` }}
//           />
//         </div>
//         <div className="flex items-center justify-between px-3 sm:px-2 py-3.5 sm:py-4 border-b border-slate-100">
//           <div className="flex items-center gap-2">
//             <span className="text-[12px] sm:text-[13px] font-bold text-slate-800">{progressPercent}% complete</span>
//             <span className="hidden sm:inline text-[11px] text-slate-300">·</span>
//             <span className="hidden sm:inline text-[11px] font-medium text-slate-400">Step {activeStep} of 4</span>
//           </div>
//           <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-400">
//             <span className={`w-1.5 h-1.5 rounded-full ${lastSaved === "Saving..." ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`} />
//             <span className="hidden xs:inline">{lastSaved}</span>
//           </div>
//         </div>

//         <form onSubmit={(e) => e.preventDefault()} className="flex flex-col h-full">
//           <div className="flex-1 px-3 md:px-2 py-5 sm:p-8 md:p-10 lg:p-12 xl:p-14 flex flex-col overflow-y-auto">
//             <div className="max-w-[580px] w-full mx-auto pb-8">

//               {/* ── STEP 1 – BUSINESS PROFILE ── */}
//               {activeStep === 1 && (
//                 <StepShell title="Business Profile" subtitle="The essentials we need to set up your review automation.">
//                   <SectionLabel icon={<Building2 size={13} />} label="Business Info" badge="Required" />
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                     <InputField label="Business Name" value={form.businessName} onChange={v => set("businessName", v)} placeholder="Name customers know" required />
//                     <InputField label="Owner Name" leftIcon={<User size={13} />} value={form.ownerName} onChange={v => set("ownerName", v)} placeholder="Full name" />
//                     <SelectField
//                       label="Main Category"
//                       value={form.category}
//                       onChange={(v) => set("category", v)}
//                       options={categoryOptions}
//                     />
//                     <SelectField
//                       label="Sub Category"
//                       value={form.industry}
//                       onChange={(v) => set("industry", v)}
//                       options={subcategoryOptions[form.category] || []}
//                     />
//                     <SelectField
//                       label="Business Type"
//                       value={form.businessType}
//                       onChange={(v) => set("businessType", v)}
//                       options={["Product Based", "Service Based", "Product & Service Based"]}
//                       className="sm:col-span-2"
//                     />
//                   </div>
//                   <TextAreaField label="Description" value={form.description} onChange={v => set("description", v)} placeholder="What your business does, in a few words…" />

//                   <SectionLabel icon={<Sparkles size={13} />} label="Brand Identity" badge="On your NFC stand" />
//                   <ImageUpload label="Brand Logo" value={form.logoUrl} onChange={v => set("logoUrl", v)} />

//                   <SectionLabel icon={<Globe size={13} />} label="Social Presence" desc="Routes customers to your social pages." />
//                   <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-100 space-y-3.5">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                       <InputField label="Instagram" leftIcon={<Instagram size={13} />} value={form.instagramUrl} onChange={v => set("instagramUrl", v)} placeholder="instagram.com/handle" />
//                       <InputField label="Facebook" leftIcon={<Facebook size={13} />} value={form.facebookUrl} onChange={v => set("facebookUrl", v)} placeholder="facebook.com/page" />
//                     </div>
//                     <InputField label="Website" leftIcon={<Globe size={13} />} value={form.websiteUrl} onChange={v => set("websiteUrl", v)} placeholder="www.yourbusiness.com" />
//                   </div>

//                   <SectionLabel icon={<Phone size={13} />} label="Primary Contact" badge="Required" />
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                     <InputField label="WhatsApp Number" leftIcon={<MessageSquare size={13} />} value={form.whatsappNumber} onChange={v => set("whatsappNumber", v)} placeholder="+91 9119422727" required />
//                     <InputField label="Business Phone" leftIcon={<Phone size={13} />} value={form.businessPhone} onChange={v => set("businessPhone", v)} placeholder="+91 XXXXXXXXXX" />
//                     <InputField label="Email Address" leftIcon={<Mail size={13} />} type="email" value={form.emailAddress} onChange={v => set("emailAddress", v)} placeholder="hello@yourbusiness.com" className="sm:col-span-2" />
//                   </div>
//                 </StepShell>
//               )}

//               {/* ── STEP 2 – BUSINESS LOCATION ── */}
//               {activeStep === 2 && (
//                 <StepShell title="Business Location" subtitle="Used for hardware delivery and your stand's branding.">
//                   <SectionLabel icon={<MapPin size={13} />} label="Business Address" badge="Required" />
//                   <TextAreaField label="Full Address" value={form.shippingAddress} onChange={v => set("shippingAddress", v)} placeholder="Building, street, area…" required />
//                   <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
//                     <InputField label="City" value={form.city} onChange={v => set("city", v)} placeholder="Mumbai" required />
//                     <InputField label="State" value={form.state} onChange={v => set("state", v)} placeholder="Maharashtra" required />
//                     <InputField label="Pincode" leftIcon={<MapPin size={13} />} value={form.shippingPincode} onChange={v => set("shippingPincode", v)} placeholder="400001" required />
//                   </div>
//                   <InputField label="Google Maps Link" leftIcon={<MapPin size={13} />} value={form.googleMapsUrl} onChange={v => set("googleMapsUrl", v)} placeholder="https://maps.google.com/..." />
//                   {hasGoogle && <InputField label="Google Review Link" leftIcon={<Star size={13} />} value={form.googleReviewUrl} onChange={v => set("googleReviewUrl", v)} placeholder="https://g.page/r/..." required />}

//                   <SectionLabel icon={<Sparkles size={13} />} label="Brand Setup" desc="The look of your physical & digital touchpoints." />
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                     <div className="flex flex-col gap-1.5">
//                       <label className="text-[13px] font-semibold text-slate-600">Brand Color</label>
//                       <div className="flex items-center gap-3 h-11 px-4 bg-slate-50 rounded-xl border border-transparent focus-within:border-[#3956BC] transition-all">
//                         <input type="color" value={form.brandColor} onChange={e => set("brandColor", e.target.value)} className="w-7 h-7 rounded-md cursor-pointer border-none bg-transparent shrink-0" />
//                         <span className="text-[12px] font-medium text-slate-600 uppercase tracking-wide truncate">{form.brandColor}</span>
//                       </div>
//                     </div>
//                     <InputField label="Stand Tagline" value={form.standTagline} onChange={v => set("standTagline", v)} placeholder="Scan to Review" />
//                   </div>

//                   {/* Smart Preview Card */}
//                   <div className="mt-5 sm:mt-6 p-4 sm:p-5 border border-slate-200 rounded-2xl shadow-sm shadow-slate-100 bg-white overflow-hidden relative">
//                     <div className="absolute top-0 left-0 w-full h-1.5" style={{ backgroundColor: form.brandColor }}></div>
//                     <div className="flex items-start justify-between gap-3">
//                       <div className="flex items-center gap-3 min-w-0">
//                         {form.logoUrl ? (
//                           <img src={form.logoUrl} className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover border border-slate-100 shrink-0" alt="Logo" />
//                         ) : (
//                           <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
//                             <ImageIcon size={20} className="text-slate-400" />
//                           </div>
//                         )}
//                         <div className="min-w-0">
//                           <div className="flex items-center gap-0.5 text-amber-400 mb-0.5">
//                             {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} fill="currentColor" />)}
//                           </div>
//                           <p className="text-[13px] sm:text-[14px] font-bold text-slate-900 truncate">{form.businessName || "BrandSync Demo"}</p>
//                           <p className="text-[11px] font-medium text-slate-500 truncate">{form.standTagline || "Scan to Review"}</p>
//                         </div>
//                       </div>
//                       <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${form.brandColor}15`, color: form.brandColor }}>
//                         <QrCode size={18} />
//                       </div>
//                     </div>
//                     <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col xs:flex-row gap-2">
//                       <div className="flex-1 bg-slate-50 text-slate-600 text-[11px] font-bold py-2 rounded-lg flex justify-center items-center gap-1.5 border border-slate-100">
//                         <Globe size={13} /> Google Rating
//                       </div>
//                       <div className="flex-1 bg-emerald-50 text-emerald-600 text-[11px] font-bold py-2 rounded-lg flex justify-center items-center gap-1.5 border border-emerald-100">
//                         <MessageSquare size={13} /> WhatsApp
//                       </div>
//                     </div>
//                   </div>
//                 </StepShell>
//               )}

//               {/* ── STEP 3 – REVIEW AUTOMATION ── */}
//               {activeStep === 3 && (
//                 <StepShell title="AI Automation" subtitle="Hours, language, and how your reputation gets protected.">
//                   <SectionLabel icon={<Clock size={13} />} label="Business Hours" desc="AI never messages customers while you're closed." />
//                   <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-100">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                       <InputField label="Opening Time" type="time" value={form.openTime}  onChange={v => set("openTime", v)} />
//                       <InputField label="Closing Time" type="time" value={form.closeTime} onChange={v => set("closeTime", v)} />
//                     </div>
//                   </div>

//                   <SectionLabel icon={<Sparkles size={13} />} label="AI Preferences" badge="Editable later" />
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                     <SelectField label="AI Language" value={form.aiLanguage} onChange={v => set("aiLanguage", v)} options={["English"]} />
//                     <SelectField label="Reminder Interval" value={String(form.revisitDays)} onChange={v => set("revisitDays", Number(v))} options={["7","14","21","30","45","60"]} suffix=" days" />
//                   </div>

//                   {/* AI Summary Card */}
//                   <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
//                     <SummaryBox label="Language" value={form.aiLanguage} />
//                     <SummaryBox label="Revisit" value={`${form.revisitDays}d`} />
//                     <SummaryBox label="Reminders" value={form.enableSmartReminders ? "On" : "Off"} active={form.enableSmartReminders} />
//                     <SummaryBox label="Shield" value={!!form.ownerPrivateWhatsapp ? "On" : "Off"} active={!!form.ownerPrivateWhatsapp} />
//                   </div>

//                   <SectionLabel icon={<Shield size={13} />} label="Reputation Protection" desc="Low ratings alert this WhatsApp number before going public." />
//                   <div className="p-4 sm:p-5 bg-rose-50/70 rounded-xl border border-rose-100">
//                     <InputField label="Private Alert WhatsApp" leftIcon={<MessageSquare size={13} />} value={form.ownerPrivateWhatsapp} onChange={v => set("ownerPrivateWhatsapp", v)} placeholder="+91 owner number" />
//                   </div>

//                   <div className="space-y-2.5 sm:space-y-3 mt-4">
//                     <ToggleRow label="Smart Reminders" desc="Nudges for customers who haven't reviewed yet" value={form.enableSmartReminders} onChange={v => set("enableSmartReminders", v)} />
//                     <ToggleRow label="Festival Greetings" desc="Seasonal messages to re-engage past customers" value={form.enableFestivalGreetings} onChange={v => set("enableFestivalGreetings", v)} />
//                     <ToggleRow label="Dry Spell Protection" desc="Auto-activates when review activity drops" value={form.enableDrySpellProtection} onChange={v => set("enableDrySpellProtection", v)} />
//                     <ToggleRow label="AI Personalization" desc="Uses the customer's name for better response rates" value={form.usePersonalization} onChange={v => set("usePersonalization", v)} />
//                   </div>
//                 </StepShell>
//               )}

//               {/* ── STEP 4 – HARDWARE & SETUP SUMMARY ── */}
//               {activeStep === 4 && (
//                 <StepShell title="Setup Summary" subtitle="Confirm your hardware and finish setup.">
//                   <SectionLabel icon={<SmartphoneNfc size={13} />} label="Included Hardware" desc="Production starts right after onboarding." />
//                   <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-4 space-y-3">
//                     <div className="flex items-center gap-3">
//                       <CheckCircle2 size={18} className="text-[#3956BC] shrink-0" />
//                       <span className="text-[13px] sm:text-[14px] font-semibold text-slate-800">NFC Counter Stand</span>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <CheckCircle2 size={18} className="text-[#3956BC] shrink-0" />
//                       <span className="text-[13px] sm:text-[14px] font-semibold text-slate-800">QR Counter Stand</span>
//                     </div>
//                   </div>

//                   <SectionLabel icon={<Truck size={13} />} label="Delivery Address" />
//                   <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-100 space-y-1">
//                     {form.shippingAddress ? (
//                       <>
//                         <p className="text-[13px] font-medium text-slate-700">{form.shippingAddress}</p>
//                         {(form.city || form.state) && <p className="text-[12px] text-slate-500">{[form.city, form.state].filter(Boolean).join(", ")}</p>}
//                         {form.shippingPincode && <p className="text-[12px] text-slate-500">Pincode: {form.shippingPincode}</p>}
//                       </>
//                     ) : (
//                       <p className="text-[13px] text-slate-400 italic">No address yet — add it in Location.</p>
//                     )}
//                   </div>

//                   {/* Final Deployment Summary */}
//                   <SectionLabel icon={<Star size={13} />} label="Deployment Summary" />
//                   <div className="p-4 sm:p-5 border border-[#3956BC]/15 bg-gradient-to-br from-blue-50/60 to-indigo-50/30 rounded-xl shadow-sm">
//                     <p className="text-[11px] sm:text-[12px] font-bold text-[#3956BC] uppercase tracking-wider mb-1">Your Business</p>
//                     <p className="text-[12px] sm:text-[13px] text-slate-500 mb-4 truncate">{form.category}</p>

//                     <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-5">
//                       <div className="flex items-center gap-2"><Check size={14} className="text-[#3956BC] shrink-0" /><span className="text-[12px] sm:text-[13px] font-medium text-slate-700">Review Hub</span></div>
//                       <div className="flex items-center gap-2"><Check size={14} className="text-[#3956BC] shrink-0" /><span className="text-[12px] sm:text-[13px] font-medium text-slate-700">AI Automation</span></div>
//                       <div className="flex items-center gap-2"><Check size={14} className="text-[#3956BC] shrink-0" /><span className="text-[12px] sm:text-[13px] font-medium text-slate-700">Dashboard</span></div>
//                       <div className="flex items-center gap-2"><Check size={14} className="text-[#3956BC] shrink-0" /><span className="text-[12px] sm:text-[13px] font-medium text-slate-700">NFC Hardware</span></div>
//                       <div className="flex items-center gap-2"><Check size={14} className="text-[#3956BC] shrink-0" /><span className="text-[12px] sm:text-[13px] font-medium text-slate-700">QR Stand</span></div>
//                     </div>

//                     <div className="pt-4 border-t border-blue-100 flex items-center justify-between">
//                       <p className="text-[11px] sm:text-[12px] font-semibold text-slate-600">Est. Activation</p>
//                       <p className="text-[11px] sm:text-[12px] font-bold text-[#3956BC] bg-white px-2 py-1 rounded-md shadow-sm">30 Seconds</p>
//                     </div>
//                   </div>
//                 </StepShell>
//               )}
//             </div>
//           </div>

//           {/* ── FOOTER NAV ── */}
//           <div className="flex flex-col">
//             <div className="p-4 sm:p-6 md:px-10 lg:px-14 border-t border-slate-100 bg-gradient-to-b from-slate-50/60 to-slate-50/20">
//               <div className="max-w-[580px] mx-auto flex items-center justify-between gap-3">
//                 <button
//                   type="button"
//                   onClick={prevStep}
//                   disabled={activeStep === 1}
//                   className="group flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13px] font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all cursor-pointer"
//                 >
//                   <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> Back
//                 </button>

//                 <div className="flex items-center gap-3">
//                   {activeStep < 4 ? (
//                     <button
//                       type="button"
//                       onClick={nextStep}
//                       className="group flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#3956BC] to-[#4A67D6] text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl text-[12px] sm:text-[13px] font-bold hover:shadow-[0_10px_30px_-8px_rgba(57,86,188,0.6)] hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-blue-200/60 cursor-pointer"
//                     >
//                       Continue <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
//                     </button>
//                   ) : (
//                     <button
//                       type="button"
//                       onClick={handleFinalSubmit}
//                       disabled={loading}
//                       className="group flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-slate-900 to-[#1A2456] text-white px-5 sm:px-9 py-2.5 sm:py-3 rounded-xl text-[12px] sm:text-[13px] font-bold hover:shadow-[0_10px_30px_-8px_rgba(15,23,42,0.5)] hover:-translate-y-0.5 transition-all duration-200 shadow-xl cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
//                     >
//                       {loading
//                         ? <><Loader2 className="animate-spin" size={16} /> Setting up…</>
//                         : <><Zap size={15} fill="currentColor" className="text-amber-300" /> Finish Setup</>
//                       }
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Tiny Security Footer */}
//             <div className="bg-slate-50/40 pb-3.5 sm:pb-4 flex justify-center items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-400 text-center px-4">
//               <Lock size={12} className="text-slate-400 shrink-0" /> Encrypted & stored securely.
//             </div>
//           </div>
//         </form>
//       </section>
//     </div>
//     </div>
//   );
// }

// // ─── REUSABLE COMPONENTS ───

// function SectionLabel({ icon, label, badge, desc }) {
//   return (
//     <div className="mt-7 sm:mt-8 mb-3.5 sm:mb-4">
//       <div className="flex items-center gap-2 flex-wrap">
//         <span className="text-[#3956BC]">{icon}</span>
//         <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
//         {badge && (
//           <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded ml-0.5">
//             {badge}
//           </span>
//         )}
//       </div>
//       {desc && <p className="text-[11px] sm:text-[12px] text-slate-500 mt-1.5 ml-5 sm:ml-6 leading-relaxed">{desc}</p>}
//     </div>
//   );
// }

// function SummaryBox({ label, value, active }) {
//   return (
//     <div className="p-2.5 sm:p-3 bg-white border border-slate-200 rounded-xl shadow-sm text-center">
//       <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 truncate">{label}</p>
//       <p className={`text-[11px] sm:text-[12px] font-bold truncate ${active === true ? "text-emerald-600" : active === false ? "text-slate-400" : "text-slate-700"}`}>
//         {value}
//       </p>
//     </div>
//   );
// }

// function StepShell({ title, subtitle, children }) {
//   return (
//     <div className="animate-in fade-in slide-in-from-right-2 duration-300">
//       <StepHeader title={title} subtitle={subtitle} />
//       <div className="mt-2">{children}</div>
//     </div>
//   );
// }

// function StepHeader({ title, subtitle }) {
//   return (
//     <div className="mb-2">
//       <p className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
//         Configuration
//       </p>
//       <h3 className="text-[20px] sm:text-[26px] font-bold text-slate-900 leading-tight mt-1">{title}</h3>
//       <div className="w-10 h-1.5 bg-gradient-to-r from-[#3956BC] to-[#5571E3] rounded-full mt-3 mb-3" />
//       {subtitle && <p className="text-[12px] sm:text-[12.5px] text-slate-500 leading-relaxed">{subtitle}</p>}
//     </div>
//   );
// }

// function StepIndicator({ num, title, subtitle, active, done }) {
//   return (
//     <div className="flex lg:flex-row flex-col items-center lg:items-center gap-1.5 lg:gap-3 relative z-10">
//       <div
//         className={`w-8 h-8 lg:w-9 lg:h-9 rounded-xl flex items-center justify-center text-[12px] lg:text-[13px] font-bold transition-all duration-300 border-2 shrink-0 ${
//           active
//             ? "bg-white border-amber-300 text-[#1A2456] shadow-[0_0_0_4px_rgba(252,211,77,0.15)] scale-[1.04]"
//             : done
//             ? "bg-amber-300 border-amber-300 text-[#1A2456]"
//             : "bg-white/5 border-white/15 text-white/30"
//         }`}
//       >
//         {done ? <Check size={14} strokeWidth={3} /> : num}
//       </div>
//       <div className="min-w-0 text-center lg:text-left">
//         <p className={`text-[10px] lg:text-[13px] font-bold truncate transition-colors ${active ? "text-white" : "text-white/30"}`}>
//           {title}
//         </p>
//         <p className="text-[10px] text-white/30 truncate hidden lg:block">{subtitle}</p>
//       </div>
//     </div>
//   );
// }

// function FeatureBrief({ icon, title, desc }) {
//   return (
//     <div className="p-3.5 bg-white/[0.05] backdrop-blur rounded-xl border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.14] transition-colors">
//       <div className="flex items-center gap-2 mb-1.5">
//         <span className="w-6 h-6 rounded-md bg-amber-300/15 text-amber-300 flex items-center justify-center shrink-0">
//           {icon}
//         </span>
//         <span className="text-[12.5px] font-bold text-white">{title}</span>
//       </div>
//       <p className="text-[11px] text-blue-100/60 leading-relaxed">{desc}</p>
//     </div>
//   );
// }

// // /** Text / email / time / url input */
// export function InputField({
//   label, placeholder, value, onChange,
//   type = "text", required = false, leftIcon, className = ""
// }) {
//   return (
//     <div className={`flex flex-col gap-1.5 w-full ${className}`}>
//       {label && (
//         <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">{label}</label>
//       )}
//       <div className="relative">
//         {leftIcon && (
//           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
//             {leftIcon}
//           </span>
//         )}
//         <input
//           type={type}
//           value={value}
//           required={required}
//           onChange={e => onChange(e.target.value)}
//           placeholder={placeholder}
//           className={`h-11 w-full bg-slate-50 rounded-xl outline-none font-medium text-[13px] text-slate-900 border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all placeholder:text-slate-400 ${leftIcon ? "pl-9" : "pl-4"} pr-4`}
//         />
//       </div>
//     </div>
//   );
// }

// /** Textarea field */
// function TextAreaField({ label, value, onChange, placeholder, required = false }) {
//   return (
//     <div className="flex flex-col gap-1.5">
//       {label && <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">{label}</label>}
//       <textarea
//         required={required}
//         value={value}
//         onChange={e => onChange(e.target.value)}
//         placeholder={placeholder}
//         className="w-full p-4 bg-slate-50 rounded-xl outline-none text-[13px] text-slate-900 min-h-[88px] border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all resize-none placeholder:text-slate-400"
//       />
//     </div>
//   );
// }

// /** Select dropdown */
// export function SelectField({ label, value, onChange, options, suffix = "", className = "" }) {
//   return (
//     <div className={`flex flex-col gap-1.5 w-full ${className}`}>
//       {label && (
//         <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">{label}</label>
//       )}
//       <div className="relative">
//         <select
//           value={value}
//           onChange={e => onChange(e.target.value)}
//           className="h-11 w-full px-4 pr-8 bg-slate-50 rounded-xl outline-none font-medium text-[13px] text-slate-900 border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all appearance-none cursor-pointer"
//         >
//           {options.map(o => (
//             <option key={o} value={o}>{o}{suffix}</option>
//           ))}
//         </select>
//         <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
//       </div>
//     </div>
//   );
// }

// /** Logo / image upload */
// export function ImageUpload({ label, value, onChange }) {
//   const handleFile = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
//       toast.error("Format must be PNG or JPG");
//       return;
//     }
//     const reader = new FileReader();
//     reader.onloadend = () => onChange(reader.result);
//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="flex flex-col gap-1.5">
//       {label && <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">{label}</label>}
//       <label className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 hover:border-[#3956BC] hover:bg-blue-50/30 transition-all cursor-pointer group">
//         {value ? (
//           <img
//             src={value}
//             className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg object-cover border border-slate-200 shadow-sm shrink-0"
//             alt="Logo preview"
//           />
//         ) : (
//           <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-[#3956BC]/10 flex items-center justify-center shrink-0">
//             <ImageIcon size={20} className="text-[#3956BC]" />
//           </div>
//         )}
//         <div className="flex-1 min-w-0">
//           <p className="text-[12.5px] sm:text-[13px] font-bold text-slate-700 group-hover:text-[#3956BC] transition-colors truncate">
//             {value ? "Change logo" : "Upload brand logo"}
//           </p>
//           <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 truncate">For NFC stand · PNG or JPG</p>
//         </div>
//         <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="hidden" />
//       </label>
//     </div>
//   );
// }

// /** Boolean toggle row */
// function ToggleRow({ label, desc, value, onChange }) {
//   return (
//     <button
//       type="button"
//       onClick={() => onChange(!value)}
//       className="w-full flex items-center justify-between p-3.5 sm:p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#3956BC]/30 hover:bg-blue-50/20 transition-all cursor-pointer"
//     >
//       <div className="text-left flex-1 min-w-0 pr-4">
//         <p className="text-[12.5px] sm:text-[13px] font-semibold text-slate-700">{label}</p>
//         <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 leading-snug">{desc}</p>
//       </div>
//       <div
//         className={`w-10 h-[22px] sm:w-11 sm:h-6 rounded-full transition-all relative shrink-0 ${
//           value ? "bg-[#3956BC]" : "bg-slate-200"
//         }`}
//       >
//         <span
//           className={`absolute top-[3px] sm:top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
//             value ? "left-[22px] sm:left-6" : "left-1"
//           }`}
//         />
//       </div>
//     </button>
//   );
// }

// /** Hardware spec card for step 4 */
// function HardwareCard({ icon, label, value, detail }) {
//   return (
//     <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
//       <div className="w-10 h-10 bg-[#3956BC]/10 rounded-lg flex items-center justify-center shrink-0">
//         {icon}
//       </div>
//       <div>
//         <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">{label}</p>
//         <p className="text-[13px] font-bold text-slate-800">{value}</p>
//         {detail && <p className="text-[11px] text-slate-400 mt-0.5">{detail}</p>}
//       </div>
//     </div>
//   );
// }
//Aditya Salokhe
// This Code is Commented By Aditya Salokhe
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation"; // <-- NEW IMPORT
import {
  Loader2,
  Zap,
  Check,
  ArrowRight,
  ArrowLeft,
  Cpu,
  QrCode,
  SmartphoneNfc,
  BarChart3,
  ShieldAlert,
  FileText,
  Settings2,
  Instagram,
  Facebook,
  Globe,
  Clock,
  ImageIcon,
  ChevronDown,
  Shield,
  MessageSquare,
  Sparkles,
  MapPin,
  Building2,
  User,
  Phone,
  Mail,
  Briefcase,
  AlignLeft,
  Star,
  Truck,
  CheckCircle2,
  Lock,
} from "lucide-react";
import toast from "react-hot-toast";

// ─── STEP CONFIG
const STEPS = [
  { num: 1, title: "Profile", subtitle: "Brand & contact" },
  { num: 2, title: "Location", subtitle: "Address & look" },
  { num: 3, title: "AI Setup", subtitle: "Hours & alerts" },
  { num: 4, title: "Hardware", subtitle: "Review & ship" },
];
const categoryOptions = [
  "Automotive",
  "Business Support & Supplies",
  "Computers & Electronics",
  "Construction & Contractors",
  "Education",
  "Entertainment",
  "Food & Dining",
  "Health & Medicine",
  "Home & Garden",
  "Legal & Financial",
  "Manufacturing, Wholesale & Distribution",
  "Merchants (Retail)",
  "Miscellaneous",
  "Personal Care & Services",
  "Real Estate",
  "Travel & Transportation",
];
const subcategoryOptions = {
  Automotive: [
    "Auto Accessories",
    "Auto Dealers – New",
    "Auto Dealers – Used",
    "Detail & Carwash",
    "Gas Stations",
    "Motorcycle Sales & Repair",
    "Rental & Leasing",
    "Service, Repair & Parts",
    "Towing",
  ],
  "Business Support & Supplies": [
    "Consultants",
    "Employment Agency",
    "Marketing & Communications",
    "Office Supplies",
    "Printing & Publishing",
  ],
  "Computers & Electronics": [
    "Computer Programming & Support",
    "Consumer Electronics & Accessories",
  ],
  "Construction & Contractors": [
    "Architects, Landscape Architects, Engineers & Surveyors",
    "Blasting & Demolition",
    "Building Materials & Supplies",
    "Construction Companies",
    "Electricians",
    "Engineer, Survey",
    "Environmental Assessments",
    "Inspectors",
    "Plaster & Concrete",
    "Plumbers",
    "Roofers",
  ],
  Education: [
    "Adult & Continuing Education",
    "Early Childhood Education",
    "Educational Resources",
    "Other Educational",
  ],
  Entertainment: [
    "Artists, Writers",
    "Event Planners & Supplies",
    "Golf Courses",
    "Movies",
    "Productions",
  ],
  "Food & Dining": [
    "Desserts, Catering & Supplies",
    "Fast Food & Carry Out",
    "Grocery, Beverage & Tobacco",
    "Restaurants",
  ],
  "Health & Medicine": [
    "Acupuncture",
    "Assisted Living & Home Health Care",
    "Audiologist",
    "Chiropractic",
    "Clinics & Medical Centers",
    "Dental",
    "Diet & Nutrition",
    "Laboratory, Imaging & Diagnostic",
    "Massage Therapy",
    "Mental Health",
    "Nurse",
    "Optical",
    "Pharmacy, Drug & Vitamin Stores",
    "Physical Therapy",
    "Physicians & Assistants",
    "Podiatry",
    "Social Worker",
    "Animal Hospital",
    "Veterinary & Animal Surgeons",
  ],
  "Home & Garden": [
    "Antiques & Collectibles",
    "Cleaning",
    "Crafts, Hobbies & Sports",
    "Flower Shops",
    "Home Furnishings",
    "Home Goods",
    "Home Improvements & Repairs",
    "Landscape & Lawn Service",
    "Pest Control",
    "Pool Supplies & Service",
    "Security System & Services",
  ],
  "Legal & Financial": [
    "Accountants",
    "Attorneys",
    "Financial Institutions",
    "Financial Services",
    "Insurance",
    "Other Legal",
  ],
  "Manufacturing, Wholesale & Distribution": [
    "Distribution, Import/Export",
    "Manufacturing",
    "Wholesale",
  ],
  "Merchants (Retail)": [
    "Cards & Gifts",
    "Clothing & Accessories",
    "Department Stores, Sporting Goods",
    "General",
    "Jewelry",
    "Shoes",
  ],
  Miscellaneous: [
    "Civic Groups",
    "Funeral Service Providers & Cemeteries",
    "Miscellaneous",
    "Utility Companies",
  ],
  "Personal Care & Services": [
    "Animal Care & Supplies",
    "Barber & Beauty Salons",
    "Beauty Supplies",
    "Dry Cleaners & Laundromats",
    "Exercise & Fitness",
    "Massage & Body Works",
    "Nail Salons",
    "Shoe Repairs",
    "Tailors",
  ],
  "Real Estate": [
    "Agencies & Brokerage",
    "Agents & Brokers",
    "Apartment & Home Rental",
    "Mortgage Broker & Lender",
    "Property Management",
    "Title Company",
  ],
  "Travel & Transportation": [
    "Hotel, Motel & Extended Stay",
    "Moving & Storage",
    "Packaging & Shipping",
    "Transportation",
    "Travel & Tourism",
  ],
};

// ─── SIDEBAR FEATURE BRIEFS PER STEP
const STEP_FEATURES = {
  1: [
    {
      icon: <Globe size={14} />,
      title: "Social Sync",
      desc: "AI invites reviewers to follow your Instagram & Facebook after every visit.",
    },
    {
      icon: <BarChart3 size={14} />,
      title: "CID Mapping",
      desc: "Maps to a unique Google Maps CID for precise automation targeting.",
    },
  ],
  2: [
    {
      icon: <MapPin size={14} />,
      title: "Geo-Precision",
      desc: "Pincode routes hardware to your exact location, no delays.",
    },
    {
      icon: <Sparkles size={14} />,
      title: "Brand Identity",
      desc: "Your logo & color get printed onto your NFC stand in-house.",
    },
  ],
  3: [
    {
      icon: <Clock size={14} />,
      title: "Smart Messaging",
      desc: "Messages queue and fire only within your active hours.",
    },
    {
      icon: <ShieldAlert size={14} />,
      title: "Reputation Shield",
      desc: "1–2 star ratings alert you on WhatsApp before going public.",
    },
  ],
  4: [
    {
      icon: <SmartphoneNfc size={14} />,
      title: "NFC Stand",
      desc: "One NTAG215 card, tap-to-review ready out of the box.",
    },
    {
      icon: <QrCode size={14} />,
      title: "QR Stand",
      desc: "4×6 durable PVC stand with built-in auto-routing.",
    },
  ],
};

// ─── MAIN COMPONENT
export function BasicForm({ plan, hasGoogle, initialGoogleLink = "" }) {
  const router = useRouter(); // <-- NEW
  const searchParams = useSearchParams(); // <-- NEW
  const [loading, setLoading] = useState(false);

  // <-- NEW: Check the URL for the current step, default to 1
  const initialStep = parseInt(searchParams.get("step")) || 1;
  const [activeStep, setActiveStep] = useState(initialStep);

  const [lastSaved, setLastSaved] = useState("Just now");

  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    category: "Automotive",
    industry: "Auto Accessories",
    businessType: "Service Based",
    description: "",
    logoUrl: "",
    instagramUrl: "",
    facebookUrl: "",
    websiteUrl: "",
    whatsappNumber: "",
    businessPhone: "",
    emailAddress: "",
    shippingAddress: "",
    city: "",
    state: "",
    shippingPincode: "",
    googleMapsUrl: "",
    googleReviewUrl: "",
    keyword1: "",
    keyword2: "",
    keyword3: "",
    brandColor: "#3956BC",
    standTagline: "Scan to Review",
    openTime: "10:00",
    closeTime: "21:00",
    aiLanguage: "English",
    revisitDays: 30,
    ownerPrivateWhatsapp: "",
    enableSmartReminders: true,
    enableFestivalGreetings: true,
    enableDrySpellProtection: true,
    cooldownPeriod: 30,
    usePersonalization: true,
    isGoogleRegistered: hasGoogle,
  });

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  // --- Auto-Keyword Logic ---
  const getSuggestedKeywords = () => {
    const baseIndustry = form.industry || form.category || "Service";
    const baseName = form.businessName || "Business";
    return [
      `Best ${baseIndustry}`,
      `Top Quality`,
      `Great Experience`,
      `Highly Recommended`,
      `${baseName} Review`,
    ];
  };
  const handleKeywordSelect = (kw) => {
    if (!form.keyword1) set("keyword1", kw);
    else if (!form.keyword2) set("keyword2", kw);
    else if (!form.keyword3) set("keyword3", kw);
    else toast.error("All 3 keywords are full! Clear one to add more.");
  };

  // --------------------------
  // Auto-save simulation
  useEffect(() => {
    setLastSaved("Saving...");
    const timeout = setTimeout(() => setLastSaved("Saved just now"), 800);
    return () => clearTimeout(timeout);
  }, [form]);

  // --- NEW: URL Syncing Logic ---
  // This pushes the new step to the URL without reloading the page
  const updateStepInUrl = (newStep) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("step", newStep);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const nextStep = () => updateStepInUrl(Math.min(activeStep + 1, 4));
  const prevStep = () => updateStepInUrl(Math.max(activeStep - 1, 1));

  // This listens for when the user clicks the Browser Back/Forward arrows
  useEffect(() => {
    const stepFromUrl = parseInt(searchParams.get("step")) || 1;
    if (stepFromUrl !== activeStep) {
      setActiveStep(stepFromUrl);
    }
  }, [searchParams]);
  const progressPercent = Math.round(((activeStep - 1) / 3) * 100);

  // Explicitly handled submission function to prevent accidental triggers
  const handleFinalSubmit = async () => {
    setLoading(true);
    try {
      // NEW: Combine 3 separate keywords into a single comma-separated string for the database
      const autoKeywords = [form.keyword1, form.keyword2, form.keyword3]
        .map((kw) => (kw ? kw.trim() : ""))
        .filter(Boolean)
        .join(", ");

      // NEW: Exclude individual keyword fields to keep the API payload clean
      const { keyword1, keyword2, keyword3, ...restOfForm } = form;

      const res = await fetch("/api/onboarding/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...restOfForm,
          plan,
          hasGoogle,
          autoKeywords, // NEW: Added the formatted keywords string to the final payload
        }),
      });

      if (res.ok) {
        toast.success("Setup finished successfully");
        window.location.href = "/dashboard";
      } else {
        toast.error("Setup interrupted — please retry");
      }
    } catch {
      toast.error("Network error during setup");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full   sm:py-10 ">
      <div
        className="max-w-7xl mx-auto min-h-[640px] sm:min-h-[740px]  flex flex-col lg:flex-row overflow-hidden ring-1 ring-black/[0.03]"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* ── LEFT SIDEBAR ── */}
        <aside className="lg:w-[300px] xl:w-[340px] bg-[#3956BC] border-b lg:border-b-0 lg:border-r border-slate-200 p-5 sm:p-6 lg:p-8 flex flex-col justify-between shrink-0 relative overflow-hidden">
          {/* ambient glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64  bg-[#5571E3]/25 blur-[90px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-48 h-48  bg-amber-400/10 blur-[80px]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:18px_18px]" />

          <div className="space-y-5 lg:space-y-7 relative">
            <div className="flex items-center justify-between pb-5 lg:pb-6 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="min-w-0">
                  <img
                    src="assets/logobrandsync.png"
                    alt="logobrandsync"
                    className="w-60 h-20"
                  />
                  <p className="text-[10px] sm:text-[11px] font-semibold text-amber-300 mt-1 truncate">
                    {plan === "pro" ? "₹799 Pro Setup" : "₹399 Smart Setup"}
                  </p>
                </div>
              </div>
            </div>

            <nav className="grid grid-cols-4 gap-1.5 lg:grid-cols-1 lg:gap-3.5 relative">
              <div className="hidden lg:block absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-white/15 via-white/10 to-transparent -z-0" />
              {STEPS.map((s) => (
                <StepIndicator
                  key={s.num}
                  num={s.num}
                  title={s.title}
                  subtitle={s.subtitle}
                  active={activeStep === s.num}
                  done={activeStep > s.num}
                />
              ))}
            </nav>

            <div className="hidden lg:block space-y-2.5 pt-1 animate-in fade-in duration-500">
              <p className="text-[10px] font-bold text-blue-200/50 uppercase tracking-[0.15em]">
                Module Specs
              </p>
              {STEP_FEATURES[activeStep].map((f) => (
                <FeatureBrief
                  key={f.title}
                  icon={f.icon}
                  title={f.title}
                  desc={f.desc}
                />
              ))}
            </div>
          </div>

          {/* Premium Side Summary */}
          <div className="hidden lg:block pt-5 mt-5 border-t border-white/10 space-y-3.5 relative">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />{" "}
                {hasGoogle ? "Google connected" : "Google pending"}
              </div>
              <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />{" "}
                Hardware included
              </div>
              <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
                <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />{" "}
                AI ready
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-white/[0.06] backdrop-blur border border-white/10 rounded-xl">
              <div>
                <p className="text-[9px] font-bold text-blue-200/50 uppercase tracking-wider">
                  Plan
                </p>
                <p className="text-[12px] font-bold text-white">
                  BrandSync {plan === "pro" ? "Pro" : "Smart"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-bold text-blue-200/50 uppercase tracking-wider">
                  Setup time
                </p>
                <p className="text-[12px] font-semibold text-amber-300">
                  &lt; 2 min
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* ── RIGHT CONTENT ── */}
        <section className="flex-1 flex flex-col  min-w-0 relative">
          {/* Top Header: Progress & Save Status */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100 z-10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#3956BC] to-[#5571E3] transition-all duration-700 ease-in-out shadow-[0_0_8px_rgba(57,86,188,0.5)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between px-3 sm:px-2 py-3.5 sm:py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-[12px] sm:text-[13px] font-bold text-slate-800">
                {progressPercent}% complete
              </span>
              <span className="hidden sm:inline text-[11px] text-slate-300">
                ·
              </span>
              <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
                Step {activeStep} of 4
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-400">
              <span
                className={`w-1.5 h-1.5 rounded-full ${lastSaved === "Saving..." ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`}
              />
              <span className="hidden xs:inline">{lastSaved}</span>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col h-full"
          >
            <div className="flex-1 px-3 md:px-2 py-5 sm:p-8 md:p-10 lg:p-12 xl:p-14 flex flex-col overflow-y-auto">
              <div className="max-w-[580px] w-full mx-auto pb-8">
                {/* ── STEP 1 – BUSINESS PROFILE ── */}
                {activeStep === 1 && (
                  <StepShell
                    title="Business Profile"
                    subtitle="The essentials we need to set up your review automation."
                  >
                    <SectionLabel
                      icon={<Building2 size={13} />}
                      label="Business Info"
                      badge="Required"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <InputField
                        label="Business Name"
                        value={form.businessName}
                        onChange={(v) => set("businessName", v)}
                        placeholder="Name customers know"
                        required
                      />
                      <InputField
                        label="Owner Name"
                        leftIcon={<User size={13} />}
                        value={form.ownerName}
                        onChange={(v) => set("ownerName", v)}
                        placeholder="Full name"
                      />
                      <SelectField
                        label="Main Category"
                        value={form.category}
                        onChange={(v) => set("category", v)}
                        options={categoryOptions}
                      />
                      <SelectField
                        label="Sub Category"
                        value={form.industry}
                        onChange={(v) => set("industry", v)}
                        options={subcategoryOptions[form.category] || []}
                      />
                      <SelectField
                        label="Business Type"
                        value={form.businessType}
                        onChange={(v) => set("businessType", v)}
                        options={[
                          "Product Based",
                          "Service Based",
                          "Product & Service Based",
                        ]}
                        className="sm:col-span-2"
                      />
                    </div>
                    <TextAreaField
                      label="Description"
                      value={form.description}
                      onChange={(v) => set("description", v)}
                      placeholder="What your business does, in a few words…"
                    />

                    <SectionLabel
                      icon={<Sparkles size={13} />}
                      label="Brand Identity"
                      badge="On your NFC stand"
                    />
                    <ImageUpload
                      label="Brand Logo"
                      value={form.logoUrl}
                      onChange={(v) => set("logoUrl", v)}
                    />

                    <SectionLabel
                      icon={<Globe size={13} />}
                      label="Social Presence"
                      desc="Routes customers to your social pages."
                    />
                    <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-100 space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                        <InputField
                          label="Instagram"
                          leftIcon={<Instagram size={13} />}
                          value={form.instagramUrl}
                          onChange={(v) => set("instagramUrl", v)}
                          placeholder="instagram.com/handle"
                        />
                        <InputField
                          label="Facebook"
                          leftIcon={<Facebook size={13} />}
                          value={form.facebookUrl}
                          onChange={(v) => set("facebookUrl", v)}
                          placeholder="facebook.com/page"
                        />
                      </div>
                      <InputField
                        label="Website"
                        leftIcon={<Globe size={13} />}
                        value={form.websiteUrl}
                        onChange={(v) => set("websiteUrl", v)}
                        placeholder="www.yourbusiness.com"
                      />
                    </div>

                    <SectionLabel
                      icon={<Phone size={13} />}
                      label="Primary Contact"
                      badge="Required"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <InputField
                        label="WhatsApp Number"
                        leftIcon={<MessageSquare size={13} />}
                        value={form.whatsappNumber}
                        onChange={(v) => set("whatsappNumber", v)}
                        placeholder="+91 9119422727"
                        required
                      />
                      <InputField
                        label="Business Phone"
                        leftIcon={<Phone size={13} />}
                        value={form.businessPhone}
                        onChange={(v) => set("businessPhone", v)}
                        placeholder="+91 XXXXXXXXXX"
                      />
                      <InputField
                        label="Email Address"
                        leftIcon={<Mail size={13} />}
                        type="email"
                        value={form.emailAddress}
                        onChange={(v) => set("emailAddress", v)}
                        placeholder="hello@yourbusiness.com"
                        className="sm:col-span-2"
                      />
                    </div>
                  </StepShell>
                )}

                {/* ── STEP 2 – BUSINESS LOCATION ── */}
                {activeStep === 2 && (
                  <StepShell
                    title="Business Location"
                    subtitle="Used for hardware delivery and your stand's branding."
                  >
                    <SectionLabel
                      icon={<MapPin size={13} />}
                      label="Business Address"
                      badge="Required"
                    />
                    <TextAreaField
                      label="Full Address"
                      value={form.shippingAddress}
                      onChange={(v) => set("shippingAddress", v)}
                      placeholder="Building, street, area…"
                      required
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                      <InputField
                        label="City"
                        value={form.city}
                        onChange={(v) => set("city", v)}
                        placeholder="Mumbai"
                        required
                      />
                      <InputField
                        label="State"
                        value={form.state}
                        onChange={(v) => set("state", v)}
                        placeholder="Maharashtra"
                        required
                      />
                      <InputField
                        label="Pincode"
                        leftIcon={<MapPin size={13} />}
                        value={form.shippingPincode}
                        onChange={(v) => set("shippingPincode", v)}
                        placeholder="400001"
                        required
                      />
                    </div>
                    <InputField
                      label="Google Maps Link"
                      leftIcon={<MapPin size={13} />}
                      value={form.googleMapsUrl}
                      onChange={(v) => set("googleMapsUrl", v)}
                      placeholder="https://maps.google.com/..."
                    />
                    {hasGoogle && (
                      <InputField
                        label="Google Review Link"
                        leftIcon={<Star size={13} />}
                        value={form.googleReviewUrl}
                        onChange={(v) => set("googleReviewUrl", v)}
                        placeholder="https://g.page/r/..."
                        required
                      />
                    )}
                    {/* --- NEW: AUTO-REVIEW KEYWORDS SECTION --- */}
                    <SectionLabel
                      icon={<Sparkles size={13} />}
                      label="Auto-Review Keywords"
                      desc="Add 3 keywords. Customers can click these to auto-write their reviews."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                      <InputField
                        label="Keyword 1"
                        value={form.keyword1}
                        onChange={(v) => set("keyword1", v)}
                        placeholder="e.g. Best Service"
                      />
                      <InputField
                        label="Keyword 2"
                        value={form.keyword2}
                        onChange={(v) => set("keyword2", v)}
                        placeholder="e.g. Top Quality"
                      />
                      <InputField
                        label="Keyword 3"
                        value={form.keyword3}
                        onChange={(v) => set("keyword3", v)}
                        placeholder="e.g. Fast Delivery"
                      />
                    </div>

                    {/* Smart Keyword Suggestions */}
                    <div className="mt-4 p-4 bg-slate-50/80 rounded-xl border border-slate-100 mb-2">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                        Smart Suggestions (Based on Profile)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {getSuggestedKeywords().map((kw, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleKeywordSelect(kw)}
                            className="px-3 py-1.5 bg-white border border-blue-100 text-[#3956BC] rounded-lg text-[11px] sm:text-[12px] font-semibold hover:bg-[#3956BC] hover:text-white hover:border-[#3956BC] hover:shadow-md transition-all duration-200 cursor-pointer"
                          >
                            + {kw}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* --- END OF NEW SECTION --- */}

                    <SectionLabel
                      icon={<Sparkles size={13} />}
                      label="Brand Setup"
                      desc="The look of your physical & digital touchpoints."
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-semibold text-slate-600">
                          Brand Color
                        </label>
                        <div className="flex items-center gap-3 h-11 px-4 bg-slate-50 rounded-xl border border-transparent focus-within:border-[#3956BC] transition-all">
                          <input
                            type="color"
                            value={form.brandColor}
                            onChange={(e) => set("brandColor", e.target.value)}
                            className="w-7 h-7 rounded-md cursor-pointer border-none bg-transparent shrink-0"
                          />
                          <span className="text-[12px] font-medium text-slate-600 uppercase tracking-wide truncate">
                            {form.brandColor}
                          </span>
                        </div>
                      </div>
                      <InputField
                        label="Stand Tagline"
                        value={form.standTagline}
                        onChange={(v) => set("standTagline", v)}
                        placeholder="Scan to Review"
                      />
                    </div>

                    {/* Smart Preview Card */}
                    <div className="mt-5 sm:mt-6 p-4 sm:p-5 border border-slate-200 rounded-2xl shadow-sm shadow-slate-100 bg-white overflow-hidden relative">
                      <div
                        className="absolute top-0 left-0 w-full h-1.5"
                        style={{ backgroundColor: form.brandColor }}
                      ></div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {form.logoUrl ? (
                            <img
                              src={form.logoUrl}
                              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover border border-slate-100 shrink-0"
                              alt="Logo"
                            />
                          ) : (
                            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                              <ImageIcon size={20} className="text-slate-400" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-0.5 text-amber-400 mb-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} size={11} fill="currentColor" />
                              ))}
                            </div>
                            <p className="text-[13px] sm:text-[14px] font-bold text-slate-900 truncate">
                              {form.businessName || "BrandSync Demo"}
                            </p>
                            <p className="text-[11px] font-medium text-slate-500 truncate">
                              {form.standTagline || "Scan to Review"}
                            </p>
                          </div>
                        </div>
                        <div
                          className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${form.brandColor}15`,
                            color: form.brandColor,
                          }}
                        >
                          <QrCode size={18} />
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col xs:flex-row gap-2">
                        <div className="flex-1 bg-slate-50 text-slate-600 text-[11px] font-bold py-2 rounded-lg flex justify-center items-center gap-1.5 border border-slate-100">
                          <Globe size={13} /> Google Rating
                        </div>
                        <div className="flex-1 bg-emerald-50 text-emerald-600 text-[11px] font-bold py-2 rounded-lg flex justify-center items-center gap-1.5 border border-emerald-100">
                          <MessageSquare size={13} /> WhatsApp
                        </div>
                      </div>
                    </div>
                  </StepShell>
                )}

                {/* ── STEP 3 – REVIEW AUTOMATION ── */}
                {activeStep === 3 && (
                  <StepShell
                    title="AI Automation"
                    subtitle="Hours, language, and how your reputation gets protected."
                  >
                    <SectionLabel
                      icon={<Clock size={13} />}
                      label="Business Hours"
                      desc="AI never messages customers while you're closed."
                    />
                    <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-100">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                        <InputField
                          label="Opening Time"
                          type="time"
                          value={form.openTime}
                          onChange={(v) => set("openTime", v)}
                        />
                        <InputField
                          label="Closing Time"
                          type="time"
                          value={form.closeTime}
                          onChange={(v) => set("closeTime", v)}
                        />
                      </div>
                    </div>

                    <SectionLabel
                      icon={<Sparkles size={13} />}
                      label="AI Preferences"
                      badge="Editable later"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      <SelectField
                        label="AI Language"
                        value={form.aiLanguage}
                        onChange={(v) => set("aiLanguage", v)}
                        options={["English"]}
                      />
                      <SelectField
                        label="Reminder Interval"
                        value={String(form.revisitDays)}
                        onChange={(v) => set("revisitDays", Number(v))}
                        options={["7", "14", "21", "30", "45", "60"]}
                        suffix=" days"
                      />
                    </div>

                    {/* AI Summary Card */}
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <SummaryBox label="Language" value={form.aiLanguage} />
                      <SummaryBox
                        label="Revisit"
                        value={`${form.revisitDays}d`}
                      />
                      <SummaryBox
                        label="Reminders"
                        value={form.enableSmartReminders ? "On" : "Off"}
                        active={form.enableSmartReminders}
                      />
                      <SummaryBox
                        label="Shield"
                        value={!!form.ownerPrivateWhatsapp ? "On" : "Off"}
                        active={!!form.ownerPrivateWhatsapp}
                      />
                    </div>

                    <SectionLabel
                      icon={<Shield size={13} />}
                      label="Reputation Protection"
                      desc="Low ratings alert this WhatsApp number before going public."
                    />
                    <div className="p-4 sm:p-5 bg-rose-50/70 rounded-xl border border-rose-100">
                      <InputField
                        label="Private Alert WhatsApp"
                        leftIcon={<MessageSquare size={13} />}
                        value={form.ownerPrivateWhatsapp}
                        onChange={(v) => set("ownerPrivateWhatsapp", v)}
                        placeholder="+91 owner number"
                      />
                    </div>

                    <div className="space-y-2.5 sm:space-y-3 mt-4">
                      <ToggleRow
                        label="Smart Reminders"
                        desc="Nudges for customers who haven't reviewed yet"
                        value={form.enableSmartReminders}
                        onChange={(v) => set("enableSmartReminders", v)}
                      />
                      <ToggleRow
                        label="Festival Greetings"
                        desc="Seasonal messages to re-engage past customers"
                        value={form.enableFestivalGreetings}
                        onChange={(v) => set("enableFestivalGreetings", v)}
                      />
                      <ToggleRow
                        label="Dry Spell Protection"
                        desc="Auto-activates when review activity drops"
                        value={form.enableDrySpellProtection}
                        onChange={(v) => set("enableDrySpellProtection", v)}
                      />
                      <ToggleRow
                        label="AI Personalization"
                        desc="Uses the customer's name for better response rates"
                        value={form.usePersonalization}
                        onChange={(v) => set("usePersonalization", v)}
                      />
                    </div>
                  </StepShell>
                )}

                {/* ── STEP 4 – HARDWARE & SETUP SUMMARY ── */}
                {activeStep === 4 && (
                  <StepShell
                    title="Setup Summary"
                    subtitle="Confirm your hardware and finish setup."
                  >
                    <SectionLabel
                      icon={<SmartphoneNfc size={13} />}
                      label="Included Hardware"
                      desc="Production starts right after onboarding."
                    />
                    <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#3956BC] shrink-0"
                        />
                        <span className="text-[13px] sm:text-[14px] font-semibold text-slate-800">
                          NFC Counter Stand
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          size={18}
                          className="text-[#3956BC] shrink-0"
                        />
                        <span className="text-[13px] sm:text-[14px] font-semibold text-slate-800">
                          QR Counter Stand
                        </span>
                      </div>
                    </div>

                    <SectionLabel
                      icon={<Truck size={13} />}
                      label="Delivery Address"
                    />
                    <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-100 space-y-1">
                      {form.shippingAddress ? (
                        <>
                          <p className="text-[13px] font-medium text-slate-700">
                            {form.shippingAddress}
                          </p>
                          {(form.city || form.state) && (
                            <p className="text-[12px] text-slate-500">
                              {[form.city, form.state]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          )}
                          {form.shippingPincode && (
                            <p className="text-[12px] text-slate-500">
                              Pincode: {form.shippingPincode}
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="text-[13px] text-slate-400 italic">
                          No address yet — add it in Location.
                        </p>
                      )}
                    </div>

                    {/* Final Deployment Summary */}
                    <SectionLabel
                      icon={<Star size={13} />}
                      label="Deployment Summary"
                    />
                    <div className="p-4 sm:p-5 border border-[#3956BC]/15 bg-gradient-to-br from-blue-50/60 to-indigo-50/30 rounded-xl shadow-sm">
                      <p className="text-[11px] sm:text-[12px] font-bold text-[#3956BC] uppercase tracking-wider mb-1">
                        Your Business
                      </p>
                      <p className="text-[12px] sm:text-[13px] text-slate-500 mb-4 truncate">
                        {form.category}
                      </p>

                      <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-5">
                        <div className="flex items-center gap-2">
                          <Check
                            size={14}
                            className="text-[#3956BC] shrink-0"
                          />
                          <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
                            Review Hub
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check
                            size={14}
                            className="text-[#3956BC] shrink-0"
                          />
                          <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
                            AI Automation
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check
                            size={14}
                            className="text-[#3956BC] shrink-0"
                          />
                          <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
                            Dashboard
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check
                            size={14}
                            className="text-[#3956BC] shrink-0"
                          />
                          <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
                            NFC Hardware
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check
                            size={14}
                            className="text-[#3956BC] shrink-0"
                          />
                          <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
                            QR Stand
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-blue-100 flex items-center justify-between">
                        <p className="text-[11px] sm:text-[12px] font-semibold text-slate-600">
                          Est. Activation
                        </p>
                        <p className="text-[11px] sm:text-[12px] font-bold text-[#3956BC] bg-white px-2 py-1 rounded-md shadow-sm">
                          30 Seconds
                        </p>
                      </div>
                    </div>
                  </StepShell>
                )}
              </div>
            </div>

            {/* ── FOOTER NAV ── */}
            <div className="flex flex-col">
              <div className="p-4 sm:p-6 md:px-10 lg:px-14 border-t border-slate-100 bg-gradient-to-b from-slate-50/60 to-slate-50/20">
                <div className="max-w-[580px] mx-auto flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={activeStep === 1}
                    className="group flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13px] font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all cursor-pointer"
                  >
                    <ArrowLeft
                      size={15}
                      className="transition-transform group-hover:-translate-x-0.5"
                    />{" "}
                    Back
                  </button>

                  <div className="flex items-center gap-3">
                    {activeStep < 4 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="group flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#3956BC] to-[#4A67D6] text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl text-[12px] sm:text-[13px] font-bold hover:shadow-[0_10px_30px_-8px_rgba(57,86,188,0.6)] hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-blue-200/60 cursor-pointer"
                      >
                        Continue{" "}
                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFinalSubmit}
                        disabled={loading}
                        className="group flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-slate-900 to-[#1A2456] text-white px-5 sm:px-9 py-2.5 sm:py-3 rounded-xl text-[12px] sm:text-[13px] font-bold hover:shadow-[0_10px_30px_-8px_rgba(15,23,42,0.5)] hover:-translate-y-0.5 transition-all duration-200 shadow-xl cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="animate-spin" size={16} />{" "}
                            Setting up…
                          </>
                        ) : (
                          <>
                            <Zap
                              size={15}
                              fill="currentColor"
                              className="text-amber-300"
                            />{" "}
                            Finish Setup
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Tiny Security Footer */}
              <div className="bg-slate-50/40 pb-3.5 sm:pb-4 flex justify-center items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-400 text-center px-4">
                <Lock size={12} className="text-slate-400 shrink-0" /> Encrypted
                & stored securely.
              </div>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

// ─── REUSABLE COMPONENTS ───

function SectionLabel({ icon, label, badge, desc }) {
  return (
    <div className="mt-7 sm:mt-8 mb-3.5 sm:mb-4">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[#3956BC]">{icon}</span>
        <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          {label}
        </p>
        {badge && (
          <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded ml-0.5">
            {badge}
          </span>
        )}
      </div>
      {desc && (
        <p className="text-[11px] sm:text-[12px] text-slate-500 mt-1.5 ml-5 sm:ml-6 leading-relaxed">
          {desc}
        </p>
      )}
    </div>
  );
}

function SummaryBox({ label, value, active }) {
  return (
    <div className="p-2.5 sm:p-3 bg-white border border-slate-200 rounded-xl shadow-sm text-center">
      <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 truncate">
        {label}
      </p>
      <p
        className={`text-[11px] sm:text-[12px] font-bold truncate ${active === true ? "text-emerald-600" : active === false ? "text-slate-400" : "text-slate-700"}`}
      >
        {value}
      </p>
    </div>
  );
}

function StepShell({ title, subtitle, children }) {
  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-300">
      <StepHeader title={title} subtitle={subtitle} />
      <div className="mt-2">{children}</div>
    </div>
  );
}

function StepHeader({ title, subtitle }) {
  return (
    <div className="mb-2">
      <p className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
        Configuration
      </p>
      <h3 className="text-[20px] sm:text-[26px] font-bold text-slate-900 leading-tight mt-1">
        {title}
      </h3>
      <div className="w-10 h-1.5 bg-gradient-to-r from-[#3956BC] to-[#5571E3] rounded-full mt-3 mb-3" />
      {subtitle && (
        <p className="text-[12px] sm:text-[12.5px] text-slate-500 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function StepIndicator({ num, title, subtitle, active, done }) {
  return (
    <div className="flex lg:flex-row flex-col items-center lg:items-center gap-1.5 lg:gap-3 relative z-10">
      <div
        className={`w-8 h-8 lg:w-9 lg:h-9 rounded-xl flex items-center justify-center text-[12px] lg:text-[13px] font-bold transition-all duration-300 border-2 shrink-0 ${
          active
            ? "bg-white border-amber-300 text-[#1A2456] shadow-[0_0_0_4px_rgba(252,211,77,0.15)] scale-[1.04]"
            : done
              ? "bg-amber-300 border-amber-300 text-[#1A2456]"
              : "bg-white/5 border-white/15 text-white/30"
        }`}
      >
        {done ? <Check size={14} strokeWidth={3} /> : num}
      </div>
      <div className="min-w-0 text-center lg:text-left">
        <p
          className={`text-[10px] lg:text-[13px] font-bold truncate transition-colors ${active ? "text-white" : "text-white/30"}`}
        >
          {title}
        </p>
        <p className="text-[10px] text-white/30 truncate hidden lg:block">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function FeatureBrief({ icon, title, desc }) {
  return (
    <div className="p-3.5 bg-white/[0.05] backdrop-blur rounded-xl border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.14] transition-colors">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="w-6 h-6 rounded-md bg-amber-300/15 text-amber-300 flex items-center justify-center shrink-0">
          {icon}
        </span>
        <span className="text-[12.5px] font-bold text-white">{title}</span>
      </div>
      <p className="text-[11px] text-blue-100/60 leading-relaxed">{desc}</p>
    </div>
  );
}

// /** Text / email / time / url input */
export function InputField({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required = false,
  leftIcon,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            {leftIcon}
          </span>
        )}
        <input
          type={type}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`h-11 w-full bg-slate-50 rounded-xl outline-none font-medium text-[13px] text-slate-900 border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all placeholder:text-slate-400 ${leftIcon ? "pl-9" : "pl-4"} pr-4`}
        />
      </div>
    </div>
  );
}

/** Textarea field */
function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
          {label}
        </label>
      )}
      <textarea
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-4 bg-slate-50 rounded-xl outline-none text-[13px] text-slate-900 min-h-[88px] border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all resize-none placeholder:text-slate-400"
      />
    </div>
  );
}

/** Select dropdown */
export function SelectField({
  label,
  value,
  onChange,
  options,
  suffix = "",
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full px-4 pr-8 bg-slate-50 rounded-xl outline-none font-medium text-[13px] text-slate-900 border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all appearance-none cursor-pointer"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
              {suffix}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
      </div>
    </div>
  );
}

/** Logo / image upload */
export function ImageUpload({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
      toast.error("Format must be PNG or JPG");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
          {label}
        </label>
      )}
      <label className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 hover:border-[#3956BC] hover:bg-blue-50/30 transition-all cursor-pointer group">
        {value ? (
          <img
            src={value}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg object-cover border border-slate-200 shadow-sm shrink-0"
            alt="Logo preview"
          />
        ) : (
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-[#3956BC]/10 flex items-center justify-center shrink-0">
            <ImageIcon size={20} className="text-[#3956BC]" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-[12.5px] sm:text-[13px] font-bold text-slate-700 group-hover:text-[#3956BC] transition-colors truncate">
            {value ? "Change logo" : "Upload brand logo"}
          </p>
          <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 truncate">
            For NFC stand · PNG or JPG
          </p>
        </div>
        <input
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleFile}
          className="hidden"
        />
      </label>
    </div>
  );
}

/** Boolean toggle row */
function ToggleRow({ label, desc, value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className="w-full flex items-center justify-between p-3.5 sm:p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#3956BC]/30 hover:bg-blue-50/20 transition-all cursor-pointer"
    >
      <div className="text-left flex-1 min-w-0 pr-4">
        <p className="text-[12.5px] sm:text-[13px] font-semibold text-slate-700">
          {label}
        </p>
        <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 leading-snug">
          {desc}
        </p>
      </div>
      <div
        className={`w-10 h-[22px] sm:w-11 sm:h-6 rounded-full transition-all relative shrink-0 ${
          value ? "bg-[#3956BC]" : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-[3px] sm:top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${
            value ? "left-[22px] sm:left-6" : "left-1"
          }`}
        />
      </div>
    </button>
  );
}

/** Hardware spec card for step 4 */
function HardwareCard({ icon, label, value, detail }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
      <div className="w-10 h-10 bg-[#3956BC]/10 rounded-lg flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-[13px] font-bold text-slate-800">{value}</p>
        {detail && (
          <p className="text-[11px] text-slate-400 mt-0.5">{detail}</p>
        )}
      </div>
    </div>
  );
}
