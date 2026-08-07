"use client";

import { useState, useRef, useEffect } from "react";
import { toPng } from "html-to-image";
import { 
  Download, Image as ImageIcon, Sparkles, Phone, Instagram, 
  Calendar, Megaphone, Copy, CheckCircle2, ShieldCheck, 
  Quote, Sun, Briefcase, LayoutTemplate, Tag, Smartphone, 
  Paintbrush, Wand2, Upload, Trash2, RefreshCw, Star
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

// --- STUDIO DATABASES ---
const FESTIVALS = [
  { name: "Diwali", icon: "🪔", color: "from-amber-500 to-red-600" },
  { name: "Holi", icon: "🎨", color: "from-pink-500 via-purple-500 to-blue-500" },
  { name: "Independence Day", icon: "🇮🇳", color: "from-orange-500 via-white to-green-500" },
  { name: "New Year", icon: "🎆", color: "from-slate-900 to-blue-900" },
];

const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Quality means doing it right when no one is looking.", author: "Henry Ford" },
];

export default function BrandPostClient({ business }) {
  const postRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedTags, setCopiedTags] = useState(false);
  
  // STUDIO STATE
  const [activeMenu, setActiveMenu] = useState("promo"); // Controls the left sidebar menu
  const [postType, setPostType] = useState("promo");     // Controls the Canvas & AI Text
  const [theme, setTheme] = useState("modern");          // modern, glass, bold, elegant
  
  // Dynamic User Inputs
  const [localBrandColor, setLocalBrandColor] = useState(business.brandColor || "#3956BC");
  
  // Custom Uploads
  const [bgImage, setBgImage] = useState(null);
  const [customLogo, setCustomLogo] = useState(null);

  // Business Data
  const shopName = business.businessName || "Our Business";
  const phone = business.whatsappNumber || "Contact Us";
  const category = business.category || "Business";
  const rawKeywords = business.autoKeywords || "Premium Quality, Best Service";
  const keywordsList = rawKeywords.split(",").map(k => k.trim());
  const fallbackKeyword = keywordsList[0] || `Best ${category}`;

  // --- EDITABLE CANVAS TEXT STATE ---
  const [promoTitle, setPromoTitle] = useState("Premium");
  const [promoHighlight, setPromoHighlight] = useState(fallbackKeyword);
  const [offerDiscount, setOfferDiscount] = useState("50%");
  const [offerText, setOfferText] = useState("Mega Sale");
  const [quoteText, setQuoteText] = useState(QUOTES[0].text);
  const [quoteAuthor, setQuoteAuthor] = useState(QUOTES[0].author);
  const [reviewName, setReviewName] = useState("Sarah Jenkins");
  const [reviewText, setReviewText] = useState(`"Absolutely amazing experience! The ${category.toLowerCase()} service was top-notch. Highly recommend!"`);

  const [selectedFestival, setSelectedFestival] = useState(FESTIVALS[0]);

  // AI Caption & Hashtags
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState("");

  // Handle File Uploads
  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (type === "bg") setBgImage(event.target.result);
        if (type === "logo") setCustomLogo(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // SMART AI TEXT GENERATOR
  const generateAIText = () => {
    const tags = `#${shopName.replace(/\s+/g, "")} #${category.replace(/\s+/g, "")} #Trending #LocalBusiness #ExplorePage`;
    setHashtags(tags);
    
    let newCaption = "";
    if (postType === "promo") {
      newCaption = `Looking to upgrade your experience? 🚀\n\nAt ${shopName}, we specialize in ${rawKeywords}. Quality you can trust, service you will love!\n\n📞 Tap the link in bio or call us at: ${phone}`;
    } else if (postType === "offer") {
      newCaption = `🚨 BIGGEST SALE OF THE SEASON! 🚨\n\nEnjoy ${offerDiscount} OFF during our exclusive ${offerText}! If you've been waiting for a sign, this is it. 🏃‍♂️💨\n\n📞 Call to reserve: ${phone}`;
    } else if (postType === "festival") {
      newCaption = `Wishing everyone a very Happy ${selectedFestival.name}! ✨\n\nMay this auspicious occasion bring joy, health, and prosperity to you and your loved ones.\n\nWarm wishes from the ${shopName} family! 🎊`;
    } else if (postType === "review") {
      newCaption = `We love our customers! ❤️ Thank you ${reviewName} for the glowing 5-star review!\n\nWe strive to provide the best ${category} experience every single day. \n\nLeave us a review on Google! ⭐⭐⭐⭐⭐`;
    } else if (postType === "social") {
      newCaption = `Words to live by. 💡\n\n"${quoteText}"\n\nDrop a ❤️ in the comments if you agree!\n\n— ${shopName}`;
    }
    setCaption(newCaption);
  };

  // Auto-generate text whenever the Post Type or text content changes
  useEffect(() => {
    generateAIText();
  }, [postType, selectedFestival, quoteText, reviewName, offerDiscount, offerText, shopName, category, rawKeywords, phone]);

  const copyText = (type) => {
    if (type === 'caption') {
      navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 3000);
    } else {
      navigator.clipboard.writeText(hashtags);
      setCopiedTags(true);
      setTimeout(() => setCopiedTags(false), 3000);
    }
  };

  const handleDownload = async () => {
    if (!postRef.current) return;
    setIsDownloading(true);

    try {
      await toPng(postRef.current, { pixelRatio: 1, cacheBust: true, style: { opacity: "0" } });
      await new Promise((resolve) => setTimeout(resolve, 100)); 

      const dataUrl = await toPng(postRef.current, {
        pixelRatio: 3, 
        cacheBust: true,
        backgroundColor: theme === "elegant" ? "#0f172a" : "#ffffff",
        style: { transform: "scale(1)" }
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${shopName.replace(/\s+/g, "_")}_${postType}.png`;
      link.click();
      toast.success("Graphic downloaded!");
    } catch (error) {
      toast.error("Failed to generate image.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Helper function to switch templates properly
  const handleTemplateSwitch = (type) => {
    setActiveMenu(type);
    setPostType(type);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 font-['Poppins',sans-serif] pb-20">
      <Toaster />
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={14} /> AI Brand Studio
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Create Modern Marketing Content</h1>
          <p className="text-slate-500 mt-1 text-sm font-medium">Design premium social posts, offers, and customer reviews instantly.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* ---------------- COLUMN 1: SIDEBAR MENU ---------------- */}
        <div className="lg:col-span-3 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-3 mb-3 mt-2">Post Templates</p>
          <MenuButton active={activeMenu === "promo"} onClick={() => handleTemplateSwitch("promo")} icon={<Briefcase size={18}/>} text="Promo Banners" />
          <MenuButton active={activeMenu === "offer"} onClick={() => handleTemplateSwitch("offer")} icon={<Tag size={18}/>} text="Offer Posters" />
          <MenuButton active={activeMenu === "review"} onClick={() => handleTemplateSwitch("review")} icon={<Star size={18}/>} text="Customer Reviews" />
          <MenuButton active={activeMenu === "festival"} onClick={() => handleTemplateSwitch("festival")} icon={<Calendar size={18}/>} text="Festival Greetings" />
          <MenuButton active={activeMenu === "social"} onClick={() => handleTemplateSwitch("social")} icon={<Quote size={18}/>} text="Motivational Quotes" />
          
          <div className="my-4 border-t border-slate-100"></div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-3 mb-3">Customization</p>
          <MenuButton active={activeMenu === "ai"} onClick={() => setActiveMenu("ai")} icon={<Wand2 size={18}/>} text="AI Caption Editor" />
          <MenuButton active={activeMenu === "brand"} onClick={() => setActiveMenu("brand")} icon={<Paintbrush size={18}/>} text="Brand Colors" />
          <MenuButton active={activeMenu === "media"} onClick={() => setActiveMenu("media")} icon={<ImageIcon size={18}/>} text="Upload Logo & Bg" />
        </div>

        {/* ---------------- COLUMN 2: EDITOR TOOLS ---------------- */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm min-h-[450px]">
            <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2 capitalize">
              {activeMenu === "ai" || activeMenu === "media" || activeMenu === "brand" ? `Configure ${activeMenu}` : `Edit ${activeMenu} Details`}
            </h3>

            {/* AI CAPTION PANEL (Auto-Written!) */}
            {activeMenu === "ai" && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between mb-2">
                   <label className="text-sm font-bold text-slate-700">Auto-Generated AI Caption</label>
                </div>
                <textarea value={caption} onChange={(e) => setCaption(e.target.value)} className="w-full h-32 p-3 rounded-xl border bg-slate-50 text-xs focus:ring-2 focus:ring-indigo-500 resize-none font-medium leading-relaxed" />
                
                <div className="flex items-center justify-between mt-4 mb-2">
                   <label className="text-sm font-bold text-slate-700">AI Hashtags</label>
                   <button onClick={() => copyText('tags')} className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded flex items-center gap-1 hover:bg-emerald-100">
                     {copiedTags ? <CheckCircle2 size={12}/> : <Copy size={12}/>} Copy Tags
                   </button>
                </div>
                <textarea value={hashtags} onChange={(e) => setHashtags(e.target.value)} className="w-full h-20 p-3 rounded-xl border bg-slate-50 text-xs focus:ring-2 focus:ring-indigo-500 resize-none font-medium text-indigo-700" />
                
                <button onClick={() => copyText('caption')} className="w-full py-3 mt-2 bg-slate-900 text-white text-xs font-bold rounded-xl flex justify-center items-center gap-2">
                  {copiedCaption ? <CheckCircle2 size={14}/> : <Copy size={14}/>} Copy Full Caption to Clipboard
                </button>
              </div>
            )}

            {/* CUSTOM UPLOADS PANEL */}
            {activeMenu === "media" && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex justify-between">
                    Custom Logo <span className="text-[10px] text-slate-400 font-normal">PNG (Transparent)</span>
                  </label>
                  <label className="flex items-center justify-center w-full h-20 px-4 transition bg-slate-50 border-2 border-slate-300 border-dashed rounded-xl appearance-none cursor-pointer hover:border-indigo-400 focus:outline-none">
                    <span className="flex items-center space-x-2">
                      <Upload size={16} className="text-slate-400" />
                      <span className="font-semibold text-slate-600 text-xs">Upload Logo</span>
                    </span>
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, "logo")} />
                  </label>
                  {customLogo && <button onClick={() => setCustomLogo(null)} className="text-xs text-red-500 font-bold flex items-center gap-1"><Trash2 size={12}/> Remove Logo</button>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex justify-between">
                    Background Image <span className="text-[10px] text-slate-400 font-normal">JPG/PNG</span>
                  </label>
                  <label className="flex items-center justify-center w-full h-20 px-4 transition bg-slate-50 border-2 border-slate-300 border-dashed rounded-xl appearance-none cursor-pointer hover:border-indigo-400 focus:outline-none">
                    <span className="flex items-center space-x-2">
                      <ImageIcon size={16} className="text-slate-400" />
                      <span className="font-semibold text-slate-600 text-xs">Upload Background</span>
                    </span>
                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, "bg")} />
                  </label>
                   {bgImage && <button onClick={() => setBgImage(null)} className="text-xs text-red-500 font-bold flex items-center gap-1"><Trash2 size={12}/> Remove Background</button>}
                </div>
              </div>
            )}

            {/* BRAND KIT PANEL */}
            {activeMenu === "brand" && (
              <div className="space-y-4">
                <label className="text-sm font-bold text-slate-700">Primary Brand Color</label>
                <div className="flex items-center gap-3">
                  <input type="color" value={localBrandColor} onChange={(e) => setLocalBrandColor(e.target.value)} className="w-14 h-14 rounded-lg cursor-pointer border-none" />
                  <span className="text-sm font-semibold bg-slate-100 px-4 py-2 rounded-xl">{localBrandColor}</span>
                </div>
              </div>
            )}

            {/* EDITABLE PROMO BANNERS */}
            {activeMenu === "promo" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Top Title Text</label>
                  <input type="text" value={promoTitle} onChange={(e) => setPromoTitle(e.target.value)} className="w-full p-3 rounded-xl border bg-slate-50 text-sm font-semibold focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Highlight Text (Colored)</label>
                  <input type="text" value={promoHighlight} onChange={(e) => setPromoHighlight(e.target.value)} className="w-full p-3 rounded-xl border bg-slate-50 text-sm font-bold focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
            )}

            {/* EDITABLE OFFER POSTER PANEL */}
            {activeMenu === "offer" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Discount Amount / Big Text</label>
                  <input type="text" value={offerDiscount} onChange={(e) => setOfferDiscount(e.target.value)} className="w-full p-3 rounded-xl border bg-slate-50 text-sm font-black focus:ring-2 focus:ring-indigo-500" placeholder="e.g. 50% OFF" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Offer Title</label>
                  <input type="text" value={offerText} onChange={(e) => setOfferText(e.target.value)} className="w-full p-3 rounded-xl border bg-slate-50 text-sm font-semibold focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Mega Sale" />
                </div>
              </div>
            )}

            {/* EDITABLE REVIEW POSTER */}
            {activeMenu === "review" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Customer Name</label>
                  <input type="text" value={reviewName} onChange={(e) => setReviewName(e.target.value)} className="w-full p-3 rounded-xl border bg-slate-50 text-sm font-semibold focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Review Text</label>
                  <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} className="w-full h-24 p-3 rounded-xl border bg-slate-50 text-sm italic focus:ring-2 focus:ring-indigo-500 resize-none" />
                </div>
              </div>
            )}

            {/* FESTIVAL CHOOSER PANEL */}
            {activeMenu === "festival" && (
              <div className="space-y-4">
                <label className="text-xs font-bold text-slate-700">Select Festival</label>
                <div className="grid grid-cols-2 gap-2">
                  {FESTIVALS.map((fest) => (
                    <button key={fest.name} onClick={() => setSelectedFestival(fest)} className={`p-3 rounded-xl border text-[11px] font-bold text-left flex items-center gap-2 transition-all ${selectedFestival.name === fest.name ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                      <span className="text-lg block mb-1">{fest.icon}</span> {fest.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SOCIAL QUOTES PANEL */}
            {activeMenu === "social" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Quote Text</label>
                  <textarea value={quoteText} onChange={(e) => setQuoteText(e.target.value)} className="w-full h-24 p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-indigo-500 resize-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Author</label>
                  <input type="text" value={quoteAuthor} onChange={(e) => setQuoteAuthor(e.target.value)} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-indigo-500" />
                </div>
                <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-widest">Quick Select Templates:</p>
                <div className="space-y-2 mt-2 max-h-[150px] overflow-y-auto custom-scrollbar pr-2">
                  {QUOTES.map((q, idx) => (
                    <button key={idx} onClick={() => { setQuoteText(q.text); setQuoteAuthor(q.author); }} className={`w-full p-3 rounded-xl border text-xs text-left transition-all border-slate-200 hover:bg-slate-50`}>
                      <p className="font-semibold text-slate-800 italic line-clamp-1">"{q.text}"</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* THEME SELECTOR - Available globally for all templates */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h3 className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-1.5">
                <LayoutTemplate size={14} /> Modern Design Themes
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {["modern", "glass", "bold", "elegant"].map((t) => (
                  <button key={t} onClick={() => setTheme(t)} className={`py-2 rounded-lg border text-[10px] font-bold capitalize transition-all ${theme === t ? "border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- COLUMN 3: CANVAS PREVIEW & EXPORT ---------------- */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full flex flex-col items-center bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-full flex items-center justify-between mb-6">
              <p className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                <ImageIcon size={14} className="text-indigo-500" /> Live Canvas
              </p>
              <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-md">
                1080x1080 High-Res
              </span>
            </div>

            {/* 🔥 HTML CANVAS ELEMENT (WHERE THE MAGIC HAPPENS) 🔥 */}
            <div className="bg-slate-100 p-4 rounded-3xl shadow-inner border border-slate-200 flex justify-center w-full overflow-hidden">
              
              <div 
                ref={postRef}
                className="w-[360px] h-[360px] relative overflow-hidden flex flex-col justify-between shadow-2xl"
                style={{ 
                  backgroundColor: theme === "elegant" ? "#0f172a" : "#ffffff",
                  backgroundImage: bgImage ? `url(${bgImage})` : 'none',
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >
                {/* --- BACKGROUND OVERLAYS & MODERN EFFECTS --- */}
                {bgImage && <div className="absolute inset-0 bg-black/50 z-0"></div>}

                {/* Theme 1: Modern (Soft Blobs) */}
                {!bgImage && theme === "modern" && (
                  <>
                    <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full blur-[80px] opacity-40" style={{ backgroundColor: localBrandColor }}></div>
                    <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full blur-[60px] opacity-30" style={{ backgroundColor: localBrandColor }}></div>
                  </>
                )}
                
                {/* Theme 2: Glassmorphism (Mesh) */}
                {!bgImage && theme === "glass" && (
                  <>
                    <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `linear-gradient(${localBrandColor} 1px, transparent 1px), linear-gradient(90deg, ${localBrandColor} 1px, transparent 1px)`, backgroundSize: "20px 20px" }}></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[100px] opacity-20" style={{ backgroundColor: localBrandColor }}></div>
                  </>
                )}

                {/* Theme 3: Bold (Sharp & Solid) */}
                {!bgImage && theme === "bold" && (
                  <div className="absolute top-0 right-0 w-40 h-full opacity-10" style={{ backgroundColor: localBrandColor, clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}></div>
                )}


                {/* --- TOP HEADER --- */}
                <div className="relative z-10 pt-6 px-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {customLogo ? (
                      <img src={customLogo} alt="Logo" className="w-10 h-10 object-contain drop-shadow-md" crossOrigin="anonymous"/>
                    ) : (
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md" style={{ backgroundColor: localBrandColor }}>
                        {shopName.charAt(0)}
                      </div>
                    )}
                    <span className={`font-bold text-sm tracking-wide drop-shadow-sm ${theme === "elegant" || bgImage ? "text-white" : "text-slate-900"}`}>
                      {shopName}
                    </span>
                  </div>
                  {postType === "festival" && <span className="text-3xl drop-shadow-md">{selectedFestival.icon}</span>}
                </div>


                {/* --- CENTER DYNAMIC CONTENT --- */}
                <div className="relative z-10 px-6 text-center space-y-4 flex-1 flex flex-col justify-center items-center">
                  
                  {postType === "promo" && (
                    <div className={`p-6 rounded-2xl w-full ${theme === "glass" && !bgImage ? 'bg-white/40 backdrop-blur-xl border border-white/50 shadow-xl' : ''}`}>
                      <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 backdrop-blur-sm shadow-sm" style={{ backgroundColor: bgImage ? 'rgba(255,255,255,0.2)' : `${localBrandColor}15`, color: bgImage ? '#fff' : localBrandColor }}>
                        {category} Expert
                      </div>
                      <h2 className={`text-3xl font-black leading-none uppercase drop-shadow-sm ${theme === "elegant" || bgImage ? "text-white" : "text-slate-900"} ${theme === 'bold' ? 'tracking-tighter' : ''}`}>
                        {promoTitle} <br/> 
                        <span style={{ color: bgImage ? "#fff" : localBrandColor }}>{promoHighlight}</span>
                      </h2>
                    </div>
                  )}

                  {postType === "offer" && (
                    <div className="relative">
                      {theme === "bold" && <div className="absolute -inset-2 bg-yellow-400 rotate-2 rounded-xl -z-10"></div>}
                      <div className={`border-4 p-6 rounded-2xl ${theme === "glass" && !bgImage ? 'bg-white/40 backdrop-blur-xl' : ''}`} style={{ borderColor: bgImage || theme === "bold" ? "#fff" : localBrandColor, backgroundColor: bgImage ? 'rgba(0,0,0,0.4)' : (theme === 'bold' ? localBrandColor : 'transparent') }}>
                        <h3 className={`text-sm font-bold uppercase tracking-widest mb-1 drop-shadow-sm ${theme === "elegant" || bgImage || theme === "bold" ? "text-white" : "text-slate-800"}`}>{offerText}</h3>
                        <h2 className="text-6xl font-black leading-none drop-shadow-md tracking-tighter" style={{ color: bgImage || theme === "bold" ? "#fff" : localBrandColor }}>
                          {offerDiscount}
                        </h2>
                        <div className="mt-3 inline-block bg-white text-black text-[9px] font-bold uppercase px-2 py-1 rounded">Limited Time Only</div>
                      </div>
                    </div>
                  )}

                  {postType === "review" && (
                    <div className={`w-full p-5 rounded-2xl text-left relative ${theme === "glass" || bgImage ? 'bg-white/10 backdrop-blur-md border border-white/20 text-white' : 'bg-slate-50 border border-slate-100 text-slate-800'}`}>
                      <Quote size={40} className="absolute -top-4 right-4 opacity-10" style={{ color: bgImage ? '#fff' : localBrandColor }} />
                      <div className="flex gap-1 mb-3">
                        {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                      </div>
                      <p className="text-sm font-semibold italic leading-relaxed line-clamp-4 relative z-10">
                        {reviewText}
                      </p>
                      <p className="text-[11px] font-bold mt-4 uppercase tracking-wider">— {reviewName}</p>
                    </div>
                  )}

                  {postType === "social" && (
                    <div className="relative w-full px-4">
                      <p className={`text-xl font-bold italic leading-relaxed drop-shadow-sm ${theme === "elegant" || bgImage ? "text-white" : "text-slate-900"}`}>
                        "{quoteText}"
                      </p>
                      <p className={`text-[10px] font-bold mt-4 uppercase tracking-widest ${theme === "elegant" || bgImage ? "text-indigo-300" : "text-indigo-600"}`}>
                        — {quoteAuthor}
                      </p>
                    </div>
                  )}
                  
                  {postType === "festival" && (
                    <>
                      <h2 className="text-4xl font-black leading-tight uppercase drop-shadow-md" style={{ color: theme === "elegant" || bgImage ? "#fff" : localBrandColor }}>
                        Happy <br/> {selectedFestival.name}
                      </h2>
                    </>
                  )}
                </div>


                {/* --- BOTTOM CONTACT BAR --- */}
                <div 
                  className={`relative z-10 w-full py-4 px-6 flex items-center justify-between backdrop-blur-md ${theme === "minimal" && !bgImage ? "border-t border-slate-200 bg-white" : ""}`}
                  style={{ backgroundColor: theme === "minimal" && !bgImage ? "transparent" : (bgImage ? 'rgba(0,0,0,0.7)' : localBrandColor) }}
                >
                  <div className={`flex items-center gap-2 ${theme === "minimal" && !bgImage ? "text-slate-800" : "text-white"}`}>
                    <Phone size={14} />
                    <span className="font-bold text-xs tracking-wider">{phone}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${theme === "minimal" && !bgImage ? "text-slate-500" : "text-white opacity-90"}`}>
                    <ShieldCheck size={14} />
                    <span className="font-bold text-[9px] uppercase tracking-widest">Verified</span>
                  </div>
                </div>

              </div>
            </div>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className={`w-full mt-6 py-4 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl ${
                isDownloading
                  ? "bg-slate-300 shadow-none cursor-not-allowed text-slate-500" 
                  : "bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] shadow-indigo-500/30"
              }`}
            >
              {isDownloading ? "Processing Export..." : <><Download size={18} /> Download High-Res Graphic</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuButton({ active, onClick, icon, text }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
        active ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20" : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      {icon} {text}
    </button>
  );
}