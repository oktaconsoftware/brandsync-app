import Image from "next/image";
import Link from "next/link";
import { Globe, ShieldCheck, Activity, Terminal, Database, Server } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 shadow-4xl font-['Poppins',sans-serif]">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* --- SYSTEM TOPOGRAPHY: 3-COLUMN GRID --- */}
        <div className="grid gap-8 md:grid-cols-12 mb-10 pb-10 border-b border-slate-100">
          
          {/* LOGO & MISSION NODE */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex-shrink-0">
              <Link href="/" className="group flex items-center gap-2 transition-transform active:scale-95">
                <Image
                  src="/assets/logobrandsync.png"
                  alt="BrandSync"
                  width={200}
                  height={100}
                  className="transition-all duration-300"
                  priority
                />
              </Link>
            </div>

            <p className="text-[14px] font-base text-slate-400 max-w-md">
              Smart Google review infrastructure for elite local merchants. 
              Designed for verified trust, search velocity, and automated 
              retention — built on authorized sync protocols.
            </p>
            
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#3956BC]" />
                <span className="text-[12px] font-semibold text-slate-400">ISO Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-[#3956BC]" />
                <span className="text-[12px] font-semibold text-slate-400">Compliance Sync</span>
              </div>
            </div>
          </div>

          {/* ACCESS TERMINAL (NAVIGATION) */}
          <div className="md:col-span-3 flex flex-col justify-center">
            <h4 className="text-[14px] font-semibold text-slate-900 mb-5">
              Access Terminal
            </h4>

            <ul className="space-y-3">
              <li>
                <FooterLink href="#pricing">Billing Tiers</FooterLink>
              </li>
              <li>
                <FooterLink href="/auth">Establish Identity</FooterLink>
              </li>
              <li>
                <FooterLink href="/docs">API Documentation</FooterLink>
              </li>
              <li>
                <FooterLink href="/legal">Merchant SLA</FooterLink>
              </li>
            </ul>
          </div>

          {/* LIVE INFRASTRUCTURE STATUS CARD */}
          <div className="md:col-span-4 bg-[#0f172a] p-6 rounded-md border border-slate-800 shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-[14px] font-semibold text-white mb-5 flex items-center gap-2">
                <Activity size={14} className="text-emerald-500 animate-pulse" /> Infrastructure Status
              </h4>

              <div className="space-y-3">
                <StatusRow label="Sync_Engine" val="STABLE" color="text-emerald-500" />
                <StatusRow label="Shield_Protocol" val="ARMED" color="text-[#2BD4E4]" />
                <StatusRow label="API_Latency" val="24ms" color="text-slate-400" />
              </div>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute -bottom-6 -right-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
              <Server size={120} className="text-white" />
            </div>
          </div>
        </div>

        {/* --- BOTTOM CONSOLE BAR --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
          <div className="flex items-center gap-4 text-[12px] font-base text-slate-400">
            <span>© {currentYear} BrandSync Engine</span>
            <div className="hidden md:block w-1 h-1 bg-slate-200 rounded-full" />
            <span className="text-[10px]">Region: IND_WEST_01</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[12px] font-base text-slate-400">
              <Terminal size={12} />
              <span>Powered_By:</span>
              <Link
                href="https://oktacon.com"
                target="_blank" ><span className="text-[#3956BC]">Oktacon Softwares</span></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

{/* --- FOOTER ATOMIC COMPONENTS --- */}

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-[13px] font-base  text-slate-400 hover:text-[#3956BC] transition-colors flex items-center gap-2 group"
    >
      <div className="w-1 h-px bg-slate-200 group-hover:w-2 group-hover:bg-[#3956BC] transition-all" />
      {children}
    </Link>
  );
}

function StatusRow({ label, val, color }) {
  return (
    <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
      <span className="text-[13px] font-base  text-slate-500">{label}</span>
      <span className={`text-[12px] font-base  ${color}`}>{val}</span>
    </div>
  );
}