"use client";
import { useState } from "react";
import { 
  Search, Save, Printer, Cpu, UserCheck, 
  Loader2, CheckCircle2, Package, AlertCircle 
} from "lucide-react";

export default function AdminLogisticsPage() {
  const [searchId, setSearchId] = useState("");
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // 🔍 1. Fetch Business Node
  const handleLookup = async () => {
    if (!searchId) return;
    setLoading(true);
    setMessage({ text: "", type: "" });
    
    try {
      const res = await fetch(`/api/admin/get-business?id=${searchId}`);
      const data = await res.json();
      
      if (data && data.id) {
        setBusiness(data);
      } else {
        setBusiness(null);
        setMessage({ text: "Node ID not found in database", type: "error" });
      }
    } catch (err) {
      setMessage({ text: "Connection error", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // 💾 2. Push Updates to Database
  const handleSave = async () => {
    setSaveLoading(true);
    try {
      const res = await fetch("/api/admin/update-business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(business),
      });
      
      if (res.ok) {
        setMessage({ text: "Database synchronized successfully", type: "success" });
        setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      } else {
        setMessage({ text: "Failed to update database", type: "error" });
      }
    } catch (err) {
      setMessage({ text: "Save error occurred", type: "error" });
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-10 font-['Poppins',sans-serif]">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Search Header */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-[2px]">System Lookup</span>
          <div className="flex gap-4 mt-2">
            <input 
              type="number" 
              placeholder="Enter business ID..." 
              className="flex-1 px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[14px] outline-none focus:border-blue-400 transition-all"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLookup()}
            />
            <button 
              onClick={handleLookup} 
              disabled={loading}
              className="px-8 py-3 bg-slate-900 text-white rounded-2xl text-[12px] font-semibold flex items-center gap-2 hover:bg-black transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />} 
              Fetch Node
            </button>
          </div>
        </div>

        {/* Global Feedback Message */}
        {message.text && (
          <div className={`p-4 rounded-2xl text-[12px] font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 ${
            message.type === 'error' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
          }`}>
            {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            {message.text}
          </div>
        )}

        {business && (
          <div className="bg-white border border-slate-200 rounded-[32px] shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Header Identity */}
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <div>
                <h2 className="text-[16px] font-bold text-slate-900 leading-tight">{business.name}</h2>
                <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-wider">Node Path: dashboard/logistics/b-0{business.id}</p>
              </div>
              <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-1.5 rounded-full shadow-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold text-slate-600">Active Session</span>
              </div>
            </div>

            {/* 🚨 REPEAT ORDER ALERT BOX */}
            {business?.shippingStatus === "re-order requested" && (
              <div className="m-6 p-5 bg-amber-50  flex items-center justify-between shadow-sm animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-amber-100 text-amber-600 rounded-xl">
                    <Package size={20} />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-amber-900">Repeat Order Flagged</p>
                    <p className="text-[11px] text-amber-700 font-medium">This client is requesting a hardware replacement.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setBusiness({...business, shippingStatus: 'in-production'})}
                  className="px-5 py-2 bg-amber-800 text-slate-50 text-[11px] font-bold rounded-xl hover:bg-amber-900 transition-all cursor-pointer shadow-md shadow-amber-200"
                >
                  Acknowledge & Start
                </button>
              </div>
            )}

            {/* Logistics Toggle Grid */}
            <div className="p-8 grid md:grid-cols-3 gap-6">
              <AdminToggle 
                label="pvc infrastructure" 
                icon={<Printer size={16}/>} 
                checked={business.isPrinting} 
                onChange={(val) => setBusiness({...business, isPrinting: val})} 
              />
              <AdminToggle 
                label="nfc encoding" 
                icon={<Cpu size={16}/>} 
                checked={business.isEncoded} 
                onChange={(val) => setBusiness({...business, isEncoded: val})} 
              />
              <AdminToggle 
                label="onboarding" 
                icon={<UserCheck size={16}/>} 
                checked={business.isOnboarded} 
                onChange={(val) => setBusiness({...business, isOnboarded: val})} 
              />
            </div>

            {/* Shipping Telemetry Select */}
            <div className="px-8 pb-8">
               <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Shipping Telemetry Status</span>
               <select 
                value={business.shippingStatus || "in-production"}
                onChange={(e) => setBusiness({...business, shippingStatus: e.target.value})}
                className="w-full mt-2 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[13px] font-semibold text-slate-700 outline-none focus:border-blue-400 cursor-pointer appearance-none"
               >
                 <option value="re-order requested">⚠️ Re-order Requested (User Waiting)</option>
                 <option value="in-production">In-Production (Standard)</option>
                 <option value="printing-pvc">Printing PVC Stand</option>
                 <option value="encoded-nfc">Encoding NFC Node</option>
                 <option value="shipped">Shipped & Tracking Active</option>
                 <option value="delivered">Delivered & Deployed</option>
               </select>
            </div>

            {/* Save Footer */}
            <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={handleSave} 
                disabled={saveLoading}
                className={`
                  px-12 py-3 bg-slate-900 text-white rounded-xl text-[12px] font-bold 
                  flex items-center gap-2 transition-all duration-300 relative overflow-hidden
                  hover:bg-black hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200
                  cursor-pointer active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed
                `}
              >
                <div className="relative z-10 flex items-center gap-2">
                  {saveLoading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  <span>{saveLoading ? "Synchronizing..." : "Push Updates"}</span>
                </div>
                
                {/* Shine Animation */}
                {!saveLoading && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite] pointer-events-none" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AdminToggle({ label, icon, checked, onChange }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-slate-400">
        {icon} <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <button 
        onClick={() => onChange(!checked)}
        className={`w-full py-4 rounded-2xl text-[12px] font-bold border transition-all duration-300 cursor-pointer ${
          checked 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-600 shadow-sm' 
            : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
        }`}
      >
        {checked ? 'Completed' : 'Pending'}
      </button>
    </div>
  );
}