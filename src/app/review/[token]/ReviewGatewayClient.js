
// "use client";

// import { useState, useEffect, useCallback } from "react";
// import {
//   CheckCircle2,
//   ArrowRight,
//   Send,
//   AlertCircle,
//   MapPin,
//   RefreshCw,
//   ShieldCheck,
//   User,
//   Sparkles,
//   MessageSquare,
// } from "lucide-react";

// /* =========================================================
//    HELPERS
// ========================================================= */

// function cleanText(value) {
//   return String(value || "").trim();
// }

// function createScanId() {
//   try {
//     if (
//       typeof crypto !== "undefined" &&
//       typeof crypto.randomUUID === "function"
//     ) {
//       return crypto.randomUUID();
//     }
//   } catch {
//     // fallback below
//   }
//   return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
// }

// /* =========================================================
//    COMPONENT
// ========================================================= */

// export default function ReviewGatewayClient({
//   shopName,
//   googleReviewUrl,
//   token,
//   sourceTag,
//   autoKeywords = [],
//   category,
//   brandColor = "#3956BC",
//   aiLanguage = "English",
//   usePersonalization = true,
// })  {
//   /* =======================================================
//      STATE
//   ======================================================== */
//   const [rating, setRating] = useState(0);
//   const [hoveredStar, setHoveredStar] = useState(0);
//   const [customerName, setCustomerName] = useState("");
//   const [reviewText, setReviewText] = useState("");
//   const [isGeneratingReview, setIsGeneratingReview] = useState(false);
//   const [publicSubmitting, setPublicSubmitting] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const [nameError, setNameError] = useState(false);
//   const [generatedOnce, setGeneratedOnce] = useState(false);

//   /* =======================================================
//      PRIVATE FEEDBACK
//   ======================================================== */
//   const [privateFeedback, setPrivateFeedback] = useState("");
//   const [customerPhone, setCustomerPhone] = useState("");
//   const [submittedPrivate, setSubmittedPrivate] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [privateTags, setPrivateTags] = useState([]);

//   /* =======================================================
//      UNIQUE SCAN
//   ======================================================== */
//   const [scanId] = useState(createScanId);

//   /* =======================================================
//      BRAND
//   ======================================================== */
//   const accent = /^#[0-9a-f]{6}$/i.test(brandColor) ? brandColor : "#3956BC";

//   /* =======================================================
//      NEGATIVE FEEDBACK OPTIONS
//   ======================================================== */
//   const negativeTags = [
//     "Slow Service",
//     "Staff Behavior",
//     "Quality Issue",
//     "High Prices",
//     "Unclean Environment",
//     "Not as Expected",
//   ];

//   /* =======================================================
//      REGISTER SCAN
//   ======================================================== */
// useEffect(() => {
//   if (!token) return;

//   fetch("/api/reviews/signal", {
//     method: "POST",
//     headers: {
//       "Content-Type":
//         "application/json",
//     },
//     body: JSON.stringify({
//       token,
//       actionType: "SCAN",
//       sourceTag,
//     }),
//   }).catch((error) => {
//     console.error(
//       "SCAN_SIGNAL_ERROR:",
//       error
//     );
//   });
// }, [token, sourceTag]);

//   /* =======================================================
//      RATING TEXT
//   ======================================================== */
//   const getRatingText = () => {
//     const current = hoveredStar || rating;
//     if (current === 5) return "Excellent!";
//     if (current === 4) return "Great!";
//     if (current === 3) return "Good";
//     if (current === 2) return "Disappointing";
//     if (current === 1) return "Poor";
//     return "Tap a star to rate";
//   };

//   /* =======================================================
//      AI REVIEW GENERATION
//   ======================================================== */
// const generateAiReview =
//   useCallback(
//     async (nextRating) => {
//       if (Number(nextRating) < 3) {
//         return "";
//       }

//       setIsGeneratingReview(true);
//       setCopied(false);
//       setGeneratedOnce(false);

//       try {
//         const response =
//           await fetch(
//             "/api/reviews/generate",
//             {
//               method: "POST",
//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },

//               body: JSON.stringify({
//                 token,
//                 rating: nextRating,
//                 selectedTags: [],
//                 customerText: "",
//                 customerName,
//                 scanId,
//               }),
//             }
//           );

//         const data =
//           await response
//             .json()
//             .catch(() => null);

//         if (!response.ok) {
//           throw new Error(
//             data?.error ||
//               "Unable to generate the review."
//           );
//         }

//         const generated =
//           cleanText(
//             data?.reviewText
//           );

//         if (!generated) {
//           throw new Error(
//             "AI returned an empty review."
//           );
//         }

//         setTimeout(() => {
//           setReviewText(
//             generated
//           );
//           setGeneratedOnce(true);
//           setIsGeneratingReview(false);
//         }, 1200);

//         return generated;
//       } catch (error) {
//         console.error(
//           "AI_REVIEW_GENERATION_ERROR:",
//           error
//         );

//         setReviewText("");

//         alert(
//           "Unable to prepare the review right now. Please try again."
//         );

//         setIsGeneratingReview(
//           false
//         );

//         return "";
//       }
//     },
//     [
//       token,
//       customerName,
//       category,
//       aiLanguage,
//       scanId,
//     ]
//   );

//   /* =======================================================
//      RATING
//   ======================================================== */
//   const handleRating = async (stars) => {
//     setRating(stars);
//     setCopied(false);
//     setNameError(false);
//     setReviewText("");
//     setGeneratedOnce(false);

//   fetch("/api/reviews/signal", {
//   method: "POST",
//   headers: {
//     "Content-Type":
//       "application/json",
//   },
//   body: JSON.stringify({
//     token,
//     starRating: stars,
//     actionType: "RATING",
//     sourceTag,
//   }),
// }).catch((error) =>
//   console.error(
//     "RATING_SIGNAL_ERROR:",
//     error
//   )
// );

//     if (stars >= 3) {
//       await generateAiReview(stars);
//     }
//   };

//   /* =======================================================
//      SAVE & GOOGLE
//   ======================================================== */
// const saveReviewToDatabase =
//   async () => {
//     const response =
//       await fetch(
//         "/api/reviews/save",
//         {
//           method: "POST",

//           headers: {
//             "Content-Type":
//               "application/json",
//           },

//           body: JSON.stringify({
//             token,

//             starRating:
//               rating,

//             reviewText,

//             customerName:
//               cleanText(
//                 customerName
//               ) || null,

//             selectedChips: [],

//             actionType:
//               "REVIEW_SUBMIT",

//             sourceTag,

//             keywordUsed: null,

//             scanId,
//           }),
//         }
//       );

//     const payload =
//       await response
//         .json()
//         .catch(() => ({}));

//     if (!response.ok) {
//       throw new Error(
//         payload?.error ||
//           "Review could not be saved."
//       );
//     }

//     return payload;
//   };

//  const copyAndGoToGoogle = async () => {
//   if (!cleanText(reviewText)) {
//     alert(
//       "Please wait for the review to finish generating."
//     );
//     return;
//   }

//   if (
//     !googleReviewUrl ||
//     cleanText(googleReviewUrl).length < 5
//   ) {
//     alert(
//       "This business has not configured a Google review link yet."
//     );
//     return;
//   }

//   setPublicSubmitting(true);

//   try {
//     await saveReviewToDatabase();

//     await navigator.clipboard
//       .writeText(reviewText)
//       .catch(() => {});

//     setCopied(true);

//     setTimeout(() => {
//       window.location.assign(
//         googleReviewUrl
//       );
//     }, 700);
//   } catch (error) {
//     console.error(
//       "PUBLIC_REVIEW_PREPARE_ERROR:",
//       error
//     );

//     alert(
//       "Your review could not be prepared. Please try again."
//     );

//     setPublicSubmitting(false);
//   }
// };

//   /* =======================================================
//      PRIVATE FEEDBACK SUBMISSION
//   ======================================================== */
//   const togglePrivateTag = (tag) => {
//     setPrivateTags((current) =>
//       current.includes(tag)
//         ? current.filter((item) => item !== tag)
//         : [...current, tag].slice(0, 4)
//     );
//   };

//   const submitPrivateFeedback = async () => {
//     const hasContent = cleanText(privateFeedback) || privateTags.length > 0;
//     if (!hasContent) return;

//     setIsProcessing(true);
//     try {
//       const response = await fetch("/api/reviews/shield", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           token,
//           rating,
//           feedback: privateFeedback,
//           customerPhone,
//           customerName,
//           selectedTags: privateTags,
//           sourceTag,
//         })
//       });

//       const data = await response.json().catch(() => null);
//       if (!response.ok) {
//         throw new Error(data?.error || "Failed to submit feedback.");
//       }
//       setSubmittedPrivate(true);
//     } catch (error) {
//       console.error("PRIVATE_FEEDBACK_ERROR:", error);
//       alert(error?.message || "Failed to submit feedback.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   /* =======================================================
//      RENDER
//   ======================================================== */
//   return (
//     <div className="h-[100dvh] w-full flex flex-col items-center justify-center p-3 relative overflow-hidden bg-slate-50 font-sans">
      
//       {/* ---------------------------------------------------
//           AMBIENT BACKGROUND GRADIENTS
//       ---------------------------------------------------- */}
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent pointer-events-none" />
//       <div
//         className="absolute -top-32 -right-32 h-96 w-96 rounded-full blur-[100px] pointer-events-none opacity-50"
//         style={{ backgroundColor: accent }}
//       />
//       <div className="absolute -bottom-32 -left-32 h-76 w-96 rounded-full bg-blue-300/30 blur-[100px] pointer-events-none" />

//       {/* ---------------------------------------------------
//           MAIN CONTAINER
//       ---------------------------------------------------- */}
//       <div className="relative w-full max-w-[600px] flex flex-col items-center z-10">

//         {/* CONTAINER WITHOUT BACKGROUND OR BORDERS */}
//         <div className="w-full flex flex-col max-h-[90vh] overflow-hidden">
          
//           {/* HEADER WITH LOGO INSIDE */}
//           <div className={`px-5 text-center transition-all duration-500 ${rating === 0 ? "pt-0 mb-2" : "pt-2"}`}>
//             <div className={`flex justify-center transition-all duration-500 ${rating === 0 ? "mb-6" : "mb-3"}`}>
//               <img
//                 src="/whitebglogo.png"
//                 alt="BrandSync"
//                 className="h-9 w-auto object-contain mix-blend-multiply"
//               />
//             </div>
//             <h1 className="text-2xl font-semibold text-slate-900 mb-1">
//               {shopName}
//             </h1>
//             <p className="text-sm text-slate-500 font-medium">
//               How was your experience with us?
//             </p>
//           </div>

//           {/* RATING */}
//           <div className={`px-5 transition-all duration-500 ${rating === 0 ? "pt-6" : "pt-3"}`}>
//             <div className="flex justify-center gap-2">
//               {[1, 2, 3, 4, 5].map((star) => {
//                 const isActive = star <= (hoveredStar || rating);
//                 return (
//                   <button
//                     key={star}
//                     type="button"
//                     onClick={() => handleRating(star)}
//                     onMouseEnter={() => setHoveredStar(star)}
//                     onMouseLeave={() => setHoveredStar(0)}
//                     className="group relative transition-all duration-300 active:scale-90 hover:scale-110"
//                     aria-label={`${star} star rating`}
//                   >
//                     <svg
//                       viewBox="0 0 24 24"
//                       className={`h-11 w-11 sm:h-12 sm:w-12 transition-transform duration-300 ${
//                         isActive ? "scale-110" : ""
//                       }`}
//                       fill={isActive ? "#FBBF24" : "transparent"}
//                       stroke={isActive ? "#F59E0B" : "#94A3B8"}
//                       strokeWidth="1.5"
//                       strokeLinejoin="round"
//                     >
//                       <path d="M12 2.8l2.76 5.59 6.17.9-4.46 4.35 1.05 6.14L12 16.88 6.48 19.78l1.05-6.14L3.07 9.29l6.17-.9L12 2.8z" />
//                     </svg>
//                   </button>
//                 );
//               })}
//             </div>
//             <div
//               className={`text-center mt-4 text-sm font-semibold transition-colors duration-300 ${
//                 rating === 0
//                   ? "text-slate-400 animate-pulse"
//                   : rating <= 2
//                   ? "text-rose-500"
//                   : "text-emerald-500"
//               }`}
//             >
//               {getRatingText()}
//             </div>
//           </div>

//           {/* DIVIDER: Only shows if rating > 0 */}
//           {rating > 0 && <div className="mx-5 mt-4 border-t border-slate-200/80" />}

//           {/* ===============================================
//               3-5 STARS: PUBLIC REVIEW & AI GEN
//           ================================================ */}
//           {rating >= 3 && (
//             <div className="px-5 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-4 overflow-y-auto">
              
//               {/* OPTIONAL NAME */}
//               <div className="space-y-1.5">
//                 <div className="flex items-center justify-between px-1">
//                   <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
//                     <User size={14} style={{ color: accent }} />
//                     Your Name
//                   </label>
//                   <span className="text-[10px] font-medium text-slate-500 bg-slate-200/50 px-2 py-0.5 rounded-full">
//                     Optional
//                   </span>
//                 </div>
//                 <input
//                   type="text"
//                   value={customerName}
//                   onChange={(e) => handleNameChange(e.target.value)}
//                   placeholder="Enter your name to personalize..."
//                   className={`w-full rounded-2xl border bg-white/60 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all ${
//                     nameError
//                       ? "border-red-300 ring-2 ring-red-100/50"
//                       : "border-slate-200 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100/50"
//                   }`}
//                 />
//               </div>

//               {/* AI REVIEW SECTION */}
//               <div>
//                 <div className="flex items-center justify-between mb-2 px-1">
//                   <div className="flex items-center gap-1.5">
//                     <Sparkles size={15} style={{ color: accent }} />
//                     <p className="text-sm font-semibold text-slate-900">
//                       Your AI Review
//                     </p>
//                   </div>
//                   {generatedOnce && !isGeneratingReview && (
//                     <span className="inline-flex items-center gap-1 rounded-full bg-blue-100/50 border border-blue-200 px-2 py-1 text-[10px] text-blue-700">
//                       <Sparkles size={10} />
//                       AI Generated
//                     </span>
//                   )}
//                 </div>

//                 {isGeneratingReview ? (
//                   /* --- GEMINI STYLE AI LOADING STATE --- */
//                   <div className="relative overflow-hidden h-[140px] rounded-2xl border border-slate-100 bg-white flex flex-col items-center justify-center p-4 text-center">
//                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-80" />
                    
//                     <div className="relative z-10 flex flex-col items-center w-full">
//                       <div className="h-10 w-10 rounded-full bg-white border border-purple-100 flex items-center justify-center mb-3">
//                         <Sparkles
//                           size={18}
//                           className="text-purple-500 animate-[spin_3s_linear_infinite]"
//                         />
//                       </div>
                      
//                       <p className="text-xs font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-pulse">
//                         Crafting your perfect review...
//                       </p>
                      
//                       <div className="w-full mt-4 space-y-2.5 px-4">
//                         <div className="h-2 bg-slate-200/60 rounded-full w-full animate-pulse" />
//                         <div className="h-2 bg-slate-200/60 rounded-full w-5/6 mx-auto animate-pulse" style={{ animationDelay: "150ms" }} />
//                       </div>
//                     </div>
//                   </div>
//                 ) : (
//                   /* --- GENERATED TEXT AREA --- */
//                   <textarea
//                     value={reviewText}
//                     onChange={(e) => setReviewText(e.target.value)}
//                     placeholder="Your beautifully written review will appear here..."
//                     className="w-full h-[140px] rounded-2xl border border-slate-200 bg-white/60 px-4 py-3 text-sm leading-relaxed text-slate-700 placeholder:text-slate-400 outline-none resize-none transition-all focus:bg-white focus:border-slate-300 focus:ring-2 focus:ring-slate-100/50"
//                   />
//                 )}

//                 {!isGeneratingReview && reviewText && (
//                   <div className="mt-2 px-1 flex items-center justify-between">
//                     <p className="text-[11px] text-slate-500">
//                       Feel free to edit before continuing.
//                     </p>
//                     <span className="text-[10px] text-slate-500 bg-slate-200/50 px-2 py-0.5 rounded-full">
//                       {reviewText.length} chars
//                     </span>
//                   </div>
//                 )}
//               </div>

//               {/* GOOGLE SUBMIT BUTTON */}
//               <button
//                 type="button"
//                 onClick={copyAndGoToGoogle}
//                 disabled={publicSubmitting || isGeneratingReview || !reviewText.trim()}
//                 style={!copied && !isGeneratingReview && reviewText.trim() ? { backgroundColor: accent } : undefined}
//                 className={`mt-2 w-full rounded-2xl px-5 py-3.5 text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed ${
//                   isGeneratingReview || !reviewText.trim()
//                     ? "bg-slate-200 text-slate-500"
//                     : copied
//                     ? "bg-emerald-500"
//                     : "hover:-translate-y-0.5"
//                 }`}
//               >
//                 {publicSubmitting && !copied ? (
//                   <>
//                     <RefreshCw size={16} className="animate-spin" />
//                     Preparing Google...
//                   </>
//                 ) : copied ? (
//                   <>
//                     <CheckCircle2 size={16} />
//                     Copied! Opening Google...
//                     <ArrowRight size={16} />
//                   </>
//                 ) : (
//                   <>
//                     Post to Google
//                     <ArrowRight size={16} />
//                   </>
//                 )}
//               </button>

//               <div className="flex items-start gap-2.5 rounded-xl bg-blue-100/30 border border-blue-200/50 px-3 py-2.5">
//                 <ShieldCheck size={14} className="text-blue-500 shrink-0 mt-0.5" />
//                 <p className="text-[10px] leading-relaxed text-slate-600">
//                   Your text has been securely saved. We will copy it to your clipboard and seamlessly redirect you to the Google Review page.
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* ===============================================
//               1-2 STARS: PRIVATE FEEDBACK
//           ================================================ */}
//           {rating > 0 && rating <= 2 && (
//             <div className="px-5 py-4 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-4 overflow-y-auto">
//               {submittedPrivate ? (
//                 <div className="text-center py-4">
//                   <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100/50 border border-emerald-200 text-emerald-600 grid place-items-center mb-4">
//                     <CheckCircle2 size={24} />
//                   </div>
//                   <h2 className="text-xl font-semibold text-slate-900 mb-1">
//                     Thank You
//                   </h2>
//                   <p className="text-sm text-slate-500 mb-4">
//                     Your feedback has been sent directly to our management team. We appreciate you helping us improve.
//                   </p>
//                   {customerPhone.trim() && (
//                     <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-700">
//                       <MessageSquare size={12} />
//                       Expect a WhatsApp reply within 24h
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <>
//                   <div className="text-center mb-2">
//                     <div className="mx-auto h-12 w-12 rounded-full bg-rose-100/50 border border-rose-200 text-rose-500 grid place-items-center mb-3">
//                       <AlertCircle size={22} />
//                     </div>
//                     <h2 className="text-lg font-semibold text-slate-900">
//                       We're sorry to hear that.
//                     </h2>
//                     <p className="mt-1 text-xs text-slate-500">
//                       Please let management know what went wrong so we can fix it.
//                     </p>
//                   </div>

//                   {/* PRIVATE TAGS */}
//                   <div className="flex flex-wrap justify-center gap-1.5">
//                     {negativeTags.map((tag) => {
//                       const isSelected = privateTags.includes(tag);
//                       return (
//                         <button
//                           key={tag}
//                           type="button"
//                           onClick={() => togglePrivateTag(tag)}
//                           className={`rounded-full border px-3 py-1.5 text-xs transition-all duration-200 ${
//                             isSelected
//                               ? "bg-rose-500 border-rose-500 text-white"
//                               : "bg-white/60 border-slate-200 text-slate-600 hover:bg-slate-100/50"
//                           }`}
//                         >
//                           {isSelected && <span className="mr-1 inline-block">✓</span>}
//                           {tag}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {/* PRIVATE MESSAGE */}
//                   <textarea
//                     value={privateFeedback}
//                     onChange={(e) => setPrivateFeedback(e.target.value)}
//                     placeholder="Please tell us exactly what happened..."
//                     className="w-full h-[100px] rounded-2xl border border-slate-200 bg-white/60 px-4 py-3 text-sm resize-none outline-none focus:bg-white focus:border-slate-300 focus:ring-2 focus:ring-slate-100/50 transition-all"
//                   />

//                   {/* PHONE */}
//                   <input
//                     type="tel"
//                     value={customerPhone}
//                     onChange={(e) => setCustomerPhone(e.target.value)}
//                     placeholder="Your WhatsApp number (optional)"
//                     className="w-full rounded-2xl border border-slate-200 bg-white/60 px-4 py-3 text-sm outline-none focus:bg-white focus:border-slate-300 focus:ring-2 focus:ring-slate-100/50 transition-all"
//                   />

//                   {/* SEND */}
//                   <button
//                     type="button"
//                     onClick={submitPrivateFeedback}
//                     disabled={isProcessing || (!privateFeedback.trim() && privateTags.length === 0)}
//                     className="w-full rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all hover:bg-slate-800 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {isProcessing ? (
//                       <>
//                         <RefreshCw size={16} className="animate-spin" />
//                         Sending securely...
//                       </>
//                     ) : (
//                       <>
//                         Send Feedback to Management
//                         <Send size={16} />
//                       </>
//                     )}
//                   </button>
//                 </>
//               )}
//             </div>
//           )}
//         </div>

//         {/* FOOTER / SOURCE (Dynamically spaced) */}
//         <div className={`text-center transition-all duration-500 ${rating === 0 ? "mt-8" : "mt-2"}`}>
//           <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
//             <ShieldCheck size={14} />
//             Secure feedback gateway
//           </p>
//           {sourceTag && (
//             <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-slate-400 bg-slate-200/50 px-2 py-0.5 rounded-md">
//               <MapPin size={10} />
//               via {sourceTag}
//             </span>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect, useCallback } from "react";
import {
  CheckCircle2,
  ArrowRight,
  Send,
  AlertCircle,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  MessageSquare,
} from "lucide-react";

/* =========================================================
   HELPERS
========================================================= */

function cleanText(value) {
  return String(value || "").trim();
}

function createScanId() {
  try {
    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      return crypto.randomUUID();
    }
  } catch {
    // fallback below
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function ReviewGatewayClient({
  shopName,
  businessLogoUrl,
  googleReviewUrl,
  token,
  sourceTag,
  autoKeywords = [],
  category,
  brandColor = "#3956BC",
  aiLanguage = "English",
  usePersonalization = true,
}) {
  /* =======================================================
     STATE
  ======================================================== */

  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [isGeneratingReview, setIsGeneratingReview] =
    useState(false);
  const [publicSubmitting, setPublicSubmitting] =
    useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedOnce, setGeneratedOnce] =
    useState(false);



  /* =======================================================
     PRIVATE FEEDBACK
  ======================================================== */

  const [privateFeedback, setPrivateFeedback] =
    useState("");
  const [customerPhone, setCustomerPhone] =
    useState("");
  const [submittedPrivate, setSubmittedPrivate] =
    useState(false);
  const [isProcessing, setIsProcessing] =
    useState(false);
  const [privateTags, setPrivateTags] =
    useState([]);

  /* =======================================================
     UNIQUE SCAN
  ======================================================== */

  const [scanId] = useState(createScanId);

  /* =======================================================
     BRAND
  ======================================================== */

  const accent = /^#[0-9a-f]{6}$/i.test(
    brandColor
  )
    ? brandColor
    : "#3956BC";

  /* =======================================================
     NEGATIVE FEEDBACK OPTIONS
  ======================================================== */

  const negativeTags = [
    "Slow Service",
    "Staff Behavior",
    "Quality Issue",
    "High Prices",
    "Unclean Environment",
    "Not as Expected",
  ];

  /* =======================================================
     REGISTER SCAN
  ======================================================== */

  useEffect(() => {
    if (!token) return;

    fetch("/api/reviews/signal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token,
        actionType: "SCAN",
        sourceTag,
      }),
    }).catch((error) => {
      console.error(
        "SCAN_SIGNAL_ERROR:",
        error
      );
    });
  }, [token, sourceTag]);

  /* =======================================================
     RATING TEXT
  ======================================================== */

  const getRatingText = () => {
    const current =
      hoveredStar || rating;

    if (current === 5) return "Excellent!";
    if (current === 4) return "Great!";
    if (current === 3) return "Good";
    if (current === 2) return "Disappointing";
    if (current === 1) return "Poor";

    return "Tap a star to rate";
  };

  /* =======================================================
     AI REVIEW GENERATION
  ======================================================== */

  const generateAiReview =
    useCallback(
      async (nextRating) => {
        if (Number(nextRating) < 3) {
          return "";
        }

        setIsGeneratingReview(true);
        setCopied(false);
        setGeneratedOnce(false);

        try {
          const response =
            await fetch(
              "/api/reviews/generate",
              {
                method: "POST",
                headers: {
                  "Content-Type":
                    "application/json",
                },

                body: JSON.stringify({
                  token,
                  rating: nextRating,
                  selectedTags: [],
                  customerText: "",
                  scanId,
                }),
              }
            );

          const data =
            await response
              .json()
              .catch(() => null);

          if (!response.ok) {
            throw new Error(
              data?.error ||
                "Unable to generate the review."
            );
          }

          const generated =
            cleanText(
              data?.reviewText
            );

          if (!generated) {
            throw new Error(
              "AI returned an empty review."
            );
          }

          setTimeout(() => {
            setReviewText(
              generated
            );
            setGeneratedOnce(true);
            setIsGeneratingReview(
              false
            );
          }, 1200);

          return generated;
        } catch (error) {
          console.error(
            "AI_REVIEW_GENERATION_ERROR:",
            error
          );

          setReviewText("");

          alert(
            "Unable to prepare the review right now. Please try again."
          );

          setIsGeneratingReview(
            false
          );

          return "";
        }
      },
      [
        token,
        category,
        aiLanguage,
        scanId,
      ]
    );

  /* =======================================================
     RATING
  ======================================================== */

  const handleRating = async (
    stars
  ) => {
    setRating(stars);
    setCopied(false);
    setReviewText("");
    setGeneratedOnce(false);

    fetch(
      "/api/reviews/signal",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          token,
          starRating: stars,
          actionType: "RATING",
          sourceTag,
        }),
      }
    ).catch((error) =>
      console.error(
        "RATING_SIGNAL_ERROR:",
        error
      )
    );

    if (stars >= 3) {
      await generateAiReview(
        stars
      );
    }
  };

  /* =======================================================
     SAVE REVIEW
  ======================================================== */

  const saveReviewToDatabase =
    async () => {
      const response =
        await fetch(
          "/api/reviews/save",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              token,

              starRating:
                rating,

              reviewText,

              customerName: null,

              selectedChips: [],

              actionType:
                "REVIEW_SUBMIT",

              sourceTag,

              keywordUsed: null,

              scanId,
            }),
          }
        );

      const payload =
        await response
          .json()
          .catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          payload?.error ||
            "Review could not be saved."
        );
      }

      return payload;
    };

  /* =======================================================
     GOOGLE SUBMIT
  ======================================================== */

  const copyAndGoToGoogle =
    async () => {
      if (
        !cleanText(
          reviewText
        )
      ) {
        alert(
          "Please wait for the review to finish generating."
        );
        return;
      }

      if (
        !googleReviewUrl ||
        cleanText(
          googleReviewUrl
        ).length < 5
      ) {
        alert(
          "This business has not configured a Google review link yet."
        );
        return;
      }

      setPublicSubmitting(true);

      try {
        await saveReviewToDatabase();

        await navigator.clipboard
          .writeText(reviewText)
          .catch(() => {});

        setCopied(true);

        setTimeout(() => {
          window.location.assign(
            googleReviewUrl
          );
        }, 700);
      } catch (error) {
        console.error(
          "PUBLIC_REVIEW_PREPARE_ERROR:",
          error
        );

        alert(
          "Your review could not be prepared. Please try again."
        );

        setPublicSubmitting(
          false
        );
      }
    };

  /* =======================================================
     PRIVATE TAGS
  ======================================================== */

  const togglePrivateTag = (
    tag
  ) => {
    setPrivateTags(
      (current) =>
        current.includes(tag)
          ? current.filter(
              (item) =>
                item !== tag
            )
          : [
              ...current,
              tag,
            ].slice(0, 4)
    );
  };

  /* =======================================================
     PRIVATE FEEDBACK
  ======================================================== */

  const submitPrivateFeedback =
    async () => {
      const hasContent =
        cleanText(
          privateFeedback
        ) ||
        privateTags.length >
          0;

      if (!hasContent) {
        return;
      }

      setIsProcessing(true);

      try {
        const response =
          await fetch(
            "/api/reviews/shield",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                token,
                rating,
                feedback:
                  privateFeedback,
                customerPhone,
                customerName: null,
                selectedTags:
                  privateTags,
                sourceTag,
              }),
            }
          );

        const data =
          await response
            .json()
            .catch(() => null);

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Failed to submit feedback."
          );
        }

        setSubmittedPrivate(true);
      } catch (error) {
        console.error(
          "PRIVATE_FEEDBACK_ERROR:",
          error
        );

        alert(
          error?.message ||
            "Failed to submit feedback."
        );
      } finally {
        setIsProcessing(false);
      }
    };

  /* =======================================================
     RENDER
  ======================================================== */

  return (
    <div
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-slate-50 px-3 py-4 font-sans sm:px-4 sm:py-6"
      style={{
        WebkitTapHighlightColor:
          "transparent",
      }}
    >
      {/* ===================================================
          BACKGROUND
      =================================================== */}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent" />

     

      <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-blue-300/20 blur-[90px] sm:-bottom-32 sm:-left-32 sm:h-96 sm:w-96" />

      {/* ===================================================
          MAIN
      =================================================== */}

      <div className="relative z-10 flex w-full max-w-[520px] flex-col items-center">
        <div className="flex w-full flex-col overflow-hidden">

          {/* =================================================
              HEADER
          ================================================= */}

          <div
            className={`px-2 text-center transition-all duration-500 sm:px-5 ${
              rating === 0
                ? "pt-1 pb-2"
                : "pt-2 pb-1"
            }`}
          >
            <div
              className={`flex justify-center transition-all duration-500 ${
                rating === 0
                  ? "mb-4 sm:mb-6"
                  : "mb-2 sm:mb-3"
              }`}
            >
     {businessLogoUrl ? (
  <img
    src={businessLogoUrl}
    alt={shopName || "Business"}
    className="mx-auto h-14 w-auto max-w-[180px] object-contain sm:h-14"
    onError={(e) => {
      e.currentTarget.style.display = "none";
    }}
  />
) : (
  <img
    src="/whitebglogo.png"
    alt="BrandSync"
    className="mx-auto h-8 w-auto object-contain"
  />
)}
            </div>

            <h1 className="mx-auto max-w-[90%] pt-3 break-words text-xl font-semibold leading-tight text-slate-900 sm:text-2xl">
              {shopName}
            </h1>

            <p className="mt-1.5 text-xs font-normal text-slate-500 sm:text-sm">
              How was your experience with us?
            </p>
          </div>

          {/* =================================================
              RATING
          ================================================= */}

          <div
            className={`px-1 transition-all duration-500 sm:px-5 ${
              rating === 0
                ? "pt-5 sm:pt-6"
                : "pt-3"
            }`}
          >
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              {[1, 2, 3, 4, 5].map(
                (star) => {
                  const isActive =
                    star <=
                    (hoveredStar ||
                      rating);

                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        handleRating(
                          star
                        )
                      }
                      onMouseEnter={() =>
                        setHoveredStar(
                          star
                        )
                      }
                      onMouseLeave={() =>
                        setHoveredStar(
                          0
                        )
                      }
                      className="group relative flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full transition-all duration-200 active:scale-90 sm:min-h-[54px] sm:min-w-[54px]"
                      aria-label={`${star} star rating`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className={`h-10 w-10 transition-transform duration-200 sm:h-12 sm:w-12 ${
                          isActive
                            ? "scale-110"
                            : ""
                        }`}
                        fill={
                          isActive
                            ? "#FBBF24"
                            : "transparent"
                        }
                        stroke={
                          isActive
                            ? "#F59E0B"
                            : "#94A3B8"
                        }
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      >
                        <path d="M12 2.8l2.76 5.59 6.17.9-4.46 4.35 1.05 6.14L12 16.88 6.48 19.78l1.05-6.14L3.07 9.29l6.17-.9L12 2.8z" />
                      </svg>
                    </button>
                  );
                }
              )}
            </div>

            <div
              className={`mt-2.5 text-center text-xs font-semibold transition-colors duration-300 sm:mt-4 sm:text-sm ${
                rating === 0
                  ? "animate-pulse text-slate-400"
                  : rating <= 2
                    ? "text-rose-500"
                    : "text-emerald-500"
              }`}
            >
              {getRatingText()}
            </div>
          </div>

          {/* =================================================
              DIVIDER
          ================================================= */}

          {rating > 0 && (
            <div className="mx-2 mt-3 border-t border-slate-200/80 sm:mx-5 sm:mt-4" />
          )}

          {/* =================================================
              3-5 STARS
          ================================================= */}

          {rating >= 3 && (
            <div className="flex max-h-[58dvh] flex-col gap-3 overflow-y-auto px-1 py-3 [scrollbar-width:none] sm:max-h-none sm:gap-4 sm:px-5 sm:py-4">
              
              {/* =================================================
                  AI REVIEW
              ================================================= */}

              <div>
                <div className="mb-2 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <Sparkles
                      size={14}
                      style={{
                        color: accent,
                      }}
                    />

                    <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                      Your AI Review
                    </p>
                  </div>

                  {generatedOnce &&
                    !isGeneratingReview && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-200 bg-blue-100/50 px-2 py-1 text-[9px] font-medium text-blue-700 sm:text-[10px]">
                        <Sparkles size={9} />
                        AI Generated
                      </span>
                    )}
                </div>

                {isGeneratingReview ? (
                  <div className="relative flex h-[128px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 text-center sm:h-[140px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-80" />

                    <div className="relative z-10 flex w-full flex-col items-center">
                      <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-purple-100 bg-white sm:h-10 sm:w-10">
                        <Sparkles
                          size={17}
                          className="animate-[spin_3s_linear_infinite] text-purple-500"
                        />
                      </div>

                      <p className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-[11px] font-semibold text-transparent animate-pulse sm:text-xs">
                        Crafting your perfect review...
                      </p>

                      <div className="mt-3 w-full space-y-2 px-3 sm:mt-4 sm:px-4">
                        <div className="h-2 w-full animate-pulse rounded-full bg-slate-200/60" />

                        <div
                          className="mx-auto h-2 w-5/6 animate-pulse rounded-full bg-slate-200/60"
                          style={{
                            animationDelay:
                              "150ms",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <textarea
                    value={reviewText}
                    onChange={(e) =>
                      setReviewText(
                        e.target.value
                      )
                    }
                    placeholder="Your beautifully written review will appear here..."
                    className="h-[145px] w-full resize-none rounded-2xl border border-slate-200 bg-white/70 px-3.5 py-3 text-sm leading-relaxed text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100/50 sm:h-[140px] sm:px-4"
                  />
                )}

                {!isGeneratingReview &&
                  reviewText && (
                    <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
                      <p className="text-[9px] font-normal text-slate-500 sm:text-[11px]">
                        Feel free to edit before continuing.
                      </p>

                      <span className="shrink-0 rounded-full bg-slate-200/50 px-2 py-0.5 text-[9px] font-medium text-slate-500 sm:text-[10px]">
                        {reviewText.length} chars
                      </span>
                    </div>
                  )}
              </div>

              {/* =================================================
                  GOOGLE SUBMIT
              ================================================= */}

              <button
                type="button"
                onClick={
                  copyAndGoToGoogle
                }
                disabled={
                  publicSubmitting ||
                  isGeneratingReview ||
                  !reviewText.trim()
                }
                style={
                  !copied &&
                  !isGeneratingReview &&
                  reviewText.trim()
                    ? {
                        backgroundColor:
                          accent,
                      }
                    : undefined
                }
                className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold text-white transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed sm:min-h-[54px] ${
                  isGeneratingReview ||
                  !reviewText.trim()
                    ? "bg-slate-200 text-slate-500"
                    : copied
                      ? "bg-emerald-500"
                      : "hover:-translate-y-0.5"
                }`}
              >
                {publicSubmitting &&
                !copied ? (
                  <>
                    <RefreshCw
                      size={16}
                      className="animate-spin"
                    />
                    Preparing Google...
                  </>
                ) : copied ? (
                  <>
                    <CheckCircle2
                      size={16}
                    />
                    <span>
                      Copied! Opening Google...
                    </span>
                    <ArrowRight
                      size={16}
                    />
                  </>
                ) : (
                  <>
                    <span>
                      Post to Google
                    </span>
                    <ArrowRight
                      size={16}
                    />
                  </>
                )}
              </button>

              {/* =================================================
                  SECURITY NOTE
              ================================================= */}

              <div className="flex items-start gap-2 rounded-xl border border-blue-200/50 bg-blue-100/30 px-3 py-2.5">
                <ShieldCheck
                  size={13}
                  className="mt-0.5 shrink-0 text-blue-500"
                />

                <p className="text-[9px] leading-relaxed text-slate-600 sm:text-[10px]">
                  Your text has been securely saved. We will copy it to your clipboard and seamlessly redirect you to the Google Review page.
                </p>
              </div>
            </div>
          )}

          {/* =================================================
              1-2 STARS
          ================================================= */}

          {rating > 0 &&
            rating <= 2 && (
              <div className="flex max-h-[58dvh] flex-col gap-3 overflow-y-auto px-1 py-3 [scrollbar-width:none] sm:max-h-none sm:gap-4 sm:px-5 sm:py-4">

                {submittedPrivate ? (
                  <div className="py-3 text-center sm:py-4">
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full border border-emerald-200 bg-emerald-100/50 text-emerald-600">
                      <CheckCircle2
                        size={24}
                      />
                    </div>

                    <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
                      Thank You
                    </h2>

                    <p className="mx-auto mt-1 max-w-[360px] text-xs leading-relaxed text-slate-500 sm:text-sm">
                      Your feedback has been sent directly to our management team. We appreciate you helping us improve.
                    </p>

                    {customerPhone.trim() && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] text-emerald-700 sm:text-xs">
                        <MessageSquare
                          size={12}
                        />
                        Expect a WhatsApp reply within 24h
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {/* INTRO */}

                    <div className="mb-1 text-center">
                      <div className="mx-auto mb-2.5 grid h-11 w-11 place-items-center rounded-full border border-rose-200 bg-rose-100/50 text-rose-500">
                        <AlertCircle
                          size={21}
                        />
                      </div>

                      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
                        We're sorry to hear that.
                      </h2>

                      <p className="mx-auto mt-1 max-w-[350px] text-[11px] leading-relaxed text-slate-500 sm:text-xs">
                        Please let management know what went wrong so we can fix it.
                      </p>
                    </div>

                    {/* PRIVATE TAGS */}

                    <div className="flex flex-wrap justify-center gap-1.5">
                      {negativeTags.map(
                        (tag) => {
                          const isSelected =
                            privateTags.includes(
                              tag
                            );

                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() =>
                                togglePrivateTag(
                                  tag
                                )
                              }
                              className={`min-h-[36px] rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-200 active:scale-[0.97] sm:text-xs ${
                                isSelected
                                  ? "border-rose-500 bg-rose-500 text-white"
                                  : "border-slate-200 bg-white/70 text-slate-600 hover:bg-slate-100/50"
                              }`}
                            >
                              {isSelected && (
                                <span className="mr-1 inline-block">
                                  ✓
                                </span>
                              )}
                              {tag}
                            </button>
                          );
                        }
                      )}
                    </div>

                    {/* PRIVATE MESSAGE */}

                    <textarea
                      value={
                        privateFeedback
                      }
                      onChange={(e) =>
                        setPrivateFeedback(
                          e.target.value
                        )
                      }
                      placeholder="Please tell us exactly what happened..."
                      className="h-[105px] w-full resize-none rounded-2xl border border-slate-200 bg-white/70 px-3.5 py-3 text-sm leading-relaxed outline-none transition-all placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100/50 sm:h-[100px] sm:px-4"
                    />

                    {/* PHONE */}

                    <input
                      type="tel"
                      value={
                        customerPhone
                      }
                      onChange={(e) =>
                        setCustomerPhone(
                          e.target.value
                        )
                      }
                      inputMode="tel"
                      placeholder="Your WhatsApp number (optional)"
                      className="min-h-[48px] w-full rounded-2xl border border-slate-200 bg-white/70 px-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100/50 sm:px-4"
                    />

                    {/* SEND */}

                    <button
                      type="button"
                      onClick={
                        submitPrivateFeedback
                      }
                      disabled={
                        isProcessing ||
                        (!privateFeedback.trim() &&
                          privateTags.length ===
                            0)
                      }
                      className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw
                            size={16}
                            className="animate-spin"
                          />
                          Sending securely...
                        </>
                      ) : (
                        <>
                          Send Feedback to Management
                          <Send
                            size={16}
                          />
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            )}
        </div>

        {/* ===================================================
            FOOTER
        =================================================== */}

        <div
          className={`w-full px-2 text-center transition-all duration-500 sm:px-0 ${
            rating === 0
              ? "mt-5 sm:mt-8"
              : "mt-2"
          }`}
        >
         
<a
  href="https://brandsync.oktacon.com/?utm_source=review_gateway"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center gap-1.5"
>
  <span className="text-[10px] font-normal text-slate-400">
    Powered by
  </span>

  <img
    src="/whitebglogo.png"
    alt="BrandSync"
    className="h-4 w-auto object-contain"
  />
</a>
          {sourceTag && (
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-slate-200/50 px-2 py-0.5 text-[9px] text-slate-400">
              <MapPin size={9} />
              via {sourceTag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}