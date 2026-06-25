"use client";

import { useState, useEffect, use } from "react";
import { 
  Star, Sparkles, ShieldCheck, Loader2, 
  Smartphone, User as UserIcon, Clipboard, CheckCircle2,
  ChevronRight, ArrowRight, Zap, MessageSquare , Info, MousePointer2, Building2
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Script from "next/script";

const CATEGORY_MAP = {
  Restaurant: { chips: ["Delicious Food", "Great Vibe", "Fast Service", "Clean Tables", "Friendly Staff"] },
  Clinic: { chips: ["Expert Doctor", "Short Wait", "Clean Clinic", "Caring Staff", "Professional"] },
  Default: { chips: ["Great Service", "Friendly Team", "Highly Recommend", "Clean Space", "Professional"] }
};

export default function PublicReviewBridge({ params }) {
  const resolvedParams = use(params);
  const businessId = resolvedParams.id;

  const [business, setBusiness] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [customerNameInput, setCustomerNameInput] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [stars, setStars] = useState(5); 
  const [selectedChips, setSelectedChips] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiReview, setAiReview] = useState("");
  const [isDone, setIsDone] = useState(false);

  
  const [signalId, setSignalId] = useState(null);

  // 📡 TRANSMIT SIGNAL FUNCTION
 const transmitSignal = async (type, currentStars = null, chips = []) => {
    try {
      const res = await fetch("/api/review-signals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          signalId, // ⚡ Send the ID if we have it
          businessId,
          customerName: customerNameInput || customer?.name || "Guest User",
          actionType: type,
          starRating: currentStars || stars,
          selectedChips: chips.length > 0 ? chips : selectedChips,
        }),
      });
      const data = await res.json();
      
      // If this was the first scan, save the ID returned by the DB
      if (data.id && !signalId) {
        setSignalId(data.id);
      }
    } catch (e) {
      console.error("Signal failed");
    }
  };

  useEffect(() => {
    async function fetchPublicData() {
      try {
        const res = await fetch(`/api/business/public?id=${businessId}`);
        const data = await res.json();
        if (res.ok) {
          setBusiness(data);
          // ⚡ TRIGGER 1: Initial Scan Detected
          transmitSignal("SCAN");
        }
      } catch (err) {
        toast.error("Hardware node synchronization failed");
      } finally {
        setLoading(false);
      }
    }
    fetchPublicData();
  }, [businessId]);

  const initGoogle = () => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google) return;
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleGoogleResponse,
      use_fedcm_for_prompt: true,
    });
    window.google.accounts.id.prompt();
  };

  const handleGoogleResponse = async (response) => {
    try {
      const res = await fetch("/api/auth/google-one-tap", {
        method: "POST",
        body: JSON.stringify({ credential: response.credential }),
      });
      const userData = await res.json();
      setCustomer(userData);
      toast.success(`Verified as ${userData.name.split(' ')[0]}`, {
        icon: '🛡️',
        style: { borderRadius: '12px', background: '#0f172a', color: '#fff' }
      });
    } catch (err) {
      toast.error("Identity check failed");
    }
  };

  const generateReview = async () => {
    if (selectedChips.length === 0) return toast.error("Please select what stood out!");
    
    // ⚡ TRIGGER 2: Review Generated (Captures current Name and Selection)
    transmitSignal("GENERATE", stars, selectedChips);
    
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-review", {
        method: "POST",
        body: JSON.stringify({
          businessName: business.name,
          category: business.category,
          chips: selectedChips,
          userName: customerNameInput || customer?.name || "A customer"
        }),
      });
      const data = await res.json();
      setAiReview(data.text);
      setIsDone(true);
      
      await navigator.clipboard.writeText(data.text);
      toast.success("Review auto-copied to clipboard!", { icon: '📋' });
    } catch (err) {
      toast.error("AI node failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFinalRedirect = () => {
    // ⚡ TRIGGER 3: Final Redirect to Google
    transmitSignal("REDIRECT");
    
    const mapsUrl = business.googleReviewUrl.includes('?') 
      ? `${business.googleReviewUrl}&review=1` 
      : `${business.googleReviewUrl}?review=1`;
    window.location.href = mapsUrl;
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <Loader2 className="animate-spin text-slate-300" size={40} />
    </div>
  );

  const themeColor = business?.brandColor || "#50A2FF";
  const context = CATEGORY_MAP[business?.category] || CATEGORY_MAP.Default;

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-['Poppins',sans-serif] flex flex-col items-center p-5 selection:bg-blue-100">
      <Toaster position="top-center" />
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onLoad={initGoogle} />

      {/* 🏢 MAIN TERMINAL CARD */}
      <div className="w-full max-w-xl mt-6 bg-white rounded-[44px] shadow-[0_30px_70px_rgba(0,0,0,0.04)] border border-slate-100 overflow-hidden transition-all duration-700">
        
        {/* Branding Header */}
        <div className="p-10 pb-8 flex flex-col items-center text-center space-y-4 bg-slate-50/40 relative">
           <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: themeColor }} />
           <div className="relative group">
             <div className="w-40 h-20 flex items-center justify-center p-3 shadow-md border border-slate-100 bg-white transition-transform group-hover:scale-105 duration-300">
                {business?.logoUrl ? (
                  <img src={business.logoUrl} className="max-w-full max-h-full object-contain" alt="logo" />
                ) : (
                  <Building2 size={40} className="text-slate-200" />
                )}
             </div>
           </div>
           <div>
             <h2 className="text-[20px] font-semibold text-slate-900 tracking-tight">{business?.name}</h2>
             <p className="text-[11px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Industrial Review Node</p>
           </div>
        </div>

        <div className="p-10 pt-6">
          {!isDone ? (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              
              {/* STEP 1: NAME INPUT */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: themeColor }} />
                   <span className="text-[14px] font-medium text-slate-400">Step 1: Your Name (Optional)</span>
                </div>
                <div className="relative group">
                  <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={18} />
                  <input 
                    type="text"
                    placeholder="Enter your name..."
                    value={customerNameInput}
                    onChange={(e) => setCustomerNameInput(e.target.value)}
                    className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-[20px] text-[14px] font-medium outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-slate-300 transition-all"
                  />
                </div>
              </div>

              {/* STEP 2: STAR SELECTION */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: themeColor }} />
                   <span className="text-[14px] font-medium text-slate-400">Step 2: Experience Rating</span>
                </div>
                <div className="flex justify-center gap-3 bg-slate-50/50 p-6 rounded-3xl">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button 
                      key={s} 
                      onClick={() => setStars(s)} 
                      className="transition-all transform hover:scale-125 active:scale-90 cursor-pointer"
                    >
                      <Star 
                        size={40} 
                        fill={stars >= s ? themeColor : "none"} 
                        stroke={stars >= s ? themeColor : "#E2E8F0"} 
                        strokeWidth={1.5} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* STEP 3: KEYWORDS */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 px-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: themeColor }} />
                   <span className="text-[14px] font-medium text-slate-400">Step 3: Business Highlights</span>
                </div>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {context.chips.map(chip => (
                    <button 
                      key={chip}
                      onClick={() => setSelectedChips(prev => prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip])}
                      className={`px-6 py-3 rounded-2xl text-[12px] font-semibold transition-all border cursor-pointer ${
                        selectedChips.includes(chip) 
                        ? 'text-white border-transparent shadow-lg scale-105' 
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                      }`}
                      style={selectedChips.includes(chip) ? { backgroundColor: themeColor } : {}}
                    >
                      {selectedChips.includes(chip) ? '✓ ' : '+ '} {chip}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={generateReview}
                disabled={isGenerating || selectedChips.length === 0}
                style={{ backgroundColor: themeColor }}
                className="w-full rounded-xl py-4 text-white text-[14px] font-semibold shadow-2xl flex items-center justify-center gap-3 transition-all cursor-pointer hover:brightness-105 hover:translate-y-[-2px] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <Loader2 className="animate-spin" size={22} />
                ) : (
                  <>
                    <Sparkles size={20} />
                    <span>Generate & Copy Review</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-8 animate-in zoom-in duration-500">
               <div className="flex items-center gap-2 px-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[14px] font-semibold text-slate-400">Step 4: Final Submission</span>
               </div>

               <div className="p-8 bg-slate-50/80 rounded-[35px] border border-slate-100 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10"><MessageSquare size={40} /></div>
                  <p className="text-[15px] text-slate-600 leading-relaxed italic font-medium relative z-10">
                    "{aiReview}"
                  </p>
                  <div className="absolute -top-2 -right-2 bg-white p-2.5 rounded-full shadow-md text-emerald-500 border border-slate-100">
                    <Sparkles size={20} />
                  </div>
               </div>
               
               <div className="p-5 bg-blue-50 rounded-3xl border border-blue-100 flex items-start gap-4">
                  <Info size={22} className="text-blue-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-[13px] text-blue-900 font-bold tracking-tight">Automatic Copy Complete</p>
                    <p className="text-[12px] text-blue-700 leading-relaxed font-medium">
                      The review is in your clipboard. Just <span className="underline decoration-2">Long-Press</span> and <span className="underline decoration-2">Paste</span> once Google Maps opens.
                    </p>
                  </div>
               </div>

               <button 
                onClick={handleFinalRedirect} 
                style={{ backgroundColor: themeColor }} 
                className="w-full py-4 text-white rounded-xl text-[14px] font-semibold shadow-2xl flex items-center justify-center gap-3 transition-all cursor-pointer hover:brightness-105 hover:translate-y-[-2px] active:scale-[0.98]"
               >
                 <Clipboard size={22} />
                 <span>Open Google Maps</span>
                 <ArrowRight size={20} />
               </button>

               <button 
                 onClick={() => setIsDone(false)} 
                 className="w-full text-[12px] font-bold text-slate-400 uppercase tracking-[0.2em] text-center cursor-pointer hover:text-slate-600 transition-colors"
               >
                 Change Selection
               </button>
            </div>
          )}
        </div>
      </div>

      {/* Industrial Hardware Footer */}
      <footer className="mt-auto py-12 flex flex-col items-center gap-3 opacity-20 transition-opacity hover:opacity-40">
        <div className="flex items-center gap-2.5 text-slate-900">
           <Smartphone size={16} />
           <span className="text-[11px] font-bold tracking-[0.3em]">SECURE NODE // {businessId}</span>
        </div>
      </footer>
    </div>
  );
}