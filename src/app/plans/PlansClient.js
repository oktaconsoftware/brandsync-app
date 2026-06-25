"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Crown, Zap, Building2, Loader2, 
  MessageSquare, QrCode, Smartphone, Languages, 
  BellRing, LayoutDashboard, History, ShieldCheck,
  Users, Calendar, BarChart3, FastForward, Headphones, Plus, ArrowLeft
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function PlansClient() {
  const [loading, setLoading] = useState(null);
  const router = useRouter();

  const handleBackToAuth = async (e) => {
    e.preventDefault();
    setLoading("navigating");
    try {
      await fetch("/api/auth/cleanup", { method: "POST" });
      localStorage.clear();
      window.location.href = "/auth?reset=true"; 
    } catch (err) {
      window.location.href = "/auth?reset=true";
    }
  };

  async function selectPlan(planName) {
    try {
      setLoading(planName);
      const res = await fetch("/api/plan/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      window.location.href = data.next;
    } catch (err) {
      toast.error(err.message);
      setLoading(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#FDFDFD] px-6 py-6 font-['Poppins',sans-serif] text-slate-900 relative">
      <Toaster position="top-center" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <button 
            type="button"
            onClick={handleBackToAuth}
            className="flex items-center gap-2 text-[12px] font-base text-slate-400 hover:text-[#3956BC] transition-colors group cursor-pointer border-none bg-transparent"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            {loading === "navigating" ? "Redirecting..." : "Change Account / Back"}
          </button>
        </div>

        <header className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#3956BC] text-[12px] font-base mb-2">
             Revenue Infrastructure
          </div>
          <h1 className="text-4xl font-[700] text-slate-900 mb-1">
            Choose your <span className="text-[#3956BC]">Review Engine.</span>
          </h1>
          <p className="text-[14px] font-base text-slate-400 leading-tight">
            Automated pro & Retention for Local Business
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3 items-stretch">
          <PlanCard
            type="basic" badge="Essential" title="Basic" price="399" icon={<Zap size={20} />}
            loading={loading === "basic"} onSelect={() => selectPlan("basic")}
            features={[
              { icon: <MessageSquare size={14}/>, t: "AI WhatsApp Requests", d: "Auto-timed polite requests sent to customers." },
              { icon: <QrCode size={14}/>, t: "PVC QR Stand", d: "Durable physical stand for your counter." },
              { icon: <Smartphone size={14}/>, t: "NFC business Card", d: "Tap-to-review hardware for feedback." },
              { icon: <Languages size={14}/>, t: "AI Review Architect", d: "Helps customers write 5-star reviews." },
              { icon: <BellRing size={14}/>, t: "Negative Review Shield", d: "Alerts you privately before Google." },
              { icon: <ShieldCheck size={14}/>, t: "Safe-Send Control", d: "No messages sent after hours." }
            ]}
          />

          <PlanCard
            type="pro" badge="Best Value" title="Pro" price="799" highlight icon={<Crown size={18} />}
            loading={loading === "pro"} onSelect={() => selectPlan("pro")}
            plusLine="Everything in Basic Plan +"
            features={[
              { icon: <Users size={14}/>, t: "AI Customer Database", d: "Automatically builds your asset list." },
              { icon: <FastForward size={14}/>, t: "Auto-Revisit Reminders", d: "AI nudges customers to return." },
              { icon: <Calendar size={14}/>, t: "Festival Greetings", d: "AI messages for major holidays." },
              { icon: <History size={14}/>, t: "Continuity System", d: "Ensures review flow never goes dry." },
              { icon: <BarChart3 size={14}/>, t: "Sentiment Insights", d: "AI analysis of love/hate trends." },
              { icon: <MessageSquare size={14}/>, t: "Smart Offer Generator", d: "Run sales with click-to-send AI." }
            ]}
          />

          <PlanCard
            type="business" badge="Top Tier" title="Business" price="999" icon={<Building2 size={18} />}
            loading={loading === "business"} onSelect={() => selectPlan("business")}
            plusLine="Everything in Basic & Pro Plan +"
            features={[
              { icon: <FastForward size={14}/>, t: "Set & Forget Auto-Send", d: "Sends campaigns on autopilot." },
              { icon: <Building2 size={14}/>, t: "Multi-Location Hub", d: "Manage 2 branches from 1 dashboard." },
              { icon: <Users size={14}/>, t: "Advanced Segmentation", d: "Target VIPs vs Inactive separately." },
              { icon: <Smartphone size={14}/>, t: "Deep Personalization", d: "Includes Customer Name + History." },
              { icon: <LayoutDashboard size={14}/>, t: "Quarterly ROI Snapshot", d: "Performance consulting report." },
              { icon: <Headphones size={14}/>, t: "Priority-Plus Support", d: "Voice-note assistance queue." }
            ]}
          />
        </div>
  
        <div className="mt-6 bg-slate-50 rounded-3xl p-6 border border-slate-100">
           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                  <ShieldCheck className="text-emerald-500" size={20} />
                  <div>
                    <h4 className="text-[14px] font-semibold leading-none">Anti-Spam Protocol</h4>
                    <p className="text-[12px] text-slate-400 font-base mt-1">WhatsApp Compliance Shield Active</p>
                  </div>
              </div>
              <div className="flex items-center gap-3">
                  <History className="text-blue-500" size={20} />
                  <div>
                    <h4 className="text-[14px] font-semibold leading-none">99.9% Cloud Uptime</h4>
                    <p className="text-[12px] text-slate-400 font-base mt-1">24/7 Monitoring & Syncing</p>
                  </div>
              </div>
              <p className="text-[12px] font-base text-slate-300">Powered by Oktacon Softwares</p>
           </div>
        </div>
      </div>
    </main>
  );
}

function PlanCard({ title, price, features, highlight, loading, onSelect, icon, badge, plusLine }) {
    return (
      <div className={`relative flex flex-col p-6 rounded-3xl bg-white border-2 transition-all duration-500 group/card ${highlight ? 'border-[#3956BC] shadow-xl z-20 scale-105' : 'border-slate-100 shadow-sm z-10'}`}>
        <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm ${highlight ? 'bg-[#3956BC] text-white' : 'bg-slate-100 text-slate-500'}`}>
            {badge}
        </div>
  
        <div className="mb-4 mt-1">
          <div className="flex items-center gap-2 mb-2">
              <div className={`p-2 rounded-xl ${highlight ? 'bg-blue-50 text-[#3956BC]' : 'bg-slate-50 text-slate-400'}`}>
                  {icon}
              </div>
              <span className="text-[14px] font-semibold text-slate-400">{title}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-[28px] font-[600] tracking-tighter text-slate-900">₹{price}</span>
            <span className="text-[12px] font-base text-slate-300">/mo</span>
          </div>
        </div>
  
        <div className="space-y-3 flex-1 mb-5">
          {plusLine && (
              <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
                  <Plus size={12} className="text-emerald-600" strokeWidth={3} />
                  <span className="text-[12px] font-semibold text-emerald-600 tracking-tighter">{plusLine}</span>
              </div>
          )}
  
          {features.map((item, i) => (
            <div key={i} className="flex gap-3 group">
              <div className="mt-0.5 p-1.5 h-fit rounded-lg bg-slate-50 text-slate-400 group-hover:bg-[#3956BC] group-hover:text-white transition-all">
                  {item.icon}
              </div>
              <div className="flex-1 mb-0.2">
                  <h4 className="text-[14px] font-semibold  text-slate-800 tracking-tight leading-none">{item.t}</h4>
                  <p className="text-[12px] text-slate-400 font-md leading-tight mt-2">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
  
        <button
          onClick={onSelect}
          disabled={loading}
          className={`w-full py-4 cursor-pointer rounded-xl text-[13px] font-base transition-all duration-300 flex items-center justify-center gap-2 
              ${highlight 
              ? 'bg-[#3956BC] text-white hover:bg-slate-900 shadow-md' 
              : 'bg-slate-900 text-white hover:bg-[#3956BC] shadow-sm'
          } active:scale-95 disabled:opacity-50`}
        >
          {loading && loading !== "navigating" ? <Loader2 className="animate-spin" size={16} /> : `Activate ${title}`}
        </button>
      </div>
    );
}