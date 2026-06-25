"use client";
import React, { useState } from 'react';
import { 
  QrCode, CheckCircle2, Check, Loader2, ArrowRight, 
  Cpu, ShieldCheck, Globe, Zap, Box, History, 
  Activity, Thermometer, AlertCircle 
} from 'lucide-react';

export default function FulfillmentClientPage({ business, logistics, brandColor = "#3b82f6" }) {
  const [isSyncing, setIsSyncing] = useState(false);

  const isFullyDeployed = business?.isPrinting && business?.isEncoded && business?.isOnboarded;

  const handleReorder = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/user/request-stand', { 
        method: 'POST', 
        body: JSON.stringify({ businessId: business.id })
      });
      if (res.ok) window.location.reload(); 
    } catch (error) {
      console.error("Sync failed", error);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-10 antialiased text-slate-600">
      
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-[14px] font-semibold text-slate-900 tracking-tight uppercase">Infrastructure Hub</h1>
          <p className="text-[10px] font-base text-slate-400 mt-1">LOGISTICS_LEDGER: node_{business.id}</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="px-4 py-2 bg-white border border-slate-200 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest">Network Live</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
        
        {/* --- Left Column --- */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Lifecycle Card */}
          <div className="bg-white border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white border border-slate-200 text-slate-400">
                  <QrCode size={16} style={{ color: brandColor }} />
                </div>
                <h3 className="text-[12px] font-semibold text-slate-900 tracking-tight uppercase">hardware infrastructure lifecycle</h3>
              </div>

              {!isFullyDeployed && (
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 bg-amber-500 animate-pulse" />
                  <span className="text-[10px] font-base text-slate-400 uppercase tracking-widest">
                    status : <span className="text-emerald-500 font-semibold">{business?.shippingStatus || "in-production"}</span>
                  </span>
                </div>
              )}
            </div>

            <div className="p-12">
              {isFullyDeployed ? (
                <div className="flex flex-col items-center text-center py-6 animate-in fade-in zoom-in duration-500">
                  <div className="relative mb-06">
                    <div className="w-16 h-16 bg-emerald-50 flex items-center justify-center text-emerald-500 border border-emerald-100">
                      <CheckCircle2 size={32} />
                    </div>
                  </div>
                  <h4 className="text-[14px] font-semibold text-slate-900 uppercase">System Fully Deployed</h4>
                  <p className="text-[12px] font-base text-slate-400 mt-2 mb-8 max-w-xs leading-relaxed">
                    Physical infrastructure is active and synchronized with the ledger.
                  </p>
                  <button 
                    disabled={isSyncing}
                    onClick={handleReorder}
                    className="px-8 py-3 bg-slate-900 text-white text-[10px] font-semibold uppercase hover:bg-black transition-all flex items-center gap-3 disabled:opacity-70"
                  >
                    {isSyncing ? <Loader2 size={14} className="animate-spin" /> : <History size={14} />}
                    order replacement standy
                  </button>
                </div>
              ) : (
                <div className=" py-8 relative">
                  <div className="absolute top-[1.85rem] left-[10%] right-[10%] h-[1px] bg-slate-200 z-0" />
                  <div className="grid grid-cols-3 gap-0 relative z-10">
                    <TrackStep label="pvc stand" status={business?.isPrinting ? "completed" : "printing"} sub="4x6 durable" done={business?.isPrinting} brandColor={brandColor} />
                    <TrackStep label="smart card" status={business?.isEncoded ? "completed" : "encoded"} sub="nfc node" done={business?.isEncoded} brandColor={brandColor} />
                    <TrackStep label="onboarding" status={business?.isOnboarded ? "completed" : "queued"} sub="strategy" done={business?.isOnboarded} brandColor={brandColor} />
                  </div>
                </div>
              )}
            </div>

            {/* Terminal Console */}
            <div className="bg-[#0F172A] p-6 font-mono text-[10px] leading-relaxed">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-2 mb-4">
                <div className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
                <span className="text-slate-500 font-semibold uppercase tracking-widest">Sys_Log_Monitor</span>
              </div>
              <div className="space-y-1">
                <p className="text-slate-400 flex gap-4"><span>[14:02:11]</span> <span className="text-emerald-500">SUCCESS:</span> Encrypted handshake verified Batch_{business?.id}</p>
                <p className="text-slate-400 flex gap-4"><span>[14:02:14]</span> <span className="text-blue-500">INFO:</span> Signal priority Regional_Edge_01</p>
                <p className="text-slate-600 flex gap-4"><span>[14:02:18]</span> <span className="animate-pulse">Awaiting telemetry...</span></p>
              </div>
            </div>
          </div>

          {/* Maintenance Ledger */}
          <div className="bg-white border border-slate-200 p-6 shadow-sm">
             <div className="flex items-center justify-between mb-2">
                <h4 className="text-[12px] font-semibold text-slate-900 uppercase tracking-widest">Maintenance Ledger</h4>
                <span className="text-[10px] font-base text-slate-400 border border-slate-100 px-2 py-1">REAL_TIME_STREAM</span>
             </div>
             <div className="space-y-0">
               <LedgerRow date="Jan 12" event="Initial Fabrication" status="OK" />
               <LedgerRow date="Jan 14" event="AES-256 Key Rotation" status="OK" />
               <LedgerRow date="Jan 15" event="NFC Proximity Test" status="OK" />
               <LedgerRow date="Jan 17" event="Cloud Handshake" status="VERIFIED" color="text-emerald-500" />
             </div>
          </div>
        </div>

        {/* --- Right Column --- */}
        <div className="lg:col-span-4 space-y-8">
          
          <div className="bg-white border border-slate-200 p-5 shadow-sm">
             <h4 className="text-[12px] font-semibold text-slate-900 uppercase tracking-widest mb-8">Node Telemetry</h4>
             <div className="grid grid-cols-2 gap-8">
                <MiniStat icon={<Thermometer size={14}/>} label="Temp" value="22°C" sub="Stable" />
                <MiniStat icon={<Zap size={14}/>} label="Latent" value="142ms" sub="Good" />
                <MiniStat icon={<Activity size={14}/>} label="Signal" value="High" sub="Synced" />
                <MiniStat icon={<ShieldCheck size={14}/>} label="Health" value="100%" sub="Secure" />
             </div>
          </div>

          <div className="bg-slate-900 p-8 text-white">
             <div className="flex items-center gap-3 mb-10">
                <Cpu size={18} className="text-blue-400" />
                <span className="text-[12px] font-semibold uppercase tracking-widest">Hardware Specs</span>
             </div>
             <div className="space-y-2">
               <SidebarSpec label="Model" value="Acrylic v4.2 Pro" />
               <SidebarSpec label="Fabrication" value="High-Bond Resin" />
               <SidebarSpec label="NFC Link" value="RFID Active" />
               <SidebarSpec label="Encryption" value="GCM-256 Cloud" />
             </div>
             
             <div className="mt-12 p-5 bg-slate-800 border border-slate-700 flex items-start gap-4">
                <AlertCircle size={16} className="text-amber-400 shrink-0" />
                <div>
                  <p className="text-[10px] font-semibold text-slate-200 uppercase tracking-tighter">System Note</p>
                  <p className="text-[10px] font-base text-slate-400 mt-1 leading-relaxed uppercase">Mirroring at edge nodes enabled.</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function TrackStep({ label, status, sub, done, brandColor }) {
  return (
    <div className="flex flex-col items-center text-center px-2 relative z-10">
      <div className="relative mb-4 shrink-0">
        {done && <div className="absolute inset-0 animate-ping opacity-20" style={{ backgroundColor: brandColor }} />}
        <div 
          className={`w-7 h-7 flex items-center justify-center border-2 transition-all duration-700 ${
            done ? 'shadow-lg' : 'bg-white border-slate-200'
          }`}
          style={{ backgroundColor: done ? brandColor : '#ffffff', borderColor: done ? brandColor : '#f1f5f9' }} 
        >
          {done ? <Check size={14} className="text-white stroke-[3]" /> : <div className="w-1.5 h-1.5 bg-slate-200" />}
        </div>
      </div>
      <div className="space-y-1">
        <p className={`text-[12px] font-semibold uppercase leading-none ${done ? 'text-slate-900' : 'text-slate-400'}`}>{label}</p>
        <p className="text-[10px] font-base text-slate-400 mt-2 uppercase">{sub}</p>
        <div 
          className="text-[10px] font-semibold mt-2 inline-block px-2 py-0.5 border uppercase tracking-wider" 
          style={{ 
            color: done ? brandColor : '#94a3b8',
            backgroundColor: done ? `${brandColor}10` : 'transparent',
            borderColor: done ? `${brandColor}20` : 'transparent'
          }}
        >
          {status}
        </div>
      </div>
    </div>
  );
}

function LedgerRow({ date, event, status, color = "text-slate-400" }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
       <div className="flex items-center gap-4">
         <span className="text-[10px] font-semibold text-slate-300 w-12">{date}</span>
         <span className="text-[12px] font-base text-slate-700">{event}</span>
       </div>
       <span className={`text-[10px] font-semibold ${color}`}>{status}</span>
    </div>
  );
}

function MiniStat({ icon, label, value, sub }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 text-slate-300">
        {icon}
        <span className="text-[10px] font-semibold uppercase tracking-tighter">{label}</span>
      </div>
      <p className="text-[14px] font-semibold text-slate-800">{value}</p>
      <p className="text-[10px] text-emerald-500 font-semibold uppercase">{sub}</p>
    </div>
  );
}

function SidebarSpec({ label, value }) {
  return (
    <div className="flex flex-col border-b border-slate-800 pb-4 last:border-0 last:pb-0">
      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">{label}</span>
      <span className="text-[12px] font-base text-slate-100 uppercase">{value}</span>
    </div>
  );
}