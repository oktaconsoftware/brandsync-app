"use client";

import { useState, useEffect } from "react";
import { 
  Bot, Sparkles, TrendingUp, Target, 
  Lightbulb, Users, Megaphone, Zap, ArrowRight,
  MessageSquare, Instagram, Search, RefreshCw, Loader2,
  Activity, BarChart, Rocket, Globe
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";

export default function AIManagerClient({ business }) {
  const [activeTab, setActiveTab] = useState("briefing");
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Extract business context for AI logic
  const shopName = business?.businessName || "Your Business";
  const industry = business?.industry || "Retail";
  const category = business?.category || "Business";
  const rawKeywords = business?.autoKeywords || "quality, service";
  const keywords = rawKeywords.split(",").map(k => k.trim());

  // Dynamic AI Insights Engine (Replacing the To-Do list)
  const [insights, setInsights] = useState([]);

  // Function to generate smart, contextual executive insights
  const generateAIInsights = () => {
    setIsGenerating(true);
    
    // Simulate AI analysis time
    setTimeout(() => {
      let smartInsights = [];
      const dayOfWeek = new Date().getDay(); // 0 = Sunday, 1 = Monday...

      // 1. Reputation Insight
      smartInsights.push({ 
        id: 1, 
        title: "Reputation Leverage",
        desc: `Your 5-star Google Reviews are your best asset. The AI recommends taking your most recent glowing review and turning it into an Instagram post using the Brand Studio.`, 
        type: "Brand Trust",
        icon: <Star size={20} className="text-yellow-500" />
      });

      // 2. Industry Specific Trend
      if (industry.toLowerCase().includes("food") || industry.toLowerCase().includes("restaurant")) {
        smartInsights.push({ 
          id: 2, 
          title: "Visual Menu Trend",
          desc: `Local diners are 40% more likely to visit after seeing user-generated content. Try re-sharing a customer's photo of your ${category} dishes on your WhatsApp Status today.`, 
          type: "Customer Engagement",
          icon: <Instagram size={20} className="text-pink-500" />
        });
      } else if (industry.toLowerCase().includes("retail") || industry.toLowerCase().includes("clothing")) {
        smartInsights.push({ 
          id: 2, 
          title: "Inventory Showcase",
          desc: `Flash updates perform best for retail. A quick 15-second raw video showing the texture and quality of your newest arrivals will drive immediate footfall.`, 
          type: "Sales Driver",
          icon: <Zap size={20} className="text-amber-500" />
        });
      } else {
        smartInsights.push({ 
          id: 2, 
          title: "Authority Building",
          desc: `Service businesses thrive on trust. Posting a 'Before & After' or a case study of a recent ${category} project will significantly increase your conversion rate.`, 
          type: "Authority",
          icon: <TrendingUp size={20} className="text-emerald-500" />
        });
      }

      // 3. Day of the Week Context Insight
      if (dayOfWeek === 1 || dayOfWeek === 2) { // Mon/Tue
        smartInsights.push({ 
          id: 3, 
          title: "Early Week Strategy",
          desc: `Mondays and Tuesdays are historically slower. Use this time to broadcast a mid-week special offer to your past clients using your Digital Business Card link.`, 
          type: "Traffic Boost",
          icon: <Rocket size={20} className="text-blue-500" />
        });
      } else if (dayOfWeek === 5 || dayOfWeek === 6) { // Fri/Sat
        smartInsights.push({ 
          id: 3, 
          title: "Weekend Readiness",
          desc: `High traffic anticipated today. Ensure your Smart Review Stand is prominently placed at the checkout to capture maximum reviews during peak hours.`, 
          type: "Operations",
          icon: <Activity size={20} className="text-indigo-500" />
        });
      } else {
        smartInsights.push({ 
          id: 3, 
          title: "Local SEO Check",
          desc: `Search volumes for "${keywords[0] || category}" peak mid-week. Ensure your business hours are up to date on Google My Business.`, 
          type: "Visibility",
          icon: <Globe size={20} className="text-teal-500" />
        });
      }

      setInsights(smartInsights);
      setIsGenerating(false);
      toast.success("AI Dashboard updated with fresh insights! 🚀");
    }, 1500);
  };

  // Generate initial insights on component mount
  useEffect(() => {
    generateAIInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    return [
      { title: "Educational Quick-Tip", desc: `Share a 1-minute tip related to ${category}. E.g., '3 things you didn't know about ${keywords[0] || category}'.`, icon: <Lightbulb className="text-amber-500"/> },
      { title: "Before & After", desc: "Showcase a recent successful project. Visual proof builds extreme trust for local service businesses.", icon: <TrendingUp className="text-emerald-500"/> },
    ];
  };

  // Determine market pulse
  const day = new Date().getDay();
  const pulseText = (day === 5 || day === 6 || day === 0) ? "High Footfall Expected" : "Moderate Traffic Phase";
  const pulseColor = (day === 5 || day === 6 || day === 0) ? "from-emerald-400 to-teal-400" : "from-blue-400 to-indigo-400";

  return (
    <div className="max-w-[1400px] mx-auto space-y-6 font-['Poppins',sans-serif] pb-20">
      <Toaster position="top-center" />
      
      {/* 🌟 HERO SECTION */}
      <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 rounded-[2rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-40"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
              <Bot size={14} className="text-blue-300" /> AI Executive Consultant
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Strategic insights for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">{shopName}</span>.
            </h1>
            <p className="text-blue-100 text-sm md:text-base font-medium leading-relaxed max-w-xl">
              I analyze local market trends for the {industry} sector. Review your daily briefing below to discover high-conversion strategies and growth opportunities.
            </p>
          </div>

          {/* Market Pulse Widget */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shrink-0 w-full md:w-72">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="text-blue-300" size={18} />
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Local Market Pulse</p>
            </div>
            <h3 className="text-xl font-black text-white mb-4 leading-tight">{pulseText}</h3>
            <div className="w-full bg-slate-800/50 rounded-full h-1.5 mb-3 overflow-hidden">
              <div className={`bg-gradient-to-r ${pulseColor} h-1.5 rounded-full w-[80%]`}></div>
            </div>
            <p className="text-[10px] text-blue-200 font-medium">Based on weekend proximity and {category} search trends.</p>
          </div>
        </div>
      </div>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 py-2">
        <TabButton active={activeTab === "briefing"} onClick={() => setActiveTab("briefing")} icon={<BarChart size={16}/>} text="Daily Briefing" />
        <TabButton active={activeTab === "campaigns"} onClick={() => setActiveTab("campaigns")} icon={<Lightbulb size={16}/>} text="AI Campaign Ideas" />
        <TabButton active={activeTab === "strategy"} onClick={() => setActiveTab("strategy")} icon={<Target size={16}/>} text="Growth Strategy" />
      </div>

      {/* 📱 TAB CONTENT */}
      <div className="mt-6">
        
        {/* ================= DAILY BRIEFING ================= */}
        {activeTab === "briefing" && (
          <div className="grid lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* AI Insights Feed */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Executive Briefing</h2>
                  <p className="text-xs font-medium text-slate-500">AI-driven recommendations analyzed for your current performance.</p>
                </div>
                <button 
                  onClick={generateAIInsights} 
                  disabled={isGenerating}
                  className="flex items-center justify-center gap-2 text-xs font-bold bg-slate-100 text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-200 transition disabled:opacity-50"
                >
                  {isGenerating ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />} 
                  Refresh Analysis
                </button>
              </div>

              <div className="space-y-4 relative">
                {isGenerating && (
                  <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex items-center justify-center rounded-2xl">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="animate-spin text-blue-600" size={28} />
                      <p className="text-xs font-bold text-slate-600 tracking-widest uppercase animate-pulse">Synthesizing Market Data...</p>
                    </div>
                  </div>
                )}
                
                {insights.map((insight) => (
                  <div key={insight.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex gap-5 hover:shadow-md transition duration-300 group">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      {insight.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="text-sm font-bold text-slate-900">{insight.title}</h3>
                        <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-500">
                          {insight.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {insight.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions & Audit Panel */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                <Sparkles className="absolute -top-4 -right-4 w-24 h-24 text-white opacity-10" />
                <h3 className="font-bold text-lg mb-2 relative z-10">Execute a Strategy</h3>
                <p className="text-xs text-emerald-100 mb-6 font-medium relative z-10">Act on these insights instantly. Use our AI Brand Studio to generate high-converting promotional material.</p>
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
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">AI Campaign Concepts for {industry}</h2>
              <p className="text-sm text-slate-500 font-medium">I have analyzed top-performing marketing campaigns in your industry. Adapt these proven strategies to boost footfall and engagement.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {getCampaignIdeas().map((idea, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {idea.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{idea.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium mb-6 flex-1">
                    {idea.desc}
                  </p>
                  <Link href="/dashboard/brandpost" className="text-xs font-bold text-blue-600 bg-blue-50 px-4 py-3 rounded-xl hover:bg-blue-100 transition text-center mt-auto">
                    Design Campaign Banner →
                  </Link>
                </div>
              ))}
              
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg text-white flex flex-col justify-center">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2"><MessageSquare size={18} className="text-pink-400"/> WhatsApp Broadcast</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-medium mb-6">
                  Don't wait for customers to come to you. Send a bulk message to your past customers with a special "Welcome Back" discount using your Digital Card link.
                </p>
                <Link href="/dashboard/websitecard" className="text-xs font-bold text-slate-900 bg-white px-4 py-3 rounded-xl hover:bg-slate-100 transition text-center mt-auto">
                  Get Digital Card Link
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
                  desc={`In the ${industry} space, 78% of customers choose the business with the highest review count. Maintain active use of your Smart Stand at checkout.`}
                />
                <StrategyItem 
                  title="Visual Storytelling" 
                  desc={`Local ${category} competitors are using short-form video. High production value isn't required—authentic, raw video of your operations builds superior trust.`}
                />
                <StrategyItem 
                  title="Local SEO Keyword Injection" 
                  desc={`Ensure terms like "${keywords[0] || 'premium service'}" and "${category} near me" are naturally integrated into your Digital Card 'About Us' section.`}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 p-6 md:p-8 rounded-3xl border border-blue-100 shadow-sm h-full">
                <h2 className="text-xl font-bold text-blue-900 mb-2">The "Flywheel" Architecture</h2>
                <p className="text-sm text-blue-700 font-medium mb-8 leading-relaxed">
                  The most successful local businesses operate on a closed-loop system. Implement this architecture to create self-sustaining growth.
                </p>
                
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-[19px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-300 before:to-transparent">
                  <TimelineStep num="1" title="Attract" desc="Distribute your AI Digital Card across social channels and local WhatsApp groups." />
                  <TimelineStep num="2" title="Convert" desc="Customers browse your digital catalog and convert directly via the WhatsApp lead integration." />
                  <TimelineStep num="3" title="Retain & Multiply" desc="Post-service, the customer scans your NFC Stand, leaving a 5-star review, which powers Step 1." />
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

function Star({ size, className }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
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