// "use client";

// import { useEffect, useState } from "react";
// import Script from "next/script";
// import {
//   ArrowRight,
//   Bot,
//   Check,
//   CheckCircle2,
//   Crown,
//   Loader2,
//   MessageSquareText,
//   Rocket,
//   ShieldCheck,
//   Sparkles,
//   Star,
//   WandSparkles,
//   Zap,
// } from "lucide-react";
// import toast from "react-hot-toast";

// const BILLING_OPTIONS = [
//   {
//     key: "Monthly",
//     label: "1 Month",
//     shortLabel: "Monthly",
//     badge: null,
//     popular: false,
//     description: "Start small and experience.",
//   },
//   {
//     key: "Half-Yearly",
//     label: "6 Months",
//     shortLabel: "6 Months",
//     badge: "10% OFF",
//     popular: true,
//     description: "A smarter plan for consistent.",
//   },
//   {
//     key: "Yearly",
//     label: "1 Year",
//     shortLabel: "Yearly",
//     badge: "15% OFF",
//     popular: false,
//     description: "Best value for long-term.",
//   },
// ];

// const FEATURES = [
//   "AI-Powered Google Review System",
//   "AI Review Writer & Auto Reply",
//   "AI Digital Business Card",
//   "WhatsApp Customer Hub & CRM",
//   "AI Marketing Manager",
//   "AI Brand Studio",
//   "Brand Posting & Content Creation",
//   "Customer Lead Management",
// ];

// function formatPrice(value) {
//   return `₹${Number(value || 0).toLocaleString("en-IN")}`;
// }

// export default function PricingPage() {
//   const [billingCycle, setBillingCycle] = useState("Half-Yearly");
//   const [loading, setLoading] = useState(false);
//   const [prices, setPrices] = useState(null);
//   const [fetchingPrices, setFetchingPrices] = useState(true);

//   const [razorpayLoaded, setRazorpayLoaded] =useState(false);

//   // ==========================================
//   // LOAD FINAL PRICES FROM DATABASE
//   // ==========================================
//   useEffect(() => {
//     let mounted = true;

//     const fetchPricing = async () => {
//       try {
//         const res = await fetch("/api/payment/config", {
//           method: "GET",
//           cache: "no-store",
//         });

//         if (!res.ok) {
//           throw new Error("Unable to load pricing");
//         }

//         const data = await res.json();

//         if (!mounted) return;

//         setPrices({
//           Monthly: Number(data.monthlyPrice),
//           "Half-Yearly": Number(data.halfyearlyPrice),
//           Yearly: Number(data.yearlyPrice),
//         });
//       } catch (error) {
//         console.error("PRICING_ERROR:", error);

//         if (mounted) {
//           setPrices({ error: true });
//         }
//       } finally {
//         if (mounted) {
//           setFetchingPrices(false);
//         }
//       }
//     };

//     fetchPricing();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   const selectedOption =
//     BILLING_OPTIONS.find(
//       (option) => option.key === billingCycle
//     ) || BILLING_OPTIONS[1];

//   // IMPORTANT:
//   // This is already the FINAL price from DB.
//   // No frontend discount calculation.
//   const selectedPrice =
//     prices && !prices.error
//       ? prices[billingCycle]
//       : 0;


//       const handlePayNow = async () => {
//   if (!prices || prices.error) {
//     toast.error("Pricing is currently unavailable.");
//     return;
//   }

//   if (!selectedPrice) {
//     toast.error("Invalid plan price.");
//     return;
//   }

//   setLoading(true);

//   const toastId = toast.loading(
//     "Preparing secure checkout..."
//   );

//   try {
//     const res = await fetch(
//       "/api/payment/create-subscription",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify({
//           billingCycle,
//         }),
//       }
//     );

//     const data = await res.json().catch(() => ({}));

//     if (res.status === 401) {
//       toast.dismiss(toastId);
//       toast.error("Session expired. Please log in.");
//       window.location.href = "/auth";
//       return;
//     }

//     if (!res.ok) {
//       throw new Error(
//         data.error ||
//           "Unable to create your subscription."
//       );
//     }

//     /*
//      * Expected server response:
//      *
//      * {
//      *   subscriptionId: "...",
//      *   amount: 1234,
//      *   key: "rzp_..."
//      * }
//      */

//     if (
//       !data.subscriptionId ||
//       !data.key
//     ) {
//       throw new Error(
//         "Invalid payment configuration."
//       );
//     }

//     toast.dismiss(toastId);
//     toast.loading(
//       "Opening secure payment...",
//       {
//         id: "razorpay-checkout",
//       }
//     );

//     // Razorpay Checkout
//     const options = {
//       key: data.key,

//       subscription_id:
//         data.subscriptionId,

//       name: "BrandSync",

//       description:
//         `BrandSync ${selectedOption.label} subscription`,

//       image: "/blackbglog.png",

//       prefill: {
//         name: data.customer?.name || "",
//         email: data.customer?.email || "",
//         contact: data.customer?.contact || "",
//       },

//       notes: {
//         planType: "Pro",
//         billingCycle,
//       },

//       theme: {
//         color: "#3956BC",
//       },

//       modal: {
//         ondismiss: () => {
//           toast.dismiss("razorpay-checkout");
//           setLoading(false);
//         },
//       },

//       handler: async function (response) {
//         try {
//           toast.dismiss("razorpay-checkout");

//           const verifyToast =
//             toast.loading(
//               "Verifying your payment..."
//             );

//           const verifyResponse =
//             await fetch(
//               "/api/payment/verify",
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type":
//                     "application/json",
//                 },
//                 credentials: "include",
//                 body: JSON.stringify({
//                   razorpaySubscriptionId:
//                     response.razorpay_subscription_id,

//                   razorpayPaymentId:
//                     response.razorpay_payment_id,

//                   razorpaySignature:
//                     response.razorpay_signature,

//                   planType: "Pro",

//                   billingCycle,
//                 }),
//               }
//             );

//           const verifyData =
//             await verifyResponse
//               .json()
//               .catch(() => ({}));

//           toast.dismiss(verifyToast);

//           if (!verifyResponse.ok) {
//             throw new Error(
//               verifyData.error ||
//                 "Payment verification failed."
//             );
//           }

//           toast.success(
//             "Payment successful! Your BrandSync subscription is active."
//           );

//           window.location.href =
//             "/dashboard";
//         } catch (error) {
//           console.error(
//             "RAZORPAY_VERIFY_ERROR:",
//             error
//           );

//           toast.dismiss(
//             "razorpay-checkout"
//           );

//           toast.error(
//             error.message ||
//               "Payment verification failed."
//           );

//           setLoading(false);
//         }
//       },
//     };

//     if (!window.Razorpay) {
//       throw new Error(
//         "Razorpay Checkout is not loaded."
//       );
//     }

//     const razorpay =
//       new window.Razorpay(options);

//     razorpay.open();
//   } catch (error) {
//     console.error(
//       "RAZORPAY_PAYMENT_ERROR:",
//       error
//     );

//     toast.dismiss(toastId);
//     toast.dismiss("razorpay-checkout");

//     toast.error(
//       error.message ||
//         "Unable to start payment."
//     );

//     setLoading(false);
//   }
// };

//   // ==========================================
//   // SKIP PAYMENT
//   // ==========================================
//   const handleSkip = async () => {
//     setLoading(true);

//     const toastId = toast.loading(
//       "Opening BrandSync preview..."
//     );

//     try {
//       const res = await fetch("/api/payment/skip", {
//         method: "POST",
//         credentials: "include",
//       });

//       const data = await res.json().catch(() => ({}));

//       if (res.status === 401) {
//         toast.dismiss(toastId);
//         toast.error("Session expired. Please log in.");
//         window.location.href = "/";
//         return;
//       }

//       if (res.status === 409) {
//         toast.dismiss(toastId);

//         toast.error(
//           data.error ||
//             "You already have an active subscription."
//         );

//         window.location.href = "/dashboard";
//         return;
//       }

//       if (!res.ok) {
//         throw new Error(
//           data.error || "Failed to continue"
//         );
//       }

//       toast.dismiss(toastId);
//       toast.success("Preview mode enabled.");

//       window.location.href = "/dashboard/unlock";
//     } catch (error) {
//       console.error("SKIP_ERROR:", error);

//       toast.dismiss(toastId);

//       toast.error(
//         error.message ||
//           "Unable to open preview mode."
//       );

//       setLoading(false);
//     }
//   };

//   return (
//     <>
// <Script
//   src="https://checkout.razorpay.com/v1/checkout.js"
//   strategy="afterInteractive"
//   onLoad={() => {
//     console.log(
//       "✅ Razorpay Checkout loaded"
//     );
//     setRazorpayLoaded(true);
//   }}
//   onError={() => {
//     console.error(
//       "❌ Razorpay Checkout failed to load"
//     );
//   }}
// />
//     <main className="min-h-[100dvh] overflow-x-hidden bg-[#f7f9fc] font-['Poppins',sans-serif] text-slate-900">
//       {/* Google Font */}
//       <link
//         rel="preconnect"
//         href="https://fonts.googleapis.com"
//       />
//       <link
//         rel="preconnect"
//         href="https://fonts.gstatic.com"
//         crossOrigin="anonymous"
//       />
//       <link
//         href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
//         rel="stylesheet"
//       />

//       {/* Background */}
//       <div className="pointer-events-none fixed inset-0 overflow-hidden">
//         <div className="absolute left-1/2 top-[-180px] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#3956BC]/10 blur-[120px]" />

//         <div className="absolute right-[-180px] top-[30%] h-[400px] w-[400px] rounded-full bg-violet-400/10 blur-[100px]" />

//         <div className="absolute bottom-[-160px] left-[-120px] h-[400px] w-[400px] rounded-full bg-blue-300/10 blur-[100px]" />
//       </div>

//       <div className="relative mx-auto max-w-[1400px] px-4 py-6 sm:px-5 lg:py-10">
//         {/* Header */}
//         <div className="mx-auto max-w-7xl text-center">
//           <div className="inline-flex items-center gap-2 rounded-full border border-[#3956BC]/10 bg-white px-3 py-1.5 text-[10px] font-base  text-[#3956BC] shadow-sm">
//             <Sparkles size={12} />
//             AI-Powered Business Growth
//           </div>

//           <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-5xl">
//             One platform to{" "}
//             <span className="text-[#3956BC]">
//               automate your growth.
//             </span>
//           </h1>

//           <p className="mx-auto mt-4 max-w-2xl text-xs font-medium leading-6 text-slate-500 sm:text-sm">
//             Build your reputation, generate leads, engage
//             customers, and create marketing content with
//             BrandSync's AI-powered business growth platform.
//           </p>
//         </div>

//         {/* Pricing Container */}
//         <div className="mx-auto mt-8 max-w-[1180px]">
//           <div className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-[0_30px_80px_-35px_rgba(15,23,42,0.18)]">
//             <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
//               {/* LEFT */}
//               <div className="relative overflow-hidden bg-slate-950 p-6 text-white sm:p-8 lg:p-10">
//                 <div className="absolute right-[-80px] top-[-80px] h-[240px] w-[240px] rounded-full bg-[#3956BC]/30 blur-[80px]" />

//                 <div className="relative">
//                   <div className="mb-5 inline-flex items-center gap-2 rounded-full
//                    border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-base  text-slate-300">
//                     <Rocket size={10} />
//                     BrandSync Smart Plan
//                   </div>

//                   <h2 className="max-w-md text-2xl font-semibold tracking-tight sm:text-3xl">
//                     Everything your business needs to grow.
//                   </h2>

//                   <p className="mt-3 max-w-md text-[11px] font-medium leading-6 text-slate-400 sm:text-xs">
//                     One AI platform for reputation, CRM,
//                     digital presence, customer engagement
//                     and marketing.
//                   </p>

//                   <div className="mt-7 space-y-3">
//                     {FEATURES.map((feature) => (
//                       <div
//                         key={feature}
//                         className="flex items-center gap-3"
//                       >
//                         <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
//                           <Check size={12} />
//                         </div>

//                         <span className="text-[11px] font-semisemibold text-slate-200">
//                           {feature}
//                         </span>
//                       </div>
//                     ))}
//                   </div>

//                 </div>
//               </div>

//               {/* RIGHT */}
//               <div className="p-5 sm:p-7 lg:p-10">
//                 {fetchingPrices ? (
//                   <div className="flex min-h-[420px] items-center justify-center">
//                     <div className="text-center">
//                       <Loader2
//                         size={26}
//                         className="mx-auto animate-spin text-[#3956BC]"
//                       />

//                       <p className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
//                         Loading plans
//                       </p>
//                     </div>
//                   </div>
//                 ) : prices?.error ? (
//                   <div className="flex min-h-[420px] items-center justify-center">
//                     <div className="max-w-sm text-center">
//                       <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-500">
//                         <ShieldCheck size={20} />
//                       </div>

//                       <h3 className="mt-4 text-sm font-semibold text-slate-900">
//                         Pricing unavailable
//                       </h3>

//                       <p className="mt-2 text-[11px] leading-5 text-slate-500">
//                         We could not load the current BrandSync
//                         pricing configuration.
//                       </p>
//                     </div>
//                   </div>
//                 ) : (
//                   <>
//                     {/* Billing Options */}
//                     <div>
//                       <div className="mb-3 flex items-center justify-between">
//                         <div>
//                           <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
//                             Choose your plan
//                           </p>

//                           <p className="mt-1 text-xs font-base text-slate-900">
//                             Flexible billing for your business
//                           </p>
//                         </div>

//                         <div className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-emerald-600 sm:flex">
//                           <ShieldCheck size={11} />
//                           Secure
//                         </div>
//                       </div>

//                       <div className="grid gap-3 sm:grid-cols-3">
//                         {BILLING_OPTIONS.map((option) => {
//                           const isSelected =
//                             billingCycle === option.key;

//                           // This is the FINAL price from DB.
//                           const finalPrice =
//                             prices[option.key];

//                           return (
//                             <button
//                               key={option.key}
//                               type="button"
//                               disabled={loading}
//                               onClick={() =>
//                                 setBillingCycle(
//                                   option.key
//                                 )
//                               }
//                               className={`relative rounded-2xl border p-4 text-left transition-all active:scale-[0.98] ${
//                                 isSelected
//                                   ? "border-[#3956BC] bg-[#3956BC]/[0.04] shadow-md shadow-blue-500/10"
//                                   : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
//                               }`}
//                             >
//                               {/* Popular */}
//                               {option.popular && (
//                                 <span className="absolute -right-1.5 -top-2 inline-flex items-center gap-1 rounded-full bg-[#3956BC] px-2.5 py-1 text-[8px] font-semibold uppercase tracking-widest text-white shadow-md">
//                                   <Star
//                                     size={9}
//                                     className="fill-current"
//                                   />
//                                   Most Popular
//                                 </span>
//                               )}

//                               <div className="flex items-start justify-between gap-2">
//                                 <div>
//                                   <p className="text-[14px] font-semibold text-slate-900">
//                                     {option.label}
//                                   </p>

//                                   <p className="mt-1 text-[11px] font-medium leading-4 text-slate-400">
//                                     {option.description}
//                                   </p>
//                                 </div>

//                                 {/* ONLY DISCOUNT TAG */}
//                                 {option.badge && (
//                                   <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-semibold uppercase tracking-widest text-emerald-600">
//                                     {option.badge}
//                                   </span>
//                                 )}
//                               </div>

//                               {/* FINAL DB PRICE */}
//                               <div className="mt-5">
//                                 <p className="text-2xl font-semibold tracking-tight text-slate-950">
//                                   {formatPrice(finalPrice)}
//                                 </p>

//                                 <p className="mt-1 text-[9px] font-medium text-slate-400">
//                                   Billed {option.label.toLowerCase()}
//                                 </p>
//                               </div>

//                               <div className="mt-4 flex items-center gap-2">
//                                 <div
//                                   className={`flex h-4 w-4 items-center justify-center rounded-full border ${
//                                     isSelected
//                                       ? "border-[#3956BC] bg-[#3956BC] text-white"
//                                       : "border-slate-300 text-transparent"
//                                   }`}
//                                 >
//                                   <Check size={10} />
//                                 </div>

//                                 <span className="text-[10px] font-semibold text-slate-500">
//                                   {isSelected
//                                     ? "Selected"
//                                     : "Choose plan"}
//                                 </span>
//                               </div>
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>

//                     {/* Selected Plan */}
//                     <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
//                       <div className="flex items-start justify-between gap-4">
//                         <div>
//                           <div className="flex items-center gap-2">
//                             <Crown
//                               size={16}
//                               className="text-[#3956BC]"
//                             />

//                             <span className="text-[10px] font-semibold uppercase tracking-widest text-[#3956BC]">
//                               Selected Plan
//                             </span>
//                           </div>

//                           <h3 className="mt-2 text-base font-semibold text-slate-950">
//                             BrandSync Smart Plan
//                           </h3>

//                           <p className="mt-1 text-[10px] font-medium text-slate-500">
//                             Billed{" "}
//                             {selectedOption.label.toLowerCase()}{" "}
//                             in INR
//                           </p>
//                         </div>

                      
//                       </div>

//                       {/* FINAL DB PRICE */}
//                       <div className="mt-5 flex items-end justify-between gap-4">
//                         <div>
//                           <p className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
//                             Total
//                           </p>

//                           <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">
//                             {formatPrice(selectedPrice)}
//                           </p>
//                         </div>

//                         <div className="hidden text-right sm:block">
//                           <p className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
//                             Billing
//                           </p>

//                           <p className="mt-1 text-xs font-semibold text-slate-700">
//                             {selectedOption.label}
//                           </p>
//                         </div>
//                       </div>

//             <button
//   type="button"
//   onClick={handlePayNow}
//   disabled={loading || !razorpayLoaded}
//   className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#3956BC] py-3.5 text-xs font-semibold text-white transition-all hover:bg-[#2f49a4] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
// >
//   {loading
//     ? "Processing..."
//     : !razorpayLoaded
//       ? "Loading payment..."
//       : "Pay Now"}
// </button>

//                       {/* SKIP */}
//                       <button
//                         type="button"
//                         onClick={handleSkip}
//                         disabled={loading}
//                         className="mt-2 flex w-full items-center justify-center rounded-xl py-3 text-[12px] font-semibold
//                          bg-slate-200 text-slate-600 active:scale-[0.98] disabled:opacity-50"
//                       >
//                         Continue in Preview Mode (skip)
//                       </button>

//                       <div className="mt-4 flex items-start gap-2 rounded-2xl border border-blue-100 bg-blue-50 p-3">
//                         <ShieldCheck
//                           size={14}
//                           className="mt-0.5 shrink-0 text-[#3956BC]"
//                         />

//                         <p className="text-[9px] font-medium leading-5 text-slate-500">
//                           Your selected price is the final price
//                           configured for this billing period. Review the
//                           applicable billing and cancellation terms before
//                           purchase.
//                         </p>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Trust */}
//         <div className="mx-auto mt-5 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[9px] font-semibold uppercase tracking-widest text-slate-400">
//           <span className="inline-flex items-center gap-1.5">
//             <ShieldCheck size={11} />
//             Secure Checkout
//           </span>

//           <span className="inline-flex items-center gap-1.5">
//             <CheckCircle2 size={11} />
//             AI-Powered Tools
//           </span>

//           <span className="inline-flex items-center gap-1.5">
//             <Zap size={11} />
//             Instant Activation
//           </span>
//         </div>
//       </div>
//     </main>
//     </>

//   );
// }



"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import {
  Check,
  CheckCircle2,
  Crown,
  Loader2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";

/* =========================================================
   DEFAULT BRANDSYNC PRICING
   Base price = ₹499 / month

   6 Months  = ₹2,994
   1 Year    = ₹5,988
   2 Years   = ₹11,976
   3 Years   = ₹17,964

   These are fallback values only.
   Database pricing remains the source of truth.
========================================================= */

const EMPTY_PRICES = {
  "Half-Yearly": 0,
  Yearly: 0,
  "Two-Year": 0,
  "Three-Year": 0,
};

/* =========================================================
   BILLING OPTIONS
========================================================= */

const BILLING_OPTIONS = [
  {
    key: "Half-Yearly",
    label: "6 Months",
    shortLabel: "6 Months",
    subLabel: "Standard",
    duration: "6 months",
    description: "Flexible plan for your business.",
    popular: false,
    badge: null,
  },

  {
    key: "Yearly",
    label: "1 Year",
    shortLabel: "1 Year",
    subLabel: "Standard",
    duration: "1 year",
    description: "Best for growing businesses.",
    popular: false,
    badge: null,
  },

  {
    key: "Two-Year",
    label: "2 Years",
    shortLabel: "2 Years",
    subLabel: "Standard",
    duration: "2 years",
    description: "More long-term value.",
    popular: false,
    badge: null,
  },

  {
    key: "Three-Year",
    label: "Custom Plan",
    shortLabel: "3 Years",
    subLabel: "Custom",
    duration: "3 years",
    description: "Long-term custom business plan.",
    popular: true,
    badge: "MOST POPULAR",
  },
];

/* =========================================================
   LEFT SIDE FEATURES
========================================================= */

const FEATURES = [
  "AI-Powered Google Review System",
  "AI Review Writer & Auto Reply",
  "AI Digital Business Card",
  "WhatsApp Customer Hub & CRM",
  "AI Marketing Manager",
  "AI Brand Studio",
  "Brand Posting & Content Creation",
  "Customer Lead Management",
];

/* =========================================================
   COMPARISON FEATURES
========================================================= */

const COMPARISON_FEATURES = [
  "Guaranteed Leads",
  "Business Listing",
  "Smart Lead System",
  "Competitors Analysis",
  "Payment Gateway Integration",
];

/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return "₹0";
  }

  return `₹${amount.toLocaleString("en-IN")}`;
}

/* =========================================================
   NORMALIZE API PRICES
========================================================= */

function normalizePrices(data) {
  const halfYearly = Number(data?.halfyearlyPrice);
  const yearly = Number(data?.yearlyPrice);
  const twoYear = Number(data?.biennialPrice);
  const threeYear = Number(data?.triennialPrice);

  if (
    !Number.isFinite(halfYearly) ||
    halfYearly <= 0 ||
    !Number.isFinite(yearly) ||
    yearly <= 0 ||
    !Number.isFinite(twoYear) ||
    twoYear <= 0 ||
    !Number.isFinite(threeYear) ||
    threeYear <= 0
  ) {
    throw new Error(
      "Invalid pricing configuration received from database."
    );
  }

  return {
    "Half-Yearly": halfYearly,
    Yearly: yearly,
    "Two-Year": twoYear,
    "Three-Year": threeYear,
  };
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function PricingPage() {
  const [billingCycle, setBillingCycle] =
    useState("Half-Yearly");

  const [loading, setLoading] =
    useState(false);

  const [prices, setPrices] =
    useState(null);

  const [fetchingPrices, setFetchingPrices] =
    useState(true);

  const [razorpayLoaded, setRazorpayLoaded] =
    useState(false);

  /* =======================================================
     LOAD DATABASE PRICING
  ======================================================= */

  useEffect(() => {
    let mounted = true;

    const fetchPricing = async () => {
      try {
        const response = await fetch(
          "/api/payment/config",
          {
            method: "GET",
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load pricing."
          );
        }

        const data =
          await response.json();

        if (!mounted) return;

        setPrices(
          normalizePrices(data)
        );
      } catch (error) {
        console.error(
          "PRICING_ERROR:",
          error
        );

        /*
          Keep the correct default pricing visible
          even when the config API temporarily fails.
        */

        if (mounted) {
          setPrices(null);

toast.error(
  "Unable to load current pricing."
);
        }
      } finally {
        if (mounted) {
          setFetchingPrices(false);
        }
      }
    };

    fetchPricing();

    return () => {
      mounted = false;
    };
  }, []);

  /* =======================================================
     SELECTED PLAN
  ======================================================= */

  const selectedOption =
    BILLING_OPTIONS.find(
      (option) =>
        option.key === billingCycle
    ) ||
    BILLING_OPTIONS[0];

  const selectedPrice =
    prices?.[billingCycle] || 0;

  /* =======================================================
     PAY NOW
  ======================================================= */

 const handlePayNow = async () => {
  /* =====================================================
     1. BASIC VALIDATION
  ===================================================== */

  if (!prices) {
    toast.error(
      "Pricing is still loading."
    );
    return;
  }

  if (
    !selectedPrice ||
    Number(selectedPrice) <= 0
  ) {
    toast.error(
      "Invalid plan price."
    );
    return;
  }

  if (!billingCycle) {
    toast.error(
      "Please select a billing plan."
    );
    return;
  }

  if (!razorpayLoaded) {
    toast.error(
      "Razorpay is still loading. Please wait."
    );
    return;
  }

  /* =====================================================
     2. PREVENT DOUBLE CLICK
  ===================================================== */

  if (loading) {
    return;
  }

  setLoading(true);

  const toastId = toast.loading(
    "Preparing secure checkout..."
  );

  try {
    /* ===================================================
       3. CREATE SUBSCRIPTION ON SERVER

       IMPORTANT:
       Only billingCycle is sent.

       The server reads the real price
       from the plans table.
    =================================================== */

    const response = await fetch(
      "/api/payment/create-subscription",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        credentials: "include",

        cache: "no-store",

        body: JSON.stringify({
          billingCycle,
        }),
      }
    );

    /* ===================================================
       4. READ RESPONSE
    =================================================== */

    const data =
      await response
        .json()
        .catch(() => ({}));

    /* ===================================================
       5. AUTH ERROR
    =================================================== */

    if (response.status === 401) {
      toast.dismiss(
        toastId
      );

      toast.error(
        "Session expired. Please log in again."
      );

      window.location.href =
        "/auth";

      return;
    }

    /* ===================================================
       6. CONFLICT / ACTIVE SUBSCRIPTION
    =================================================== */

    if (response.status === 409) {
      toast.dismiss(
        toastId
      );

      toast.error(
        data?.error ||
          "You already have an active subscription."
      );

      setLoading(false);

      return;
    }

    /* ===================================================
       7. OTHER API ERRORS
    =================================================== */

    if (!response.ok) {
      throw new Error(
        data?.error ||
          "Unable to create your subscription."
      );
    }

    /* ===================================================
       8. VALIDATE SERVER RESPONSE
    =================================================== */

    if (
      !data?.subscriptionId ||
      !data?.key
    ) {
      throw new Error(
        "Invalid Razorpay subscription configuration received from server."
      );
    }

    /* ===================================================
       9. VALIDATE SERVER AMOUNT

       The server is authoritative.
    =================================================== */

    const serverAmount =
      Number(
        data?.amount
      );

    if (
      !Number.isFinite(
        serverAmount
      ) ||
      serverAmount <= 0
    ) {
      throw new Error(
        "Invalid payment amount received from server."
      );
    }

    /* ===================================================
       10. OPTIONAL FRONTEND/SERVER PRICE CHECK

       This is ONLY a safety check.

       The server amount remains authoritative.
    =================================================== */

    const frontendAmount =
      Number(
        selectedPrice
      );

    if (
      Number.isFinite(
        frontendAmount
      ) &&
      frontendAmount !==
        serverAmount
    ) {
      console.warn(
        "BRANDSYNC PRICE MISMATCH",
        {
          billingCycle,
          frontendAmount,
          serverAmount,
        }
      );
    }

    /* ===================================================
       11. CLOSE PREPARATION TOAST
    =================================================== */

    toast.dismiss(
      toastId
    );

    toast.loading(
      "Opening secure Razorpay checkout...",
      {
        id: "razorpay-checkout",
      }
    );

    /* ===================================================
       12. RAZORPAY CHECKOUT OPTIONS

       IMPORTANT:
       Do NOT use image: "/blackbglog.png"
       on localhost because Razorpay's hosted
       checkout cannot access localhost assets.
    =================================================== */

    const options = {
      key:
        data.key,

      subscription_id:
        data.subscriptionId,

      name:
        "BrandSync",

      description:
        `BrandSync ${selectedOption.label} subscription`,

      prefill: {
        name:
          data?.customer?.name ||
          "",

        email:
          data?.customer?.email ||
          "",

        contact:
          data?.customer?.contact ||
          "",
      },

      notes: {
        planType:
          data?.planName ||
          "BrandSync",

        billingCycle,

        amount:
          String(
            serverAmount
          ),
      },

      theme: {
        color:
          "#3956BC",
      },

      modal: {
        ondismiss: () => {
          toast.dismiss(
            "razorpay-checkout"
          );

          setLoading(false);
        },
      },

      /* =================================================
         13. PAYMENT SUCCESS
      ================================================= */

      handler:
        async (
          razorpayResponse
        ) => {
          try {
            /* =========================================
               VALIDATE RAZORPAY RESPONSE
            ========================================= */

            const razorpaySubscriptionId =
              String(
                razorpayResponse?.razorpay_subscription_id ||
                  ""
              ).trim();

            const razorpayPaymentId =
              String(
                razorpayResponse?.razorpay_payment_id ||
                  ""
              ).trim();

            const razorpaySignature =
              String(
                razorpayResponse?.razorpay_signature ||
                  ""
              ).trim();

            if (
              !razorpaySubscriptionId ||
              !razorpayPaymentId ||
              !razorpaySignature
            ) {
              throw new Error(
                "Razorpay returned incomplete payment verification details."
              );
            }

            /* =========================================
               CLOSE CHECKOUT TOAST
            ========================================= */

            toast.dismiss(
              "razorpay-checkout"
            );

            const verifyToast =
              toast.loading(
                "Verifying your payment..."
              );

            /* =========================================
               VERIFY PAYMENT ON SERVER
            ========================================= */

            const verifyResponse =
              await fetch(
                "/api/payment/verify",
                {
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  credentials:
                    "include",

                  cache: "no-store",

                  body: JSON.stringify({
                    razorpaySubscriptionId,

                    razorpayPaymentId,

                    razorpaySignature,

                    planType:
                      data?.planName ||
                      "BrandSync",

                    billingCycle,
                  }),
                }
              );

            const verifyData =
              await verifyResponse
                .json()
                .catch(
                  () => ({})
                );

            toast.dismiss(
              verifyToast
            );

            /* =========================================
               VERIFICATION ERROR
            ========================================= */

            if (
              !verifyResponse.ok
            ) {
              throw new Error(
                verifyData?.error ||
                  "Payment verification failed."
              );
            }

            /* =========================================
               SUCCESS
            ========================================= */

            toast.success(
              "Payment successful! Your BrandSync subscription is active."
            );

            window.location.href =
              "/dashboard";
          } catch (
            error
          ) {
            console.error(
              "RAZORPAY_VERIFY_ERROR:",
              error
            );

            toast.dismiss(
              "razorpay-checkout"
            );

            toast.error(
              error?.message ||
                "Payment verification failed."
            );

            setLoading(false);
          }
        },
    };

    /* ===================================================
       14. VERIFY RAZORPAY SDK
    =================================================== */

    if (
      typeof window ===
        "undefined" ||
      typeof window.Razorpay !==
        "function"
    ) {
      throw new Error(
        "Razorpay Checkout is not loaded."
      );
    }

    /* ===================================================
       15. CREATE CHECKOUT
    =================================================== */

    const razorpay =
      new window.Razorpay(
        options
      );

    /* ===================================================
       16. RAZORPAY ERROR HANDLER

       Helpful for the 400 errors you were seeing.
    =================================================== */

    if (
      typeof razorpay.on ===
      "function"
    ) {
      razorpay.on(
        "payment.failed",
        (response) => {
          console.error(
            "RAZORPAY_PAYMENT_FAILED:",
            response
          );

          toast.dismiss(
            "razorpay-checkout"
          );

          toast.error(
            response?.error
              ?.description ||
              "Razorpay payment failed."
          );

          setLoading(false);
        }
      );
    }

    /* ===================================================
       17. OPEN CHECKOUT
    =================================================== */

    razorpay.open();
  } catch (
    error
  ) {
    console.error(
      "RAZORPAY_PAYMENT_ERROR:",
      error
    );

    toast.dismiss(
      toastId
    );

    toast.dismiss(
      "razorpay-checkout"
    );

    toast.error(
      error?.message ||
        "Unable to start payment."
    );

    setLoading(false);
  }
};

  /* =======================================================
     SKIP PAYMENT
  ======================================================= */

  const handleSkip = async () => {
    setLoading(true);

    const toastId =
      toast.loading(
        "Opening BrandSync preview..."
      );

    try {
      const response = await fetch(
        "/api/payment/skip",
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data =
        await response
          .json()
          .catch(() => ({}));

      if (response.status === 401) {
        toast.dismiss(toastId);

        toast.error(
          "Session expired. Please log in again."
        );

        window.location.href = "/";

        return;
      }

      if (response.status === 409) {
        toast.dismiss(toastId);

        toast.error(
          data?.error ||
            "You already have an active subscription."
        );

        window.location.href =
          "/dashboard";

        return;
      }

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to continue."
        );
      }

      toast.dismiss(toastId);

      toast.success(
        "Preview mode enabled."
      );

      window.location.href =
        "/dashboard/unlock";
    } catch (error) {
      console.error(
        "SKIP_ERROR:",
        error
      );

      toast.dismiss(toastId);

      toast.error(
        error?.message ||
          "Unable to open preview mode."
      );

      setLoading(false);
    }
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      {/* ===================================================
          RAZORPAY SCRIPT
      =================================================== */}

      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log(
            "✅ Razorpay Checkout loaded"
          );

          setRazorpayLoaded(true);
        }}
        onError={() => {
          console.error(
            "❌ Razorpay Checkout failed to load"
          );

          setRazorpayLoaded(false);
        }}
      />

      <main className="min-h-[100dvh] w-full overflow-x-hidden bg-[#f7f9fc] font-['Poppins',sans-serif] text-slate-900">
        {/* =================================================
            FONT
        ================================================= */}

        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        {/* =================================================
            BACKGROUND
        ================================================= */}

        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-140px] h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#3956BC]/10 blur-[90px] sm:top-[-180px] sm:h-[500px] sm:w-[700px] sm:blur-[120px]" />

          <div className="absolute right-[-150px] top-[35%] h-[280px] w-[280px] rounded-full bg-violet-400/10 blur-[90px] sm:right-[-180px] sm:h-[400px] sm:w-[400px] sm:blur-[100px]" />

          <div className="absolute bottom-[-100px] left-[-100px] h-[300px] w-[300px] rounded-full bg-blue-300/10 blur-[90px] sm:bottom-[-160px] sm:left-[-120px] sm:h-[400px] sm:w-[400px] sm:blur-[100px]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] px-3 py-5 sm:px-5 sm:py-7 lg:px-8 lg:py-10">
          {/* =================================================
              HEADER
          ================================================= */}

          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3956BC]/10 bg-white px-3 py-1.5 text-[9px] font-semibold text-[#3956BC] shadow-sm sm:text-[10px]">
              <Sparkles size={11} />

              AI-Powered Business Growth
            </div>

            <h1 className="mx-auto mt-3 max-w-3xl text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-slate-950 sm:mt-4 sm:text-4xl lg:text-5xl">
              One platform to{" "}
              <span className="text-[#3956BC]">
                automate your growth.
              </span>
            </h1>

            <p className="mx-auto mt-3 max-w-2xl px-2 text-[11px] font-medium leading-5 text-slate-500 sm:mt-4 sm:px-0 sm:text-sm sm:leading-6">
              Build your reputation, generate leads,
              engage customers, and create marketing
              content with BrandSync's AI-powered business
              growth platform.
            </p>
          </div>

          {/* =================================================
              MAIN PRICING
          ================================================= */}

          <div className="mx-auto mt-6 w-full max-w-[1240px] sm:mt-8">
            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.18)] sm:rounded-[2rem]">
              {/* =================================================
                  DESKTOP / TABLET TWO-PANEL LAYOUT
              ================================================= */}

              <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
                {/* ===============================================
                    LEFT PANEL
                =============================================== */}

                <div className="relative overflow-hidden bg-slate-950 p-5 text-white sm:p-7 lg:p-9">
                  <div className="absolute right-[-90px] top-[-90px] h-[220px] w-[220px] rounded-full bg-[#3956BC]/30 blur-[75px]" />

                  <div className="relative">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-semibold text-slate-300 sm:mb-5 sm:text-[10px]">
                      <Rocket size={10} />

                      BrandSync Smart Plan
                    </div>

                    <h2 className="max-w-md text-xl font-semibold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
                      Everything your business needs to grow.
                    </h2>

                    <p className="mt-3 max-w-md text-[10px] font-medium leading-5 text-slate-400 sm:text-xs sm:leading-6">
                      One AI platform for reputation, CRM,
                      digital presence, customer engagement
                      and marketing.
                    </p>

                    <div className="mt-6 space-y-3 sm:mt-7">
                      {FEATURES.map(
                        (feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
                              <Check size={11} />
                            </div>

                            <span className="text-[10px] font-semibold leading-5 text-slate-200 sm:text-[11px]">
                              {feature}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* ===============================================
                    RIGHT PANEL
                =============================================== */}

                <div className="p-3 sm:p-6 lg:p-9">
                  {fetchingPrices ? (
                    <div className="flex min-h-[420px] items-center justify-center">
                      <div className="text-center">
                        <Loader2
                          size={26}
                          className="mx-auto animate-spin text-[#3956BC]"
                        />

                        <p className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                          Loading plans
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* =========================================
                          PLAN HEADER
                      ========================================= */}

                 

<div>
  <div className="mb-4 flex items-center justify-between gap-3 px-1">
    <div>
      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:text-[10px]">
        Choose Your Plan
      </p>

      <p className="mt-1 text-[12px] font-semibold text-slate-900 sm:text-sm">
        Simple pricing. No hidden charges.
      </p>
    </div>

    <div className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-widest text-emerald-600 sm:flex">
      <ShieldCheck size={11} />
      Secure
    </div>
  </div>

  {/* =================================================
      RESPONSIVE PLAN CARDS
  ================================================= */}

  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
    {BILLING_OPTIONS.map((option) => {
      const isSelected =
        billingCycle === option.key;

      const price =
        prices?.[option.key] || 0;

      return (
        <button
          key={option.key}
          type="button"
          disabled={loading}
          onClick={() =>
            setBillingCycle(option.key)
          }
          className={`relative w-full rounded-2xl border p-4 text-left transition-all active:scale-[0.99] ${
            isSelected
              ? "border-[#3956BC] bg-[#3956BC]/[0.035] shadow-md shadow-blue-500/10"
              : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
          }`}
        >
          {/* MOST POPULAR */}

          {option.popular && (
            <div className="absolute right-3 top-0 -translate-y-1/2">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#3956BC] to-violet-600 px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider text-white shadow-sm">
                <Star
                  size={8}
                  className="fill-current"
                />

                Most Popular
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            {/* LEFT */}

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-[#3956BC] bg-[#3956BC] text-white"
                      : "border-slate-300 text-transparent"
                  }`}
                >
                  <Check size={11} />
                </div>

                <div>
                  <p
                    className={`text-[14px] font-semibold ${
                      isSelected
                        ? "text-[#3956BC]"
                        : "text-slate-900"
                    }`}
                  >
                    {option.label}
                  </p>

                  <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                    {option.subLabel}
                  </p>
                </div>
              </div>

              <p className="mt-2 pl-7 text-[10px] leading-4 text-slate-500">
                {option.description}
              </p>

              {option.key === "Three-Year" && (
                <p className="mt-2 ml-7 inline-flex rounded-full bg-[#3956BC]/10 px-2 py-1 text-[7px] font-semibold uppercase tracking-widest text-[#3956BC]">
                  3-Year Pricing
                </p>
              )}
            </div>

            {/* RIGHT — PRICE */}

            <div className="shrink-0 text-right">
              <p className="text-[22px] font-bold tracking-tight text-slate-950 sm:text-2xl">
                {formatPrice(price)}
              </p>

              <p className="mt-0.5 text-[8px] font-medium text-slate-400">
                ₹499 / month
              </p>
            </div>
          </div>
        </button>
      );
    })}
  </div>
</div>

                      {/* =================================================
                          SELECTED PLAN
                      ================================================= */}

                      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:mt-5 sm:rounded-3xl sm:p-6">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <Crown
                                size={15}
                                className="shrink-0 text-[#3956BC]"
                              />

                              <span className="text-[9px] font-semibold uppercase tracking-widest text-[#3956BC] sm:text-[10px]">
                                Selected Plan
                              </span>
                            </div>

                            <h3 className="mt-2 truncate text-[15px] font-semibold text-slate-950 sm:text-base">
                              {selectedOption.key ===
                              "Three-Year"
                                ? "BrandSync Custom Plan"
                                : `BrandSync ${selectedOption.label}`}
                            </h3>

                            <p className="mt-1 text-[9px] font-medium text-slate-500 sm:text-[10px]">
                              {selectedOption.key ===
                              "Three-Year"
                                ? "3-year pricing"
                                : `Billed ${selectedOption.duration}`}
                            </p>
                          </div>

                          {selectedOption.popular && (
                            <div className="shrink-0 rounded-full bg-[#3956BC]/10 px-2 py-1 text-[7px] font-semibold uppercase tracking-widest text-[#3956BC]">
                              Popular
                            </div>
                          )}
                        </div>

                        {/* =============================================
                            TOTAL
                        ============================================= */}

                        <div className="mt-4 flex items-end justify-between gap-4 sm:mt-5">
                          <div>
                            <p className="text-[8px] font-semibold uppercase tracking-widest text-slate-400">
                              Total
                            </p>

                            <p className="mt-1 text-[28px] font-semibold tracking-tight text-slate-950 sm:text-3xl">
                              {formatPrice(
                                selectedPrice
                              )}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-[8px] font-semibold uppercase tracking-widest text-slate-400">
                              Billing
                            </p>

                            <p className="mt-1 text-[10px] font-semibold text-slate-700 sm:text-xs">
                              {
                                selectedOption.duration
                              }
                            </p>
                          </div>
                        </div>

                        {/* =============================================
                            PAY NOW
                        ============================================= */}

                        <button
                          type="button"
                          onClick={
                            handlePayNow
                          }
                          disabled={
                            loading ||
                            !razorpayLoaded ||
                            !selectedPrice
                          }
                          className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#3956BC] px-4 text-[12px] font-semibold text-white transition-all hover:bg-[#2f49a4] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:mt-5 sm:min-h-[52px]"
                        >
                          {loading
                            ? "Processing..."
                            : !razorpayLoaded
                              ? "Loading Payment..."
                              : `Pay ${formatPrice(
                                  selectedPrice
                                )}`}
                        </button>

                        {/* =============================================
                            PREVIEW MODE
                        ============================================= */}

                        <button
                          type="button"
                          onClick={
                            handleSkip
                          }
                          disabled={
                            loading
                          }
                          className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-200 px-4 text-[11px] font-semibold text-slate-600 transition-all hover:bg-slate-300 active:scale-[0.98] disabled:opacity-50"
                        >
                          Continue in Preview Mode
                        </button>

                        {/* =============================================
                            PAYMENT NOTICE
                        ============================================= */}

                        <div className="mt-3 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 sm:mt-4 sm:rounded-2xl">
                          <ShieldCheck
                            size={13}
                            className="mt-0.5 shrink-0 text-[#3956BC]"
                          />

                          <p className="text-[8px] font-medium leading-4 text-slate-500 sm:text-[9px] sm:leading-5">
                            Your selected plan price is the final
                            amount configured for this billing
                            period. Payment is securely processed
                            through Razorpay.
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              TRUST
          ================================================= */}

          <div className="mx-auto mt-4 flex max-w-4xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-2 text-center text-[7px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:mt-5 sm:gap-x-6 sm:text-[9px]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={10} />
              Secure Checkout
            </span>

            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={10} />
              AI-Powered Tools
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Zap size={10} />
              Instant Activation
            </span>
          </div>
        </div>
      </main>
    </>
  );
}