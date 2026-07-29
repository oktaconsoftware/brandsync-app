"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Activity,
  Cpu,
  Sparkles,
  Star,
  Check,
  Network,
  MessageSquare,
  BarChart3,
  Globe,
  Contact,
  Palette,
  MessageCircle,
  UserPlus ,
  Search,
  Zap, 
  Layers3,
  Target,
  CheckCircle2,
  Bot
} from "lucide-react";


// ================= DYNAMIC FEATURES DATA =================
const PLATFORM_FEATURES = [
  {
    icon: Star,
    color: "text-[#00c2cc]",
    bgColor: "bg-[#00c2cc]/10",
    borderColor: "border-[#00c2cc]/20",
    title: "AI-Powered Google Reviews",
    subtitle: "Automate and grow online reputation",
    description: "Build unshakable local trust effortlessly with smart QR & NFC review systems, automated AI replies, and deep sentiment tracking.",
    bullets: ["QR & NFC Review System", "AI Review Writer", "Review Analytics", "Reputation Management"],
    badge: "Most Popular",
  },
  {
    icon: Contact,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
    title: "Digital Business Card",
    subtitle: "Your complete online mini-website",
    description: "Get your entire business online in minutes. Share contact info, catalogs, social links, and connect directly with Google Maps & WhatsApp.",
    bullets: ["High-speed Mini Website", "Contact Information", "Products & Services Catalog", "WhatsApp & Maps Integration"],
    badge: "Instant Setup",
  },
  {
    icon: Palette,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    title: "Brand Design Studio",
    subtitle: "Stunning creatives generated instantly",
    description: "Never worry about graphic design again. Instantly create professional social media posts, promotional offer banners, and festival creatives.",
    bullets: ["Social Media Posts", "Automated Festival Posts", "Promotional Banners", "Clean Business Creatives"],
    badge: "AI Studio",
  },
  {
    icon: Bot,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    title: "AI Marketing Manager",
    subtitle: "Your personal 24/7 growth expert",
    description: "An intelligent companion that analyzes your business performance and hands you daily marketing suggestions, content ideas, and campaign plans.",
    bullets: ["Daily Marketing Suggestions", "Creative Content Ideas", "Smart Campaign Planning", "Growth Insights & Alerts"],
    badge: "Autonomous",
  },
  {
    icon: MessageSquare,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    title: "WhatsApp Customer Connection",
    subtitle: "Engage customers right where they chat",
    description: "Drive repeat sales with high-converting broadcast campaigns, automated review follow-ups, promotional offers, and proactive customer support.",
    bullets: ["Direct Customer Messaging", "Offers & Promotions", "Automated Review Follow-ups", "Targeted Broadcast Campaigns"],
    badge: "High Conversion",
  },
];


// ================= RESTORED PRICING TIERS (3 TIERS) =================
const PRICING_TIERS = [
  {
    name: "Monthly Plan",
    price: "₹399",
    period: "/mo",
    description: "Perfect for getting started.",
    features: ["AI-powered Google reviews", "Digital business card & NFC", "AI brand studio", "WhatsApp customer hub"],
    cta: "Start monthly trial",
    highlighted: false,
  },
  {
    name: "Yearly Plan",
    price: "₹3,999",
    period: "/yr",
    description: "Commit to growth and save.",
    features: ["Everything in Monthly", "Save ₹789 annually", "Priority WhatsApp support", "Early access to new AI tools"],
    cta: "Get 14 days free",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For franchises & multiple locations.",
    features: ["Unlimited locations & seats", "Dedicated success manager", "White-label options", "Custom integrations"],
    cta: "Talk to sales",
    highlighted: false,
  },
];

// ================= MOBILE-OPTIMIZED PRICING CARD =================
function PricingCard({ tier }) {
  return (
    <div
      className={`rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 flex flex-col justify-between relative ${
        tier.highlighted ? "bg-[#0a1930] text-white lg:scale-[1.03] shadow-2xl border-2 border-[#00c2cc]/40 z-10" : "bg-white border border-slate-200/80 shadow-sm"
      }`}
    >
      {tier.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 lg:left-auto 
        lg:right-6 lg:translate-x-0 px-2.5 py-1 sm:px-3.5 sm:py-4 rounded-full 
        bg-[#00c2cc] text-[#0a1930] text-[9px]
         sm:text-[11px] font-semibold  tracking-wider shadow-md whitespace-nowrap">
          Most popular
        </span>
      )}
      <div>
        <h3 className={`text-[14px] sm:text-[18px] md:text-xl font-semibold mb-1 ${tier.highlighted ? "text-white" : "text-[#0a1930]"}`}>{tier.name}</h3>
        <p className={`text-[11px] sm:text-[13px] md:text-[15px] mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-none ${tier.highlighted ? "text-slate-300" : "text-slate-500"}`}>{tier.description}</p>
        
        <div className="flex items-baseline gap-0.5 sm:gap-1 mb-4 sm:mb-6">
          <span className={`text-xl sm:text-3xl md:text-4xl font-bold tracking-tight ${tier.highlighted ? "text-white" : "text-[#0a1930]"}`}>{tier.price}</span>
          {tier.period && <span className={`text-[11px] sm:text-[14px] md:text-base font-medium ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>{tier.period}</span>}
        </div>
        
        <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-1.5 sm:gap-2.5 text-[11px] sm:text-[14px] md:text-base">
              <Check size={14} className="mt-0.5 shrink-0 text-[#00c2cc] sm:w-[18px] sm:h-[18px]" />
              <span className={tier.highlighted ? "text-slate-200" : "text-slate-600"}>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <Link
        href="/auth"
        className={`h-9 sm:h-12 md:h-14 rounded-xl sm:rounded-2xl text-[11px] sm:text-[14px] md:text-base font-semibold flex items-center justify-center transition-all text-center px-1 sm:px-4 ${
          tier.highlighted ? "bg-[#00c2cc] text-[#0a1930] hover:bg-[#00aeb8] shadow-lg shadow-[#00c2cc]/20" : "bg-slate-50 border border-slate-200 text-[#0a1930] hover:bg-slate-100"
        }`}
      >
        {tier.cta}
      </Link>
    </div>
  );
}


function IconSize({ icon: Icon, size = 24 }) {
  return <Icon size={size} />;
}







export default function MarketingContent() {
    const [activeCard, setActiveCard] = useState(0);
  return (
    <>
      {/* STATS STRIP */}
      <div className="bg-white border-b border-slate-100 py-4 px-4 flex flex-wrap justify-center gap-6 md:gap-12 text-[11px] md:text-[13px] font-medium text-slate-500">
        <span className="flex items-center gap-1.5"><strong className="text-[#0a1930] font-semibold text-[13px] md:text-[15px]">12K+</strong> Businesses</span>
        <span className="flex items-center gap-1.5"><strong className="text-[#0a1930] font-semibold text-[13px] md:text-[15px]">38M+</strong> Automations</span>
        <span className="flex items-center gap-1.5"><strong className="text-[#0a1930] font-semibold text-[13px] md:text-[15px]">4.9/5</strong> Rating</span>
      </div>


        <section id="features" className="bg-[#fafafa] py-10 scroll-mt-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          
          <div className="max-w-2xl mb-8 md:mb-16 px-2">
            <span className="text-[12px] md:text-sm text-[#00c2cc] font-base  tracking-wider">Platform features</span>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0a1930] tracking-tight mt-2 mb-3 md:mb-4">
              One platform. Every growth lever.
            </h2>
            <p className="text-[14px] md:text-base text-slate-500 leading-relaxed">
              Everything local businesses need to collect reviews, build digital presence, design creatives, and connect on WhatsApp.
            </p>
          </div>

          {/* MOBILE: HORIZONTAL SCROLLABLE CARDS */}
          <div className="block lg:hidden w-full overflow-x-auto pb-6 pt-2 no-scrollbar">
            <div className="flex gap-4 w-max px-1">
              {PLATFORM_FEATURES.map((feature, idx) => {
                const IconComponent = feature.icon;
                return (
                  <div 
                    key={idx}
                    className="w-[380px] sm:w-[320px] bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-5">
                        <div className={`w-12 h-12 rounded-2xl ${feature.bgColor} border ${feature.borderColor} flex items-center justify-center ${feature.color}`}>
                          <IconSize icon={IconComponent} />
                        </div>
                        <span className="text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">
                          {feature.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#0a1930] mb-1">{feature.title}</h3>
                      <p className="text-[12px] text-slate-400 font-medium mb-3">{feature.subtitle}</p>
                      <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{feature.description}</p>
                      
                      <ul className="space-y-2 pt-3 border-t border-slate-100">
                        {feature.bullets.map((b, i) => (
                          <li key={i} className="flex items-center gap-2 text-[12px] text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00c2cc]" /> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DESKTOP: INTERACTIVE TABBED SHOWCASE */}
          <div className="hidden lg:grid grid-cols-12 gap-8 items-start">
            
            <div className="col-span-5 flex flex-col gap-3">
              {PLATFORM_FEATURES.map((feature, idx) => {
                const IconComponent = feature.icon;
                const isActive = activeCard === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveCard(idx)}
                    className={`w-full text-left p-4 md:p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 group ${
                      isActive 
                        ? "bg-white border-[#00c2cc] shadow-md shadow-[#00c2cc]/5" 
                        : "bg-white/60 border-slate-200/80 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? "bg-[#00c2cc] text-white" : "bg-slate-100 text-slate-500 group-hover:text-[#00c2cc]"
                    }`}>
                      <IconComponent size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm md:text-base font-semibold truncate ${isActive ? "text-[#0a1930]" : "text-slate-700"}`}>
                          {feature.title}
                        </h4>
                        <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md">
                          {feature.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{feature.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="col-span-7 bg-white border border-slate-200 rounded-[32px] p-8 md:p-10 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00c2cc]/5 rounded-full blur-3xl pointer-events-none" />
              
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${PLATFORM_FEATURES[activeCard].bgColor} border ${PLATFORM_FEATURES[activeCard].borderColor} flex items-center justify-center ${PLATFORM_FEATURES[activeCard].color}`}>
                    <IconSize icon={PLATFORM_FEATURES[activeCard].icon} size={28} />
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                    {PLATFORM_FEATURES[activeCard].badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#0a1930] mb-2">
                  {PLATFORM_FEATURES[activeCard].title}
                </h3>
                <p className="text-sm font-medium text-[#00c2cc] mb-4">
                  {PLATFORM_FEATURES[activeCard].subtitle}
                </p>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  {PLATFORM_FEATURES[activeCard].description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {PLATFORM_FEATURES[activeCard].bullets.map((bullet, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-slate-50 border border-slate-100 px-3.5 py-2.5 rounded-xl">
                      <span className="w-2 h-2 rounded-full bg-[#00c2cc]" />
                      <span className="text-xs font-medium text-slate-700">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">Powered by BrandSync AI Engine</span>
                <Link href="/auth" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a1930] hover:text-[#00c2cc] transition-colors">
                  Explore feature <ArrowRight size={14} />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

     
<section id="product" className="relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527] py-10 scroll-mt-24 w-full mb-5  border-y border-white/10 shadow-2xl">
  
  {/* Background Effects */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] bg-[#00c2cc]/10 rounded-full blur-[140px] pointer-events-none" />

  <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12">
    
    {/* Section Header */}
    <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
      <span className="text-[11px] md:text-sm text-[#00c2cc] font-semibold uppercase tracking-wider bg-[#00c2cc]/10 px-3 py-1 rounded-full border border-[#00c2cc]/20">
        Product preview
      </span>
      <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight mt-3 mb-3 md:mb-4">
        Your entire growth stack, in one view.
      </h2>
      <p className="text-[13px] md:text-base text-slate-400 leading-relaxed">
        Google reviews, WhatsApp audiences, and digital marketing — live in a single dashboard your whole team can use.
      </p>
    </div>

    {/* Modern Mockup Window - Full Width Section */}
    <div className="w-full rounded-[24px] md:rounded-[32px] border border-white/15 bg-[#0a1930]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
      
      {/* Top Browser Bar */}
      <div className="flex items-center justify-between px-4 md:px-5 py-3 border-b border-white/10 bg-white/[0.02]">
        <div className="flex items-center gap-1.5 md:gap-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-400/80" />
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-amber-400/80" />
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="bg-black/30 px-3 md:px-4 py-1 rounded-lg border border-white/5 text-[10px] md:text-[12px] text-slate-300 font-mono tracking-wide">
          brandsync.oktacon.com/dashboard
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] md:text-[10px] text-emerald-400 font-medium">Live</span>
        </div>
      </div>

      {/* App Layout */}
      <div className="grid grid-cols-12">
        
        {/* Sidebar Navigation */}
        <div className="col-span-2 border-r border-white/10 p-3 md:p-4 hidden md:flex flex-col gap-3 bg-black/20">
          <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1 px-1">Menu</div>
          {[
            { icon: Bot, label: "AI Manager", active: false },
            { icon: Star, label: "Reviews", active: true },
            { icon: Palette, label: "Studio", active: false },
            { icon: MessageSquare, label: "WhatsApp", active: false },
            { icon: BarChart3, label: "Insights", active: false },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  item.active 
                    ? "bg-[#00c2cc] text-[#0a1930] shadow-md shadow-[#00c2cc]/20 font-semibold" 
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <Icon size={15} />
                <span className="truncate">{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Main Content Area - Compact Height on Mobile */}
        <div className="col-span-12 md:col-span-10 p-3.5 sm:p-6 md:p-8 space-y-3 md:space-y-5">
          
          {/* Top Metric Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            
            <div className="rounded-xl md:rounded-2xl bg-white/5 border border-white/10 p-2.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between relative overflow-hidden">
              <div>
                <div className="text-[9px] sm:text-[11px] font-medium text-slate-400 mb-0.5">Profile views</div>
                <div className="text-base sm:text-xl md:text-2xl font-bold text-white tracking-tight">12.4K</div>
                <span className="text-[8px] sm:text-[10px] text-emerald-400 font-medium hidden sm:flex items-center gap-1 mt-1">↑ +18% this week</span>
              </div>
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 items-center justify-center text-blue-400">
                <BarChart3 size={18} />
              </div>
            </div>

            <div className="rounded-xl md:rounded-2xl bg-white/5 border border-white/10 p-2.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between relative overflow-hidden">
              <div>
                <div className="text-[9px] sm:text-[11px] font-medium text-slate-400 mb-0.5">Reviews gained</div>
                <div className="text-base sm:text-xl md:text-2xl font-bold text-white tracking-tight">480</div>
                <span className="text-[8px] sm:text-[10px] text-amber-400 font-medium hidden sm:flex items-center gap-1 mt-1">★ 4.9 Average</span>
              </div>
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 items-center justify-center text-amber-400">
                <Star size={18} fill="#fbbf24" />
              </div>
            </div>

            <div className="rounded-xl md:rounded-2xl bg-white/5 border border-white/10 p-2.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between relative overflow-hidden">
              <div>
                <div className="text-[9px] sm:text-[11px] font-medium text-slate-400 mb-0.5">WhatsApp leads</div>
                <div className="text-base sm:text-xl md:text-2xl font-bold text-[#00c2cc] tracking-tight">4.8K</div>
                <span className="text-[8px] sm:text-[10px] text-emerald-400 font-medium hidden sm:flex items-center gap-1 mt-1">✓ 98% Reply rate</span>
              </div>
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 items-center justify-center text-emerald-400">
                <MessageSquare size={18} />
              </div>
            </div>

          </div>

          {/* Interactive Graph Section - Small Height on Mobile */}
          <div className="rounded-xl md:rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-5 md:p-6">
            <div className="flex justify-between items-center mb-3 sm:mb-6">
              <div>
                <div className="text-[11px] sm:text-xs md:text-sm font-semibold text-white">Growth & Engagement Performance</div>
                <div className="text-[9px] sm:text-[10px] md:text-[11px] text-slate-400">Real-time tracking across integrated channels</div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00c2cc]" />
                <span className="text-[10px] sm:text-[11px] text-slate-300 font-medium">Active Leads</span>
              </div>
            </div>

            {/* Bar Chart Simulation - Compact on Mobile */}
            <div className="flex items-end gap-2 sm:gap-3 md:gap-4 h-24 sm:h-32 md:h-40 border-b border-white/10 pb-2">
              {[35, 55, 40, 70, 50, 90, 75, 95, 80, 100].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div 
                    className="w-full bg-gradient-to-t from-[#00c2cc] to-[#00c2cc]/40 rounded-t-md sm:rounded-t-lg transition-all duration-300 group-hover:brightness-125 relative"
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-2 text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest font-mono">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
              <span>Sun</span>
            </div>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>



        {/* ================= PRICING ================= */}
        {/* <section id="pricing" className="bg-slate-50 py-16 md:py-24 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-5 md:px-12">
            <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
              <span className="text-[13px] md:text-sm text-[#00c2cc]">Pricing</span>
              <h2 className="text-2xl md:text-4xl font-semibold text-[#0a1930] tracking-tight mt-2 mb-3 md:mb-4">
                Simple pricing that scales with you.
              </h2>
              <p className="text-[14px] md:text-base text-slate-500 leading-relaxed">Start free. Upgrade when your business is ready to grow faster.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
              {PRICING_TIERS.map((tier) => (
                <PricingCard key={tier.name} tier={tier} />
              ))}
            </div>
          </div>
        </section> */}

  
<section id="pricing" className=" py-10 scroll-mt-24 ">
  <div className="max-w-7xl mx-auto px-4 md:px-12">
    
    <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
      <span className="text-[12px] md:text-sm text-[#00c2cc] font-base uppercase tracking-wider bg-[#00c2cc]/10 px-3 py-1 rounded-full border border-[#00c2cc]/20">
        Pricing
      </span>
      <h2 className="text-2xl md:text-4xl font-semibold text-[#0a1930] tracking-tight mt-3 mb-3 md:mb-4">
        Simple pricing that scales with you.
      </h2>
      <p className="text-[14px] md:text-base text-slate-500 leading-relaxed">Start free. Upgrade when your business is ready to grow faster.</p>
    </div>

    {/* Mobile Horizontal Scroll / Desktop 3-Column Grid */}
    <div className="w-full overflow-x-auto pb-6 pt-2 no-scrollbar lg:overflow-visible">
      <div className="flex lg:grid lg:grid-cols-3 gap-5 max-w-6xl mx-auto items-stretch w-max lg:w-auto px-1">
        {PRICING_TIERS.map((tier) => (
          <div key={tier.name} className="w-[280px] sm:w-[320px] lg:w-auto shrink-0 flex flex-col">
            <PricingCard tier={tier} />
          </div>
        ))}
      </div>
    </div>

  </div>
</section>

{/* ================= FINAL CTA (FULL WIDTH & SHADOWLESS) ================= */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527] py-16 md:py-24 w-full border-t border-b border-white/10 my-0">
  
  {/* Background Pattern Effects */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
  <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#00c2cc]/15 rounded-full blur-[130px] pointer-events-none" />

  <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
    
    {/* Badge */}
    <span className="inline-block text-[11px] sm:text-xs text-[#00c2cc] font-semibold uppercase tracking-wider bg-[#00c2cc]/10 px-3.5 py-1 rounded-full border border-[#00c2cc]/20 mb-4">
      Get Started Today
    </span>

    <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-white tracking-tight mb-3 md:mb-4">
      Ready to grow your local business faster?
    </h2>

    <p className="text-[13px] sm:text-base text-slate-300 mb-8 md:mb-10 max-w-xl mx-auto leading-relaxed">
      Join forward-thinking businesses using BrandSync by Oktacon Softwares to automate reviews, design creatives, and scale smarter.
    </p>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <Link
        href="/auth"
        className="w-full sm:w-auto h-12 md:h-14 px-8 rounded-2xl bg-[#00c2cc] hover:bg-[#00aeb8] transition-all text-[14px] md:text-base font-semibold text-[#0a1930] items-center justify-center gap-2 group inline-flex"
      >
        Start your free trial <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>

    <div className="flex items-center justify-center gap-4 text-[11px] sm:text-[13px] text-slate-400 mt-6 sm:mt-7">
      <span className="flex items-center gap-1.5">✓ No credit card required</span>
      <span className="w-1 h-1 rounded-full bg-slate-600" />
      <span className="flex items-center gap-1.5">✓ 14-day full access</span>
    </div>

  </div>
</section>
    </>
  );
}