"use client";

import { useState, useEffect, useMemo } from "react";
import { Star, Sparkles, Copy, CheckCircle2, ArrowRight, ThumbsUp, MessageSquare, Send, AlertCircle, User, MapPin, RefreshCw, KeyRound, WandSparkles, ShieldCheck } from "lucide-react";

function joinTags(tags) {
  const clean = tags.map((tag) => tag.toLowerCase());
  if (clean.length === 0) return "the overall service";
  if (clean.length === 1) return clean[0];
  return `${clean.slice(0, -1).join(", ")} and ${clean.at(-1)}`;
}

function buildReviewDraft({ shopName, rating, tags, keyword, variant }) {
  const highlights = joinTags(tags);
  const phrase = keyword?.trim();
  const recommendation = phrase
    ? `If you’re looking for ${phrase}, I’d recommend checking them out.`
    : "I’d recommend checking them out.";

  if (rating === 3) {
    const drafts = [
      `I had a good experience at ${shopName}. I appreciated ${highlights}, and there is still room to make the experience even better. ${recommendation}`,
      `${shopName} provided a good overall experience. ${highlights.charAt(0).toUpperCase() + highlights.slice(1)} stood out during my visit. ${recommendation}`,
      `My visit to ${shopName} was good, especially ${highlights}. I hope they continue improving the experience. ${recommendation}`,
    ];
    return drafts[variant % drafts.length];
  }

  const drafts = [
    `I had a great experience at ${shopName}! I was really impressed by ${highlights}. ${recommendation}`,
    `${shopName} delivered a wonderful experience. ${highlights.charAt(0).toUpperCase() + highlights.slice(1)} made the visit stand out. ${recommendation}`,
    `Really happy with my visit to ${shopName}. The team did a great job, especially with ${highlights}. ${recommendation}`,
    `A very positive experience at ${shopName}. I especially liked ${highlights}. ${recommendation}`,
  ];
  return drafts[variant % drafts.length];
}

export default function ReviewGatewayClient({
  shopName,
  googleMapsUrl,
  locationId,
  businessId,
  sourceTag,
  autoKeywords = [],
  category,
  brandColor = "#3956BC",
  aiLanguage = "English",
  usePersonalization = true,
}) {
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);

  // States for the 1-Step Form
  const [customerName, setCustomerName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [privateFeedback, setPrivateFeedback] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submittedPrivate, setSubmittedPrivate] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [draftVariant, setDraftVariant] = useState(0);
  const [keywordIndex, setKeywordIndex] = useState(0);
  const [draftEdited, setDraftEdited] = useState(false);
  const [publicSubmitting, setPublicSubmitting] = useState(false);

  const activeKeyword = autoKeywords.length ? autoKeywords[keywordIndex % autoKeywords.length] : "";
  const accent = /^#[0-9a-f]{6}$/i.test(brandColor) ? brandColor : "#3956BC";

  const positiveTags = ["Great Service", "Friendly Staff", "Amazing Quality", "Clean Environment", "Fast & Efficient", "Highly Recommend"];
  const negativeTags = ["Slow Service", "Staff Behavior", "Quality Issue", "High Prices", "Unclean Environment", "Not as Expected"];

  // A QR scan is registered automatically as soon as this mobile gateway opens.
  useEffect(() => {
    fetch("/api/reviews/signal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locationId, actionType: "SCAN", sourceTag }),
    }).catch(() => {});
  }, [locationId, sourceTag]);

  useEffect(() => {
    setSelectedTags([]);
  }, [rating]);

  const generatedDraft = useMemo(() => {
    if (rating < 3) return "";
    return buildReviewDraft({
      shopName,
      rating,
      tags: selectedTags,
      keyword: activeKeyword,
      variant: draftVariant,
    });
  }, [shopName, rating, selectedTags, activeKeyword, draftVariant]);

  useEffect(() => {
    if (rating >= 3 && !draftEdited) {
      setReviewText(generatedDraft);
    } else if (rating > 0 && rating <= 2) {
      setPrivateFeedback(
        selectedTags.length
          ? `I was disappointed with ${joinTags(selectedTags)} during my visit.`
          : ""
      );
    }
  }, [generatedDraft, selectedTags, rating, draftEdited]);

  const handleRating = (stars) => {
    setRating(stars);
    setDraftVariant(0);
    setKeywordIndex(stars % Math.max(autoKeywords.length, 1));
    setDraftEdited(false);
    setCopied(false);
    // Funnel event: every rating tap is tracked for the scan analytics
    fetch("/api/reviews/signal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locationId, starRating: stars, actionType: "RATING", sourceTag })
    }).catch((e) => console.error(e));
  };

  const toggleTag = (tag) => {
    setDraftEdited(false);
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const generateAnotherDraft = () => {
    setDraftEdited(false);
    setDraftVariant((value) => value + 1);
    if (autoKeywords.length > 1) setKeywordIndex((value) => value + 1);
  };

  // Saves ONLY 3+ Star Reviews to the DB (customer is on their way to Google)
  const saveReviewToDatabase = async () => {
    const response = await fetch("/api/reviews/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        businessId,
        locationId,
        starRating: rating,
        reviewText,
        customerName,
        selectedChips: selectedTags,
        actionType: "REVIEW_SUBMIT",
        sourceTag,
        keywordUsed: activeKeyword || null,
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Review could not be saved");
    return payload;
  };

  // Customer approval remains required by Google; everything before the final
  // Google submit is automated here.
  const copyAndGoToGoogle = async () => {
    if (!customerName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    if (!reviewText.trim()) return;

    setPublicSubmitting(true);
    try {
      await saveReviewToDatabase();
      await navigator.clipboard.writeText(reviewText).catch(() => {});
      setCopied(true);

      const targetLink = googleMapsUrl;
      if (targetLink && targetLink.trim().length > 5) {
        setTimeout(() => { window.location.assign(targetLink); }, 650);
      } else {
        alert("Review copied. This location has not configured a Google review link yet.");
        setPublicSubmitting(false);
      }
    } catch (error) {
      alert(error.message || "Review could not be prepared. Please try again.");
      setPublicSubmitting(false);
    }
  };

  // Shield Submission (Private)
  const submitPrivateFeedback = async () => {
    setIsProcessing(true);
    try {
      await fetch("/api/reviews/shield", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locationId, rating, feedback: privateFeedback, customerPhone, customerName, selectedTags, sourceTag })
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

  const currentStep = rating === 0 ? 1 : rating >= 3 ? 2 : submittedPrivate ? 3 : 2;

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-slate-50 to-blue-50/50 flex flex-col items-center justify-start sm:justify-center px-3 py-4 sm:p-6 selection:bg-[#3956BC] selection:text-white relative overflow-x-hidden">

      {/* Compact mobile app header */}
      <div className="relative w-full max-w-md flex items-center justify-between px-1 mb-3 sm:mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl text-white grid place-items-center shadow-md shadow-blue-500/20" style={{ backgroundColor: accent }}><Star size={15} fill="white" /></div>
          <div>
            <p className="text-[11px] font-extrabold text-slate-900 leading-none">Smart Review</p>
            <p className="text-[9px] font-semibold text-slate-400 mt-1">Secure customer gateway</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((step) => <span key={step} className={`h-1.5 rounded-full transition-all duration-500 ${step === currentStep ? "w-6 bg-[#3956BC]" : step < currentStep ? "w-2 bg-emerald-400" : "w-2 bg-slate-200"}`}></span>)}
        </div>
      </div>

      {/* Ambient brand glows */}
      <div className="absolute top-[-12%] right-[-10%] w-[45%] h-[35%] bg-[#3956BC]/10 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute bottom-[-12%] left-[-10%] w-[45%] h-[35%] bg-amber-200/30 rounded-full blur-[90px] pointer-events-none"></div>

      <div className={`relative w-full max-w-md bg-white/95 backdrop-blur-xl border border-white rounded-[1.75rem] sm:rounded-[2rem] shadow-xl shadow-slate-200/50 p-5 sm:p-7 text-center transition-all duration-500 ease-out ${rating > 0 ? "scale-100" : "sm:scale-[0.98]"}`}>

        {/* TOP: ALWAYS VISIBLE */}
        <div>
          <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-blue-500/20 mb-5 text-white" style={{ background: `linear-gradient(135deg, ${accent}, #4f46e5)` }}>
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

                {/* Customer Name Field */}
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

                <div className="space-y-2.5">
                  {/* One keyword per draft keeps the review natural, not stuffed. */}
                  {activeKeyword && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
                      <div className="w-7 h-7 rounded-lg bg-white text-[#3956BC] grid place-items-center shrink-0"><KeyRound size={13} /></div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-extrabold uppercase tracking-wider text-blue-500">Business specialty included naturally</p>
                        <p className="text-[11px] font-bold text-slate-700 mt-0.5 truncate">{activeKeyword}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between px-1 gap-2">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5"><WandSparkles size={12} className="text-[#3956BC]" /> Smart review draft</label>
                    <button type="button" onClick={generateAnotherDraft} className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[#3956BC] bg-blue-50 px-2 py-1 rounded-lg active:scale-95"><RefreshCw size={10} /> New version</button>
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={(e) => { setReviewText(e.target.value); setDraftEdited(true); }}
                    className="w-full h-32 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm leading-relaxed text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#3956BC] resize-none transition-all"
                  />
                  <div className="flex items-center justify-between px-1">
                    <p className="text-[9px] font-medium text-slate-400">Generated from your rating and selections. Please review before posting.</p>
                    <span className="text-[9px] font-bold text-slate-400 shrink-0 ml-2">{reviewText.length} chars</span>
                  </div>
                </div>

                <button
                  onClick={copyAndGoToGoogle}
                  disabled={publicSubmitting}
                  style={!copied ? { backgroundColor: accent } : undefined}
                  className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70 ${
                    copied ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25" : "text-white hover:bg-slate-800 shadow-lg shadow-blue-500/25"
                  }`}
                >
                  {publicSubmitting && !copied ? (
                    <><RefreshCw size={18} className="animate-spin" /> Preparing Google review…</>
                  ) : copied ? (
                    <><CheckCircle2 size={18} /> Saved & copied! Opening Google…</>
                  ) : (
                    <><Copy size={18} /> Approve, Copy & Open Google <ArrowRight size={18} /></>
                  )}
                </button>
                <div className="flex items-start gap-2 bg-slate-50 border border-slate-100 rounded-xl p-3">
                  <ShieldCheck size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-[9px] text-slate-500 font-medium leading-relaxed">Nothing is posted automatically. Google requires you to approve and submit the final review yourself.</p>
                </div>
              </div>
            )}

            {/* 1 OR 2 STARS: PRIVATE SHIELD BUILDER */}
            {rating > 0 && rating <= 2 && (
              <div className="space-y-5 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                {submittedPrivate ? (
                  <div className="text-center py-6 space-y-3">
                    <CheckCircle2 size={40} className="text-emerald-500 mx-auto animate-pop" />
                    <h2 className="text-xl font-bold text-slate-900">Thank You</h2>
                    <p className="text-sm text-slate-500 font-medium">Your feedback has been sent directly to our management team. We appreciate you helping us improve.</p>
                    {customerPhone.trim() && (
                      <p className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2.5">
                        Management typically replies on WhatsApp within 24 hours.
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <MessageSquare size={16} className="text-amber-500" /> What went wrong?
                      </h2>
                      <p className="text-xs text-slate-500 mt-1 font-medium">Tap to let us know. This goes directly to management — never posted publicly.</p>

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

                    <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] font-semibold text-emerald-700 leading-relaxed">Private and secure. This feedback goes only to management and will not be posted on Google.</p>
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

      {/* Placement tracking confirmation */}
      {sourceTag && (
        <span className="relative mt-4 inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 bg-white/70 border border-slate-200/70 rounded-full px-3 py-1 animate-fade-in">
          <MapPin size={9} /> via {sourceTag}
        </span>
      )}
    </div>
  );
}
