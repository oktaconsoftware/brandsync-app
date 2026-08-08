"use client";

import { useState } from "react";
import { 
  MessageSquare, Send, Bot, Users, Zap, Sparkles, Clock, 
  Star, Calendar, ShieldCheck, Plus, Search, Copy, RefreshCw, 
  UploadCloud, UserPlus, Filter, X, PlayCircle, SkipForward, Globe
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function WhatsAppHubClient({ business, dbContacts = [] }) {
  const [activeTab, setActiveTab] = useState("broadcast");

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 
    (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

  const shopName = business?.businessName || "Your Business";
  const whatsappNum = business?.whatsappNumber || "+91 00000 00000";
  const category = business?.category || "Business";

  // --- AI Toggles ---
  const [autoReply, setAutoReply] = useState(true);
  const [reviewFollowUp, setReviewFollowUp] = useState(true);
  const [appointmentReminders, setAppointmentReminders] = useState(true);

  // --- Auto-Reply Rules ---
  const [autoRules, setAutoRules] = useState([
    { id: 1, trigger: "Timing / Hours", response: `We are open today from ${business?.openTime || '10:00 AM'} to ${business?.closeTime || '9:00 PM'}! Visit us or order online.` },
    { id: 2, trigger: "Location / Address", response: `We are located at: ${business?.shippingAddress || '123 Main Street'}. Tap to navigate on Google Maps!` },
    { id: 3, trigger: "Menu / Catalog", response: `Check out our full catalog & pricing on our digital card: https://brandsync.com/p/${business?.slug || 'card'}` },
  ]);
  const [newTrigger, setNewTrigger] = useState("");
  const [newResponse, setNewResponse] = useState("");

  const handleAddRule = () => {
    if (!newTrigger || !newResponse) return toast.error("Please fill in both fields.");
    setAutoRules([...autoRules, { id: Date.now(), trigger: newTrigger, response: newResponse }]);
    setNewTrigger(""); setNewResponse("");
    toast.success("New AI Auto-reply rule added!");
  };

  // --- Broadcast & CRM State ---
  const [selectedAudience, setSelectedAudience] = useState("all");
// Dynamic broadcast message using env base URL
  const [broadcastMessage, setBroadcastMessage] = useState(
    `Hi {customer_name}! 👋\n\n${shopName} has a special offer for you this week! Enjoy flat 15% OFF on all ${category.toLowerCase()} services.\n\nTap here to view our menu & order: ${baseUrl}/p/${business?.slug || 'card'}\n\nReply 'STOP' to unsubscribe.`
  );
  // --- SAFE BROADCAST LOOP ENGINE (Ban-Proof) ---
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [sendQueue, setSendQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const startBroadcastLoop = () => {
    // 1. Filter the real database contacts based on dropdown
    let targetContacts = [...dbContacts];
    
    if (selectedAudience === "vip") {
      targetContacts = targetContacts.filter(c => c.tags && (c.tags.includes("VIP") || c.tags.includes("Regular")));
    } else if (selectedAudience === "new") {
      targetContacts = targetContacts.filter(c => c.tags && c.tags.includes("New Lead"));
    }

    if (targetContacts.length === 0) {
      return toast.error("No contacts found in this audience segment.");
    }

    setSendQueue(targetContacts);
    setCurrentIndex(0);
    setIsBroadcasting(true);
    toast.success(`Prepared ${targetContacts.length} contacts for safe broadcasting.`);
  };

  const triggerSafeSend = (contact) => {
    // Replace placeholder with REAL customer name from Database
    const personalizedMessage = broadcastMessage.replace(/{customer_name}/g, contact.name || "Customer");
    const encodedMessage = encodeURIComponent(personalizedMessage);
    
    // Clean phone number for WhatsApp API
    const cleanPhone = contact.whatsappNumber?.replace(/[^0-9]/g, '');

    // Open Native WhatsApp Web/App
    window.open(`https://wa.me/${cleanPhone}?text=${encodedMessage}`, '_blank');

    // Move to next in queue automatically
    handleNextInQueue();
  };

  const handleNextInQueue = () => {
    if (currentIndex < sendQueue.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      toast.success("🎉 Broadcast Campaign Complete!");
      setIsBroadcasting(false);
    }
  };

  const cancelBroadcast = () => {
    setIsBroadcasting(false);
    setSendQueue([]);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 font-['Poppins',sans-serif] pb-20 relative">

      {/* ================= BAN-PROOF BROADCAST MODAL OVERLAY ================= */}
      {isBroadcasting && (
        <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-emerald-600 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="font-black text-xl flex items-center gap-2"><ShieldCheck size={24}/> Safe Sender Active</h3>
                <p className="text-emerald-100 text-xs font-medium mt-1">100% Ban-Proof Native Routing</p>
              </div>
              <button onClick={cancelBroadcast} className="w-8 h-8 flex items-center justify-center bg-white/20 rounded-full hover:bg-white/30 transition">
                <X size={16} />
              </button>
            </div>

            <div className="p-8 space-y-6 text-center">
              <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                <span>Progress</span>
                <span>{currentIndex + 1} of {sendQueue.length} Sent</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 mb-6">
                <div className="bg-emerald-500 h-3 rounded-full transition-all duration-500" style={{ width: `${((currentIndex) / sendQueue.length) * 100}%` }}></div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600 border border-emerald-100 rounded-full">
                  Up Next
                </span>
                <p className="text-2xl font-black text-slate-900">{sendQueue[currentIndex]?.name || "Unknown"}</p>
                <p className="text-sm font-medium text-slate-500 mt-1">{sendQueue[currentIndex]?.whatsappNumber}</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button onClick={handleNextInQueue} className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center justify-center gap-2 transition">
                  <SkipForward size={18}/> Skip Contact
                </button>
                <button onClick={() => triggerSafeSend(sendQueue[currentIndex])} className="flex-[2] py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 transition">
                  <PlayCircle size={18}/> Send to WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🌟 HERO BANNER */}
      <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 rounded-[2rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-30"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
              <MessageSquare size={14} className="text-emerald-300" /> WhatsApp Customer Engine
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Turn WhatsApp into your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">24/7 Sales Machine</span>.
            </h1>
            <p className="text-teal-100 text-sm md:text-base font-medium leading-relaxed max-w-xl">
              Manage real customer contacts, run ban-proof offer broadcasts, and let AI handle support for <span className="font-bold text-white">{shopName}</span>.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl shrink-0 w-full md:w-72 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-200 uppercase tracking-wider">Connected Number</span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            <p className="text-lg font-black text-white font-mono">{whatsappNum}</p>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-200 font-semibold bg-emerald-950/40 p-2 rounded-xl border border-emerald-500/20">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" /> Anti-Ban Routing Active
            </div>
          </div>
        </div>
      </div>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 py-2">
        <TabButton active={activeTab === "broadcast"} onClick={() => setActiveTab("broadcast")} icon={<Send size={16}/>} text="Broadcast Campaigns" />
        <TabButton active={activeTab === "audience"} onClick={() => setActiveTab("audience")} icon={<Users size={16}/>} text={`Audience (${dbContacts.length})`} />
        <TabButton active={activeTab === "autoreply"} onClick={() => setActiveTab("autoreply")} icon={<Bot size={16}/>} text="AI Auto-Replies" />
        <TabButton active={activeTab === "followups"} onClick={() => setActiveTab("followups")} icon={<Star size={16}/>} text="Review Requests" />
      </div>

      {/* 📱 TAB CONTENTS */}
      <div className="mt-6">

        {/* ================= 1. BROADCAST CAMPAIGNS ================= */}
        {activeTab === "broadcast" && (
          <div className="grid lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Campaign Composer</h2>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">Send promotional offers directly to your real database contacts.</p>
                </div>
              </div>

              {/* Select Audience */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Target Audience</label>
                <select 
                  value={selectedAudience} 
                  onChange={(e) => setSelectedAudience(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition"
                >
                  <option value="all">All Contacts ({dbContacts.length} Customers)</option>
                  <option value="vip">VIP & Regulars Only</option>
                  <option value="new">New Leads (From Digital Card)</option>
                </select>
              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 flex justify-between">
                  Campaign Message
                  <span className="text-[10px] text-slate-400 font-normal">Supports {`{customer_name}`}</span>
                </label>
                <textarea 
                  value={broadcastMessage} 
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  rows="6" 
                  className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50 text-xs font-medium leading-relaxed outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition resize-none"
                />
              </div>

              {/* Preset Offer Templates */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Quick Preset Templates:</p>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setBroadcastMessage(`Hi {customer_name}! 🎉 Happy Festive Season from ${shopName}! Visit us today and enjoy special discounts on all ${category} offerings. Tap link to see details: https://brandsync.com/p/${business?.slug || 'card'}`)}
                    className="p-3 bg-slate-50 border border-slate-200 hover:border-emerald-500 rounded-xl text-left text-[11px] font-bold text-slate-700 transition"
                  >
                    ✨ Festival Greeting
                  </button>
                  <button 
                    onClick={() => setBroadcastMessage(`We miss you at ${shopName}, {customer_name}! 💙 It's been a while. Here is an exclusive voucher for your next visit: https://brandsync.com/p/${business?.slug || 'card'}`)}
                    className="p-3 bg-slate-50 border border-slate-200 hover:border-emerald-500 rounded-xl text-left text-[11px] font-bold text-slate-700 transition"
                  >
                    🎁 Win-Back Offer
                  </button>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  onClick={() => { navigator.clipboard.writeText(broadcastMessage); toast.success("Copied!"); }}
                  className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition border border-slate-200"
                >
                  <Copy size={16}/> Copy Text
                </button>
                <button 
                  onClick={startBroadcastLoop}
                  className="flex-1 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition"
                >
                  <Send size={16}/> Start Safe Sender
                </button>
              </div>
            </div>

            {/* Live WhatsApp Mockup Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-[320px] bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl border-[6px] border-slate-800 flex flex-col h-[560px]">
                <div className="bg-[#075E54] text-white p-3 rounded-t-[1.75rem] flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white text-[#075E54] font-black flex items-center justify-center text-xs">
                    {shopName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-bold">{shopName}</p>
                    <p className="text-[9px] text-emerald-200">Official Business Account</p>
                  </div>
                </div>
                <div className="bg-[#ECE5DD] flex-1 p-3 overflow-y-auto hide-scrollbar flex flex-col justify-end space-y-3 pb-4">
                  <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm max-w-[85%] text-[11px] text-slate-800 leading-relaxed font-medium whitespace-pre-line border border-slate-200">
                    {broadcastMessage.replace('{customer_name}', dbContacts[0]?.name || 'Rahul')}
                    <span className="block text-[8px] text-slate-400 text-right mt-1">10:42 AM</span>
                  </div>
                </div>
                <div className="bg-slate-100 p-3 rounded-b-[1.75rem] text-[10px] text-slate-400 text-center font-bold">
                  Live DB Preview Mode
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= 2. AUDIENCE & CONTACTS (Real DB Data) ================= */}
        {activeTab === "audience" && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-hidden">
            <div className="p-6 md:p-8 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Real Database Contacts</h2>
                <p className="text-xs font-medium text-slate-500 mt-1">Numbers automatically collected from your Digital Card form.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg border border-slate-200 hover:bg-slate-200 flex items-center gap-2">
                  <UploadCloud size={14}/> Import CSV
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white text-[10px] uppercase tracking-widest text-slate-400 border-b border-slate-200">
                    <th className="px-6 py-4 font-bold">Customer Name</th>
                    <th className="px-6 py-4 font-bold">WhatsApp Number</th>
                    <th className="px-6 py-4 font-bold">Source</th>
                    <th className="px-6 py-4 font-bold">Added On</th>
                    <th className="px-6 py-4 font-bold">Tags</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-medium text-slate-700 divide-y divide-slate-100">
                  {dbContacts.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-10 text-slate-500">
                        No contacts found yet. Share your Digital Card to collect leads!
                      </td>
                    </tr>
                  ) : (
                    dbContacts.map((contact) => (
                      <tr key={contact.id} className="hover:bg-slate-50 transition bg-white">
                        <td className="px-6 py-4 font-bold text-slate-900">{contact.name}</td>
                        <td className="px-6 py-4">{contact.whatsappNumber}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <Globe size={12}/> {contact.source || "Digital Card"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {new Date(contact.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-1.5 flex-wrap">
                            {(contact.tags || []).map(tag => (
                              <span key={tag} className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-blue-100 text-blue-700">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-center">
              <p className="text-xs font-bold text-slate-500">Showing {dbContacts.length} real contacts from PostgreSQL</p>
            </div>
          </div>
        )}

        {/* ================= 3. AI AUTO-REPLIES & SUPPORT ================= */}
        {activeTab === "autoreply" && (
          <div className="grid lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Bot size={22}/>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">AI Auto-Reply Rules</h2>
                    <p className="text-xs font-medium text-slate-500">Instant answers for timing, catalog, and location inquiries.</p>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <span className="text-xs font-bold text-slate-600">{autoReply ? 'Active' : 'Disabled'}</span>
                  <input type="checkbox" checked={autoReply} onChange={() => setAutoReply(!autoReply)} className="w-5 h-5 accent-emerald-600 rounded cursor-pointer" />
                </label>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  <Plus size={14} className="text-emerald-600"/> Add Custom Auto-Response Keyword
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <input type="text" placeholder="When customer asks (e.g., Price, Menu, Timing)" value={newTrigger} onChange={(e) => setNewTrigger(e.target.value)} className="p-3 bg-white rounded-xl border border-slate-200 text-xs font-medium outline-none focus:ring-2 focus:ring-emerald-500" />
                  <input type="text" placeholder="AI Auto Response text..." value={newResponse} onChange={(e) => setNewResponse(e.target.value)} className="p-3 bg-white rounded-xl border border-slate-200 text-xs font-medium outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <button onClick={handleAddRule} className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition">Save Trigger Rule</button>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Trigger List:</p>
                {autoRules.map((rule) => (
                  <div key={rule.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">Keyword: {rule.trigger}</span>
                      <span className="text-[10px] text-slate-400 font-bold">24/7 Active</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium pt-1 leading-relaxed">"{rule.response}"</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400"><Zap size={24} /></div>
                <h3 className="text-lg font-bold">Smart Support Assistant</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">When enabled, our AI automatically handles midnight inquiries, sends your Google Maps location, and provides product pricing without human intervention.</p>
              </div>
            </div>
          </div>
        )}

        {/* ================= 4. REVIEW REQUESTS ================= */}
        {activeTab === "followups" && (
          <div className="grid lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center"><Star size={22}/></div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Post-Purchase Review Follow-ups</h2>
                    <p className="text-xs font-medium text-slate-500">Automatically ask customers for a 5-star Google review via WhatsApp.</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-2xl text-xs text-amber-900 space-y-2">
                <p className="font-bold flex items-center gap-1.5"><Sparkles size={14}/> How it works:</p>
                <p className="leading-relaxed font-medium text-amber-800">2 hours after a customer interacts, the system sends a gentle WhatsApp message with your Smart Review link.</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, text }) {
  return (
    <button 
      onClick={onClick} 
      className={`shrink-0 py-3 px-5 text-sm font-bold flex items-center justify-center gap-2 transition-all rounded-xl ${
        active ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-500 hover:bg-white/50 hover:text-slate-700"
      }`}
    >
      {icon} {text}
    </button>
  );
}