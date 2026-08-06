"use client";

import { useState, useRef, useEffect } from "react";
import { toPng } from "html-to-image";
import { 
  Download, Image as ImageIcon, Sparkles, Phone, Instagram, 
  Calendar, Megaphone, Copy, CheckCircle2, ShieldCheck, 
  Quote, Sun, Briefcase, LayoutTemplate
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

// --- EXPANDED CANVA-LIKE DATABASES ---
const FESTIVALS = [
  { name: "Diwali", icon: "🪔", color: "from-amber-500 to-red-600" },
  { name: "Holi", icon: "🎨", color: "from-pink-500 via-purple-500 to-blue-500" },
  { name: "Independence Day", icon: "🇮🇳", color: "from-orange-500 via-white to-green-500" },
  { name: "Republic Day", icon: "🇮🇳", color: "from-orange-500 via-slate-100 to-green-500" },
  { name: "Ganesh Chaturthi", icon: "🐘", color: "from-orange-400 to-red-500" },
  { name: "Navratri", icon: "💃", color: "from-fuchsia-600 to-purple-600" },
  { name: "Dussehra", icon: "🏹", color: "from-yellow-400 to-orange-500" },
  { name: "Eid al-Fitr", icon: "🌙", color: "from-emerald-500 to-teal-700" },
  { name: "Christmas", icon: "🎄", color: "from-red-600 to-green-700" },
  { name: "New Year", icon: "🎆", color: "from-slate-900 to-blue-900" },
  { name: "Makar Sankranti", icon: "🪁", color: "from-yellow-400 to-orange-500" },
  { name: "Raksha Bandhan", icon: "🎀", color: "from-pink-400 to-rose-600" },
];

const DAILY_POSTS = [
  { day: "Monday", text: "New Week, New Goals! Let's make it happen.", icon: "☕" },
  { day: "Tuesday", text: "Keep the momentum going. You're doing great!", icon: "🚀" },
  { day: "Wednesday", text: "Halfway there! Keep pushing forward.", icon: "🌟" },
  { day: "Thursday", text: "Throwback to great memories and looking forward to more.", icon: "✨" },
  { day: "Friday", text: "Hello Weekend! Finish strong today.", icon: "🎉" },
  { day: "Saturday", text: "Weekend Vibes! Time to relax and recharge.", icon: "🛋️" },
  { day: "Sunday", text: "Rest, reflect, and prepare for a beautiful week ahead.", icon: "🌅" },
];

const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Quality means doing it right when no one is looking.", author: "Henry Ford" },
  { text: "Your most unhappy customers are your greatest source of learning.", author: "Bill Gates" },
  { text: "Great things in business are never done by one person.", author: "Steve Jobs" },
  { text: "Success is not final; failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Do what you do so well that they will want to see it again and bring their friends.", author: "Walt Disney" },
];

export default function BrandPostClient({ business }) {
  const postRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // TABS: promo, festival, daily, quote
  const [activeTab, setActiveTab] = useState("promo"); 
  const [theme, setTheme] = useState("modern"); // modern, minimal, bold, elegant

  // Selections
  const [selectedFestival, setSelectedFestival] = useState(FESTIVALS[0]);
  const [selectedDay, setSelectedDay] = useState(DAILY_POSTS[0]);
  const [selectedQuote, setSelectedQuote] = useState(QUOTES[0]);

  // Business Data
  const shopName = business.businessName || "Our Business";
  const phone = business.whatsappNumber || "Contact Us";
  const brandColor = business.brandColor || "#3956BC";
  const category = business.category || "Business";
  const rawKeywords = business.autoKeywords || "Premium Quality, Best Service";
  const keywordsList = rawKeywords.split(",").map(k => k.trim());
  const mainKeyword = keywordsList[0] || `Best ${category}`;

  const [caption, setCaption] = useState("");

  // AI Caption Generator
  useEffect(() => {
    const hashtags = `\n\n#${shopName.replace(/\s+/g, "")} #${category.replace(/\s+/g, "")} #Trending #LocalBusiness`;
    let newCaption = "";

    if (activeTab === "promo") {
      newCaption = `Experience the best ${category} services with us! 🚀\n\nAt ${shopName}, we focus on ${rawKeywords}. Drop by or contact us today to know more.\n\n📞 ${phone} ${hashtags}`;
    } else if (activeTab === "festival") {
      newCaption = `Wishing everyone a very Happy ${selectedFestival.name}! ✨\n\nMay this auspicious day bring joy and prosperity to you and your loved ones. \n\nWarm wishes from ${shopName}! 🎊 ${hashtags} #${selectedFestival.name.replace(/\s+/g, "")}`;
    } else if (activeTab === "daily") {
      newCaption = `Happy ${selectedDay.day}! ${selectedDay.icon}\n\n${selectedDay.text} \n\nHave a fantastic day ahead from the team at ${shopName}! ${hashtags}`;
    } else if (activeTab === "quote") {
      newCaption = `"${selectedQuote.text}" - ${selectedQuote.author}\n\nA little motivation for your feed today! Drop a ❤️ if you agree.\n\nFrom your friends at ${shopName}. ${hashtags} #Motivation #Quotes`;
    }
    setCaption(newCaption);
  }, [activeTab, selectedFestival, selectedDay, selectedQuote, shopName, category, rawKeywords, phone]);

  const copyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    toast.success("Caption copied!");
    setTimeout(() => setCopied(false), 3000);
  };

const handleDownload = async () => {
    if (!postRef.current) return;
    setIsDownloading(true);

    try {
      // html-to-image is much faster and supports SVGs & CSS Blurs perfectly
      const dataUrl = await toPng(postRef.current, {
        pixelRatio: 3, // High-res for Instagram (1080x1080 export)
        cacheBust: true,
        backgroundColor: theme === "elegant" ? "#0f172a" : theme === "minimal" ? "#fafafa" : "#ffffff"
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${shopName.replace(/\s+/g, "_")}_${activeTab}.png`;
      link.click();
      
      toast.success("Graphic downloaded successfully!");
    } catch (error) {
      console.error("Image generation error:", error);
      toast.error("Failed to generate image. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 font-['Poppins',sans-serif] pb-20">
      <Toaster />
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles size={14} /> AI Brand Studio (Canva Engine)
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Social Media Creator</h1>
        <p className="text-slate-500 mt-1 text-sm">Create category promos, festival greetings, daily posts, and quotes in one click.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Controls */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* 1. Main Navigation Tabs */}
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-4 gap-2 overflow-x-auto">
            <button onClick={() => setActiveTab("promo")} className={`py-3 px-2 rounded-xl text-[11px] md:text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${activeTab === "promo" ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}>
              <Briefcase size={16} /> Promo
            </button>
            <button onClick={() => setActiveTab("festival")} className={`py-3 px-2 rounded-xl text-[11px] md:text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${activeTab === "festival" ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}>
              <Calendar size={16} /> Festival
            </button>
            <button onClick={() => setActiveTab("daily")} className={`py-3 px-2 rounded-xl text-[11px] md:text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${activeTab === "daily" ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}>
              <Sun size={16} /> Daily
            </button>
            <button onClick={() => setActiveTab("quote")} className={`py-3 px-2 rounded-xl text-[11px] md:text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${activeTab === "quote" ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}>
              <Quote size={16} /> Quotes
            </button>
          </div>

          {/* 2. Sub-Selections Based on Tab */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
            
            {/* Promo Tab Info */}
            {activeTab === "promo" && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <Briefcase size={16} className="text-indigo-500" /> Category: {category}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We are automatically generating a promotional post using your business keywords: <span className="font-bold text-slate-700">{rawKeywords}</span>. Change the theme below to see different styles!
                </p>
              </div>
            )}

            {/* Festival Tab Selection */}
            {activeTab === "festival" && (
              <div className="space-y-3 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
                <h3 className="text-sm font-semibold text-slate-900 sticky top-0 bg-white pb-2">Select Festival</h3>
                <div className="grid grid-cols-2 gap-2">
                  {FESTIVALS.map((fest) => (
                    <button key={fest.name} onClick={() => setSelectedFestival(fest)} className={`p-2.5 rounded-xl border text-[11px] font-bold text-left flex items-center gap-2 transition-all ${selectedFestival.name === fest.name ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                      <span className="text-base">{fest.icon}</span> {fest.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Daily Tab Selection */}
            {activeTab === "daily" && (
              <div className="space-y-3 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
                <h3 className="text-sm font-semibold text-slate-900 sticky top-0 bg-white pb-2">Select Day</h3>
                <div className="grid grid-cols-2 gap-2">
                  {DAILY_POSTS.map((day) => (
                    <button key={day.day} onClick={() => setSelectedDay(day)} className={`p-2.5 rounded-xl border text-[11px] font-bold text-left flex items-center gap-2 transition-all ${selectedDay.day === day.day ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                      <span className="text-base">{day.icon}</span> {day.day}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quotes Tab Selection */}
            {activeTab === "quote" && (
              <div className="space-y-3 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
                <h3 className="text-sm font-semibold text-slate-900 sticky top-0 bg-white pb-2">Select Quote</h3>
                <div className="space-y-2">
                  {QUOTES.map((q, idx) => (
                    <button key={idx} onClick={() => setSelectedQuote(q)} className={`w-full p-3 rounded-xl border text-xs text-left transition-all ${selectedQuote.text === q.text ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:bg-slate-50"}`}>
                      <p className="font-semibold text-slate-800 italic">"{q.text}"</p>
                      <p className="text-[10px] text-slate-500 mt-1">— {q.author}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                <LayoutTemplate size={14} /> Design Theme
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {["modern", "minimal", "bold", "elegant"].map((t) => (
                  <button key={t} onClick={() => setTheme(t)} className={`py-2 rounded-lg border text-[10px] font-bold capitalize transition-all ${theme === t ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. AI Generated Caption */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Instagram size={16} className="text-pink-500" /> AI Caption
              </h3>
              <button onClick={copyCaption} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 flex items-center gap-1">
                {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />} Copy
              </button>
            </div>
            <textarea value={caption} onChange={(e) => setCaption(e.target.value)} className="w-full h-32 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
          </div>

        </div>

        {/* RIGHT COLUMN: Canvas Preview */}
        <div className="lg:col-span-6 flex flex-col items-center">
          
          <div className="w-full max-w-[450px] space-y-6">
            <div className="flex items-center justify-between px-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <ImageIcon size={14} /> 1080x1080 Square Format
              </p>
            </div>

            {/* 🔥 THE HTML CANVAS ELEMENT */}
            <div className="bg-slate-100 p-4 rounded-3xl shadow-inner border border-slate-200 flex justify-center">
              
              <div 
                ref={postRef}
                className="w-[400px] h-[400px] relative overflow-hidden flex flex-col justify-between"
                style={{ 
                  backgroundColor: theme === "elegant" ? "#0f172a" : theme === "minimal" ? "#fafafa" : "#ffffff" 
                }}
              >
                {/* DYNAMIC BACKGROUNDS */}
                {theme === "modern" && (
                  <>
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 -translate-y-10 translate-x-10" style={{ backgroundColor: brandColor }}></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-2xl opacity-10 translate-y-10 -translate-x-10" style={{ backgroundColor: brandColor }}></div>
                  </>
                )}
                {theme === "bold" && (
                  <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `radial-gradient(${brandColor} 2.5px, transparent 2.5px)`, backgroundSize: "24px 24px" }}></div>
                )}
                {activeTab === "festival" && theme !== "elegant" && (
                  <div className={`absolute inset-0 bg-gradient-to-br ${selectedFestival.color} opacity-10`}></div>
                )}

                {/* TOP HEADER */}
                <div className="relative z-10 pt-8 px-8 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md" style={{ backgroundColor: brandColor }}>
                      {shopName.charAt(0)}
                    </div>
                    <span className={`font-bold text-sm tracking-wide ${theme === "elegant" ? "text-white" : "text-slate-900"}`}>
                      {shopName}
                    </span>
                  </div>
                  {activeTab === "festival" && <span className="text-4xl drop-shadow-md">{selectedFestival.icon}</span>}
                  {activeTab === "daily" && <span className="text-4xl drop-shadow-md">{selectedDay.icon}</span>}
                </div>

                {/* CENTER CONTENT DYNAMIC RENDER */}
                <div className="relative z-10 px-8 text-center space-y-4 flex-1 flex flex-col justify-center">
                  
                  {activeTab === "promo" && (
                    <>
                      <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mx-auto" style={{ backgroundColor: `${brandColor}20`, color: brandColor }}>
                        {category} Expert
                      </div>
                      <h2 className={`text-3xl font-black leading-tight uppercase ${theme === "elegant" ? "text-white" : "text-slate-900"}`}>
                        Experience <br/> <span style={{ color: brandColor }}>{mainKeyword}</span>
                      </h2>
                    </>
                  )}

                  {activeTab === "festival" && (
                    <>
                      <h2 className="text-3xl font-black leading-tight uppercase" style={{ color: theme === "elegant" ? "#fff" : brandColor }}>
                        Happy <br/> {selectedFestival.name}
                      </h2>
                      <p className={`text-sm font-bold ${theme === "elegant" ? "text-slate-300" : "text-slate-600"}`}>
                        Wishing you joy & prosperity!
                      </p>
                    </>
                  )}

                  {activeTab === "daily" && (
                    <>
                      <h2 className={`text-4xl font-black leading-tight uppercase ${theme === "elegant" ? "text-white" : "text-slate-900"}`}>
                        {selectedDay.day}
                      </h2>
                      <p className={`text-sm font-medium px-2 ${theme === "elegant" ? "text-slate-300" : "text-slate-600"}`}>
                        {selectedDay.text}
                      </p>
                    </>
                  )}

                  {activeTab === "quote" && (
                    <div className="relative">
                      <Quote size={40} className="absolute -top-6 -left-2 opacity-10" style={{ color: brandColor }} />
                      <p className={`text-lg font-bold italic leading-relaxed ${theme === "elegant" ? "text-white" : "text-slate-800"}`}>
                        "{selectedQuote.text}"
                      </p>
                      <p className={`text-xs font-semibold mt-4 ${theme === "elegant" ? "text-slate-400" : "text-slate-500"}`}>
                        — {selectedQuote.author}
                      </p>
                    </div>
                  )}

                </div>

                {/* BOTTOM CONTACT BAR */}
                <div 
                  className={`relative z-10 w-full py-4 px-8 flex items-center justify-between ${theme === "minimal" ? "border-t border-slate-200 bg-white" : ""}`}
                  style={{ backgroundColor: theme === "minimal" ? "transparent" : brandColor }}
                >
                  <div className={`flex items-center gap-2 ${theme === "minimal" ? "text-slate-800" : "text-white"}`}>
                    <Phone size={14} />
                    <span className="font-bold text-xs tracking-wider">{phone}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${theme === "minimal" ? "text-slate-500" : "text-white opacity-90"}`}>
                    <ShieldCheck size={14} />
                    <span className="font-semibold text-[10px] uppercase tracking-widest">Verified</span>
                  </div>
                </div>

              </div>
            </div>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-[0.98] shadow-lg shadow-slate-900/20 disabled:opacity-70"
            >
              {isDownloading ? (
                <>Generating High-Res Image...</>
              ) : (
                <><Download size={18} /> Download High-Res Graphic</>
              )}
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}