// "use client";

// import { useState } from "react";
// import { ShieldCheck, CreditCard, Lock, Loader2, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// export default function CheckoutClient({ plan }) {
//   const [loading, setLoading] = useState(false);
//   const [resetting, setResetting] = useState(false);

//   const planDetails = {
//     basic: { name: "Basic", price: "399" },
//     pro: { name: "Pro", price: "799" },
//     business: { name: "Business", price: "999" },
//   };

//   const selected = planDetails[plan] || { name: plan, price: "0" };

//   async function goBack() {
//     setResetting(true);
//     try {
//       await fetch("/api/plan/reset", { method: "POST" });
//       localStorage.clear();
//       sessionStorage.clear();
//       window.location.replace("/auth?reset=true"); 
//     } catch (err) {
//       window.location.replace("/auth?reset=true");
//     }
//   }

//   async function payNow() {
//     setLoading(true);
//     try {
//       const res = await fetch("/api/checkout/complete", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ plan }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Payment failed");

//       toast.success("Payment successful! Redirecting...");
//       setTimeout(() => {
//         window.location.href = data.next; 
//       }, 1000);
//     } catch (err) {
//       toast.error(err.message);
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-6 font-['Poppins',sans-serif]">
//       <Toaster position="top-center" />
      
//       <div className="max-w-[420px] w-full">
    
//         {/* HEADER */}
//         <div className="text-center mb-8">
//             <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-50 text-[#3957BB] mb-4">
//                 <ShieldCheck size={24} />
//             </div>
//             <h1 className="text-[24px] font-bold text-slate-900">Secure Checkout</h1>
//             <p className="text-[14px] font-medium text-slate-400 mt-1">Transaction Gateway</p>
//         </div>

//         {/* ORDER SUMMARY */}
//         <div className="bg-white border border-slate-100 rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden mb-6">
//             <div className="p-6 border-b border-slate-50 bg-slate-50/50">
//                 <div className="flex justify-between items-center mb-1">
//                     <span className="text-[14px] font-medium text-slate-400">Subscription</span>
//                     <span className="text-[14px] font-semibold text-[#3957BB]">Billed monthly</span>
//                 </div>
//                 <div className="flex justify-between items-end">
//                     <h2 className="text-[12px] font-bold text-slate-900">{selected.name} tier</h2>
//                     <div className="text-right">
//                         <span className="text-[14px] font-bold text-slate-900">₹{selected.price}</span>
//                         <span className="text-[10px] font-medium text-slate-400 ml-1">/mo</span>
//                     </div>
//                 </div>
//             </div>

//             <div className="p-6 space-y-4">
//                 <div className="flex items-center gap-3 text-[12px] font-medium text-slate-600">
//                     <CheckCircle2 size={14} className="text-emerald-500" />
//                     <span>Instant access to Business Console</span>
//                 </div>
//                 <div className="flex items-center gap-3 text-[12px] font-medium text-slate-600">
//                     <CheckCircle2 size={14} className="text-emerald-500" />
//                     <span>NFC asset activation enabled</span>
//                 </div>
//                 <div className="pt-4 border-t border-slate-50">
//                     <div className="flex justify-between items-center text-slate-900 font-bold text-[14px]">
//                         <span>Total due</span>
//                         <span>₹{selected.price}</span>
//                     </div>
//                 </div>
//             </div>
//         </div>

//         {/* PAYMENT ACTION */}
//         <div className="space-y-4">
//             <button
//                 onClick={payNow}
//                 disabled={loading || resetting}
//                 className="w-full bg-[#3957BB] text-white py-5 rounded-2xl text-[14px] font-semibold shadow-xl shadow-blue-100 flex items-center justify-center gap-3 hover:bg-slate-900 transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
//             >
//                 {loading ? (
//                     <Loader2 className="animate-spin" size={16} />
//                 ) : (
//                     <>Complete payment <ArrowRight size={16} /></>
//                 )}
//             </button>

//             <div className="flex items-center justify-center gap-4 text-[12px] font-medium text-slate-400">
//                 <div className="flex items-center gap-1"><Lock size={10} /> Encrypted</div>
//                 <div className="w-1 h-1 bg-slate-200 rounded-full" />
//                 <div className="flex items-center gap-1"><CreditCard size={10} /> Secure Stripe</div>
//             </div>
//         </div>
//       </div>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import { 
  ShieldCheck, CreditCard, Lock, Loader2, 
  ArrowRight, CheckCircle2, ArrowLeft, Sparkles, Layers 
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function CheckoutClient({ plan }) {
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);

  // We keep this to determine the price, but we won't show the name in the UI
  const planDetails = {
    basic: { price: "399" },
    pro: { price: "799" },
    business: { price: "999" },
  };

  const selected = planDetails[plan] || { price: "399" };

  async function goBack() {
    setResetting(true);
    try {
      await fetch("/api/plan/reset", { method: "POST" });
      localStorage.clear();
      sessionStorage.clear();
      window.location.replace("/auth?reset=true"); 
    } catch (err) {
      window.location.replace("/auth?reset=true");
    }
  }

  async function payNow() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment failed");

      toast.success("Payment successful! Redirecting...");
      setTimeout(() => {
        window.location.href = data.next; 
      }, 1000);
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 font-['Poppins',sans-serif] bg-[#FAFBFD] relative overflow-hidden selection:bg-[#3956BC]/10">
      <Toaster position="top-right" />
      
      {/* Precision Geometric Hexagonal Background Pattern (Matched to Plans Page) */}
      <div 
        className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='49' viewBox='0 0 28 49' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.47v12.81l11 6.35 11-6.35V17.47L14 11.11 3 17.47z' fill='%233956BC'/%3E%3C/svg%3E")` }} 
      />
      
      <div className="w-full max-w-md relative z-10 flex flex-col space-y-5">
        
        {/* Top Navigation / Back Button */}
        <button 
          type="button"
          onClick={goBack}
          disabled={loading || resetting}
          className="flex items-center gap-2 text-[12px] font-semibold text-slate-500 hover:text-[#3956BC] transition-all group w-fit cursor-pointer border-none bg-transparent p-1 disabled:opacity-50 self-start lg:-ml-2"
        >
          <div className="p-1.5 bg-white rounded-xl border border-slate-200 shadow-sm group-hover:border-[#3956BC]/40 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          </div>
          <span>{resetting ? "Disconnecting Core..." : "Go Back / Change Selection"}</span>
        </button>

        {/* Brand Header */}
        <div className="flex items-center gap-2.5 pb-2">
         
            <div className="flex items-center gap-2.5">
              <img 
                src="/assets/logobrandsync.png" 
                alt="BrandSync Logo"
                className="h-20 sm:h-20 w-auto object-contain" 
              />
            </div>
        </div>

        {/* Focused Checkout Box */}
        <div className="bg-white border-0.4 border-[#3956BC] rounded-md shadow-[0_20px_50px_-15px_rgba(57,86,188,0.06)] p-5 sm:p-6 md:p-7 relative overflow-hidden transition-all duration-300">
          
          {/* Active Standard Badge */}
          <div className="absolute top-0 right-0 bg-emerald-50 text-emerald-600 px-3.5 py-1 rounded-bl-xl text-[9px] font-bold uppercase tracking-widest border-l border-b border-emerald-100/50 flex items-center gap-1">
            <ShieldCheck size={10} />
            Encrypted
          </div>

          {/* Header Context */}
          <div className="mb-5 pb-5 border-b border-slate-100">
            <div className="flex items-center gap-1.5 text-[#3956BC] font-bold text-[10px] uppercase tracking-wider mb-1">
              <Sparkles size={12} className="animate-pulse" />
              <span>Checkout Protocol</span>
            </div>
            
            {/* Generic Name Replacement */}
            <h3 className="text-xl font-[700] text-slate-900 tracking-tight">System Console License</h3>
            
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl sm:text-4xl font-[800] tracking-tight text-slate-900">₹{selected.price}</span>
              <span className="text-xs font-semibold text-slate-400">/ month</span>
            </div>
          </div>

          {/* Feature Points Content */}
          <div className="space-y-3.5 mb-6">
            <div className="flex items-start gap-3 text-[13px] font-medium text-slate-700">
                <CheckCircle2 size={16} className="text-[#3956BC] shrink-0 mt-0.5" />
                <span>Instant access to Business Console & AI Pipeline</span>
            </div>
            <div className="flex items-start gap-3 text-[13px] font-medium text-slate-700">
                <CheckCircle2 size={16} className="text-[#3956BC] shrink-0 mt-0.5" />
                <span>NFC hardware asset activation enabled</span>
            </div>
            <div className="flex items-start gap-3 text-[13px] font-medium text-slate-700">
                <CheckCircle2 size={16} className="text-[#3956BC] shrink-0 mt-0.5" />
                <span>24/7 Monitoring & Syncing</span>
            </div>
            
            <div className="pt-4 mt-2 border-t border-dashed border-slate-200">
                <div className="flex justify-between items-center text-slate-900 font-bold text-[15px]">
                    <span>Total due today</span>
                    <span>₹{selected.price}</span>
                </div>
            </div>
          </div>

          {/* Implementation Core Button */}
          <button
            type="button"
            onClick={payNow}
            disabled={loading || resetting}
            className="w-full py-4 rounded-xl text-[14px] font-semibold transition-all duration-300 flex items-center justify-center gap-2 bg-[#3956BC] text-white hover:bg-slate-900 shadow-md active:scale-[0.98] disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <>
                <span>Complete Payment Authorization</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>

        {/* Footer Security Badges */}
        <div className="flex items-center justify-center gap-4 text-[11px] font-medium text-slate-400 pt-2 pb-6 lg:pb-0">
            <div className="flex items-center gap-1.5"><Lock size={12} /> 256-bit Encryption</div>
            <div className="w-1 h-1 bg-slate-200 rounded-full" />
            <div className="flex items-center gap-1.5"><CreditCard size={12} /> Secure Stripe Gateway</div>
        </div>

      </div>
    </main>
  );
}