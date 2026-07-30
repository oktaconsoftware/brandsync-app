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


// //Aditya Salokhe
// // This Code is Commented By Aditya Salokhe
// "use client";

// import { useState, useEffect } from "react";
// import { useRouter, useSearchParams } from "next/navigation"; // <-- NEW IMPORT
// import {
//   Loader2,
//   Zap,
//   Check,
//   ArrowRight,
//   ArrowLeft,
//   Cpu,
//   QrCode,
//   SmartphoneNfc,
//   BarChart3,
//   ShieldAlert,
//   FileText,
//   Settings2,
//   Instagram,
//   Facebook,
//   Globe,
//   Clock,
//   ImageIcon,
//   ChevronDown,
//   Shield,
//   MessageSquare,
//   Sparkles,
//   MapPin,
//   Building2,
//   User,
//   Phone,
//   Mail,
//   Briefcase,
//   AlignLeft,
//   Star,
//   Truck,
//   CheckCircle2,
//   Lock,
// } from "lucide-react";
// import toast from "react-hot-toast";

// // ─── STEP CONFIG
// const STEPS = [
//   { num: 1, title: "Profile", subtitle: "Brand & contact" },
//   { num: 2, title: "Location", subtitle: "Address & look" },
//   { num: 3, title: "AI Setup", subtitle: "Hours & alerts" },
//   { num: 4, title: "Hardware", subtitle: "Review & ship" },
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
//   Automotive: [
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
//   Education: [
//     "Adult & Continuing Education",
//     "Early Childhood Education",
//     "Educational Resources",
//     "Other Educational",
//   ],
//   Entertainment: [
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
//   Miscellaneous: [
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
//     {
//       icon: <Globe size={14} />,
//       title: "Social Sync",
//       desc: "AI invites reviewers to follow your Instagram & Facebook after every visit.",
//     },
//     {
//       icon: <BarChart3 size={14} />,
//       title: "CID Mapping",
//       desc: "Maps to a unique Google Maps CID for precise automation targeting.",
//     },
//   ],
//   2: [
//     {
//       icon: <MapPin size={14} />,
//       title: "Geo-Precision",
//       desc: "Pincode routes hardware to your exact location, no delays.",
//     },
//     {
//       icon: <Sparkles size={14} />,
//       title: "Brand Identity",
//       desc: "Your logo & color get printed onto your NFC stand in-house.",
//     },
//   ],
//   3: [
//     {
//       icon: <Clock size={14} />,
//       title: "Smart Messaging",
//       desc: "Messages queue and fire only within your active hours.",
//     },
//     {
//       icon: <ShieldAlert size={14} />,
//       title: "Reputation Shield",
//       desc: "1–2 star ratings alert you on WhatsApp before going public.",
//     },
//   ],
//   4: [
//     {
//       icon: <SmartphoneNfc size={14} />,
//       title: "NFC Stand",
//       desc: "One NTAG215 card, tap-to-review ready out of the box.",
//     },
//     {
//       icon: <QrCode size={14} />,
//       title: "QR Stand",
//       desc: "4×6 durable PVC stand with built-in auto-routing.",
//     },
//   ],
// };

// // ─── MAIN COMPONENT
// export function BasicForm({ plan, hasGoogle, initialGoogleLink = "" }) {
//   const router = useRouter(); // <-- NEW
//   const searchParams = useSearchParams(); // <-- NEW
//   const [loading, setLoading] = useState(false);

//   // <-- NEW: Check the URL for the current step, default to 1
//   const initialStep = parseInt(searchParams.get("step")) || 1;
//   const [activeStep, setActiveStep] = useState(initialStep);

//   const [lastSaved, setLastSaved] = useState("Just now");

//   const [form, setForm] = useState({
//     businessName: "",
//     ownerName: "",
//     category: "Automotive",
//     industry: "Auto Accessories",
//     businessType: "Service Based",
//     description: "",
//     logoUrl: "",
//     instagramUrl: "",
//     facebookUrl: "",
//     websiteUrl: "",
//     whatsappNumber: "",
//     businessPhone: "",
//     emailAddress: "",
//     shippingAddress: "",
//     city: "",
//     state: "",
//     shippingPincode: "",
//     googleMapsUrl: "",
//     googleReviewUrl: initialGoogleLink,
//     keyword1: "",
//     keyword2: "",
//     keyword3: "",
//     brandColor: "#3956BC",
//     standTagline: "Scan to Review",
//     openTime: "10:00",
//     closeTime: "21:00",
//     aiLanguage: "English",
//     revisitDays: 30,
//     ownerPrivateWhatsapp: "",
//     enableSmartReminders: true,
//     enableFestivalGreetings: true,
//     enableDrySpellProtection: true,
//     cooldownPeriod: 30,
//     usePersonalization: true,
//     isGoogleRegistered: hasGoogle,
//   });

//   const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
//   // --- Auto-Keyword Logic ---
//   const getSuggestedKeywords = () => {
//     const baseIndustry = form.industry || form.category || "Service";
//     const baseName = form.businessName || "Business";
//     return [
//       `Best ${baseIndustry}`,
//       `Top Quality`,
//       `Great Experience`,
//       `Highly Recommended`,
//       `${baseName} Review`,
//     ];
//   };
//   const handleKeywordSelect = (kw) => {
//     if (!form.keyword1) set("keyword1", kw);
//     else if (!form.keyword2) set("keyword2", kw);
//     else if (!form.keyword3) set("keyword3", kw);
//     else toast.error("All 3 keywords are full! Clear one to add more.");
//   };

//   // --------------------------
//   // Auto-save simulation
//   useEffect(() => {
//     setLastSaved("Saving...");
//     const timeout = setTimeout(() => setLastSaved("Saved just now"), 800);
//     return () => clearTimeout(timeout);
//   }, [form]);

//   // --- NEW: URL Syncing Logic ---
//   // This pushes the new step to the URL without reloading the page
//   const updateStepInUrl = (newStep) => {
//     const params = new URLSearchParams(searchParams.toString());
//     params.set("step", newStep);
//     router.push(`?${params.toString()}`, { scroll: false });
//   };

//   const nextStep = () => updateStepInUrl(Math.min(activeStep + 1, 4));
//   const prevStep = () => updateStepInUrl(Math.max(activeStep - 1, 1));

//   // This listens for when the user clicks the Browser Back/Forward arrows
//   useEffect(() => {
//     const stepFromUrl = parseInt(searchParams.get("step")) || 1;
//     if (stepFromUrl !== activeStep) {
//       setActiveStep(stepFromUrl);
//     }
//   }, [searchParams]);
//   const progressPercent = Math.round(((activeStep - 1) / 3) * 100);

//   // Explicitly handled submission function to prevent accidental triggers
//   const handleFinalSubmit = async () => {
//     setLoading(true);
//     try {
//       // Combine 3 separate keywords into a single comma-separated string for the database
//       const autoKeywords = [form.keyword1, form.keyword2, form.keyword3]
//         .map((kw) => (kw ? kw.trim() : ""))
//         .filter(Boolean)
//         .join(", ");

//       // Exclude individual keyword fields to keep the API payload clean
//       const { keyword1, keyword2, keyword3, ...restOfForm } = form;

//       const res = await fetch("/api/onboarding/complete", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...restOfForm,
//           plan,
//           hasGoogle,
//           autoKeywords,
//         }),
//       });

//       if (res.ok) {
//         toast.success("Setup complete! Redirecting to plans...");
//         // 🚀 CHANGED THIS LINE: Send them to pricing to lock them in!
//         window.location.href = "/pricing";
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
//       <div
//         className="max-w-7xl mx-auto min-h-[640px] sm:min-h-[740px]  flex flex-col lg:flex-row overflow-hidden ring-1 ring-black/[0.03]"
//         style={{ fontFamily: "'Poppins', sans-serif" }}
//       >
//         {/* ── LEFT SIDEBAR ── */}
//         <aside className="lg:w-[300px] xl:w-[340px] bg-[#3956BC] border-b lg:border-b-0 lg:border-r border-slate-200 p-5 sm:p-6 lg:p-8 flex flex-col justify-between shrink-0 relative overflow-hidden">
//           {/* ambient glow */}
//           <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64  bg-[#5571E3]/25 blur-[90px]" />
//           <div className="pointer-events-none absolute bottom-0 left-0 w-48 h-48  bg-amber-400/10 blur-[80px]" />
//           <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:18px_18px]" />

//           <div className="space-y-5 lg:space-y-7 relative">
//             <div className="flex items-center justify-between pb-5 lg:pb-6 border-b border-white/[0.08]">
//               <div className="flex items-center gap-3">
//                 <div className="min-w-0">
//                   <img
//                     src="blackbglog.png"
//                     alt="logobrandsync"
//                     className="w-60 h-20"
//                   />
//                   <p className="text-[10px] sm:text-[11px] font-semibold text-amber-300 mt-1 truncate">
//                     {plan === "pro" ? "₹799 Pro Setup" : "₹399 Smart Setup"}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <nav className="grid grid-cols-4 gap-1.5 lg:grid-cols-1 lg:gap-3.5 relative">
//               <div className="hidden lg:block absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-white/15 via-white/10 to-transparent -z-0" />
//               {STEPS.map((s) => (
//                 <StepIndicator
//                   key={s.num}
//                   num={s.num}
//                   title={s.title}
//                   subtitle={s.subtitle}
//                   active={activeStep === s.num}
//                   done={activeStep > s.num}
//                 />
//               ))}
//             </nav>

//             <div className="hidden lg:block space-y-2.5 pt-1 animate-in fade-in duration-500">
//               <p className="text-[10px] font-bold text-blue-200/50 uppercase tracking-[0.15em]">
//                 Module Specs
//               </p>
//               {STEP_FEATURES[activeStep].map((f) => (
//                 <FeatureBrief
//                   key={f.title}
//                   icon={f.icon}
//                   title={f.title}
//                   desc={f.desc}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Premium Side Summary */}
//           <div className="hidden lg:block pt-5 mt-5 border-t border-white/10 space-y-3.5 relative">
//             <div className="space-y-1.5">
//               <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
//                 <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />{" "}
//                 {hasGoogle ? "Google connected" : "Google pending"}
//               </div>
//               <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
//                 <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />{" "}
//                 Hardware included
//               </div>
//               <div className="flex items-center gap-2 text-[12px] font-medium text-blue-100/80">
//                 <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />{" "}
//                 AI ready
//               </div>
//             </div>

//             <div className="flex items-center justify-between p-3.5 bg-white/[0.06] backdrop-blur border border-white/10 rounded-xl">
//               <div>
//                 <p className="text-[9px] font-bold text-blue-200/50 uppercase tracking-wider">
//                   Plan
//                 </p>
//                 <p className="text-[12px] font-bold text-white">
//                   BrandSync {plan === "pro" ? "Pro" : "Smart"}
//                 </p>
//               </div>
//               <div className="text-right">
//                 <p className="text-[9px] font-bold text-blue-200/50 uppercase tracking-wider">
//                   Setup time
//                 </p>
//                 <p className="text-[12px] font-semibold text-amber-300">
//                   &lt; 2 min
//                 </p>
//               </div>
//             </div>
//           </div>
//         </aside>

//         {/* ── RIGHT CONTENT ── */}
//         <section className="flex-1 flex flex-col  min-w-0 relative">
//           {/* Top Header: Progress & Save Status */}
//           <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100 z-10 overflow-hidden">
//             <div
//               className="h-full bg-gradient-to-r from-[#3956BC] to-[#5571E3] transition-all duration-700 ease-in-out shadow-[0_0_8px_rgba(57,86,188,0.5)]"
//               style={{ width: `${progressPercent}%` }}
//             />
//           </div>
//           <div className="flex items-center justify-between px-3 sm:px-2 py-3.5 sm:py-4 border-b border-slate-100">
//             <div className="flex items-center gap-2">
//               <span className="text-[12px] sm:text-[13px] font-bold text-slate-800">
//                 {progressPercent}% complete
//               </span>
//               <span className="hidden sm:inline text-[11px] text-slate-300">
//                 ·
//               </span>
//               <span className="hidden sm:inline text-[11px] font-medium text-slate-400">
//                 Step {activeStep} of 4
//               </span>
//             </div>
//             <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-400">
//               <span
//                 className={`w-1.5 h-1.5 rounded-full ${lastSaved === "Saving..." ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`}
//               />
//               <span className="hidden xs:inline">{lastSaved}</span>
//             </div>
//           </div>

//           <form
//             onSubmit={(e) => e.preventDefault()}
//             className="flex flex-col h-full"
//           >
//             <div className="flex-1 px-3 md:px-2 py-5 sm:p-8 md:p-10 lg:p-12 xl:p-14 flex flex-col overflow-y-auto">
//               <div className="max-w-[580px] w-full mx-auto pb-8">
//                 {/* ── STEP 1 – BUSINESS PROFILE ── */}
//                 {activeStep === 1 && (
//                   <StepShell
//                     title="Business Profile"
//                     subtitle="The essentials we need to set up your review automation."
//                   >
//                     <SectionLabel
//                       icon={<Building2 size={13} />}
//                       label="Business Info"
//                       badge="Required"
//                     />
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                       <InputField
//                         label="Business Name"
//                         value={form.businessName}
//                         onChange={(v) => set("businessName", v)}
//                         placeholder="Name customers know"
//                         required
//                       />
//                       <InputField
//                         label="Owner Name"
//                         leftIcon={<User size={13} />}
//                         value={form.ownerName}
//                         onChange={(v) => set("ownerName", v)}
//                         placeholder="Full name"
//                       />
//                       <SelectField
//                         label="Main Category"
//                         value={form.category}
//                         onChange={(v) => set("category", v)}
//                         options={categoryOptions}
//                       />
//                       <SelectField
//                         label="Sub Category"
//                         value={form.industry}
//                         onChange={(v) => set("industry", v)}
//                         options={subcategoryOptions[form.category] || []}
//                       />
//                       <SelectField
//                         label="Business Type"
//                         value={form.businessType}
//                         onChange={(v) => set("businessType", v)}
//                         options={[
//                           "Product Based",
//                           "Service Based",
//                           "Product & Service Based",
//                         ]}
//                         className="sm:col-span-2"
//                       />
//                     </div>
//                     <TextAreaField
//                       label="Description"
//                       value={form.description}
//                       onChange={(v) => set("description", v)}
//                       placeholder="What your business does, in a few words…"
//                     />

//                     <SectionLabel
//                       icon={<Sparkles size={13} />}
//                       label="Brand Identity"
//                       badge="On your NFC stand"
//                     />
//                     <ImageUpload
//                       label="Brand Logo"
//                       value={form.logoUrl}
//                       onChange={(v) => set("logoUrl", v)}
//                     />

//                     <SectionLabel
//                       icon={<Globe size={13} />}
//                       label="Social Presence"
//                       desc="Routes customers to your social pages."
//                     />
//                     <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-100 space-y-3.5">
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                         <InputField
//                           label="Instagram"
//                           leftIcon={<Instagram size={13} />}
//                           value={form.instagramUrl}
//                           onChange={(v) => set("instagramUrl", v)}
//                           placeholder="instagram.com/handle"
//                         />
//                         <InputField
//                           label="Facebook"
//                           leftIcon={<Facebook size={13} />}
//                           value={form.facebookUrl}
//                           onChange={(v) => set("facebookUrl", v)}
//                           placeholder="facebook.com/page"
//                         />
//                       </div>
//                       <InputField
//                         label="Website"
//                         leftIcon={<Globe size={13} />}
//                         value={form.websiteUrl}
//                         onChange={(v) => set("websiteUrl", v)}
//                         placeholder="www.yourbusiness.com"
//                       />
//                     </div>

//                     <SectionLabel
//                       icon={<Phone size={13} />}
//                       label="Primary Contact"
//                       badge="Required"
//                     />
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                       <InputField
//                         label="WhatsApp Number"
//                         leftIcon={<MessageSquare size={13} />}
//                         value={form.whatsappNumber}
//                         onChange={(v) => set("whatsappNumber", v)}
//                         placeholder="+91 9119422727"
//                         required
//                       />
//                       <InputField
//                         label="Business Phone"
//                         leftIcon={<Phone size={13} />}
//                         value={form.businessPhone}
//                         onChange={(v) => set("businessPhone", v)}
//                         placeholder="+91 XXXXXXXXXX"
//                       />
//                       <InputField
//                         label="Email Address"
//                         leftIcon={<Mail size={13} />}
//                         type="email"
//                         value={form.emailAddress}
//                         onChange={(v) => set("emailAddress", v)}
//                         placeholder="hello@yourbusiness.com"
//                         className="sm:col-span-2"
//                       />
//                     </div>
//                   </StepShell>
//                 )}

//                 {/* ── STEP 2 – BUSINESS LOCATION ── */}
//                 {activeStep === 2 && (
//                   <StepShell
//                     title="Business Location"
//                     subtitle="Used for hardware delivery and your stand's branding."
//                   >
//                     <SectionLabel
//                       icon={<MapPin size={13} />}
//                       label="Business Address"
//                       badge="Required"
//                     />
//                     <TextAreaField
//                       label="Full Address"
//                       value={form.shippingAddress}
//                       onChange={(v) => set("shippingAddress", v)}
//                       placeholder="Building, street, area…"
//                       required
//                     />
//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
//                       <InputField
//                         label="City"
//                         value={form.city}
//                         onChange={(v) => set("city", v)}
//                         placeholder="Mumbai"
//                         required
//                       />
//                       <InputField
//                         label="State"
//                         value={form.state}
//                         onChange={(v) => set("state", v)}
//                         placeholder="Maharashtra"
//                         required
//                       />
//                       <InputField
//                         label="Pincode"
//                         leftIcon={<MapPin size={13} />}
//                         value={form.shippingPincode}
//                         onChange={(v) => set("shippingPincode", v)}
//                         placeholder="400001"
//                         required
//                       />
//                     </div>
//                     <InputField
//                       label="Google Maps Link"
//                       leftIcon={<MapPin size={13} />}
//                       value={form.googleMapsUrl}
//                       onChange={(v) => set("googleMapsUrl", v)}
//                       placeholder="https://maps.google.com/..."
//                     />
//                     {/* --- NEW: AUTO-REVIEW KEYWORDS SECTION --- */}
//                     <SectionLabel
//                       icon={<Sparkles size={13} />}
//                       label="Auto-Review Keywords"
//                       desc="Add 3 keywords. Customers can click these to auto-write their reviews."
//                     />

//                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
//                       <InputField
//                         label="Keyword 1"
//                         value={form.keyword1}
//                         onChange={(v) => set("keyword1", v)}
//                         placeholder="e.g. Best Service"
//                       />
//                       <InputField
//                         label="Keyword 2"
//                         value={form.keyword2}
//                         onChange={(v) => set("keyword2", v)}
//                         placeholder="e.g. Top Quality"
//                       />
//                       <InputField
//                         label="Keyword 3"
//                         value={form.keyword3}
//                         onChange={(v) => set("keyword3", v)}
//                         placeholder="e.g. Fast Delivery"
//                       />
//                     </div>

//                     {/* Smart Keyword Suggestions */}
//                     <div className="mt-4 p-4 bg-slate-50/80 rounded-xl border border-slate-100 mb-2">
//                       <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
//                         Smart Suggestions (Based on Profile)
//                       </p>
//                       <div className="flex flex-wrap gap-2">
//                         {getSuggestedKeywords().map((kw, idx) => (
//                           <button
//                             key={idx}
//                             type="button"
//                             onClick={() => handleKeywordSelect(kw)}
//                             className="px-3 py-1.5 bg-white border border-blue-100 text-[#3956BC] rounded-lg text-[11px] sm:text-[12px] font-semibold hover:bg-[#3956BC] hover:text-white hover:border-[#3956BC] hover:shadow-md transition-all duration-200 cursor-pointer"
//                           >
//                             + {kw}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                     {/* --- END OF NEW SECTION --- */}

//                     <SectionLabel
//                       icon={<Sparkles size={13} />}
//                       label="Brand Setup"
//                       desc="The look of your physical & digital touchpoints."
//                     />
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                       <div className="flex flex-col gap-1.5">
//                         <label className="text-[13px] font-semibold text-slate-600">
//                           Brand Color
//                         </label>
//                         <div className="flex items-center gap-3 h-11 px-4 bg-slate-50 rounded-xl border border-transparent focus-within:border-[#3956BC] transition-all">
//                           <input
//                             type="color"
//                             value={form.brandColor}
//                             onChange={(e) => set("brandColor", e.target.value)}
//                             className="w-7 h-7 rounded-md cursor-pointer border-none bg-transparent shrink-0"
//                           />
//                           <span className="text-[12px] font-medium text-slate-600 uppercase tracking-wide truncate">
//                             {form.brandColor}
//                           </span>
//                         </div>
//                       </div>
//                       <InputField
//                         label="Stand Tagline"
//                         value={form.standTagline}
//                         onChange={(v) => set("standTagline", v)}
//                         placeholder="Scan to Review"
//                       />
//                     </div>

//                     {/* Smart Preview Card */}
//                     <div className="mt-5 sm:mt-6 p-4 sm:p-5 border border-slate-200 rounded-2xl shadow-sm shadow-slate-100 bg-white overflow-hidden relative">
//                       <div
//                         className="absolute top-0 left-0 w-full h-1.5"
//                         style={{ backgroundColor: form.brandColor }}
//                       ></div>
//                       <div className="flex items-start justify-between gap-3">
//                         <div className="flex items-center gap-3 min-w-0">
//                           {form.logoUrl ? (
//                             <img
//                               src={form.logoUrl}
//                               className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover border border-slate-100 shrink-0"
//                               alt="Logo"
//                             />
//                           ) : (
//                             <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
//                               <ImageIcon size={20} className="text-slate-400" />
//                             </div>
//                           )}
//                           <div className="min-w-0">
//                             <div className="flex items-center gap-0.5 text-amber-400 mb-0.5">
//                               {Array.from({ length: 5 }).map((_, i) => (
//                                 <Star key={i} size={11} fill="currentColor" />
//                               ))}
//                             </div>
//                             <p className="text-[13px] sm:text-[14px] font-bold text-slate-900 truncate">
//                               {form.businessName || "BrandSync Demo"}
//                             </p>
//                             <p className="text-[11px] font-medium text-slate-500 truncate">
//                               {form.standTagline || "Scan to Review"}
//                             </p>
//                           </div>
//                         </div>
//                         <div
//                           className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0"
//                           style={{
//                             backgroundColor: `${form.brandColor}15`,
//                             color: form.brandColor,
//                           }}
//                         >
//                           <QrCode size={18} />
//                         </div>
//                       </div>
//                       <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col xs:flex-row gap-2">
//                         <div className="flex-1 bg-slate-50 text-slate-600 text-[11px] font-bold py-2 rounded-lg flex justify-center items-center gap-1.5 border border-slate-100">
//                           <Globe size={13} /> Google Rating
//                         </div>
//                         <div className="flex-1 bg-emerald-50 text-emerald-600 text-[11px] font-bold py-2 rounded-lg flex justify-center items-center gap-1.5 border border-emerald-100">
//                           <MessageSquare size={13} /> WhatsApp
//                         </div>
//                       </div>
//                     </div>
//                   </StepShell>
//                 )}

//                 {/* ── STEP 3 – REVIEW AUTOMATION ── */}
//                 {activeStep === 3 && (
//                   <StepShell
//                     title="AI Automation"
//                     subtitle="Hours, language, and how your reputation gets protected."
//                   >
//                     <SectionLabel
//                       icon={<Clock size={13} />}
//                       label="Business Hours"
//                       desc="AI never messages customers while you're closed."
//                     />
//                     <div className="p-4 sm:p-5 bg-slate-50/80 rounded-xl border border-slate-100">
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                         <InputField
//                           label="Opening Time"
//                           type="time"
//                           value={form.openTime}
//                           onChange={(v) => set("openTime", v)}
//                         />
//                         <InputField
//                           label="Closing Time"
//                           type="time"
//                           value={form.closeTime}
//                           onChange={(v) => set("closeTime", v)}
//                         />
//                       </div>
//                     </div>

//                     <SectionLabel
//                       icon={<Sparkles size={13} />}
//                       label="AI Preferences"
//                       badge="Editable later"
//                     />
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
//                       <SelectField
//                         label="AI Language"
//                         value={form.aiLanguage}
//                         onChange={(v) => set("aiLanguage", v)}
//                         options={["English"]}
//                       />
//                       <SelectField
//                         label="Reminder Interval"
//                         value={String(form.revisitDays)}
//                         onChange={(v) => set("revisitDays", Number(v))}
//                         options={["7", "14", "21", "30", "45", "60"]}
//                         suffix=" days"
//                       />
//                     </div>

//                     {/* AI Summary Card */}
//                     <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
//                       <SummaryBox label="Language" value={form.aiLanguage} />
//                       <SummaryBox
//                         label="Revisit"
//                         value={`${form.revisitDays}d`}
//                       />
//                       <SummaryBox
//                         label="Reminders"
//                         value={form.enableSmartReminders ? "On" : "Off"}
//                         active={form.enableSmartReminders}
//                       />
//                       <SummaryBox
//                         label="Shield"
//                         value={!!form.ownerPrivateWhatsapp ? "On" : "Off"}
//                         active={!!form.ownerPrivateWhatsapp}
//                       />
//                     </div>

//                     <SectionLabel
//                       icon={<Shield size={13} />}
//                       label="Reputation Protection"
//                       desc="Low ratings alert this WhatsApp number before going public."
//                     />
//                     <div className="p-4 sm:p-5 bg-rose-50/70 rounded-xl border border-rose-100">
//                       <InputField
//                         label="Private Alert WhatsApp"
//                         leftIcon={<MessageSquare size={13} />}
//                         value={form.ownerPrivateWhatsapp}
//                         onChange={(v) => set("ownerPrivateWhatsapp", v)}
//                         placeholder="+91 owner number"
//                       />
//                     </div>

//                     <div className="space-y-2.5 sm:space-y-3 mt-4">
//                       <ToggleRow
//                         label="Smart Reminders"
//                         desc="Nudges for customers who haven't reviewed yet"
//                         value={form.enableSmartReminders}
//                         onChange={(v) => set("enableSmartReminders", v)}
//                       />
//                       <ToggleRow
//                         label="Festival Greetings"
//                         desc="Seasonal messages to re-engage past customers"
//                         value={form.enableFestivalGreetings}
//                         onChange={(v) => set("enableFestivalGreetings", v)}
//                       />
//                       <ToggleRow
//                         label="Dry Spell Protection"
//                         desc="Auto-activates when review activity drops"
//                         value={form.enableDrySpellProtection}
//                         onChange={(v) => set("enableDrySpellProtection", v)}
//                       />
//                       <ToggleRow
//                         label="AI Personalization"
//                         desc="Uses the customer's name for better response rates"
//                         value={form.usePersonalization}
//                         onChange={(v) => set("usePersonalization", v)}
//                       />
//                     </div>
//                   </StepShell>
//                 )}

//                 {/* ── STEP 4 – HARDWARE & SETUP SUMMARY ── */}
//                 {activeStep === 4 && (
//                   <StepShell
//                     title="Setup Summary"
//                     subtitle="Confirm your hardware and finish setup."
//                   >
//                     <SectionLabel
//                       icon={<SmartphoneNfc size={13} />}
//                       label="Included Hardware"
//                       desc="Production starts right after onboarding."
//                     />
//                     <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-4 space-y-3">
//                       <div className="flex items-center gap-3">
//                         <CheckCircle2
//                           size={18}
//                           className="text-[#3956BC] shrink-0"
//                         />
//                         <span className="text-[13px] sm:text-[14px] font-semibold text-slate-800">
//                           NFC Counter Stand
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-3">
//                         <CheckCircle2
//                           size={18}
//                           className="text-[#3956BC] shrink-0"
//                         />
//                         <span className="text-[13px] sm:text-[14px] font-semibold text-slate-800">
//                           QR Counter Stand
//                         </span>
//                       </div>
//                     </div>

//                     <SectionLabel
//                       icon={<Truck size={13} />}
//                       label="Delivery Address"
//                     />
//                     <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-100 space-y-1">
//                       {form.shippingAddress ? (
//                         <>
//                           <p className="text-[13px] font-medium text-slate-700">
//                             {form.shippingAddress}
//                           </p>
//                           {(form.city || form.state) && (
//                             <p className="text-[12px] text-slate-500">
//                               {[form.city, form.state]
//                                 .filter(Boolean)
//                                 .join(", ")}
//                             </p>
//                           )}
//                           {form.shippingPincode && (
//                             <p className="text-[12px] text-slate-500">
//                               Pincode: {form.shippingPincode}
//                             </p>
//                           )}
//                         </>
//                       ) : (
//                         <p className="text-[13px] text-slate-400 italic">
//                           No address yet — add it in Location.
//                         </p>
//                       )}
//                     </div>

//                     {/* Final Deployment Summary */}
//                     <SectionLabel
//                       icon={<Star size={13} />}
//                       label="Deployment Summary"
//                     />
//                     <div className="p-4 sm:p-5 border border-[#3956BC]/15 bg-gradient-to-br from-blue-50/60 to-indigo-50/30 rounded-xl shadow-sm">
//                       <p className="text-[11px] sm:text-[12px] font-bold text-[#3956BC] uppercase tracking-wider mb-1">
//                         Your Business
//                       </p>
//                       <p className="text-[12px] sm:text-[13px] text-slate-500 mb-4 truncate">
//                         {form.category}
//                       </p>

//                       <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-5">
//                         <div className="flex items-center gap-2">
//                           <Check
//                             size={14}
//                             className="text-[#3956BC] shrink-0"
//                           />
//                           <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
//                             Review Hub
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <Check
//                             size={14}
//                             className="text-[#3956BC] shrink-0"
//                           />
//                           <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
//                             AI Automation
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <Check
//                             size={14}
//                             className="text-[#3956BC] shrink-0"
//                           />
//                           <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
//                             Dashboard
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <Check
//                             size={14}
//                             className="text-[#3956BC] shrink-0"
//                           />
//                           <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
//                             NFC Hardware
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <Check
//                             size={14}
//                             className="text-[#3956BC] shrink-0"
//                           />
//                           <span className="text-[12px] sm:text-[13px] font-medium text-slate-700">
//                             QR Stand
//                           </span>
//                         </div>
//                       </div>

//                       <div className="pt-4 border-t border-blue-100 flex items-center justify-between">
//                         <p className="text-[11px] sm:text-[12px] font-semibold text-slate-600">
//                           Est. Activation
//                         </p>
//                         <p className="text-[11px] sm:text-[12px] font-bold text-[#3956BC] bg-white px-2 py-1 rounded-md shadow-sm">
//                           30 Seconds
//                         </p>
//                       </div>
//                     </div>
//                   </StepShell>
//                 )}
//               </div>
//             </div>

//             {/* ── FOOTER NAV ── */}
//             <div className="flex flex-col">
//               <div className="p-4 sm:p-6 md:px-10 lg:px-14 border-t border-slate-100 bg-gradient-to-b from-slate-50/60 to-slate-50/20">
//                 <div className="max-w-[580px] mx-auto flex items-center justify-between gap-3">
//                   <button
//                     type="button"
//                     onClick={prevStep}
//                     disabled={activeStep === 1}
//                     className="group flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13px] font-semibold text-slate-400 hover:text-slate-900 disabled:opacity-0 transition-all cursor-pointer"
//                   >
//                     <ArrowLeft
//                       size={15}
//                       className="transition-transform group-hover:-translate-x-0.5"
//                     />{" "}
//                     Back
//                   </button>

//                   <div className="flex items-center gap-3">
//                     {activeStep < 4 ? (
//                       <button
//                         type="button"
//                         onClick={nextStep}
//                         className="group flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#3956BC] to-[#4A67D6] text-white px-5 sm:px-7 py-2.5 sm:py-3 rounded-xl text-[12px] sm:text-[13px] font-bold hover:shadow-[0_10px_30px_-8px_rgba(57,86,188,0.6)] hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-blue-200/60 cursor-pointer"
//                       >
//                         Continue{" "}
//                         <ArrowRight
//                           size={15}
//                           className="transition-transform group-hover:translate-x-0.5"
//                         />
//                       </button>
//                     ) : (
//                       <button
//                         type="button"
//                         onClick={handleFinalSubmit}
//                         disabled={loading}
//                         className="group flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-slate-900 to-[#1A2456] text-white px-5 sm:px-9 py-2.5 sm:py-3 rounded-xl text-[12px] sm:text-[13px] font-bold hover:shadow-[0_10px_30px_-8px_rgba(15,23,42,0.5)] hover:-translate-y-0.5 transition-all duration-200 shadow-xl cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
//                       >
//                         {loading ? (
//                           <>
//                             <Loader2 className="animate-spin" size={16} />{" "}
//                             Setting up…
//                           </>
//                         ) : (
//                           <>
//                             <Zap
//                               size={15}
//                               fill="currentColor"
//                               className="text-amber-300"
//                             />{" "}
//                             Finish Setup
//                           </>
//                         )}
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Tiny Security Footer */}
//               <div className="bg-slate-50/40 pb-3.5 sm:pb-4 flex justify-center items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-400 text-center px-4">
//                 <Lock size={12} className="text-slate-400 shrink-0" /> Encrypted
//                 & stored securely.
//               </div>
//             </div>
//           </form>
//         </section>
//       </div>
//     </div>
//   );
// }

// // ─── REUSABLE COMPONENTS ───

// function SectionLabel({ icon, label, badge, desc }) {
//   return (
//     <div className="mt-7 sm:mt-8 mb-3.5 sm:mb-4">
//       <div className="flex items-center gap-2 flex-wrap">
//         <span className="text-[#3956BC]">{icon}</span>
//         <p className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-widest">
//           {label}
//         </p>
//         {badge && (
//           <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded ml-0.5">
//             {badge}
//           </span>
//         )}
//       </div>
//       {desc && (
//         <p className="text-[11px] sm:text-[12px] text-slate-500 mt-1.5 ml-5 sm:ml-6 leading-relaxed">
//           {desc}
//         </p>
//       )}
//     </div>
//   );
// }

// function SummaryBox({ label, value, active }) {
//   return (
//     <div className="p-2.5 sm:p-3 bg-white border border-slate-200 rounded-xl shadow-sm text-center">
//       <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 truncate">
//         {label}
//       </p>
//       <p
//         className={`text-[11px] sm:text-[12px] font-bold truncate ${active === true ? "text-emerald-600" : active === false ? "text-slate-400" : "text-slate-700"}`}
//       >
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
//       <h3 className="text-[20px] sm:text-[26px] font-bold text-slate-900 leading-tight mt-1">
//         {title}
//       </h3>
//       <div className="w-10 h-1.5 bg-gradient-to-r from-[#3956BC] to-[#5571E3] rounded-full mt-3 mb-3" />
//       {subtitle && (
//         <p className="text-[12px] sm:text-[12.5px] text-slate-500 leading-relaxed">
//           {subtitle}
//         </p>
//       )}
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
//               ? "bg-amber-300 border-amber-300 text-[#1A2456]"
//               : "bg-white/5 border-white/15 text-white/30"
//         }`}
//       >
//         {done ? <Check size={14} strokeWidth={3} /> : num}
//       </div>
//       <div className="min-w-0 text-center lg:text-left">
//         <p
//           className={`text-[10px] lg:text-[13px] font-bold truncate transition-colors ${active ? "text-white" : "text-white/30"}`}
//         >
//           {title}
//         </p>
//         <p className="text-[10px] text-white/30 truncate hidden lg:block">
//           {subtitle}
//         </p>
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
//   label,
//   placeholder,
//   value,
//   onChange,
//   type = "text",
//   required = false,
//   leftIcon,
//   className = "",
// }) {
//   return (
//     <div className={`flex flex-col gap-1.5 w-full ${className}`}>
//       {label && (
//         <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
//           {label}
//         </label>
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
//           onChange={(e) => onChange(e.target.value)}
//           placeholder={placeholder}
//           className={`h-11 w-full bg-slate-50 rounded-xl outline-none font-medium text-[13px] text-slate-900 border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all placeholder:text-slate-400 ${leftIcon ? "pl-9" : "pl-4"} pr-4`}
//         />
//       </div>
//     </div>
//   );
// }

// /** Textarea field */
// function TextAreaField({
//   label,
//   value,
//   onChange,
//   placeholder,
//   required = false,
// }) {
//   return (
//     <div className="flex flex-col gap-1.5">
//       {label && (
//         <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
//           {label}
//         </label>
//       )}
//       <textarea
//         required={required}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className="w-full p-4 bg-slate-50 rounded-xl outline-none text-[13px] text-slate-900 min-h-[88px] border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all resize-none placeholder:text-slate-400"
//       />
//     </div>
//   );
// }

// /** Select dropdown */
// export function SelectField({
//   label,
//   value,
//   onChange,
//   options,
//   suffix = "",
//   className = "",
// }) {
//   return (
//     <div className={`flex flex-col gap-1.5 w-full ${className}`}>
//       {label && (
//         <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
//           {label}
//         </label>
//       )}
//       <div className="relative">
//         <select
//           value={value}
//           onChange={(e) => onChange(e.target.value)}
//           className="h-11 w-full px-4 pr-8 bg-slate-50 rounded-xl outline-none font-medium text-[13px] text-slate-900 border border-transparent focus:border-[#3956BC] focus:bg-white focus:ring-4 focus:ring-[#3956BC]/10 transition-all appearance-none cursor-pointer"
//         >
//           {options.map((o) => (
//             <option key={o} value={o}>
//               {o}
//               {suffix}
//             </option>
//           ))}
//         </select>
//         <ChevronDown
//           size={14}
//           className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
//         />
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
//       {label && (
//         <label className="text-[12.5px] sm:text-[13px] font-semibold text-slate-600">
//           {label}
//         </label>
//       )}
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
//           <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 truncate">
//             For NFC stand · PNG or JPG
//           </p>
//         </div>
//         <input
//           type="file"
//           accept=".jpg,.jpeg,.png"
//           onChange={handleFile}
//           className="hidden"
//         />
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
//         <p className="text-[12.5px] sm:text-[13px] font-semibold text-slate-700">
//           {label}
//         </p>
//         <p className="text-[10.5px] sm:text-[11px] text-slate-400 mt-0.5 leading-snug">
//           {desc}
//         </p>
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
//         <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
//           {label}
//         </p>
//         <p className="text-[13px] font-bold text-slate-800">{value}</p>
//         {detail && (
//           <p className="text-[11px] text-slate-400 mt-0.5">{detail}</p>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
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
  PartyPopper,
  RotateCcw,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────────
   BRAND GLYPHS (lucide v1 dropped brand icons)
   ──────────────────────────────────────────────────────────────── */
function InstagramGlyph({ size = 14, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function FacebookGlyph({ size = 14, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────────
   MOTION PRIMITIVES  (design-system standard)
   ──────────────────────────────────────────────────────────────── */
const EASE = [0.22, 0.61, 0.36, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.24, ease: EASE } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: EASE } },
};

function Reveal({ children, className = "" }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────────
   VALIDATION BANNER (proper visible error)
   ──────────────────────────────────────────────────────────────── */
function ValidationBanner({ message }) {
  if (!message) return null;
  return (
    <div className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700 shadow-sm">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
        <span className="text-[11px] font-extrabold">!</span>
      </span>
      <span>{message}</span>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   STEP CONFIG
   ──────────────────────────────────────────────────────────────── */
const STEPS = [
  { num: 1, title: "Profile", subtitle: "Brand & contact" },
  { num: 2, title: "Location", subtitle: "Address & look" },
  { num: 3, title: "AI Setup", subtitle: "Hours & alerts" },
  { num: 4, title: "Hardware", subtitle: "Review & ship" },
];

const categoryOptions = [
  "Automotive","Business Support & Supplies","Computers & Electronics","Construction & Contractors",
  "Education","Entertainment","Food & Dining","Health & Medicine","Home & Garden",
  "Legal & Financial","Manufacturing, Wholesale & Distribution","Merchants (Retail)",
  "Miscellaneous","Personal Care & Services","Real Estate","Travel & Transportation",
];

const subcategoryOptions = {
  Automotive:["Auto Accessories","Auto Dealers – New","Auto Dealers – Used","Detail & Carwash","Gas Stations","Motorcycle Sales & Repair","Rental & Leasing","Service, Repair & Parts","Towing"],
  "Business Support & Supplies":["Consultants","Employment Agency","Marketing & Communications","Office Supplies","Printing & Publishing"],
  "Computers & Electronics":["Computer Programming & Support","Consumer Electronics & Accessories"],
  "Construction & Contractors":["Architects, Landscape Architects, Engineers & Surveyors","Blasting & Demolition","Building Materials & Supplies","Construction Companies","Electricians","Engineer, Survey","Environmental Assessments","Inspectors","Plaster & Concrete","Plumbers","Roofers"],
  Education:["Adult & Continuing Education","Early Childhood Education","Educational Resources","Other Educational"],
  Entertainment:["Artists, Writers","Event Planners & Supplies","Golf Courses","Movies","Productions"],
  "Food & Dining":["Desserts, Catering & Supplies","Fast Food & Carry Out","Grocery, Beverage & Tobacco","Restaurants"],
  "Health & Medicine":["Acupuncture","Assisted Living & Home Health Care","Audiologist","Chiropractic","Clinics & Medical Centers","Dental","Diet & Nutrition","Laboratory, Imaging & Diagnostic","Massage Therapy","Mental Health","Nurse","Optical","Pharmacy, Drug & Vitamin Stores","Physical Therapy","Physicians & Assistants","Podiatry","Social Worker","Animal Hospital","Veterinary & Animal Surgeons"],
  "Home & Garden":["Antiques & Collectibles","Cleaning","Crafts, Hobbies & Sports","Flower Shops","Home Furnishings","Home Goods","Home Improvements & Repairs","Landscape & Lawn Service","Pest Control","Pool Supplies & Service","Security System & Services"],
  "Legal & Financial":["Accountants","Attorneys","Financial Institutions","Financial Services","Insurance","Other Legal"],
  "Manufacturing, Wholesale & Distribution":["Distribution, Import/Export","Manufacturing","Wholesale"],
  "Merchants (Retail)":["Cards & Gifts","Clothing & Accessories","Department Stores, Sporting Goods","General","Jewelry","Shoes"],
  Miscellaneous:["Civic Groups","Funeral Service Providers & Cemeteries","Miscellaneous","Utility Companies"],
  "Personal Care & Services":["Animal Care & Supplies","Barber & Beauty Salons","Beauty Supplies","Dry Cleaners & Laundromats","Exercise & Fitness","Massage & Body Works","Nail Salons","Shoe Repairs","Tailors"],
  "Real Estate":["Agencies & Brokerage","Agents & Brokers","Apartment & Home Rental","Mortgage Broker & Lender","Property Management","Title Company"],
  "Travel & Transportation":["Hotel, Motel & Extended Stay","Moving & Storage","Packaging & Shipping","Transportation","Travel & Tourism"],
};

/* ─── SIDEBAR FEATURE BRIEFS ─── */
const STEP_FEATURES = {
  1:[{icon:<Globe size={14}/>,title:"Social Sync",desc:"AI invites reviewers to follow your Instagram & Facebook after every visit."},{icon:<BarChart3 size={14}/>,title:"CID Mapping",desc:"Maps to a unique Google Maps CID for precise automation targeting."}],
  2:[{icon:<MapPin size={14}/>,title:"Geo-Precision",desc:"Pincode routes hardware to your exact location, no delays."},{icon:<Sparkles size={14}/>,title:"Brand Identity",desc:"Your logo & color get printed onto your NFC stand in-house."}],
  3:[{icon:<Clock size={14}/>,title:"Smart Messaging",desc:"Messages queue and fire only within your active hours."},{icon:<ShieldAlert size={14}/>,title:"Reputation Shield",desc:"1–2 star ratings alert you on WhatsApp before going public."}],
  4:[{icon:<SmartphoneNfc size={14}/>,title:"NFC Stand",desc:"One NTAG215 card, tap-to-review ready out of the box."},{icon:<QrCode size={14}/>,title:"QR Stand",desc:"4×6 durable PVC stand with built-in auto-routing."}],
};

const DRAFT_KEY = "brandsync:onboarding:draft:v1";

/* ────────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ──────────────────────────────────────────────────────────────── */
export function BasicForm({ plan = "smart", hasGoogle = false, initialGoogleLink = "" }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(null);
  const [validationMsg, setValidationMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({}); // key -> boolean

  const stepFromUrl = clampStep(searchParams.get("step"));
  const [activeStep, setActiveStep] = useState(stepFromUrl);
  const [lastSaved, setLastSaved] = useState("Just now");
  const hydrated = useRef(false);

  const [form, setForm] = useState({
    businessName:"",ownerName:"",category:"Automotive",industry:"Auto Accessories",
    businessType:"Service Based",description:"",logoUrl:"",instagramUrl:"",
    facebookUrl:"",websiteUrl:"",whatsappNumber:"",businessPhone:"",
    emailAddress:"",shippingAddress:"",city:"",state:"",
    shippingPincode:"",googleMapsUrl:"",googleReviewUrl:initialGoogleLink,
    keyword1:"",keyword2:"",keyword3:"",brandColor:"#3b82f6",
    standTagline:"Scan to Review",openTime:"10:00",closeTime:"21:00",
    aiLanguage:"English",revisitDays:30,ownerPrivateWhatsapp:"",
    enableSmartReminders:true,enableFestivalGreetings:true,
    enableDrySpellProtection:true,cooldownPeriod:30,
    usePersonalization:true,isGoogleRegistered:hasGoogle,
  });

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  /* restore draft */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const draft = JSON.parse(raw);
        setForm((f) => ({ ...f, ...draft }));
        setLastSaved("Draft restored");
      }
    } catch { /* ignore */ }
    hydrated.current = true;
  }, []);

  /* auto-save */
  useEffect(() => {
    if (!hydrated.current) return;
    setLastSaved("Saving...");
    const timeout = setTimeout(() => {
      try { window.localStorage.setItem(DRAFT_KEY, JSON.stringify(form)); } catch {}
      setLastSaved("Saved just now");
    }, 800);
    return () => clearTimeout(timeout);
  }, [form]);

  /* keep sub-category valid */
  useEffect(() => {
    const list = subcategoryOptions[form.category] || [];
    if (list.length && !list.includes(form.industry)) {
      setForm((f) => ({ ...f, industry: list[0] }));
    }
  }, [form.category, form.industry]);

  /* URL sync + back/forward */
  const updateStepInUrl = useCallback((newStep) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("step", String(newStep));
    router.push(`?${params.toString()}`, { scroll: false });
    setActiveStep(newStep);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [router, searchParams]);

  useEffect(() => {
    const urlStep = clampStep(searchParams.get("step"));
    setActiveStep((curr) => (curr === urlStep ? curr : urlStep));
  }, [searchParams]);

  /* ─── PROPER VALIDATION (Step 1 & 2 only — block 2→3 if bad) ─── */
  const validateStep = (step) => {
    const errs = {};
    if (step === 1) {
      if (!form.businessName.trim()) errs.businessName = true;
      if (!form.whatsappNumber.trim()) errs.whatsappNumber = true;
    } else if (step === 2) {
      if (!form.shippingAddress.trim()) errs.shippingAddress = true;
      if (!form.city.trim()) errs.city = true;
      if (!form.state.trim()) errs.state = true;
      if (!/^\d{4,8}$/.test(form.shippingPincode.trim())) errs.shippingPincode = true;
    }
    setFieldErrors(errs);
    const first = Object.keys(errs)[0];
    if (first === "businessName") setValidationMsg("Business name is required.");
    else if (first === "whatsappNumber") setValidationMsg("WhatsApp number is required.");
    else if (first === "shippingAddress") setValidationMsg("Full address is required.");
    else if (first === "city") setValidationMsg("City is required.");
    else if (first === "state") setValidationMsg("State is required.");
    else if (first === "shippingPincode") setValidationMsg("Enter a valid pincode (4–8 digits).");
    else setValidationMsg("");
    return Object.keys(errs).length > 0;
  };

  const nextStep = () => {
    setValidationMsg("");
    const hasError = validateStep(activeStep);
    if (hasError) {
      toast.error(validationMsg || "Please fix the errors above.");
      return;
    }
    updateStepInUrl(Math.min(activeStep + 1, 4));
  };

  const prevStep = () => { setValidationMsg(""); updateStepInUrl(Math.max(activeStep - 1, 1)); };

  const progressPercent = Math.round(((activeStep - 1) / 3) * 100);

  /* auto-keyword */
  const suggestedKeywords = useMemo(() => {
    const baseIndustry = form.industry || form.category || "Service";
    const baseName = form.businessName || "Business";
    return [
      `Best ${baseIndustry}`,
      "Top Quality",
      "Great Experience",
      "Highly Recommended",
      `${baseName} Review`,
    ];
  }, [form.industry, form.category, form.businessName]);

  const handleKeywordSelect = (kw) => {
    if (!form.keyword1) set("keyword1", kw);
    else if (!form.keyword2) set("keyword2", kw);
    else if (!form.keyword3) set("keyword3", kw);
    else toast.error("All 3 keywords are full! Clear one to add more.");
  };

/* final submit */
  const handleFinalSubmit = async () => {
    // Only validate 1 and 2 at final; 3 and 4 skip validation
    setValidationMsg("");
    for (let s = 1; s <= 2; s++) {
      const bad = validateStep(s);
      if (bad) { 
        toast.error(validationMsg); 
        updateStepInUrl(s); 
        return; 
      }
    }
    
    setLoading(true);
    
    try {
      const autoKeywords = [form.keyword1, form.keyword2, form.keyword3]
        .map((k) => (k ? k.trim() : ""))
        .filter(Boolean)
        .join(", ");
        
      const payload = {
        ...form,
        plan,
        hasGoogle,
        autoKeywords,
      };

      console.log("Submitting onboarding payload:", payload);

      const res = await fetch("/api/onboarding/complete", {
        method: "POST", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      const data = await res.json().catch(() => ({}));
      console.log("Server response:", data);
      
      if (res.ok) {
        toast.success("Setup complete! Redirecting to plans...");
        try { window.localStorage.removeItem(DRAFT_KEY); } catch {}
        
        // 🚀 Force immediate clean redirection to pricing
        window.location.href = "/pricing";
        return;
        
      } else {
        toast.error(data.error || `Server error (${res.status}) — please retry`);
        setLoading(false);
      }
    } catch (err) { 
      console.error("Submission network error:", err);
      toast.error("Network error during setup"); 
      setLoading(false);
    }
  };

  /* success panel */
  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto w-full max-w-3xl overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/80 p-8 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md sm:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3b82f6]/10 ring-1 ring-[#3b82f6]/20">
          <PartyPopper size={26} className="text-[#3b82f6]" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#3b82f6]">
          <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /></span>
          Setup Complete
        </span>
        <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl">Your review engine is <span className="font-serif font-normal italic text-[#3b82f6]">live</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">{completed.businessName} is queued for hardware production. Your NFC and QR stands ship within 48 hours, and the AI starts collecting reviews the moment they land.</p>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <SummaryBox label="Record ID" value={`#${completed.id}`} />
          <SummaryBox label="Plan" value={plan === "pro" ? "Pro" : "Smart"} />
          <SummaryBox label="Keywords" value={completed.keywords ? completed.keywords.split(", ").length : 0} active={Boolean(completed.keywords)} />
        </div>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/api/onboarding/complete" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b82f6] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2f74ea] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.85)] sm:w-auto">View saved records <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" /></a>
          <button type="button" onClick={() => { setCompleted(null); setForm((f) => ({ ...f, businessName: "", whatsappNumber: "" })); updateStepInUrl(1); }} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-[13px] font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 sm:w-auto"><RotateCcw size={15} /> Onboard another</button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
        className="mx-auto flex min-h-[640px] w-full max-w-7xl flex-col overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md sm:min-h-[740px] lg:flex-row">

        {/* ══ LEFT SIDEBAR ══ */}
        <aside className="relative shrink-0 overflow-hidden border-b border-slate-200/60 bg-white/70 p-5 backdrop-blur-md sm:p-6 lg:w-[300px] lg:border-b-0 lg:border-r lg:p-8 xl:w-[340px]">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 0%, rgba(59,130,246,0.10), transparent 55%), radial-gradient(circle at 90% 100%, rgba(234,179,8,0.07), transparent 55%)" }} />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(circle,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:18px_18px]" />

          <div className="relative flex h-full flex-col justify-between p-1 lg:p-8">
            <div className="space-y-6 lg:space-y-8 relative z-10">
              {/* Brand */}
              <div>
                <img src="/whitebglogo.png" alt="BrandSync" className="h-10 md:h-12 w-auto object-contain" />
              </div>

              {/* Steps — modern mobile grid + desktop vertical */}
              <nav className="relative pl-1">
                <div className="absolute left-[23px] top-2 bottom-2 -z-0 hidden w-px bg-slate-200 lg:block" />
                <div className="grid grid-cols-4 gap-2 lg:grid-cols-1 lg:gap-4 relative z-10">
                  {STEPS.map((s) => (
                    <StepIndicator
                      key={s.num}
                      num={s.num}
                      title={s.title}
                      subtitle={s.subtitle}
                      active={activeStep === s.num}
                      done={activeStep > s.num}
                      onClick={() => updateStepInUrl(s.num)}
                    />
                  ))}
                </div>
              </nav>

              {/* Module Specs */}
              <div className="hidden space-y-3 pt-6 lg:block border-t border-slate-200/60">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748b]">Module Specs</p>
                <AnimatePresence mode="wait">
                  <motion.div key={activeStep} variants={containerVariants} initial="hidden" animate="show" exit="exit" className="space-y-3">
                    {STEP_FEATURES[activeStep].map((f) => (
                      <Reveal key={f.title}><FeatureBrief icon={f.icon} title={f.title} desc={f.desc} /></Reveal>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Side summary */}
            <div className="relative mt-8 hidden space-y-4 border-t border-slate-200/60 pt-6 lg:block z-10">
              <div className="space-y-2">
                <SideCheck label={hasGoogle ? "Google Connected" : "Google Pending"} />
                <SideCheck label="Hardware Included" />
                <SideCheck label="AI Ready" />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-4 shadow-sm">
                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Plan</p>
                  <p className="mt-1 text-[13px] font-bold text-[#0f172a]">BrandSync {plan === "pro" ? "Pro" : "Smart"}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Setup time</p>
                  <p className="mt-1 text-[13px] font-bold text-[#3b82f6]">&lt; 2 min</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ══ RIGHT CONTENT ══ */}
        <section className="relative flex min-w-0 flex-1 flex-col bg-white/95">
          {/* Progress rail */}
          <div className="absolute left-0 right-0 top-0 z-10 h-[3px] overflow-hidden bg-slate-100">
            <motion.div className="h-full rounded-r-full bg-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.55)]" initial={false} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.6, ease: EASE }} />
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-b border-black/5 px-6 py-3 sm:px-8 sm:py-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0f172a]">{progressPercent}% Complete</span>
              <span className="hidden text-[11px] text-slate-300 sm:inline">·</span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:inline">Step {activeStep} of 4</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              <span className="relative flex h-1.5 w-1.5">
                {lastSaved === "Saving..." ? <><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#eab308] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#eab308]" /></> : <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />}
              </span>
              <span>{lastSaved}</span>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="flex h-full flex-col">
            <div className="bs-scroll flex flex-1 flex-col overflow-y-auto px-4 py-6 sm:p-8 md:p-10 lg:p-12 xl:p-14">
              {/* NO max-w on desktop — full width content */}
              <div className="mx-auto w-full max-w-[580px] px-3 md:px-1 lg:max-w-none lg:self-stretch lg:px-0 pb-8">
                <AnimatePresence mode="wait">

                  {/* ══ STEP 1 — BUSINESS PROFILE ══ */}
                  {activeStep === 1 && (
                    <StepShell key="step-1" eyebrow="Configuration · 01" title="Business" accent="Profile" subtitle="The essentials we need to set up your review automation.">
                      <ValidationBanner message={validationMsg} />

                      <Reveal><SectionLabel icon={<Building2 size={13} />} label="Business Info" badge="Required" /></Reveal>
                      <Reveal>
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <InputField label="Business Name" leftIcon={<Building2 size={13} />} value={form.businessName} onChange={(v) => set("businessName", v)} placeholder="Name customers know" required error={!!fieldErrors.businessName} />
                          <InputField label="Owner Name" leftIcon={<User size={13} />} value={form.ownerName} onChange={(v) => set("ownerName", v)} placeholder="Full name" />
                          <SelectField label="Main Category" value={form.category} onChange={(v) => set("category", v)} options={categoryOptions} />
                          <SelectField label="Sub Category" value={form.industry} onChange={(v) => set("industry", v)} options={subcategoryOptions[form.category] || []} />
                          <SelectField label="Business Type" leftIcon={<Briefcase size={13} />} value={form.businessType} onChange={(v) => set("businessType", v)} options={["Product Based","Service Based","Product & Service Based"]} className="sm:col-span-2" />
                        </div>
                      </Reveal>

                      <Reveal className="mt-3.5 sm:mt-4">
                        <TextAreaField label="Description" value={form.description} onChange={(v) => set("description", v)} placeholder="What your business does, in a few words…" maxLength={280} />
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Sparkles size={13} />} label="Brand Identity" badge="On your NFC stand" />
                        <ImageUpload label="Brand Logo" value={form.logoUrl} onChange={(v) => set("logoUrl", v)} />
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Globe size={13} />} label="Social Presence" desc="Routes customers to your social pages after they review." />
                        <div className="space-y-3.5 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 sm:p-5">
                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                            <InputField label="Instagram" leftIcon={<InstagramGlyph size={13} />} value={form.instagramUrl} onChange={(v) => set("instagramUrl", v)} placeholder="instagram.com/handle" />
                            <InputField label="Facebook" leftIcon={<FacebookGlyph size={13} />} value={form.facebookUrl} onChange={(v) => set("facebookUrl", v)} placeholder="facebook.com/page" />
                          </div>
                          <InputField label="Website" leftIcon={<Globe size={13} />} value={form.websiteUrl} onChange={(v) => set("websiteUrl", v)} placeholder="www.yourbusiness.com" />
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Phone size={13} />} label="Primary Contact" badge="Required" />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <InputField label="WhatsApp Number" leftIcon={<MessageSquare size={13} />} value={form.whatsappNumber} onChange={(v) => set("whatsappNumber", v)} placeholder="+91 9119422727" required error={!!fieldErrors.whatsappNumber} />
                          <InputField label="Business Phone" leftIcon={<Phone size={13} />} value={form.businessPhone} onChange={(v) => set("businessPhone", v)} placeholder="+91 XXXXXXXXXX" />
                          <InputField label="Email Address" leftIcon={<Mail size={13} />} type="email" value={form.emailAddress} onChange={(v) => set("emailAddress", v)} placeholder="hello@yourbusiness.com" className="sm:col-span-2" />
                        </div>
                      </Reveal>
                    </StepShell>
                  )}

                  {/* ══ STEP 2 — BUSINESS LOCATION ══ */}
                  {activeStep === 2 && (
                    <StepShell key="step-2" eyebrow="Configuration · 02" title="Business" accent="Location" subtitle="Used for hardware delivery and your stand's branding.">
                      <ValidationBanner message={validationMsg} />

                      <Reveal>
                        <SectionLabel icon={<MapPin size={13} />} label="Business Address" badge="Required" />
                        <TextAreaField label="Full Address" value={form.shippingAddress} onChange={(v) => set("shippingAddress", v)} placeholder="Building, street, area…" required maxLength={220} error={!!fieldErrors.shippingAddress} />
                      </Reveal>

                      <Reveal className="mt-3.5 sm:mt-4">
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                          <InputField label="City" value={form.city} onChange={(v) => set("city", v)} placeholder="Mumbai" required error={!!fieldErrors.city} />
                          <InputField label="State" value={form.state} onChange={(v) => set("state", v)} placeholder="Maharashtra" required error={!!fieldErrors.state} />
                          <InputField label="Pincode" leftIcon={<MapPin size={13} />} value={form.shippingPincode} onChange={(v) => set("shippingPincode", v)} placeholder="400001" required error={!!fieldErrors.shippingPincode} />
                        </div>
                      </Reveal>

                      <Reveal className="mt-3.5 sm:mt-4">
                        <InputField label="Google Maps Link" leftIcon={<MapPin size={13} />} value={form.googleMapsUrl} onChange={(v) => set("googleMapsUrl", v)} placeholder="https://maps.google.com/..." />
                      </Reveal>

                      {/* AUTO-REVIEW KEYWORDS */}
                      <Reveal>
                        <SectionLabel icon={<Sparkles size={13} />} label="Auto-Review Keywords" desc="Add 3 keywords. Customers can tap these to auto-write their reviews." />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                          <InputField label="Keyword 1" value={form.keyword1} onChange={(v) => set("keyword1", v)} placeholder="e.g. Best Service" />
                          <InputField label="Keyword 2" value={form.keyword2} onChange={(v) => set("keyword2", v)} placeholder="e.g. Top Quality" />
                          <InputField label="Keyword 3" value={form.keyword3} onChange={(v) => set("keyword3", v)} placeholder="e.g. Fast Delivery" />
                        </div>
                        <div className="mt-4 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4">
                          <p className="mb-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">Smart Suggestions · Based on profile</p>
                          <div className="flex flex-wrap gap-2">
                            {suggestedKeywords.map((kw, idx) => (
                              <button key={`${kw}-${idx}`} type="button" onClick={() => handleKeywordSelect(kw)} className="cursor-pointer rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1.5 text-[11px] font-semibold text-[#3b82f6] transition-all duration-200 hover:border-[#3b82f6] hover:bg-[#3b82f6] hover:text-white hover:shadow-[0_10px_24px_-12px_rgba(59,130,246,0.9)] sm:text-[12px]">+ {kw}</button>
                            ))}
                          </div>
                        </div>
                      </Reveal>

                      {/* BRAND SETUP */}
                      <Reveal>
                        <SectionLabel icon={<Sparkles size={13} />} label="Brand Setup" desc="The look of your physical & digital touchpoints." />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <div className="flex w-full flex-col gap-1.5">
                            <FieldLabel>Brand Color</FieldLabel>
                            <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 transition-all duration-200 focus-within:border-[#3b82f6] focus-within:ring-4 focus-within:ring-[#3b82f6]/10">
                              <input type="color" aria-label="Brand color" value={form.brandColor} onChange={(e) => set("brandColor", e.target.value)} className="h-7 w-7 shrink-0 cursor-pointer rounded-md border-none bg-transparent p-0" />
                              <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748b]">{form.brandColor}</span>
                            </div>
                          </div>
                          <InputField label="Stand Tagline" value={form.standTagline} onChange={(v) => set("standTagline", v)} placeholder="Scan to Review" />
                        </div>
                      </Reveal>

                      {/* LIVE PREVIEW */}
                      <Reveal className="mt-5 sm:mt-6">
                        <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] sm:p-5">
                          <div className="absolute left-0 top-0 h-1.5 w-full" style={{ backgroundColor: form.brandColor }} />
                          <div className="flex items-start justify-between gap-3 pt-1">
                            <div className="flex min-w-0 items-center gap-3">
                              {form.logoUrl ? <img src={form.logoUrl} className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover sm:h-12 sm:w-12" alt="Logo preview" /> : <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 sm:h-12 sm:w-12"><ImageIcon size={20} className="text-slate-400" /></div>}
                              <div className="min-w-0">
                                <div className="mb-0.5 flex items-center gap-0.5 text-[#eab308]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} fill="currentColor" />)}</div>
                                <p className="truncate font-display text-[14px] font-bold tracking-tight text-[#0f172a]">{form.businessName || "BrandSync Demo"}</p>
                                <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748b]">{form.standTagline || "Scan to Review"}</p>
                              </div>
                            </div>
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${form.brandColor}1A`, color: form.brandColor }}><QrCode size={18} /></div>
                          </div>
                          <div className="mt-4 flex flex-col gap-2 border-t border-black/5 pt-4 sm:flex-row">
                            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#64748b]"><Globe size={13} /> Google Rating</div>
                            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-200/70 bg-emerald-50 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-600"><MessageSquare size={13} /> WhatsApp</div>
                          </div>
                        </div>
                      </Reveal>
                    </StepShell>
                  )}

                  {/* ══ STEP 3 — AI AUTOMATION ══ */}
                  {activeStep === 3 && (
                    <StepShell key="step-3" eyebrow="Configuration · 03" title="AI" accent="Automation" subtitle="Hours, language, and how your reputation gets protected.">
                      <Reveal>
                        <SectionLabel icon={<Clock size={13} />} label="Business Hours" desc="AI never messages customers while you're closed." />
                        <div className="rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 sm:p-5">
                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                            <InputField label="Opening Time" type="time" leftIcon={<Clock size={13} />} value={form.openTime} onChange={(v) => set("openTime", v)} />
                            <InputField label="Closing Time" type="time" leftIcon={<Clock size={13} />} value={form.closeTime} onChange={(v) => set("closeTime", v)} />
                          </div>
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Settings2 size={13} />} label="AI Preferences" badge="Editable later" />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <SelectField label="AI Language" leftIcon={<MessageSquare size={13} />} value={form.aiLanguage} onChange={(v) => set("aiLanguage", v)} options={["English","Hindi","Hinglish"]} />
                          <SelectField label="Reminder Interval" leftIcon={<Clock size={13} />} value={String(form.revisitDays)} onChange={(v) => set("revisitDays", Number(v))} options={["7","14","21","30","45","60"]} suffix=" days" />
                        </div>
                      </Reveal>

                      <Reveal className="mt-4">
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          <SummaryBox label="Language" value={form.aiLanguage} />
                          <SummaryBox label="Revisit" value={`${form.revisitDays}d`} />
                          <SummaryBox label="Reminders" value={form.enableSmartReminders ? "On" : "Off"} active={form.enableSmartReminders} />
                          <SummaryBox label="Shield" value={form.ownerPrivateWhatsapp ? "On" : "Off"} active={!!form.ownerPrivateWhatsapp} />
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Shield size={13} />} label="Reputation Protection" desc="Low ratings alert this WhatsApp number before going public." />
                        <div className="rounded-2xl border border-[#ef4444]/15 bg-[#ef4444]/[0.05] p-4 sm:p-5">
                          <div className="mb-3 flex items-center gap-2">
                            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef4444] opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#ef4444]" /></span>
                            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#ef4444]">1–2 Star Interception</p>
                          </div>
                          <InputField label="Private Alert WhatsApp" leftIcon={<ShieldAlert size={13} />} value={form.ownerPrivateWhatsapp} onChange={(v) => set("ownerPrivateWhatsapp", v)} placeholder="+91 owner number" />
                        </div>
                      </Reveal>

                      <Reveal className="mt-4">
                        <div className="space-y-2.5 sm:space-y-3">
                          <ToggleRow label="Smart Reminders" desc="Nudges for customers who haven't reviewed yet" value={form.enableSmartReminders} onChange={(v) => set("enableSmartReminders", v)} />
                          <ToggleRow label="Festival Greetings" desc="Seasonal messages to re-engage past customers" value={form.enableFestivalGreetings} onChange={(v) => set("enableFestivalGreetings", v)} />
                          <ToggleRow label="Dry Spell Protection" desc="Auto-activates when review activity drops" value={form.enableDrySpellProtection} onChange={(v) => set("enableDrySpellProtection", v)} />
                          <ToggleRow label="AI Personalization" desc="Uses the customer's name for better response rates" value={form.usePersonalization} onChange={(v) => set("usePersonalization", v)} />
                        </div>
                      </Reveal>
                    </StepShell>
                  )}

                  {/* ══ STEP 4 — SETUP SUMMARY ══ */}
                  {activeStep === 4 && (
                    <StepShell key="step-4" eyebrow="Configuration · 04" title="Setup" accent="Summary" subtitle="Confirm your hardware and finish setup.">
                      <Reveal>
                        <SectionLabel icon={<SmartphoneNfc size={13} />} label="Included Hardware" desc="Production starts right after onboarding." />
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <HardwareCard icon={<SmartphoneNfc size={18} className="text-[#3b82f6]" />} label="NFC Stand" value="Tap to Review" detail="NTAG215 · pre-encoded" />
                          <HardwareCard icon={<QrCode size={18} className="text-[#3b82f6]" />} label="QR Stand" value="4×6 PVC" detail="Auto-routing enabled" />
                          <HardwareCard icon={<Cpu size={18} className="text-[#3b82f6]" />} label="AI Engine" value="Always-on" detail={`${form.openTime} – ${form.closeTime} window`} />
                          <HardwareCard icon={<BarChart3 size={18} className="text-[#3b82f6]" />} label="Dashboard" value="Live Analytics" detail="Ratings, taps & funnels" />
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Truck size={13} />} label="Delivery Address" />
                        <div className="space-y-1 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4">
                          {form.shippingAddress ? (
                            <>
                              <p className="text-[14px] font-medium leading-relaxed text-[#0f172a]">{form.shippingAddress}</p>
                              {(form.city || form.state) && <p className="text-[13px] text-[#64748b]">{[form.city, form.state].filter(Boolean).join(", ")}</p>}
                              {form.shippingPincode && <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Pincode · {form.shippingPincode}</p>}
                            </>
                          ) : <p className="text-[13px] italic text-slate-400">No address yet — add it in Location.</p>}
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<FileText size={13} />} label="Deployment Summary" />
                        <div className="relative overflow-hidden rounded-2xl border border-[#3b82f6]/20 bg-white p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] sm:p-5">
                          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 88% 0%, rgba(59,130,246,0.10), transparent 60%)" }} />
                          <div className="relative">
                            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#3b82f6]">Your Business</p>
                            <p className="mt-2 truncate font-display text-[18px] font-bold tracking-tight text-[#0f172a]">{form.businessName || "Unnamed business"}</p>
                            <p className="mb-4 truncate text-[13px] text-[#64748b]">{form.category} · {form.industry}</p>
                            <div className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3">
                              {["Review Hub","AI Automation","Dashboard","NFC Hardware","QR Stand","Reputation Shield"].map((f) => (
                                <div key={f} className="flex items-center gap-2"><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#3b82f6]/10"><Check size={11} strokeWidth={3} className="text-[#3b82f6]" /></span><span className="text-[13px] font-medium text-[#0f172a]">{f}</span></div>
                              ))}
                            </div>
                            <div className="flex items-center justify-between border-t border-black/5 pt-4">
                              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">Est. Activation</p>
                              <p className="rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#3b82f6]">30 Seconds</p>
                            </div>
                          </div>
                        </div>
                      </Reveal>

                      <Reveal className="mt-4">
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          <SummaryBox label="Plan" value={plan === "pro" ? "Pro" : "Smart"} />
                          <SummaryBox label="Language" value={form.aiLanguage} />
                          <SummaryBox label="Keywords" value={String([form.keyword1, form.keyword2, form.keyword3].filter(Boolean).length)} active={Boolean(form.keyword1)} />
                          <SummaryBox label="Google" value={hasGoogle ? "Linked" : "Pending"} active={hasGoogle} />
                        </div>
                      </Reveal>
                    </StepShell>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ══ FOOTER NAV ══ */}
            <div className="flex flex-col">
              <div className="border-t border-black/5 bg-slate-50/60 p-4 sm:p-6 md:px-10 lg:px-14">
                <div className="mx-auto flex max-w-[580px] items-center justify-between gap-3">
                  <motion.div whileHover={{ x: activeStep === 1 ? 0 : -2 }} transition={{ duration: 0.2, ease: EASE }}>
                    <button type="button" onClick={prevStep} disabled={activeStep === 1} className="group flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-0 sm:px-5 sm:py-3"><ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back</button>
                  </motion.div>

                  <div className="flex items-center gap-3">
                    {activeStep < 4 ? (
                      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
                        <button type="button" onClick={nextStep} className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#3b82f6] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2f74ea] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.85)] sm:px-7">Continue <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" /></button>
                      </motion.div>
                    ) : (
                      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
                        <button type="button" onClick={handleFinalSubmit} disabled={loading} className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-[0_16px_40px_-14px_rgba(15,23,42,0.65)] disabled:cursor-not-allowed disabled:opacity-60 sm:px-9">{loading ? <><Loader2 className="animate-spin" size={16} /> Setting up…</> : <><Zap size={15} fill="currentColor" className="text-[#eab308]" /> Finish Setup</>}</button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-1.5 bg-slate-50/60 px-4 pb-4 text-center">
                <Lock size={11} className="shrink-0 text-slate-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Encrypted &amp; stored securely</span>
              </div>
            </div>
          </form>
        </section>
      </motion.div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   REUSABLE COMPONENTS
   ──────────────────────────────────────────────────────────────── */
function FieldLabel({ children }) {
  return <label className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{children}</label>;
}

function SectionLabel({ icon, label, badge, desc }) {
  return (
    <div className="mb-3.5 mt-7 sm:mb-4 sm:mt-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">{icon}</span>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0f172a]">{label}</p>
        {badge && <span className="rounded border border-[#eab308]/25 bg-[#eab308]/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#a16207]">{badge}</span>}
      </div>
      {desc && <p className="ml-8 mt-1.5 text-[13px] leading-relaxed text-[#64748b]">{desc}</p>}
    </div>
  );
}

function SummaryBox({ label, value, active }) {
  return (
    <div className="rounded-xl border border-slate-200/60 bg-white p-3 text-center shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]">
      <p className="mb-1 truncate font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className={`truncate text-[12px] font-bold ${active === true ? "text-emerald-600" : active === false ? "text-slate-400" : "text-[#0f172a]"}`}>{value}</p>
    </div>
  );
}

function StepShell({ eyebrow, title, accent, subtitle, children }) {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" exit="exit">
      <Reveal><StepHeader eyebrow={eyebrow} title={title} accent={accent} subtitle={subtitle} /></Reveal>
      <div className="mt-2">{children}</div>
    </motion.div>
  );
}

function StepHeader({ eyebrow, title, accent, subtitle }) {
  return (
    <div className="mb-2">
      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-400">{eyebrow}</p>
      <h3 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-4xl">{title}{" "}<span className="font-serif font-normal italic text-[#3b82f6]">{accent}</span></h3>
      <div className="mb-3 mt-3 h-1 w-10 rounded-full bg-[#3b82f6]" />
      {subtitle && <p className="text-[14px] leading-relaxed text-[#64748b] sm:text-[15px]">{subtitle}</p>}
    </div>
  );
}

/* Modern Step Counter — mobile cards + desktop vertical connector */
function StepIndicator({ num, title, subtitle, active, done, onClick }) {
  return (
    <button type="button" onClick={onClick} className="relative z-10 flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-2xl p-2 text-left transition-all duration-300 hover:bg-slate-100/50 lg:flex-row lg:items-center lg:gap-3.5">
      <div className={`flex h-8 w-8 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-xl lg:rounded-[14px] text-[12px] lg:text-[14px] font-bold transition-all duration-300 shadow-sm ${active ? "scale-[1.05] border-transparent bg-[#3b82f6] text-white shadow-[0_4px_12px_rgba(59,130,246,0.3)]" : done ? "border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]" : "border border-slate-200/80 bg-white text-[#64748b]"}`}>
        {done ? <Check size={16} strokeWidth={3} className="lg:w-[18px] lg:h-[18px]" /> : num}
      </div>
      <div className="min-w-0 text-center lg:text-left">
        <p className={`truncate text-[11px] lg:text-[14px] font-bold tracking-tight transition-colors ${active ? "text-[#0f172a]" : "text-[#64748b]"}`}>{title}</p>
        <p className="mt-0.5 hidden truncate font-mono text-[8px] lg:text-[9px] uppercase tracking-[0.16em] text-[#64748b] lg:block">{subtitle}</p>
      </div>
    </button>
  );
}

function FeatureBrief({ icon, title, desc }) {
  return (
    <div className="rounded-xl border border-slate-200/60 bg-white/80 p-3.5 backdrop-blur-md transition-all duration-200 hover:border-[#3b82f6]/30 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">{icon}</span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#0f172a]">{title}</span>
      </div>
      <p className="text-[12px] leading-relaxed text-[#64748b]">{desc}</p>
    </div>
  );
}

function SideCheck({ label }) {
  return <div className="flex items-center gap-2 text-[13px] font-medium text-[#64748b]"><CheckCircle2 size={13} className="shrink-0 text-emerald-500" />{label}</div>;
}

export function InputField({ label, placeholder, value, onChange, type = "text", required = false, leftIcon, className = "", error = false }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label && <FieldLabel>{label}{required && <span className="ml-1 text-[#ef4444]">*</span>}</FieldLabel>}
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
        <input type={type} value={value} required={required} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className={`h-11 w-full rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} pr-4 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 ${leftIcon ? "pl-9" : "pl-4"}`} />
      </div>
      {error && <span className="text-[11px] font-medium text-red-600">Please enter a valid value.</span>}
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder, required = false, maxLength = 400, error = false }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <FieldLabel>{label}{required && <span className="ml-1 text-[#ef4444]">*</span>}</FieldLabel>}
      <textarea required={required} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className={`min-h-[92px] w-full resize-none rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} p-4 text-[14px] text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10`} />
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400"><AlignLeft size={11} /> Plain text</span>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">{(value || "").length}/{maxLength}</span>
      </div>
      {error && <span className="text-[11px] font-medium text-red-600">This field is required.</span>}
    </div>
  );
}

export function SelectField({ label, value, onChange, options, suffix = "", leftIcon, className = "", error = false }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
        <select value={value} onChange={(e) => onChange(e.target.value)}
          className={`h-11 w-full cursor-pointer appearance-none rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} pr-9 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 ${leftIcon ? "pl-9" : "pl-4"}`}>
          {options.map((o) => <option key={o} value={o}>{o}{suffix}</option>)}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
      </div>
    </div>
  );
}

export function ImageUpload({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!["image/jpeg","image/png","image/jpg"].includes(file.type)) { toast.error("Format must be PNG or JPG"); return; }
    if (file.size > 2 * 1024 * 1024) { toast.error("Logo must be under 2MB"); return; }
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };
  return (
    <div className="flex flex-col gap-1.5">
      {label && <FieldLabel>{label}</FieldLabel>}
      <label className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 transition-all duration-200 hover:border-[#3b82f6] hover:bg-[#3b82f6]/[0.04]">
        {value ? <img src={value} className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover shadow-sm" alt="Logo preview" /> : <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10"><ImageIcon size={20} className="text-[#3b82f6]" /></span>}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold text-[#0f172a] transition-colors group-hover:text-[#3b82f6]">{value ? "Change logo" : "Upload brand logo"}</span>
          <span className="mt-0.5 block truncate font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">For NFC stand · PNG or JPG · Max 2MB</span>
        </span>
        <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="hidden" />
      </label>
    </div>
  );
}

function ToggleRow({ label, desc, value, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!value)} className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200/60 bg-white p-4 text-left transition-all duration-200 hover:border-[#3b82f6]/30 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
      <span className="min-w-0 flex-1 pr-4"><span className="block text-[14px] font-semibold text-[#0f172a]">{label}</span><span className="mt-0.5 block text-[12.5px] leading-snug text-[#64748b]">{desc}</span></span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-all duration-200 ${value ? "bg-[#3b82f6]" : "bg-slate-200"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-200 ${value ? "left-6" : "left-1"}`} /></span>
    </button>
  );
}

function HardwareCard({ icon, label, value, detail }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white p-4 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-[#3b82f6]/30">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10">{icon}</span>
      <span className="min-w-0"><span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">{label}</span><span className="block truncate text-[14px] font-bold text-[#0f172a]">{value}</span>{detail && <span className="mt-0.5 block truncate text-[12px] text-[#64748b]">{detail}</span>}</span>
    </div>
  );
}

function clampStep(raw) {
  const parsed = parseInt(raw ?? "", 10);
  if (Number.isNaN(parsed)) return 1;
  return Math.min(Math.max(parsed, 1), 4);
}

function OnboardingExperience() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") === "pro" ? "pro" : "smart";
  const hasGoogle = searchParams.get("google") === "1" || searchParams.get("google") === "true";
  const initialGoogleLink = searchParams.get("g") || "";
  return (
    <>
      <motion.header variants={containerVariants} initial="hidden" animate="show" className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-14">
        <Reveal><span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#3b82f6]"><span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /></span>Onboarding · {plan === "pro" ? "Pro" : "Smart"} Plan</span></Reveal>
        <Reveal><h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl md:text-6xl">Set up your review engine in <span className="font-serif font-normal italic text-[#3b82f6]">under two minutes</span></h1></Reveal>
        <Reveal><p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">Four short steps. We configure your profile, print your branded NFC &amp; QR stands, and switch on the AI that turns every visit into a five-star Google review.</p></Reveal>
        <Reveal><div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">{[{icon:<Star size={13} fill="currentColor" />,text:"4.9 avg rating"},{icon:<Shield size={13} />,text:"Reputation shield"},{icon:<Truck size={13} />,text:"48h hardware ship"}].map((chip) => <span key={chip.text} className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500"><span className="text-[#eab308]">{chip.icon}</span>{chip.text}</span>)}</div></Reveal>
      </motion.header>
      <BasicForm plan={plan} hasGoogle={hasGoogle} initialGoogleLink={initialGoogleLink} />
    </>
  );
}

function ConsoleSkeleton() {
  return (
    <div className="mx-auto flex min-h-[520px] w-full max-w-7xl items-center justify-center rounded-[26px] border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md">
      <div className="flex flex-col items-center gap-3"><Loader2 size={22} className="animate-spin text-[#3b82f6]" /><p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">Loading console</p></div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#f8fafc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 12% 6%, rgba(59,130,246,0.10), transparent 55%), radial-gradient(circle at 88% 4%, rgba(234,179,8,0.06), transparent 50%), radial-gradient(circle at 50% 100%, rgba(59,130,246,0.06), transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>
      <Toaster position="top-center" toastOptions={{ style: { background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", border: "1px solid rgba(226,232,240,0.8)", color: "#0f172a", fontSize: "13px", fontWeight: 600, borderRadius: "12px", boxShadow: "0 20px 60px -15px rgba(0,0,0,0.12)" }, success: { iconTheme: { primary: "#3b82f6", secondary: "#ffffff" } }, error: { iconTheme: { primary: "#ef4444", secondary: "#ffffff" } } }} />
      <Suspense fallback={<ConsoleSkeleton />}><OnboardingExperience /></Suspense>
    </main>
  );
}
