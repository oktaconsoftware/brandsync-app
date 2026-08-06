// "use client";

// import { useState, useEffect } from "react";
// import { Star, Sparkles, Copy, CheckCircle2, ArrowRight, ThumbsUp, MessageSquare, Send } from "lucide-react";

// export default function ReviewGatewayClient({ shopName, googleMapsUrl, googleReviewLink, locationId }) {
//   const [rating, setRating] = useState(0);
//   const [hoveredStar, setHoveredStar] = useState(0);
//   const [selectedTags, setSelectedTags] = useState([]);
  
//   // States for the 1-Step Form
//   const [reviewText, setReviewText] = useState("");
//   const [privateFeedback, setPrivateFeedback] = useState("");
//   const [customerPhone, setCustomerPhone] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const [submittedPrivate, setSubmittedPrivate] = useState(false);

//   const tags = [
//     "Great Service", "Friendly Staff", "Amazing Quality", 
//     "Clean Environment", "Fast & Efficient", "Highly Recommend"
//   ];

//   // 🚀 INSTANT AI: Auto-builds the review as they tap tags (Zero Loading Time)
//   useEffect(() => {
//     if (rating >= 4) {
//       if (selectedTags.length === 0) {
//         setReviewText(`I had a fantastic experience at ${shopName}! Highly recommend checking them out.`);
//       } else {
//         // Smart natural language joining (e.g., "A, B, and C")
//         const formattedTags = selectedTags.length === 1 
//           ? selectedTags[0].toLowerCase() 
//           : selectedTags.slice(0, -1).join(", ").toLowerCase() + " and " + selectedTags[selectedTags.length - 1].toLowerCase();
        
//         setReviewText(`I had a fantastic experience at ${shopName}! I was really impressed by the ${formattedTags}. Highly recommend checking them out!`);
//       }
//     }
//   }, [selectedTags, rating, shopName]);

//   const handleRating = (stars) => {
//     setRating(stars);
//     // Silently log the scan/rating to your analytics
//     fetch("/api/reviews/signal", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ locationId, starRating: stars, actionType: "RATING" })
//     }).catch(e => console.error(e));
//   };

//   const toggleTag = (tag) => {
//     setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
//   };

//   // 1-Click Copy & Redirect
//   const copyAndGoToGoogle = () => {
//     try {
//       navigator.clipboard.writeText(reviewText);
//     } catch (e) {
//       console.log("Clipboard restricted:", e);
//     }

//     setCopied(true);
//     const targetLink = googleMapsUrl || googleReviewLink;

//     if (targetLink && targetLink.trim().length > 5) {
//       setTimeout(() => {
//         window.location.href = targetLink;
//       }, 800);
//     } else {
//       alert("Review copied to clipboard! (Note: This location has not configured a Google review link yet.)");
//     }
//   };

//   // Shield Submission
//   const submitPrivateFeedback = async () => {
//     setIsProcessing(true);
//     try {
//       await fetch("/api/reviews/shield", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ locationId, rating, feedback: privateFeedback, customerPhone })
//       });
//       setSubmittedPrivate(true);
//     } catch (error) {
//       alert("Failed to submit feedback. Please try again.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const getRatingText = () => {
//     const current = hoveredStar || rating;
//     if (current === 5) return "Excellent!";
//     if (current === 4) return "Great!";
//     if (current === 3) return "Good";
//     if (current === 2) return "Fair";
//     if (current === 1) return "Poor";
//     return "Tap a star to rate";
//   };

//   return (
//     <div className="min-h-[100dvh] bg-gradient-to-br from-slate-50 to-blue-50/50 flex flex-col items-center justify-center p-4 font-['Poppins',sans-serif] selection:bg-[#3956BC] selection:text-white">
      
//       {/* Expanding Glass Card */}
//       <div className={`w-full max-w-md bg-white/90 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-slate-200/50 p-6 md:p-8 text-center transition-all duration-500 ease-out ${rating > 0 ? "scale-100" : "scale-95"}`}>
        
//         {/* TOP: ALWAYS VISIBLE */}
//         <div>
//           <div className="w-14 h-14 bg-gradient-to-br from-[#3956BC] to-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/20 mb-5 text-white">
//             <ThumbsUp size={24} />
//           </div>
//           <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">{shopName}</h1>
//           <p className="text-sm font-medium text-slate-500 mt-1">How was your experience today?</p>
//         </div>
        
//         <div className="pt-5">
//           <div className="flex justify-center gap-1 sm:gap-2">
//             {[1, 2, 3, 4, 5].map((star) => (
//               <button 
//                 key={star} 
//                 onClick={() => handleRating(star)}
//                 onMouseEnter={() => setHoveredStar(star)}
//                 onMouseLeave={() => setHoveredStar(0)}
//                 className="p-1.5 transition-all duration-200 active:scale-75 hover:scale-110"
//               >
//                 <Star 
//                   size={44} 
//                   className={`transition-colors duration-300 ${
//                     star <= (hoveredStar || rating) 
//                       ? "fill-amber-400 text-amber-400 drop-shadow-md" 
//                       : "fill-slate-100 text-slate-200"
//                   }`} 
//                 />
//               </button>
//             ))}
//           </div>
//           <p className="text-sm font-bold text-[#3956BC] mt-3 h-5">
//             {getRatingText()}
//           </p>
//         </div>

//         {/* BOTTOM HALF: DYNAMICALLY REVEALED BASED ON RATING */}
//         <div className={`grid transition-all duration-500 ease-in-out ${rating > 0 ? "grid-rows-[1fr] opacity-100 mt-6 pt-6 border-t border-slate-100" : "grid-rows-[0fr] opacity-0"}`}>
//           <div className="overflow-hidden">
            
//             {/* 4 OR 5 STARS: REVIEW BUILDER */}
//             {rating >= 4 && (
//               <div className="space-y-5 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                
//                 <div>
//                   <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
//                     <Sparkles size={16} className="text-[#3956BC]" /> What stood out?
//                   </h2>
//                   <div className="flex flex-wrap gap-2 pt-3">
//                     {tags.map((tag) => (
//                       <button
//                         key={tag}
//                         onClick={() => toggleTag(tag)}
//                         className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all duration-200 border active:scale-95 ${
//                           selectedTags.includes(tag) 
//                             ? "bg-[#3956BC] text-white border-[#3956BC] shadow-md shadow-blue-500/20" 
//                             : "bg-white text-slate-600 border-slate-200 hover:border-[#3956BC]/50"
//                         }`}
//                       >
//                         {selectedTags.includes(tag) && "✓ "}{tag}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <label className="text-xs font-bold text-slate-700 pl-1">Your Review</label>
//                   <textarea
//                     value={reviewText}
//                     onChange={(e) => setReviewText(e.target.value)}
//                     className="w-full h-24 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#3956BC] resize-none transition-all"
//                   />
//                 </div>

//                 <button
//                   onClick={copyAndGoToGoogle}
//                   className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
//                     copied 
//                       ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25" 
//                       : "bg-[#3956BC] text-white hover:bg-slate-800 shadow-lg shadow-blue-500/25"
//                   }`}
//                 >
//                   {copied ? (
//                     <><CheckCircle2 size={18} /> Copied! Opening Google...</>
//                   ) : (
//                     <><Copy size={18} /> Copy & Post on Google Maps <ArrowRight size={18} /></>
//                   )}
//                 </button>
//               </div>
//             )}

//             {/* 1, 2, OR 3 STARS: PRIVATE FEEDBACK */}
//             {rating > 0 && rating <= 3 && (
//               <div className="space-y-4 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
//                 {submittedPrivate ? (
//                   <div className="text-center py-6 space-y-3">
//                     <CheckCircle2 size={40} className="text-emerald-500 mx-auto" />
//                     <h2 className="text-xl font-bold text-slate-900">Thank You</h2>
//                     <p className="text-sm text-slate-500 font-medium">Your feedback has been sent directly to management.</p>
//                   </div>
//                 ) : (
//                   <>
//                     <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
//                       <MessageSquare size={16} className="text-amber-500" /> We want to make it right.
//                     </h2>
//                     <p className="text-xs text-slate-500 font-medium">Your feedback goes directly to management, not public Google.</p>
                    
//                     <textarea
//                       value={privateFeedback}
//                       onChange={(e) => setPrivateFeedback(e.target.value)}
//                       placeholder="Tell us what went wrong..."
//                       className="w-full h-24 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC] resize-none"
//                     />

//                     <input
//                       type="tel"
//                       value={customerPhone}
//                       onChange={(e) => setCustomerPhone(e.target.value)}
//                       placeholder="Your WhatsApp number (optional)"
//                       className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]"
//                     />
                    
//                     <button
//                       onClick={submitPrivateFeedback}
//                       disabled={isProcessing || !privateFeedback}
//                       className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-[#3956BC] transition-all active:scale-[0.98] shadow-lg shadow-slate-900/20"
//                     >
//                       {isProcessing ? "Sending..." : "Submit Private Feedback"} <Send size={16} />
//                     </button>
//                   </>
//                 )}
//               </div>
//             )}
            
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useEffect } from "react";
import { Star, Sparkles, Copy, CheckCircle2, ArrowRight, ThumbsUp, MessageSquare, Send, AlertCircle, User } from "lucide-react";

export default function ReviewGatewayClient({ shopName, googleMapsUrl, locationId, businessId }) {
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  
  // States for the 1-Step Form
  const [customerName, setCustomerName] = useState(""); // NEW: Customer Name State
  const [reviewText, setReviewText] = useState("");
  const [privateFeedback, setPrivateFeedback] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submittedPrivate, setSubmittedPrivate] = useState(false);
  const [nameError, setNameError] = useState(false); // NEW: Error state for missing name

  const positiveTags = ["Great Service", "Friendly Staff", "Amazing Quality", "Clean Environment", "Fast & Efficient", "Highly Recommend"];
  const negativeTags = ["Slow Service", "Staff Behavior", "Quality Issue", "High Prices", "Unclean Environment", "Not as Expected"];

  useEffect(() => {
    setSelectedTags([]);
  }, [rating]);

  useEffect(() => {
    if (rating >= 3) {
      if (selectedTags.length === 0) {
        setReviewText(`I had a good experience at ${shopName}! Recommend checking them out.`);
      } else {
        const formattedTags = selectedTags.length === 1 
          ? selectedTags[0].toLowerCase() 
          : selectedTags.slice(0, -1).join(", ").toLowerCase() + " and " + selectedTags[selectedTags.length - 1].toLowerCase();
        
        setReviewText(`I had a great experience at ${shopName}! I was really impressed by the ${formattedTags}. Highly recommend checking them out!`);
      }
    } else if (rating > 0 && rating <= 2) {
      if (selectedTags.length === 0) {
        setPrivateFeedback(""); 
      } else {
        const formattedTags = selectedTags.length === 1 
          ? selectedTags[0].toLowerCase() 
          : selectedTags.slice(0, -1).join(", ").toLowerCase() + " and " + selectedTags[selectedTags.length - 1].toLowerCase();
        
        setPrivateFeedback(`I was disappointed with the ${formattedTags} during my visit.`);
      }
    }
  }, [selectedTags, rating, shopName]);

  const handleRating = (stars) => {
    setRating(stars);
    fetch("/api/reviews/signal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locationId, starRating: stars, actionType: "RATING" })
    }).catch(e => console.error(e));
  };

  const toggleTag = (tag) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  // 🚀 NEW: Saves ONLY 3+ Star Reviews to the DB
  const saveReviewToDatabase = async () => {
    try {
      await fetch("/api/reviews/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessId,
          locationId,
          starRating: rating,
          reviewText,
          customerName,
          selectedChips: JSON.stringify(selectedTags),
          actionType: "REVIEW_SUBMIT"
        }),
      });
    } catch (error) {
      console.error("Background save failed", error);
    }
  };

  // 1-Click Copy & Redirect (Public)
  const copyAndGoToGoogle = () => {
    if (!customerName.trim()) {
      setNameError(true);
      return; // Stop if name is empty
    }
    setNameError(false);

    try { navigator.clipboard.writeText(reviewText); } catch (e) { console.log(e); }
    setCopied(true);

    // Save to Database in the background!
    saveReviewToDatabase();

    const targetLink = googleMapsUrl;
    if (targetLink && targetLink.trim().length > 5) {
      setTimeout(() => { window.location.href = targetLink; }, 800);
    } else {
      alert("Review copied! (Note: This location has not configured a Google review link yet.)");
    }
  };

  // Shield Submission (Private)
  const submitPrivateFeedback = async () => {
    setIsProcessing(true);
    try {
      await fetch("/api/reviews/shield", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locationId, rating, feedback: privateFeedback, customerPhone })
      });
      setSubmittedPrivate(true);
    } catch (error) {
      alert("Failed to submit feedback. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const getRatingText = () => {
    const current = hoveredStar || rating;
    if (current === 5) return "Excellent!";
    if (current === 4) return "Great!";
    if (current === 3) return "Good";
    if (current === 2) return "Disappointing";
    if (current === 1) return "Poor";
    return "Tap a star to rate";
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-slate-50 to-blue-50/50 flex flex-col items-center justify-center p-4 font-['Poppins',sans-serif] selection:bg-[#3956BC] selection:text-white">
      
      <div className={`w-full max-w-md bg-white/90 backdrop-blur-xl border border-white rounded-[2rem] shadow-xl shadow-slate-200/50 p-6 md:p-8 text-center transition-all duration-500 ease-out ${rating > 0 ? "scale-100" : "scale-95"}`}>
        
        {/* TOP: ALWAYS VISIBLE */}
        <div>
          <div className="w-14 h-14 bg-gradient-to-br from-[#3956BC] to-indigo-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/20 mb-5 text-white">
            {rating > 0 && rating <= 2 ? <AlertCircle size={24} /> : <ThumbsUp size={24} />}
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">{shopName}</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">How was your experience today?</p>
        </div>
        
        <div className="pt-5">
          <div className="flex justify-center gap-1 sm:gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button 
                key={star} 
                onClick={() => handleRating(star)}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(0)}
                className="p-1.5 transition-all duration-200 active:scale-75 hover:scale-110"
              >
                <Star 
                  size={44} 
                  className={`transition-colors duration-300 ${
                    star <= (hoveredStar || rating) 
                      ? "fill-amber-400 text-amber-400 drop-shadow-md"
                      : "fill-slate-100 text-slate-200"
                  }`} 
                />
              </button>
            ))}
          </div>
          <p className={`text-sm font-bold mt-3 h-5 ${rating > 0 && rating <= 2 ? "text-amber-500" : "text-[#3956BC]"}`}>
            {getRatingText()}
          </p>
        </div>

        {/* BOTTOM HALF */}
        <div className={`grid transition-all duration-500 ease-in-out ${rating > 0 ? "grid-rows-[1fr] opacity-100 mt-6 pt-6 border-t border-slate-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            
            {/* 3, 4, OR 5 STARS: PUBLIC REVIEW BUILDER */}
            {rating >= 3 && (
              <div className="space-y-5 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* NEW: Customer Name Field */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 pl-1 flex items-center gap-1.5">
                    <User size={14} className="text-[#3956BC]" /> Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => { setCustomerName(e.target.value); setNameError(false); }}
                    placeholder="Enter your name"
                    className={`w-full p-3.5 rounded-xl border bg-slate-50 text-sm focus:outline-none focus:ring-2 transition-all ${
                      nameError ? "border-red-400 ring-2 ring-red-100" : "border-slate-200 focus:ring-[#3956BC]"
                    }`}
                  />
                  {nameError && <p className="text-[10px] font-semibold text-red-500 pl-1">Name is required to post a review.</p>}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles size={16} className="text-[#3956BC]" /> What stood out?
                  </h2>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {positiveTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all duration-200 border active:scale-95 ${
                          selectedTags.includes(tag) 
                            ? "bg-[#3956BC] text-white border-[#3956BC] shadow-md shadow-blue-500/20" 
                            : "bg-white text-slate-600 border-slate-200 hover:border-[#3956BC]/50"
                        }`}
                      >
                        {selectedTags.includes(tag) && "✓ "}{tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 pl-1">Your Review</label>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full h-24 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#3956BC] resize-none transition-all"
                  />
                </div>

                <button
                  onClick={copyAndGoToGoogle}
                  className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                    copied ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25" : "bg-[#3956BC] text-white hover:bg-slate-800 shadow-lg shadow-blue-500/25"
                  }`}
                >
                  {copied ? (
                    <><CheckCircle2 size={18} /> Copied! Opening Google...</>
                  ) : (
                    <><Copy size={18} /> Copy & Post on Google Maps <ArrowRight size={18} /></>
                  )}
                </button>
              </div>
            )}

            {/* 1 OR 2 STARS: PRIVATE SHIELD BUILDER (UNCHANGED) */}
            {rating > 0 && rating <= 2 && (
              <div className="space-y-5 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                {submittedPrivate ? (
                  <div className="text-center py-6 space-y-3">
                    <CheckCircle2 size={40} className="text-emerald-500 mx-auto" />
                    <h2 className="text-xl font-bold text-slate-900">Thank You</h2>
                    <p className="text-sm text-slate-500 font-medium">Your feedback has been sent directly to our management team. We appreciate you helping us improve.</p>
                  </div>
                ) : (
                  <>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <MessageSquare size={16} className="text-amber-500" /> What went wrong?
                      </h2>
                      <p className="text-xs text-slate-500 mt-1 font-medium">Tap to let us know. This goes directly to management.</p>
                      
                      <div className="flex flex-wrap gap-2 pt-3">
                        {negativeTags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all duration-200 border active:scale-95 ${
                              selectedTags.includes(tag) 
                                ? "bg-slate-800 text-white border-slate-800 shadow-md shadow-slate-900/20" 
                                : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                            }`}
                          >
                            {selectedTags.includes(tag) && "✓ "}{tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <textarea
                        value={privateFeedback}
                        onChange={(e) => setPrivateFeedback(e.target.value)}
                        placeholder="Any other details? (Optional)"
                        className="w-full h-20 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800 resize-none"
                      />

                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Your WhatsApp number for a resolution"
                        className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800"
                      />
                    </div>
                    
                    <button
                      onClick={submitPrivateFeedback}
                      disabled={isProcessing || (!privateFeedback && selectedTags.length === 0)}
                      className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-slate-800 transition-all active:scale-[0.98] shadow-lg shadow-slate-900/20"
                    >
                      {isProcessing ? "Sending..." : "Send to Management"} <Send size={16} />
                    </button>
                  </>
                )}
              </div>
            )}
            
          </div>
        </div>

      </div>
    </div>
  );
}