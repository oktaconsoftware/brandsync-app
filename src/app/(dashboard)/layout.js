export const dynamic = "force-dynamic";

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { businesses, userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";
import Sidebar from "./Sidebar"; 
import ProfileDropdown from "./dashboard/ProfileDropdown";
import Link from "next/link";
import { Globe, Crown, Zap, Building2, ShieldAlert, ArrowRight, ShieldCheck } from "lucide-react"; 

export default async function DashboardLayout({ children }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/auth");

  const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
  const [planRecord] = await db.select().from(userPlans).where(eq(userPlans.userId, session.user.id)).limit(1);

  if (!business) redirect("/onboarding");

  // Logic Constants
  const isUnverified = !business.isVerified;
  const brandColor = business.brandColor || "#3957BB";
  const activePlan = planRecord?.currentPlan?.toLowerCase() || "basic";

  const planStyles = {
    basic: {
      label: "Basic",
      icon: <Zap size={14} />,
      colorClass: "bg-blue-50/50 border-blue-100 text-blue-600",
    },
    pro: {
      label: "Pro",
      icon: <Crown size={14} />,
      colorClass: "bg-emerald-50/50 border-emerald-100 text-emerald-600",
    },
    business: {
      label: "Empire",
      icon: <Building2 size={14} />,
      colorClass: "bg-slate-900 border-slate-800 text-white shadow-md",
    }
  };

  const style = planStyles[activePlan] || planStyles.basic;

  return (
    <div 
      className="min-h-screen flex bg-[#F8FAFC] font-['Poppins',sans-serif] selection:bg-blue-100"
      style={{ "--brand": brandColor }}
    >
      <Sidebar 
        brandColor={brandColor} 
        businessName={business.legalName || business.name} 
        logoUrl={business.logoUrl} 
        plan={activePlan} // 👈 ENSURE THIS IS PASSED
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* MODERN SHIELD BANNER */}
        {isUnverified && (
          <div className="bg-slate-900 text-white py-3.5 px-8 flex items-center justify-between z-[40] animate-in slide-in-from-top duration-500">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500 rounded-xl shadow-lg shadow-amber-500/20">
                <ShieldAlert size={14} className="text-slate-900" />
              </div>
              <div className="flex flex-col">
                <p className="text-[12px] font-semibold tracking-tight">
                  Infrastructure in Shield Mode
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  Connect your Google Business link to activate hardware sync
                </p>
              </div>
            </div>
            <Link 
              href="/dashboard/settings" 
              className="group flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-slate-900 px-5 py-2 rounded-xl border border-white/10 transition-all duration-300 cursor-pointer"
            >
              <span className="text-[11px] font-semibold">Connect Google</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}

        {/* HEADER */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-8 flex items-center justify-end gap-5 sticky top-0 z-30 shrink-0">
          
          {/* VERIFICATION BADGE */}
          {!isUnverified && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600">
              <ShieldCheck size={13} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Node Active</span>
            </div>
          )}

          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${style.colorClass}`}>
            {style.icon}
            <span className="text-[11px] font-semibold tracking-tight">
              {style.label} System
            </span>
          </div>

          <div className="h-4 w-px bg-slate-200" />

          <Link href="/" className="flex items-center gap-2 text-slate-400 transition-all duration-300 hover:scale-105 group cursor-pointer">
            <Globe size={16} className="group-hover:text-[var(--brand)] transition-colors" />
            <span className="text-[12px] font-medium group-hover:text-slate-900 transition-colors">Home</span>
          </Link>

          <div className="h-8 w-px bg-slate-200" />

          <ProfileDropdown 
            businessName={business.name} 
            email={session.user.email} 
            whatsapp={business.whatsappNumber}
            googleUrl={business.googleReviewUrl}
            brandColor={brandColor} 
          />
        </header>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
          <div className="max-w-[1600px] mx-auto p-4 md:p-0">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}