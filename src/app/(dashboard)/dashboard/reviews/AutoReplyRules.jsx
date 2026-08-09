"use client";

import { useState } from "react";
import { Bot, QrCode, Star, Route, Sparkles, CheckCircle2, Loader2, Plus, X, Edit2 } from "lucide-react";

export default function AutoReplyRules({ enabled: initialEnabled, keywords: initialKeywords = [], shopName }) {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [keywords, setKeywords] = useState(initialKeywords);
  const [saving, setSaving] = useState(false);
  
  // Keyword Editor State
  const [isEditing, setIsEditing] = useState(false);
  const [newKeyword, setNewKeyword] = useState("");

  const updateDatabase = async (newEnabledStatus, newKeywordsArray) => {
    setSaving(true);
    try {
      await fetch("/api/business/auto-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          enabled: newEnabledStatus,
          autoKeywords: newKeywordsArray.join(",") // Convert array back to comma string for DB
        }),
      });
    } catch (error) {
      console.error("Failed to save", error);
    } finally {
      setTimeout(() => setSaving(false), 400);
    }
  };

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    updateDatabase(next, keywords);
  };

  const addKeyword = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
        const updated = [...keywords, newKeyword.trim()];
        setKeywords(updated);
        setNewKeyword("");
        updateDatabase(enabled, updated);
      }
    }
  };

  const removeKeyword = (keywordToRemove) => {
    const updated = keywords.filter(k => k !== keywordToRemove);
    setKeywords(updated);
    updateDatabase(enabled, updated);
  };

  const FLOW_STEPS = [
    { icon: <QrCode size={16} />, title: "Customer scans QR", sub: "At your counter or table" },
    { icon: <Star size={16} />, title: "Rates 1–5 stars", sub: "On your branded gateway" },
    { icon: <Route size={16} />, title: "Smart routing", sub: `4–5★ → Google · 1–3★ → private` },
    { icon: <Sparkles size={16} />, title: "AI replies", sub: "SEO keywords auto-injected" },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 transition-all">
      {/* Toggle row */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4285F4] to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 shrink-0">
            <Bot size={22} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
              Auto-Reply Engine
              {enabled && (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  Live
                </span>
              )}
            </h3>
            <p className="text-[11px] sm:text-xs font-medium text-slate-500 mt-0.5">
              {enabled ? `AI is actively replying to 4-5★ reviews for ${shopName}` : "Auto-replies are currently paused"}
            </p>
          </div>
        </div>

        {/* Master Switch */}
        <button
          onClick={toggle}
          className={`relative w-14 h-8 rounded-full transition-colors duration-300 shrink-0 shadow-inner ${
            enabled ? "bg-emerald-500" : "bg-slate-200"
          }`}
        >
          <span className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center ${enabled ? "left-7" : "left-1"}`}>
            {saving ? <Loader2 size={12} className="animate-spin text-slate-400" /> : enabled ? <CheckCircle2 size={12} className="text-emerald-500" /> : null}
          </span>
        </button>
      </div>

      {/* Dynamic SEO Keywords Editor */}
      <div className="mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Sparkles size={14} className="text-amber-500" />
            SEO Keywords for AI Injection
          </div>
          <button onClick={() => setIsEditing(!isEditing)} className="text-[11px] font-bold text-[#4285F4] flex items-center gap-1 hover:underline">
            {isEditing ? "Done" : <><Edit2 size={12}/> Edit</>}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {keywords.length > 0 ? (
            keywords.map((k, i) => (
              <span
                key={i}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-lg border flex items-center gap-1.5 transition-all ${
                  i === 0
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-white text-slate-700 border-slate-200 shadow-sm"
                }`}
              >
                {k}
                {isEditing && (
                  <button onClick={() => removeKeyword(k)} className="hover:text-red-500 bg-slate-100/50 rounded-full p-0.5 transition-colors">
                    <X size={12} />
                  </button>
                )}
              </span>
            ))
          ) : (
            <span className="text-xs font-medium text-slate-400">No keywords added. AI will use generic replies.</span>
          )}
        </div>

        {/* Add Keyword Input (Only visible when editing) */}
        {isEditing && (
          <div className="mt-3 flex gap-2 animate-in fade-in slide-in-from-top-2">
            <input
              type="text"
              placeholder="e.g. 'best pizza in Kolhapur'"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={addKeyword}
              className="flex-1 text-xs font-medium px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4285F4] focus:border-transparent"
            />
            <button onClick={addKeyword} className="bg-[#4285F4] text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 transition-colors flex items-center gap-1">
              <Plus size={14} /> Add
            </button>
          </div>
        )}
      </div>

      {/* Automation flow graphic */}
      <div className="border border-slate-100 rounded-2xl p-4 sm:p-5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">
          How your review loop runs itself
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOW_STEPS.map((step, i) => (
            <div key={i} className="relative group">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 text-[#4285F4] flex items-center justify-center shadow-sm shrink-0 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                {i < FLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block flex-1 border-t-2 border-dashed border-slate-200"></div>
                )}
              </div>
              <div className="text-xs font-bold text-slate-900 mb-0.5">{step.title}</div>
              <div className="text-[10px] font-medium text-slate-500 leading-snug">{step.sub}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}