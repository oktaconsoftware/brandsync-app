"use client";

import { useState } from "react";
import { ShieldCheck, CreditCard, Lock, Loader2, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function CheckoutClient({ plan }) {
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);

  const planDetails = {
    basic: { name: "Basic", price: "399" },
    pro: { name: "Pro", price: "799" },
    business: { name: "Business", price: "999" },
  };

  const selected = planDetails[plan] || { name: plan, price: "0" };

  async function goBack() {
    setResetting(true);
    try {
      await fetch("/api/plan/reset", { method: "POST" });
      localStorage.clear();
      sessionStorage.clear();
      window.location.replace("/auth?reset=true"); 
    } catch (err) {
      window.location.replace("/auth?reset=true");
    }
  }

  async function payNow() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment failed");

      toast.success("Payment successful! Redirecting...");
      setTimeout(() => {
        window.location.href = data.next; 
      }, 1000);
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-6 font-['Poppins',sans-serif]">
      <Toaster position="top-center" />
      
      <div className="max-w-[420px] w-full">
    
        {/* HEADER */}
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-50 text-[#3957BB] mb-4">
                <ShieldCheck size={24} />
            </div>
            <h1 className="text-[24px] font-bold text-slate-900">Secure Checkout</h1>
            <p className="text-[14px] font-medium text-slate-400 mt-1">Transaction Gateway</p>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white border border-slate-100 rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden mb-6">
            <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-[14px] font-medium text-slate-400">Subscription</span>
                    <span className="text-[14px] font-semibold text-[#3957BB]">Billed monthly</span>
                </div>
                <div className="flex justify-between items-end">
                    <h2 className="text-[12px] font-bold text-slate-900">{selected.name} tier</h2>
                    <div className="text-right">
                        <span className="text-[14px] font-bold text-slate-900">₹{selected.price}</span>
                        <span className="text-[10px] font-medium text-slate-400 ml-1">/mo</span>
                    </div>
                </div>
            </div>

            <div className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-[12px] font-medium text-slate-600">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>Instant access to Business Console</span>
                </div>
                <div className="flex items-center gap-3 text-[12px] font-medium text-slate-600">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>NFC asset activation enabled</span>
                </div>
                <div className="pt-4 border-t border-slate-50">
                    <div className="flex justify-between items-center text-slate-900 font-bold text-[14px]">
                        <span>Total due</span>
                        <span>₹{selected.price}</span>
                    </div>
                </div>
            </div>
        </div>

        {/* PAYMENT ACTION */}
        <div className="space-y-4">
            <button
                onClick={payNow}
                disabled={loading || resetting}
                className="w-full bg-[#3957BB] text-white py-5 rounded-2xl text-[14px] font-semibold shadow-xl shadow-blue-100 flex items-center justify-center gap-3 hover:bg-slate-900 transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
                {loading ? (
                    <Loader2 className="animate-spin" size={16} />
                ) : (
                    <>Complete payment <ArrowRight size={16} /></>
                )}
            </button>

            <div className="flex items-center justify-center gap-4 text-[12px] font-medium text-slate-400">
                <div className="flex items-center gap-1"><Lock size={10} /> Encrypted</div>
                <div className="w-1 h-1 bg-slate-200 rounded-full" />
                <div className="flex items-center gap-1"><CreditCard size={10} /> Secure Stripe</div>
            </div>
        </div>
      </div>
    </main>
  );
}