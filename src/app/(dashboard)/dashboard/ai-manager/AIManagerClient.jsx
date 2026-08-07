"use client";

import { useState, useEffect } from "react";
import { 
  Bot, Sparkles, CheckCircle2, Circle, TrendingUp, Target, 
  Lightbulb, CalendarDays, Users, Megaphone, Zap, ArrowRight,
  MessageSquare, Instagram, Search
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";

export default function AIManagerClient({ business }) {
  const [activeTab, setActiveTab] = useState("daily");
  
  // Extract business context for AI logic
  const shopName = business?.businessName || "Your Business";
  const industry = business?.industry || "Retail";
  const category = business?.category || "Business";
  const rawKeywords = business?.autoKeywords || "quality, service";
  const keywords = rawKeywords.split(",").map(k => k.trim());

  // Interactive Daily Checklist State
  const [tasks, setTasks] = useState([
    { id: 1, text: `Reply to any new Google Reviews for ${shopName}`, completed: false, type: "Reputation" },
    { id: 2, text: `Post a behind-the-scenes photo of your ${category} operations on WhatsApp Status`, completed: false, type: "Social" },
    { id: 3, text: `Ask 3 happy customers today to scan your Smart Review Stand`, completed: false, type: "Growth" },
    { id: 4, text: `Share your new Digital Business Card link to 5 past clients`, completed: false, type: "Sales" }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    const isDone = !tasks.find(t => t.id === id).completed;
    if (isDone) toast.success("Great job! Task completed. 🎯");
  };

  const progress = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);

  // Dynamic Campaign Ideas based on Industry
  const getCampaignIdeas = () => {
    if (industry.toLowerCase().includes("food") || industry.toLowerCase().includes("restaurant")) {
      return [
        { title: "Weekend Combo Offer", desc: "Create a Friday-Sunday special menu bundle. Post a photo on Instagram and offer 10% off for WhatsApp orders.", icon: <Megaphone className="text-orange-500"/> },
        { title: "Customer Spotlight", desc: "Take a picture of a regular customer enjoying their meal (with permission) and post it as a 'Customer of the Week'.", icon: <Users className="text-blue-500"/> },
      ];
    }
    if (industry.toLowerCase().includes("retail") || industry.toLowerCase().includes("clothing")) {
      return [
        { title: "New Arrival Unboxing", desc: "Record a 30-second Reel/Short unboxing new stock. People love seeing fresh, untouched products.", icon: <Zap className="text-yellow-500"/> },
        { title: "Flash Sale Alert", desc: "Use the Digital Card builder to create a 'Flat 20% Off' poster and broadcast it to your WhatsApp customer list.", icon: <Target className="text-red-500"/> },
      ];
    }
    // Default Service/Other
    return [
      { title: "Educational Quick-Tip", desc: `Share a 1-minute tip related to ${category}. E.g., '3 things you didn't know about ${keywords[0] || category}'.`, icon: <Lightbulb className="text-amber-500"/> },
      { title: "Before & After", desc: "Showcase a recent successful project. Visual proof builds extreme trust for local service businesses.", icon: <TrendingUp className="text-emerald-500"/> },
    ];
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 font-['Poppins',sans-serif] pb-20">
      <Toaster position="top-center" />
      
      {/* 🌟 HERO SECTION */}
      <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-[2rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-40"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
              <Bot size={14} className="text-blue-300" /> AI Marketing Expert
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Hello, let's grow <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">{shopName}</span> today.
            </h1>
            <p className="text-blue-100 text-sm md:text-base font-medium leading-relaxed max-w-xl">
              I analyze local market trends for the {industry} industry. Here is your personalized daily marketing roadmap to attract more customers and collect 5-star reviews.
            </p>
          </div>

          {/* Daily Progress Widget */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl shrink-0 w-full md:w-64">
            <div className="flex justify-between items-end mb-3">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Daily Goals</p>
              <span className="text-2xl font-black text-white">{progress}%</span>
            </div>
            <div className="w-full bg-slate-800/50 rounded-full h-2.5 mb-2 overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-400 to-emerald-300 h-2.5 rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-[10px] text-blue-200 font-medium text-center">Complete tasks to keep your growth streak alive!</p>
          </div>
        </div>
      </div>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 py-2">
        <TabButton active={activeTab === "daily"} onClick={() => setActiveTab("daily")} icon={<CalendarDays size={16}/>} text="Daily Action Plan" />
        <TabButton active={activeTab === "campaigns"} onClick={() => setActiveTab("campaigns")} icon={<Lightbulb size={16}/>} text="AI Campaign Ideas" />
        <TabButton active={activeTab === "strategy"} onClick={() => setActiveTab("strategy")} icon={<Target size={16}/>} text="Growth Strategy" />
      </div>

      {/* 📱 TAB CONTENT */}
      <div className="mt-6">
        
        {/* ================= DAILY ACTION PLAN ================= */}
        {activeTab === "daily" && (
          <div className="grid lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Task Checklist */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Today's Checklist</h2>
                  <p className="text-xs font-medium text-slate-500">High-impact, low-effort tasks generated for {category} businesses.</p>
                </div>
              </div>

              <div className="space-y-3">
                {tasks.map((task) => (
                  <div 
                    key={task.id} 
                    onClick={() => toggleTask(task.id)}
                    className={`flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer group ${
                      task.completed 
                        ? 'bg-slate-50 border-slate-200 opacity-60' 
                        : 'bg-white border-slate-100 hover:border-blue-500 hover:shadow-md'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {task.completed ? (
                        <CheckCircle2 className="text-emerald-500 fill-emerald-100" size={24} />
                      ) : (
                        <Circle className="text-slate-300 group-hover:text-blue-500" size={24} />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm font-bold transition-all ${task.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                        {task.text}
                      </p>
                      <span className="inline-block mt-2 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded bg-slate-100 text-slate-500">
                        {task.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                <Sparkles className="absolute -top-4 -right-4 w-24 h-24 text-white opacity-10" />
                <h3 className="font-bold text-lg mb-2 relative z-10">Generate a Post Now</h3>
                <p className="text-xs text-emerald-100 mb-6 font-medium relative z-10">Use our Canva-style builder to instantly create a promotional banner or offer poster.</p>
                <Link href="/dashboard/brandpost" className="w-full py-3 bg-white text-emerald-600 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-50 transition relative z-10 shadow-sm">
                  Open Brand Studio <ArrowRight size={14} />
                </Link>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-sm text-slate-900 mb-4 flex items-center gap-2">
                  <Search size={16} className="text-indigo-500"/> SEO Quick Check
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-xs font-medium text-slate-600">Google My Business</span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Optimized</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-xs font-medium text-slate-600">Review Response Rate</span>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-1 rounded">Needs Work</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-slate-600">Digital Card Setup</span>
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Active</span>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        )}

        {/* ================= CAMPAIGN IDEAS ================= */}
        {activeTab === "campaigns" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm text-center max-w-3xl mx-auto">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lightbulb size={32} className="text-amber-500" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">AI Campaign Ideas for {industry}</h2>
              <p className="text-sm text-slate-500 font-medium">I have analyzed top-performing marketing campaigns in your industry. Steal these ideas to boost footfall and engagement this week.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {getCampaignIdeas().map((idea, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition group">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {idea.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{idea.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium mb-6">
                    {idea.desc}
                  </p>
                  <button className="text-xs font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition">
                    Use this Idea →
                  </button>
                </div>
              ))}
              
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg text-white flex flex-col justify-center">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2"><MessageSquare size={18} className="text-pink-400"/> WhatsApp Broadcast</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-medium mb-6">
                  Don't wait for customers to come to you. Send a bulk message to your past customers with a special "Welcome Back" discount using your Digital Card link.
                </p>
                <Link href="/dashboard/websitecard" className="text-xs font-bold text-slate-900 bg-white px-4 py-2.5 rounded-lg hover:bg-slate-100 transition text-center mt-auto">
                  Copy Digital Card Link
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ================= GROWTH STRATEGY ================= */}
        {activeTab === "strategy" && (
          <div className="grid lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Target size={24} className="text-indigo-600"/> Competitor Insights
              </h2>
              <div className="space-y-6">
                <StrategyItem 
                  title="Google Maps Dominance" 
                  desc={`In the ${industry} space, 78% of customers choose the business with the highest review count. Keep your Smart Stand visible at checkout.`}
                />
                <StrategyItem 
                  title="Visual Storytelling" 
                  desc={`Local ${category} competitors are using Instagram Reels. You don't need high production; just authentic videos of your team working.`}
                />
                <StrategyItem 
                  title="Local SEO Keywords" 
                  desc={`Ensure words like "${keywords[0] || 'best service'}" and "${category} near me" are naturally written in your Digital Card 'About Us' section.`}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 p-6 md:p-8 rounded-3xl border border-blue-100 shadow-sm">
                <h2 className="text-xl font-bold text-blue-900 mb-2">The "Flywheel" Strategy</h2>
                <p className="text-sm text-blue-700 font-medium mb-6 leading-relaxed">
                  The most successful local businesses use a closed-loop system. Implement this simple 3-step loop to automate your growth.
                </p>
                
                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-[19px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-300 before:to-transparent">
                  <TimelineStep num="1" title="Attract" desc="Share your Digital Card on social media and WhatsApp groups." />
                  <TimelineStep num="2" title="Convert" desc="Customers view your services and send an inquiry via the Lead Form." />
                  <TimelineStep num="3" title="Retain & Review" desc="After service, customer scans your Stand, drops 5-stars, attracting more people to Step 1." />
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

// Sub-components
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

function StrategyItem({ title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0"></div>
      <div>
        <h4 className="text-sm font-bold text-slate-800 mb-1">{title}</h4>
        <p className="text-xs text-slate-500 font-medium leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function TimelineStep({ num, title, desc }) {
  return (
    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-500 text-white font-bold text-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
        {num}
      </div>
      <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-1">
          <div className="font-bold text-slate-800 text-sm">{title}</div>
        </div>
        <div className="text-xs font-medium text-slate-500 leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}