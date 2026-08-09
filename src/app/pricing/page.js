// "use client";

// import { useState, useEffect } from "react";
// import { Check, ArrowRight, Shield, Zap, Loader2, AlertTriangle } from "lucide-react";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";

// export default function PricingPage() {
//   const [isYearly, setIsYearly] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const [prices, setPrices] = useState(null); 
//   const [fetchingPrices, setFetchingPrices] = useState(true);
//   const router = useRouter();

//   // Fetch dynamic pricing from database
//   useEffect(() => {
//     router.refresh();
    
//     fetch("/api/plan/config")
//       .then(async (res) => {
//         if (!res.ok) throw new Error("Pricing missing");
//         return res.json();
//       })
//       .then((data) => {
//         setPrices({ monthly: data.monthlyPrice, yearly: data.yearlyPrice });
//         setFetchingPrices(false);
//       })
//       .catch(() => {
//         setPrices({ error: true }); 
//         setFetchingPrices(false);
//       });
//   }, [router]);

//   const handlePayNow = async () => {
//     setLoading(true);
//     toast.loading("Processing payment...");
    
//     try {
//       const res = await fetch("/api/plan/dummy-pay", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include", 
//         body: JSON.stringify({ 
//           billingCycle: isYearly ? "yearly" : "monthly" 
//         }),
//       });

//       const data = await res.json().catch(() => ({}));

//       if (res.status === 401) {
//         toast.dismiss();
//         toast.error("Session expired. Please log in.");
//         window.location.href = "/";
//         return;
//       }

//       if (res.ok) {
//         toast.dismiss();
//         toast.success("Payment Successful!");
//         window.location.href = "/dashboard";
//       } else {
//         throw new Error(data.error || "Payment failed");
//       }
//     } catch (error) {
//       toast.dismiss();
//       toast.error(error.message || "Something went wrong");
//       setLoading(false);
//     }
//   };

//   const handleSkip = async () => {
//     setLoading(true);
//     toast.loading("Setting up your dashboard...");
    
//     try {
//       const res = await fetch("/api/plan/skip", { 
//         method: "POST",
//         credentials: "include", 
//       });
      
//       if (res.status === 401) {
//         toast.dismiss();
//         toast.error("Session expired. Please log in.");
//         window.location.href = "/";
//         return;
//       }

//       if (res.ok) {
//         toast.dismiss();
//         toast.success("Dashboard unlocked!");
//         window.location.href = "/dashboard";
//       } else {
//         throw new Error("Failed to skip");
//       }
//     } catch (error) {
//       toast.dismiss();
//       toast.error("Failed to skip payment. Please try again.");
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-[100dvh] w-full bg-[#F8FAFC] flex flex-col justify-center items-center px-4 font-['Poppins'] selection:bg-[#3956BC] selection:text-white relative overflow-hidden">
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-48 bg-[#3956BC]/5 blur-3xl rounded-full pointer-events-none" />

//       <div className="w-full max-w-[900px] flex flex-col items-center z-10">
//         <div className="text-center max-w-xl mb-4 sm:mb-6 mt-2">
//           <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50/80 border border-blue-100 text-[#3956BC] text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-3 sm:mb-4">
//             <Zap size={12} className="fill-current" /> Simple Pricing
//           </div>
//           <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl text-slate-900 leading-tight tracking-tight mb-2 sm:mb-3">
//             Automate your reviews & <br className="hidden sm:block" />
//             <span className="text-[#3956BC]">grow your business.</span>
//           </h1>
//           <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto hidden sm:block">
//             Choose the billing cycle that fits your needs. Upgrade, downgrade, or cancel anytime.
//           </p>
//         </div>

//         <div className="w-full bg-white rounded-[1.5rem] shadow-2xl shadow-slate-200/50 ring-1 ring-slate-100 overflow-hidden flex flex-col md:flex-row">
          
//           <div className="flex-1 p-5 sm:p-6 lg:p-8 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50 flex flex-col justify-center">
//             <h3 className="text-lg font-bold sm:text-xl text-slate-900 mb-1 sm:mb-2">BrandSync Smart Plan</h3>
//             <p className="text-xs sm:text-sm text-slate-500 mb-3 sm:mb-5">Everything you need to put your marketing and review generation on autopilot.</p>
            
//             <div className="space-y-2.5 sm:space-y-3">
//               {[
//                 "AI-Powered Review System & Auto Reply", 
//                 "AI-Powered Digital Card (Mini Website)", 
//                 "Brand Posting", 
//                 "AI Marketing Manager",
//                 "WhatsApp Integration with Customer Connect"
//               ].map((feature, idx) => (
//                 <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700">
//                   <div className="shrink-0 w-5 h-5 rounded-full bg-emerald-100/50 flex items-center justify-center border border-emerald-200/50">
//                     <Check size={12} className="text-emerald-600" />
//                   </div>
//                   <span className="leading-snug">{feature}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex-1 p-5 sm:p-6 lg:p-8 flex flex-col justify-center bg-white min-h-[300px]">
//             {fetchingPrices ? (
//               <div className="flex flex-col items-center justify-center h-full opacity-50">
//                 <Loader2 size={24} className="animate-spin text-[#3956BC] mb-2" />
//                 <p className="text-xs font-mono tracking-widest uppercase text-slate-400">Loading Pricing</p>
//               </div>
//             ) : prices?.error ? (
//               <div className="flex flex-col items-center justify-center h-full text-center">
//                 <AlertTriangle size={32} className="text-red-400 mb-3" />
//                 <p className="text-sm font-semibold text-slate-800 mb-1">Pricing Configuration Error</p>
//                 <p className="text-xs text-slate-500">The admin has not set up the prices in the database yet. Please contact support.</p>
//               </div>
//             ) : (
//               <>
//                 <div className="flex justify-center md:justify-start mb-5 sm:mb-6">
//                   <div className="relative flex items-center p-1 bg-slate-100/80 rounded-full border border-slate-200/50">
//                     <button
//                       onClick={() => setIsYearly(false)}
//                       className={`relative w-24 sm:w-28 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 z-10 ${
//                         !isYearly ? "text-slate-900 shadow-sm bg-white" : "text-slate-500 hover:text-slate-700"
//                       }`}
//                     >
//                       Monthly
//                     </button>
//                     <button
//                       onClick={() => setIsYearly(true)}
//                       className={`relative w-24 sm:w-28 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 z-10 flex items-center justify-center gap-1.5 ${
//                         isYearly ? "text-slate-900 shadow-sm bg-white" : "text-slate-500 hover:text-slate-700"
//                       }`}
//                     >
//                       Yearly
//                     </button>
//                     <div className="absolute -top-3 -right-2 sm:-right-4 bg-amber-400 text-amber-950 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm transform rotate-6 border border-amber-300 z-20">
//                       Save ~16%
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mb-5 sm:mb-6">
//                   <div className="flex items-end gap-1.5 mb-0.5">
//                     <span className="text-4xl sm:text-5xl text-slate-900 tracking-tighter font-medium transition-all duration-300">
//                       ₹{isYearly ? prices.yearly.toLocaleString() : prices.monthly.toLocaleString()}
//                     </span>
//                     <span className="text-sm sm:text-base text-slate-500 font-medium mb-1 sm:mb-1.5">
//                       / {isYearly ? "year" : "month"}
//                     </span>
//                   </div>
//                   <p className="text-xs sm:text-sm text-slate-400">Billed {isYearly ? "annually" : "monthly"} in INR.</p>
//                 </div>

//                 <div className="flex flex-col gap-2 sm:gap-2.5">
//                   <button
//                     onClick={handlePayNow}
//                     disabled={loading}
//                     className="w-full py-3 sm:py-3.5 rounded-xl text-sm sm:text-base font-medium flex items-center justify-center gap-2 bg-[#3956BC] text-white hover:bg-[#2d4499] hover:shadow-xl hover:shadow-[#3956BC]/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group"
//                   >
//                     {loading ? "Processing..." : "Pay Now"} 
//                     {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
//                   </button>
                  
//                   <button
//                     onClick={handleSkip}
//                     disabled={loading}
//                     className="w-full py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
//                   >
//                     Skip for now
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>

//         <div className="mt-4 sm:mt-6 flex justify-center items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-slate-400 font-medium mb-2">
//           <Shield size={14} className="text-emerald-500/80" />
//           <span>Guaranteed Safe & Secure Checkout via AES-256</span>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { Check, ArrowRight, Shield, Zap, Loader2, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState("Monthly");
  const [loading, setLoading] = useState(false);
  const [prices, setPrices] = useState(null); 
  const [fetchingPrices, setFetchingPrices] = useState(true);
  const router = useRouter();

  // Fetch dynamic pricing from database
  useEffect(() => {
    router.refresh();
    
    fetch("/api/plan/config")
      .then(async (res) => {
        if (!res.ok) throw new Error("Pricing missing");
        return res.json();
      })
      .then((data) => {
        setPrices({ 
          "Monthly": data.monthlyPrice, 
          "Quarterly": data.quarterlyPrice,
          "Half-Yearly": data.halfyearlyPrice,
          "Yearly": data.yearlyPrice
        });
        setFetchingPrices(false);
      })
      .catch(() => {
        setPrices({ error: true }); 
        setFetchingPrices(false);
      });
  }, [router]);

  const handlePayNow = async () => {
    setLoading(true);
    toast.loading("Processing payment...");
    
    try {
      const res = await fetch("/api/plan/dummy-pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify({ 
          planType: "Pro",
          billingCycle: billingCycle,
          amount: prices[billingCycle]
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        toast.dismiss();
        toast.error("Session expired. Please log in.");
        window.location.href = "/";
        return;
      }

      if (res.ok) {
        toast.dismiss();
        toast.success("Payment Successful! Welcome to Pro.");
        window.location.href = "/dashboard";
      } else {
        throw new Error(data.error || "Payment failed");
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error.message || "Something went wrong");
      setLoading(false);
    }
  };

  const handleSkip = async () => {
    setLoading(true);
    toast.loading("Setting up your dashboard...");
    
    try {
      const res = await fetch("/api/plan/skip", { 
        method: "POST",
        credentials: "include", 
      });
      
      if (res.status === 401) {
        toast.dismiss();
        toast.error("Session expired. Please log in.");
        window.location.href = "/";
        return;
      }

      if (res.ok) {
        toast.dismiss();
        toast.success("Dashboard unlocked!");
        window.location.href = "/dashboard";
      } else {
        throw new Error("Failed to skip");
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to skip payment. Please try again.");
      setLoading(false);
    }
  };

  const cycles = ["Monthly", "Quarterly", "Half-Yearly", "Yearly"];

  return (
    <div className="h-[100dvh] w-full bg-[#F8FAFC] flex flex-col justify-center items-center px-4 font-['Poppins'] selection:bg-[#3956BC] selection:text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-48 bg-[#3956BC]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="w-full max-w-[900px] flex flex-col items-center z-10">
        <div className="text-center max-w-xl mb-4 sm:mb-6 mt-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50/80 border border-blue-100 text-[#3956BC] text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-3 sm:mb-4">
            <Zap size={12} className="fill-current" /> Simple Pricing
          </div>
          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl text-slate-900 leading-tight tracking-tight mb-2 sm:mb-3">
            Automate your reviews & <br className="hidden sm:block" />
            <span className="text-[#3956BC]">grow your business.</span>
          </h1>
        </div>

        <div className="w-full bg-white rounded-[1.5rem] shadow-2xl shadow-slate-200/50 ring-1 ring-slate-100 overflow-hidden flex flex-col md:flex-row">
          
          <div className="flex-1 p-5 sm:p-6 lg:p-8 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50 flex flex-col justify-center">
            <h3 className="text-lg font-bold sm:text-xl text-slate-900 mb-1 sm:mb-2">BrandSync Smart Plan</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-3 sm:mb-5">Everything you need to put your marketing and review generation on autopilot.</p>
            
            <div className="space-y-2.5 sm:space-y-3">
              {[
                "AI-Powered Review System & Auto Reply", 
                "AI-Powered Digital Card (Mini Website)", 
                "Brand Posting", 
                "AI Marketing Manager",
                "WhatsApp Integration with Customer Connect"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700">
                  <div className="shrink-0 w-5 h-5 rounded-full bg-emerald-100/50 flex items-center justify-center border border-emerald-200/50">
                    <Check size={12} className="text-emerald-600" />
                  </div>
                  <span className="leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 p-5 sm:p-6 lg:p-8 flex flex-col justify-center bg-white min-h-[300px]">
            {fetchingPrices ? (
              <div className="flex flex-col items-center justify-center h-full opacity-50">
                <Loader2 size={24} className="animate-spin text-[#3956BC] mb-2" />
                <p className="text-xs font-mono tracking-widest uppercase text-slate-400">Loading Pricing</p>
              </div>
            ) : prices?.error ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <AlertTriangle size={32} className="text-red-400 mb-3" />
                <p className="text-sm font-semibold text-slate-800 mb-1">Pricing Configuration Error</p>
                <p className="text-xs text-slate-500">The admin has not set up the prices in the database yet.</p>
              </div>
            ) : (
              <>
                {/* 4-Option Cycle Toggle */}
                <div className="flex justify-center md:justify-start mb-5 sm:mb-6">
                  <div className="relative flex items-center p-1 bg-slate-100/80 rounded-xl border border-slate-200/50 overflow-x-auto hide-scrollbar w-full">
                    {cycles.map((c) => (
                      <button
                        key={c}
                        onClick={() => setBillingCycle(c)}
                        className={`flex-1 min-w-[80px] py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all duration-300 ${
                          billingCycle === c ? "text-slate-900 shadow-sm bg-white" : "text-slate-500 hover:text-slate-700"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-5 sm:mb-6">
                  <div className="flex items-end gap-1.5 mb-0.5">
                    <span className="text-4xl sm:text-5xl text-slate-900 tracking-tighter font-medium transition-all duration-300">
                      ₹{prices[billingCycle]?.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">Billed {billingCycle.toLowerCase()} in INR.</p>
                </div>

                <div className="flex flex-col gap-2 sm:gap-2.5">
                  <button
                    onClick={handlePayNow}
                    disabled={loading}
                    className="w-full py-3 sm:py-3.5 rounded-xl text-sm sm:text-base font-medium flex items-center justify-center gap-2 bg-[#3956BC] text-white hover:bg-[#2d4499] hover:shadow-xl hover:shadow-[#3956BC]/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {loading ? "Processing..." : "Pay Now (Test Mode)"} 
                    {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                  
                  <button
                    onClick={handleSkip}
                    disabled={loading}
                    className="w-full py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    Skip for now
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}