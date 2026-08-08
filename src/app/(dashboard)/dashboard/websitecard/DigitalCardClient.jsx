"use client";

import { useState, useEffect } from "react";
import { 
  Smartphone, Share2, Globe, Phone, Mail, MapPin, 
  Instagram, Facebook, Youtube, MessageCircle, Link as LinkIcon,
  ShoppingBag, Users, Sparkles, Star, Quote, Copy, Download,
  IndianRupee, Clock, Calendar, BarChart3, Languages, Trash2, Plus
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function DigitalCardClient({ business, locationId, reviews }) {
  // STUDIO TABS
  const [activeTab, setActiveTab] = useState("info");

  // Determine Business Type for dynamic catalog rendering
  const businessType = business?.businessType || "Service Based";

  // CARD STATE
  const [cardData, setCardData] = useState({
    businessName: business?.businessName || "My Business",
    tagline: business?.category ? `Premium ${business.category} Services` : "Your Tagline Here",
    about: business?.about || "Welcome to our digital storefront! We are dedicated to providing the best products and services to our community.",
    phone: business?.whatsappNumber || "+91 00000 00000",
    whatsapp: business?.whatsappNumber || "+91 00000 00000",
    email: business?.email || "contact@mybusiness.com",
    address: "123 Main Street, City, State, ZIP",
    themeColor: business?.brandColor || "#3956BC",
    
    // Socials
    instagram: business?.instagramUrl || "",
    facebook: business?.facebookUrl || "",
    youtube: business?.youtubeUrl || "",
    website: business?.websiteUrl || "",
    
    // Advanced Local Features
    upiId: "merchant@upi",
    calendlyLink: "",
    openTime: "09:00",
    closeTime: "21:00",
    
    // Editable Catalog (Products or Services)
    catalog: [
      { id: 1, name: "Premium Consultation", price: "₹999", desc: "1-on-1 professional service session." },
      { id: 2, name: "Standard Package", price: "₹499", desc: "Our most popular offering." }
    ]
  });

  // TRANSLATION STATE (Phone Preview)
  const [language, setLanguage] = useState("en"); // en, hi, mr

  // INQUIRY FORM STATE
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);

  // BUSINESS HOURS LOGIC (Checks current time)
  const [isOpen, setIsOpen] = useState(true);
  useEffect(() => {
    try {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      
      const openTimeStr = cardData.openTime || "09:00";
      const closeTimeStr = cardData.closeTime || "21:00";

      const [openH, openM] = openTimeStr.split(":").map(Number);
      const [closeH, closeM] = closeTimeStr.split(":").map(Number);
      
      const currentAbsolute = currentHour * 60 + currentMinute;
      const openAbsolute = openH * 60 + openM;
      const closeAbsolute = closeH * 60 + closeM;

      if (currentAbsolute >= openAbsolute && currentAbsolute <= closeAbsolute) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    } catch (e) {
      setIsOpen(true); // Fallback to open if parsing fails
    }
  }, [cardData.openTime, cardData.closeTime]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    toast.success("Digital Card Saved Successfully!");
  };

  const copyLink = () => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://brandsync.com';
    const finalUrl = `${baseUrl}/p/${business?.slug || "card"}`;
    navigator.clipboard.writeText(finalUrl);
    toast.success("Card Link Copied to Clipboard!");
  };

  // vCard Generator (Save to Contacts)
  const downloadVCard = () => {
    const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:${cardData.businessName}
TEL;TYPE=WORK,VOICE:${cardData.phone}
EMAIL;TYPE=PREF,INTERNET:${cardData.email}
URL:${cardData.website || ""}
ADR;TYPE=WORK:;;${cardData.address}
NOTE:${cardData.tagline}
END:VCARD`;

    const blob = new Blob([vCardData], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${cardData.businessName.replace(/\s+/g, '_')}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Contact Saved!");
  };

  // --- CATALOG BUILDER FUNCTIONS ---
  const addCatalogItem = () => {
    const newItem = { id: Date.now(), name: "", price: "", desc: "" };
    setCardData(prev => ({ ...prev, catalog: [...(prev.catalog || []), newItem] }));
  };

  const removeCatalogItem = (id) => {
    setCardData(prev => ({ ...prev, catalog: prev.catalog.filter(item => item.id !== id) }));
  };

  const updateCatalogItem = (id, field, value) => {
    setCardData(prev => ({
      ...prev,
      catalog: prev.catalog.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  // --- INQUIRY SUBMIT FUNCTION ---
  const handleInquirySubmit = async () => {
    if (!inquiryName || !inquiryPhone) {
      toast.error("Please provide your name and WhatsApp number.");
      return;
    }

    setIsSubmittingInquiry(true);

    try {
      const response = await fetch('/api/customer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessId: business?.id,
          name: inquiryName,
          whatsappNumber: inquiryPhone,
          message: inquiryMessage,
          source: "Digital Card Form"
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Inquiry sent successfully!");
        setInquiryName("");
        setInquiryPhone("");
        setInquiryMessage("");
      } else {
        toast.error(data.error || "Failed to send inquiry.");
      }
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  // TRANSLATION DICTIONARY
  const t = {
    about: { en: "About Us", hi: "हमारे बारे में"},
    services: { 
      en: businessType === "Product Based" ? "Our Products" : businessType === "Service Based" ? "Our Services" : "Products & Services", 
      hi: businessType === "Product Based" ? "हमारे उत्पाद" : "हमारी सेवाएँ", 
    },
    reviews: { en: "Customer Reviews", hi: "ग्राहक समीक्षा" },
    inquiry: { en: "Send Inquiry", hi: "पूछताछ भेजें" },
    saveContact: { en: "Save Contact", hi: "नंबर सेव करें" },
    payUpi: { en: "Pay via UPI", hi: "UPI से भुगतान करें" },
    bookAppt: { en: "Book Appointment", hi: "अपॉइंटमेंट बुक करें" },
    buyNow: { en: "Order via WhatsApp", hi: "WhatsApp से ऑर्डर करें" }
  };

  const reviewGatewayUrl = locationId ? `/review/${locationId}` : "#";

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 font-['Poppins',sans-serif] pb-20">
      <Toaster />
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* HEADER WITH ANALYTICS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <Smartphone size={14} /> AI Mini Website
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Digital Business Card</h1>
        </div>
        
        <div className="flex gap-2">
          <button onClick={copyLink} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl flex items-center gap-2 transition border border-slate-200">
            <Copy size={16} /> Copy Link
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* ---------------- COLUMN 1: BUILDER TOOLS ---------------- */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex overflow-x-auto hide-scrollbar">
            <TabButton active={activeTab === "info"} onClick={() => setActiveTab("info")} icon={<Globe size={16}/>} text="Basic Info" />
            <TabButton active={activeTab === "social"} onClick={() => setActiveTab("social")} icon={<LinkIcon size={16}/>} text="Socials" />
            <TabButton active={activeTab === "business"} onClick={() => setActiveTab("business")} icon={<Clock size={16}/>} text="Timings & Pay" />
            <TabButton active={activeTab === "catalog"} onClick={() => setActiveTab("catalog")} icon={<ShoppingBag size={16}/>} text="Catalog" />
            <TabButton active={activeTab === "leads"} onClick={() => setActiveTab("leads")} icon={<Users size={16}/>} text="Leads" />
          </div>

          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[500px]">
            
            {activeTab === "info" && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-lg font-bold text-slate-900 border-b pb-3">Business Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2 md:col-span-1"><label className="text-xs font-bold text-slate-700">Business Name</label><input type="text" name="businessName" value={cardData.businessName} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
                  <div className="space-y-2 col-span-2 md:col-span-1"><label className="text-xs font-bold text-slate-700">Tagline / Subtitle</label><input type="text" name="tagline" value={cardData.tagline} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
                </div>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-700">About Us</label><textarea name="about" value={cardData.about} onChange={handleChange} rows="3" className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none resize-none" /></div>
                <h3 className="text-lg font-bold text-slate-900 border-b pb-3 mt-6">Contact Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2 md:col-span-1"><label className="text-xs font-bold text-slate-700">WhatsApp Number</label><input type="text" name="whatsapp" value={cardData.whatsapp} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
                  <div className="space-y-2 col-span-2 md:col-span-1"><label className="text-xs font-bold text-slate-700">Calling Number</label><input type="text" name="phone" value={cardData.phone} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
                </div>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-700">Full Address</label><input type="text" name="address" value={cardData.address} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" /></div>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-700">Card Theme Color</label><div className="flex items-center gap-3"><input type="color" name="themeColor" value={cardData.themeColor} onChange={handleChange} className="w-12 h-12 rounded cursor-pointer border-none" /><span className="text-sm font-semibold bg-slate-100 px-3 py-1.5 rounded-lg">{cardData.themeColor}</span></div></div>
              </div>
            )}

            {activeTab === "social" && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-lg font-bold text-slate-900 border-b pb-3">Social Media Links</h3>
                <div className="space-y-4">
                  <SocialInput icon={<Instagram size={18} className="text-pink-600"/>} label="Instagram Profile URL" name="instagram" value={cardData.instagram} onChange={handleChange} />
                  <SocialInput icon={<Facebook size={18} className="text-blue-600"/>} label="Facebook Page URL" name="facebook" value={cardData.facebook} onChange={handleChange} />
                  <SocialInput icon={<Youtube size={18} className="text-red-600"/>} label="YouTube Channel URL" name="youtube" value={cardData.youtube} onChange={handleChange} />
                  <SocialInput icon={<Globe size={18} className="text-slate-600"/>} label="Website URL" name="website" value={cardData.website} onChange={handleChange} />
                </div>
              </div>
            )}

            {activeTab === "business" && (
              <div className="space-y-5 animate-in fade-in">
                <h3 className="text-lg font-bold text-slate-900 border-b pb-3 flex items-center gap-2"><Clock size={20}/> Timings & Operations</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Opening Time</label>
                    <input type="time" name="openTime" value={cardData.openTime} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Closing Time</label>
                    <input type="time" name="closeTime" value={cardData.closeTime} onChange={handleChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 border-b pb-3 mt-8 flex items-center gap-2"><IndianRupee size={20}/> UPI Payments</h3>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Your UPI ID (Google Pay, PhonePe)</label>
                  <input type="text" name="upiId" value={cardData.upiId} onChange={handleChange} placeholder="e.g. 9876543210@ybl" className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 border-b pb-3 mt-8 flex items-center gap-2"><Calendar size={20}/> Appointments</h3>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Calendly / Booking URL</label>
                  <input type="text" name="calendlyLink" value={cardData.calendlyLink} onChange={handleChange} placeholder="https://calendly.com/your-name" className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
              </div>
            )}

            {/* DYNAMIC CATALOG BUILDER */}
            {activeTab === "catalog" && (
              <div className="space-y-5 animate-in fade-in">
                <div className="flex justify-between items-center border-b pb-3">
                  <h3 className="text-lg font-bold text-slate-900">
                    {businessType === "Product Based" ? "Product Catalog" : businessType === "Service Based" ? "Services List" : "Products & Services"}
                  </h3>
                  <button onClick={addCatalogItem} className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 hover:bg-emerald-200 transition">
                    <Plus size={14} /> Add Item
                  </button>
                </div>
                
                <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                  {(!cardData.catalog || cardData.catalog.length === 0) && (
                    <p className="text-sm text-slate-500 text-center py-6 font-medium bg-slate-50 rounded-xl border border-dashed border-slate-300">
                      No items added yet. Click "+ Add Item" to build your catalog.
                    </p>
                  )}
                  {cardData.catalog?.map((item) => (
                    <div key={item.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50 relative space-y-3">
                      <button onClick={() => removeCatalogItem(item.id)} className="absolute top-3 right-3 text-red-500 hover:text-red-700 transition">
                        <Trash2 size={16} />
                      </button>
                      <div className="grid grid-cols-2 gap-3 pr-6">
                        <div className="space-y-1 col-span-2 md:col-span-1">
                          <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Name</label>
                          <input type="text" value={item.name} onChange={(e) => updateCatalogItem(item.id, 'name', e.target.value)} className="w-full p-2.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-emerald-500 bg-white" placeholder="e.g. Premium Haircut" />
                        </div>
                        <div className="space-y-1 col-span-2 md:col-span-1">
                          <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Price</label>
                          <input type="text" value={item.price} onChange={(e) => updateCatalogItem(item.id, 'price', e.target.value)} className="w-full p-2.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-emerald-500 bg-white" placeholder="e.g. ₹499" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Description</label>
                        <textarea value={item.desc} onChange={(e) => updateCatalogItem(item.id, 'desc', e.target.value)} className="w-full p-2.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-emerald-500 bg-white resize-none" rows="2" placeholder="Brief description..." />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "leads" && (
              <div className="space-y-5 animate-in fade-in text-center py-10">
                <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4"><Users size={28} /></div>
                <h3 className="text-xl font-bold text-slate-900">Lead Collection Form</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">A contact form is automatically active on your Digital Card. When customers fill it out, their details will appear in your Leads Dashboard instantly.</p>
              </div>
            )}

          </div>
        </div>

        {/* ---------------- COLUMN 2: LIVE PHONE PREVIEW ---------------- */}
        <div className="lg:col-span-5 flex justify-center sticky top-8">
          
          <div className="relative w-[340px] h-[700px] bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl border-[6px] border-slate-800 flex flex-col overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-50"></div>
            
            {/* 📱 PHONE SCREEN CONTENT */}
            <div className="w-full h-full bg-slate-50 rounded-[1.75rem] overflow-y-auto hide-scrollbar relative pb-10">
              
              <div className="h-32 w-full relative" style={{ backgroundColor: cardData.themeColor }}>
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                {/* Language Toggle */}
                <div className="absolute top-4 right-4 flex bg-white/20 backdrop-blur-md rounded-full p-1 text-white text-[9px] font-bold z-20">
                  <button onClick={()=>setLanguage("en")} className={`px-2 py-1 rounded-full ${language === 'en' ? 'bg-white text-slate-900' : ''}`}>En</button>
                  <button onClick={()=>setLanguage("hi")} className={`px-2 py-1 rounded-full ${language === 'hi' ? 'bg-white text-slate-900' : ''}`}>Hi</button>
                </div>
              </div>

              <div className="px-5 -mt-12 relative z-10 text-center mb-6">
                <div className="w-24 h-24 bg-white rounded-full mx-auto border-4 border-white shadow-md flex items-center justify-center text-3xl font-black" style={{ color: cardData.themeColor }}>
                  {cardData.businessName.charAt(0)}
                </div>
                <h2 className="text-lg font-bold text-slate-900 mt-2 leading-tight">{cardData.businessName}</h2>
                <p className="text-xs font-semibold mt-1" style={{ color: cardData.themeColor }}>{cardData.tagline}</p>
                
                {/* STATUS: Open or Closed */}
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  <span className="relative flex h-2.5 w-2.5">
                    {isOpen && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>}
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isOpen ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                  </span>
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{isOpen ? "Open Now" : "Closed"}</span>
                </div>
              </div>

              {/* SAVE TO CONTACTS & ACTION BUTTONS */}
              <div className="px-5 grid grid-cols-2 gap-3 mb-4">
                <button onClick={downloadVCard} className="col-span-2 py-3 rounded-xl bg-slate-900 text-white font-bold text-[12px] flex items-center justify-center gap-2 shadow-md hover:bg-slate-800 transition">
                  <Download size={16} /> {t.saveContact[language]}
                </button>
                <a href={`https://wa.me/${cardData.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="py-2.5 rounded-xl text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md hover:opacity-90 transition" style={{ backgroundColor: '#25D366' }}>
                  <MessageCircle size={14} /> WhatsApp
                </a>
                <a href={`tel:${cardData.phone.replace(/[^0-9+]/g, '')}`} className="py-2.5 rounded-xl text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md hover:opacity-90 transition" style={{ backgroundColor: cardData.themeColor }}>
                  <Phone size={14} /> Call Now
                </a>
              </div>

              {/* ADVANCED ACTIONS: UPI & CALENDLY */}
              {(cardData.upiId || cardData.calendlyLink) && (
                <div className="px-5 flex gap-2 mb-6">
                  {cardData.upiId && (
                    <a href={`upi://pay?pa=${cardData.upiId}&pn=${encodeURIComponent(cardData.businessName)}`} className="flex-1 py-2 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold text-[10px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-slate-50 transition">
                      <IndianRupee size={12} className="text-emerald-600" /> {t.payUpi[language]}
                    </a>
                  )}
                  {cardData.calendlyLink && (
                    <a href={cardData.calendlyLink} target="_blank" rel="noreferrer" className="flex-1 py-2 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold text-[10px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-slate-50 transition">
                      <Calendar size={12} className="text-blue-600" /> {t.bookAppt[language]}
                    </a>
                  )}
                </div>
              )}

              <div className="px-5 flex justify-center gap-3 mb-8">
                {cardData.instagram && <SocialIcon color="#E1306C" icon={<Instagram size={16}/>} url={cardData.instagram} />}
                {cardData.facebook && <SocialIcon color="#1877F2" icon={<Facebook size={16}/>} url={cardData.facebook} />}
                {cardData.youtube && <SocialIcon color="#FF0000" icon={<Youtube size={16}/>} url={cardData.youtube} />}
                {cardData.website && <SocialIcon color={cardData.themeColor} icon={<Globe size={16}/>} url={cardData.website} />}
              </div>

              <div className="px-5 mb-8">
                <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5"><Sparkles size={14} style={{ color: cardData.themeColor }} /> {t.about[language]}</h3>
                <p className="text-xs text-slate-600 leading-relaxed bg-white p-4 rounded-2xl shadow-sm border border-slate-100 whitespace-pre-line">{cardData.about}</p>
              </div>

              {/* DYNAMIC CATALOG RENDER WITH WHATSAPP ORDERING */}
              <div className="px-5 mb-8">
                <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5"><ShoppingBag size={14} style={{ color: cardData.themeColor }} /> {t.services[language]}</h3>
                <div className="space-y-3">
                  {cardData.catalog?.map(item => {
                    const waMessage = encodeURIComponent(`Hi, I'm interested in: ${item.name} (${item.price}). Please provide more details.`);
                    const waLink = `https://wa.me/${cardData.whatsapp.replace(/[^0-9]/g, '')}?text=${waMessage}`;
                    return (
                    <div key={item.id} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <div className="pr-2">
                          <p className="text-[11px] font-bold text-slate-800 leading-tight">{item.name || "Item Name"}</p>
                          <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">{item.desc || "Item description..."}</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 rounded-md shrink-0 whitespace-nowrap" style={{ backgroundColor: `${cardData.themeColor}15`, color: cardData.themeColor }}>
                          {item.price || "₹0"}
                        </span>
                      </div>
                      <a href={waLink} target="_blank" rel="noreferrer" className="w-full py-2 mt-1 rounded-lg text-[9px] font-bold text-white flex items-center justify-center gap-1 shadow-sm transition hover:opacity-90" style={{ backgroundColor: '#25D366' }}>
                        <MessageCircle size={10} /> {t.buyNow[language]}
                      </a>
                    </div>
                  )})}
                </div>
              </div>

              {/* REVIEWS */}
              {reviews && reviews.length > 0 && (
                <div className="mb-8">
                  <h3 className="px-5 text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5"><Quote size={14} style={{ color: cardData.themeColor }} /> {t.reviews[language]}</h3>
                  <div className="flex w-full overflow-x-auto snap-x snap-mandatory gap-3 px-5 pb-2 hide-scrollbar">
                    {reviews?.map((review) => (
                      <div key={review.id} className="w-[220px] snap-center p-3 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-2 shrink-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-800 truncate pr-2">{review.customerName}</span>
                          <div className="flex gap-0.5 shrink-0">
                            {[...Array(review.starRating || 5)]?.map((_, i) => (<Star key={i} size={8} className="fill-[#FBBC04] text-[#FBBC04]" />))}
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-600 font-medium leading-relaxed italic line-clamp-3">"{review.reviewText}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="px-5 mb-8">
                <a href={reviewGatewayUrl} target="_blank" rel="noreferrer" className="w-full bg-white border border-yellow-300 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md transition group">
                  <div className="flex gap-0.5 text-yellow-400 group-hover:scale-110 transition-transform">
                    {[1, 2, 3, 4, 5]?.map((star) => <Star key={star} size={16} className="fill-current" />)}
                  </div>
                  <span className="text-[11px] font-bold text-slate-800">Rate your experience on Google</span>
                </a>
              </div>

              <div className="px-5 mb-8">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                  <div className="flex items-start gap-3"><div className="mt-0.5"><MapPin size={14} className="text-slate-400" /></div><p className="text-[10px] text-slate-600 font-medium">{cardData.address}</p></div>
                  <div className="flex items-center gap-3"><Mail size={14} className="text-slate-400" /><p className="text-[10px] text-slate-600 font-medium">{cardData.email}</p></div>
                </div>
              </div>

              {/* INQUIRY FORM */}
              <div className="px-5 mb-10">
                <h3 className="text-sm font-bold text-slate-900 mb-3">{t.inquiry[language]}</h3>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] outline-none focus:border-emerald-500 transition" 
                  />
                  <input 
                    type="text" 
                    placeholder="WhatsApp Number" 
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] outline-none focus:border-emerald-500 transition" 
                  />
                  <textarea 
                    placeholder="How can we help?" 
                    rows="2" 
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] outline-none resize-none focus:border-emerald-500 transition" 
                  />
                  <button 
                    onClick={handleInquirySubmit}
                    disabled={isSubmittingInquiry}
                    className="w-full py-2.5 text-white font-bold text-[10px] rounded-lg shadow-sm disabled:opacity-70 transition" 
                    style={{ backgroundColor: cardData.themeColor }}
                  >
                    {isSubmittingInquiry ? "Sending..." : "Submit Inquiry"}
                  </button>
                </div>
              </div>

              <div className="pb-6 text-center">
                <p className="text-[9px] font-bold text-slate-400">Created with <span className="text-emerald-500">BrandSync</span></p>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, text }) {
  return (
    <button onClick={onClick} className={`flex-1 min-w-[120px] py-3 px-2 text-xs font-bold flex items-center justify-center gap-2 transition-all whitespace-nowrap border-b-2 ${active ? "border-emerald-500 text-emerald-600 bg-emerald-50/50" : "border-transparent text-slate-500 hover:bg-slate-50"}`}>
      {icon} {text}
    </button>
  );
}

function SocialInput({ icon, label, name, value, onChange }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">{icon} {label}</label>
      <input type="text" name={name} value={value} onChange={onChange} className="w-full p-3 rounded-xl border bg-slate-50 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="https://" />
    </div>
  );
}

function SocialIcon({ color, icon, url }) {
  const validUrl = url ? (url.startsWith('http') ? url : `https://${url}`) : '#';
  return (
    <a href={validUrl} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm hover:scale-110 transition cursor-pointer" style={{ backgroundColor: color }}>
      {icon}
    </a>
  );
}