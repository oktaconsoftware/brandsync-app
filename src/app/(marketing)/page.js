"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
import { motion, AnimatePresence } from "framer-motion";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
    <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
    <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
  </svg>
);

const MicrosoftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 21 21" aria-hidden="true">
    <rect x="1" y="1" width="9" height="9" fill="#f25022" />
    <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
    <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
    <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
  </svg>
);

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  return score;
}

const FEATURES = [
  {
    icon: Star,
    title: "AI Google reviews",
    description: "Build trust and improve your online reputation effortlessly with smart QR & NFC systems.",
  },
  {
    icon: Contact,
    title: "Digital business card",
    description: "Get your entire business online in a matter of minutes with a beautiful AI mini-website.",
  },
  {
    icon: Palette,
    title: "AI brand studio",
    description: "Design professional marketing content, festival posts, and offer banners instantly.",
  },
  {
    icon: Bot,
    title: "AI marketing manager",
    description: "Your personal 24x7 marketing expert that never sleeps. Get daily insights and alerts.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp customer hub",
    description: "Connect with customers right where they already chat with smart automated replies.",
  },
  {
    icon: BarChart3,
    title: "AI business dashboard",
    description: "Know exactly what's happening with your growth metrics and customer engagement.",
  },
];

const TESTIMONIALS = [
  {
    quote: "BrandSync replaced four tools on our stack. The automated WhatsApp replies save us hours.",
    name: "Meera Anand",
    role: "Restaurant Owner",
    initials: "MA",
  },
  {
    quote: "Our Google reviews doubled in the first month using their NFC cards and AI replies.",
    name: "Rohan Deshpande",
    role: "Clinic Manager",
    initials: "RD",
  },
  {
    quote: "The digital business card is perfect. Clients just scan and get our entire catalog instantly.",
    name: "Ayesha Khan",
    role: "Salon Director",
    initials: "AK",
  },
];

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

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="p-6 md:p-8 rounded-3xl border border-slate-100 hover:border-[#00c2cc]/30 transition-colors bg-slate-50">
      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mb-5 text-[#00c2cc]">
        <Icon size={22} />
      </div>
      <h3 className="text-[17px] md:text-lg font-semibold text-[#0a1930] mb-2">{title}</h3>
      <p className="text-[14px] md:text-base text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, name, role, initials }) {
  return (
    <div className="p-6 md:p-8 rounded-3xl border border-slate-100 bg-white flex flex-col h-full hover:border-[#00c2cc]/30 transition-colors shadow-sm hover:shadow-md">
      <div className="flex gap-1 mb-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-[14px] md:text-base text-slate-600 leading-relaxed mb-6 flex-1">“{quote}”</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-br from-[#00c2cc] to-[#0a1930] flex items-center justify-center text-white text-sm shrink-0">
          {initials}
        </div>
        <div>
          <div className="text-[14px] md:text-base text-[#0a1930]">{name}</div>
          <div className="text-[12px] md:text-[14px] text-slate-500">{role}</div>
        </div>
      </div>
    </div>
  );
}

function PricingCard({ tier }) {
  return (
    <div
      className={`rounded-3xl p-6 md:p-8 flex flex-col ${
        tier.highlighted ? "bg-[#0a1930] text-white lg:scale-[1.02] shadow-2xl" : "bg-slate-50 border border-slate-100"
      }`}
    >
      {tier.highlighted && (
        <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#00c2cc]/20 text-[#00c2cc] text-[12px] md:text-[13px] mb-4">
          Most popular
        </span>
      )}
      <h3 className={`text-[18px] md:text-xl font-semibold mb-1 ${tier.highlighted ? "text-white" : "text-[#0a1930]"}`}>{tier.name}</h3>
      <p className={`text-[13px] md:text-[15px] mb-6 ${tier.highlighted ? "text-slate-300" : "text-slate-500"}`}>{tier.description}</p>
      <div className="flex items-baseline gap-1 mb-6">
        <span className={`text-3xl md:text-4xl font-semibold ${tier.highlighted ? "text-white" : "text-[#0a1930]"}`}>{tier.price}</span>
        {tier.period && <span className={`text-[14px] md:text-base ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>{tier.period}</span>}
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[14px] md:text-base">
            <Check size={18} className="mt-0.5 shrink-0 text-[#00c2cc]" />
            <span className={tier.highlighted ? "text-slate-200" : "text-slate-600"}>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        href="/auth"
        className={`h-12 md:h-14 rounded-2xl text-[14px] md:text-base flex items-center justify-center transition-colors ${
          tier.highlighted ? "bg-[#00c2cc] text-white hover:bg-[#00aeb8]" : "bg-white border border-slate-200 text-[#0a1930] hover:bg-slate-50"
        }`}
      >
        {tier.cta}
      </Link>
    </div>
  );
}

function FloatingDashboard() {
  return (
    <div className="relative w-full max-w-md aspect-square mt-10 lg:mt-0">
           <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="flex-1 w-full max-w-[700px] mx-auto lg:w-auto relative z-10 pt-2 md:pt-8"
        >

          {/* ================= FLOATING UI CARDS (Moved From Left Side Bullets) ================= */}
          
          {/* Floating Card 1: Google Reviews (Top Left) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute -top-6 -left-4 md:-left-12 bg-white border-2 border-slate-200 rounded-xl p-2.5 md:p-3 flex items-center gap-2.5 z-40 hidden sm:flex"
          >
             <div className="w-8 h-8 rounded-lg bg-amber-50 border-2 border-amber-100 flex items-center justify-center">
                <Star size={14} className="text-amber-500" />
             </div>
             <div className="flex flex-col">
                <span className="text-[9px] md:text-[11px] font-semibold text-slate-800">AI Review Collection</span>
                <span className="text-[7px] md:text-[9px] font-semibold text-emerald-600">Active Replies</span>
             </div>
          </motion.div>

          {/* Floating Card 2: WhatsApp Hub (Right Side) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="absolute top-1/4 -right-4 md:-right-10 bg-white border-2 border-slate-200 rounded-xl p-2.5 md:p-3 flex items-center gap-2.5 z-0 hidden lg:flex"
          >
             <div className="w-8 h-8 rounded-lg bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center">
                <MessageCircle size={14} className="text-indigo-500" />
             </div>
             <div className="flex flex-col">
                <span className="text-[9px] md:text-[11px] font-semibold text-slate-800">WhatsApp Hub</span>
                <span className="text-[7px] md:text-[9px] font-semibold text-indigo-600">Broadcast Ready</span>
             </div>
          </motion.div>

          {/* Floating Card 3: Digital Card (Bottom Left) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="absolute bottom-12 -left-2 md:-left-8 bg-white border-2 border-slate-200 rounded-xl p-2.5 md:p-3 flex items-center gap-2.5 z-40 hidden sm:flex"
          >
             <div className="w-8 h-8 rounded-lg bg-blue-50 border-2 border-blue-100 flex items-center justify-center">
                <UserPlus size={14} className="text-blue-500" />
             </div>
             <div className="flex flex-col">
                <span className="text-[9px] md:text-[11px] font-semibold text-slate-800">Digital Business Card</span>
                <span className="text-[7px] md:text-[9px] font-semibold text-blue-600">NFC Supported</span>
             </div>
          </motion.div>

          {/* ================= DESKTOP INTERFACE ================= */}
          <div className="relative w-full z-10">

            {/* Screen Bezel (Light-Dark Slate-800, Thin Border) */}
            <div className="border-[2px] md:border-[4px] border-slate-800 rounded-[12px] md:rounded-[16px] bg-slate-800 flex flex-col overflow-hidden relative aspect-[16/10]">

              {/* Inner Screen Area */}
              <div className="flex-1 bg-white rounded-[6px] md:rounded-[12px] overflow-hidden flex flex-col relative z-20">
                
                {/* Browser / App Header */}
                <div className="h-8 md:h-10 border-b border-slate-200 bg-white flex items-center justify-between px-2 md:px-4">
                  <div className="flex items-center gap-1 md:gap-1.5">
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-400" />
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-yellow-400" />
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex items-center gap-1.5 md:gap-2 border border-slate-200 bg-slate-50 px-2 md:px-3 py-0.5 md:py-1 rounded-md">
                      <Search size={10} className="text-slate-400 md:w-3 md:h-3"/>
                      <div className="text-[6px] md:text-[9px] font-semibold text-slate-500 font-mono">
                          BrandSync.AI / Your AI Business Growth Partner
                      </div>
                  </div>
                  <div className="flex items-center gap-1.5 md:gap-2">
                      <div className="w-3 h-3 md:w-5 md:h-5 rounded-full bg-slate-100 border border-slate-200" />
                      <Zap size={10} className="text-emerald-500 animate-pulse md:w-3.5 md:h-3.5" />
                  </div>
                </div>

                {/* Content Area - Split Into Sidebar And Main */}
                <div className="flex-1 flex bg-slate-50 relative z-10 font-sans">
                  
                  {/* Subtle Sidebar */}
                  <div className="w-10 md:w-16 border-r border-slate-200 bg-white p-2 md:p-3 flex flex-col gap-3 md:gap-4 items-center">
                      <Layers3 size={14} className="text-emerald-600 bg-emerald-50 p-1 rounded-md box-content md:w-[18px] md:h-[18px]"/>
                      <div className="w-6 md:w-8 h-px bg-slate-200"/>
                      <div className="w-5 h-5 md:w-7 md:h-7 rounded-lg bg-slate-100"/>
                      <div className="w-5 h-5 md:w-7 md:h-7 rounded-lg bg-indigo-50 border border-indigo-100"/>
                      <div className="w-5 h-5 md:w-7 md:h-7 rounded-lg bg-slate-100"/>
                  </div>

                  {/* Dashboard Content */}
                  <div className="flex-1 p-3 md:p-5 flex flex-col gap-3 md:gap-5">

                    {/* Top Row */}
                    <div className="grid grid-cols-2 gap-3 md:gap-5 h-1/2">

                      {/* Stat Box 1: Google Reviews */}
                      <div className="bg-white border border-slate-200 rounded-xl md:rounded-2xl p-2.5 md:p-4 flex flex-col justify-between relative overflow-hidden">
                        <div className="flex items-center justify-between relative z-10">
                          <div className="flex items-center gap-1.5 md:gap-2.5">
                            <div className="bg-amber-50 p-1.5 md:p-2 rounded-md md:rounded-lg border border-amber-100">
                              <Star size={12} className="text-amber-500 md:w-4 md:h-4" fill="#f59e0b" />
                            </div>
                            <div>
                              <span className="text-[7px] md:text-[10px] font-semibold text-slate-800 block leading-tight">AI-Powered Google Reviews</span>
                              <span className="text-[5px] md:text-[8px] font-semibold text-slate-500 block leading-tight">Build Trust & Get More 5-Star Reviews</span>
                            </div>
                          </div>
                        </div>

                        {/* Dynamic Content */}
                        <div className="bg-slate-50 border border-slate-200 rounded-md md:rounded-lg p-2 md:p-3 relative mt-1.5 md:mt-2 mb-1">
                          <div className="flex items-center gap-1.5 md:gap-2 mb-1 md:mb-1.5">
                              <span className="text-[6px] md:text-[9px] font-semibold text-slate-700">QR & NFC Review System</span>
                              <div className="flex gap-0.5 ml-auto">
                                  {[...Array(5)].map((_, i) => <Star key={i} size={6} className="text-amber-400 md:w-2 md:h-2" fill="#fbbf24"/>)}
                              </div>
                          </div>
                          <p className="text-[5px] md:text-[8px] font-semibold text-slate-600 line-clamp-1">Reputation Management & Analytics Active...</p>
                          
                          {/* AI Generating Reply */}
                          <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 bg-white border border-slate-200 px-1.5 md:px-2 py-0.5 md:py-1 rounded flex items-center gap-1 md:gap-1.5">
                              <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-emerald-500 rounded-full animate-pulse"/>
                              <span className="text-[5px] md:text-[8px] font-semibold text-emerald-700">AI Review Reply Generator...</span>
                          </div>
                        </div>
                      </div>

                      {/* Stat Box 2: WhatsApp Hub */}
                      <div className="bg-white border border-slate-200 rounded-xl md:rounded-2xl p-2.5 md:p-4 flex flex-col justify-between relative overflow-hidden">
                        <div className="flex items-center justify-between relative z-10">
                           <div className="flex items-center gap-1.5 md:gap-2.5">
                              <div className="bg-indigo-50 p-1.5 md:p-2 rounded-md md:rounded-lg border border-indigo-100">
                                  <MessageCircle size={12} className="text-indigo-600 md:w-4 md:h-4" />
                              </div>
                              <div>
                                  <span className="text-[7px] md:text-[10px] font-semibold text-slate-800 block leading-tight">AI WhatsApp Customer Hub</span>
                                  <span className="text-[5px] md:text-[8px] font-semibold text-slate-500 block leading-tight">Convert Customers Into Loyal Fans</span>
                              </div>
                           </div>
                           <motion.div
                             animate={{ scale: [1, 1.1, 1] }}
                             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                             className="w-5 h-5 md:w-8 md:h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center relative z-10 border border-white"
                           >
                             <Target size={10} className="md:w-4 md:h-4" />
                           </motion.div>
                        </div>

                        <div className="flex items-end justify-between mt-2 md:mt-3 relative z-10">
                          <div className="flex flex-col">
                              <span className="text-[8px] md:text-[12px] font-semibold text-indigo-950 leading-none mb-1">Broadcast Campaigns</span>
                              <span className="text-[5px] md:text-[8px] text-green-600 font-semibold">Automated Replies Active</span>
                          </div>
                          <div className="text-[5px] md:text-[8px] font-semibold text-slate-500 flex items-center gap-1 bg-slate-100 px-1.5 md:px-2 py-0.5 md:py-1 rounded-sm">
                              <Sparkles size={8} className="text-emerald-500 md:w-2.5 md:h-2.5" /> AI Chat Assistant
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row */}
                    <div className="grid grid-cols-12 gap-3 md:gap-5 h-1/2">

                      {/* Brand Studio (Spans 5) */}
                      <div className="col-span-5 bg-white border border-slate-200 rounded-xl md:rounded-2xl p-2.5 md:p-4 flex flex-col justify-between">
                        <div className="flex items-center gap-1.5 md:gap-2.5 mb-1.5 md:mb-2">
                           <div className="bg-emerald-50 p-1.5 md:p-2 rounded-md md:rounded-lg border border-emerald-100">
                              <Palette size={12} className="text-emerald-600 md:w-4 md:h-4" />
                           </div>
                           <div className="flex flex-col">
                              <span className="text-[7px] md:text-[10px] font-semibold text-slate-800">AI Brand Studio</span>
                              <span className="text-[5px] md:text-[8px] font-semibold text-slate-500">Create Professional Content Instantly</span>
                           </div>
                        </div>
                        
                        <div className="flex-1 flex flex-col justify-center space-y-1 md:space-y-1.5 bg-slate-50 p-1.5 md:p-2.5 rounded-md md:rounded-lg border border-slate-200">
                          <div className="flex items-center gap-1.5 md:gap-2">
                              <div className="w-2.5 h-2.5 md:w-4 md:h-4 rounded bg-slate-200"/>
                              <div className="h-1.5 md:h-2 w-12 md:w-20 bg-slate-200 rounded"/>
                          </div>
                          <div className="h-1 md:h-1.5 w-full bg-slate-200 rounded"/>
                          <div className="h-1 md:h-1.5 w-4/5 bg-slate-200 rounded"/>
                          
                           <motion.div
                             initial={{ opacity: 0 }}
                             animate={{ opacity: 1 }}
                             transition={{ duration: 0.1, repeat: Infinity, repeatType: "reverse" }}
                             className="flex items-center gap-1 md:gap-1.5 pt-0.5 md:pt-1"
                           >
                             <span className="text-[5px] md:text-[8px] font-semibold text-emerald-700"> Generating Festival Posts & Offers...</span>
                             <div className="w-1 h-2 md:w-1.5 md:h-3 bg-emerald-500" />
                           </motion.div>
                        </div>
                      </div>

                      {/* Marketing Manager Chart (Spans 7) */}
                      <div className="col-span-7 bg-white border border-slate-200 rounded-xl md:rounded-2xl p-2.5 md:p-4 flex flex-col justify-between relative">
                        <div className="flex items-center justify-between mb-1.5 md:mb-2">
                           <div className="flex flex-col">
                              <span className="text-[7px] md:text-[10px] font-semibold text-slate-800">AI Marketing Manager</span>
                              <span className="text-[5px] md:text-[8px] font-semibold text-slate-500">Your Personal AI Marketing Expert</span>
                           </div>
                           <div className="flex items-center gap-1 text-[5px] md:text-[8px] font-semibold text-slate-500">
                              <Bot size={8} className="md:w-3 md:h-3"/> Performance Insights: <span className="text-emerald-600">+42%</span>
                           </div>
                        </div>
                        <div className="flex-1 flex items-end justify-between gap-1 md:gap-1.5 relative px-1 md:px-2">
                           <motion.div animate={{ height: ["20%", "40%", "20%"] }} transition={{ duration: 3, repeat: Infinity }} className="w-full bg-slate-200 border-b-0 rounded-t-sm" />
                           <motion.div animate={{ height: ["40%", "60%", "40%"] }} transition={{ duration: 2.5, repeat: Infinity }} className="w-full bg-slate-200 border-b-0 rounded-t-sm" />
                           <motion.div animate={{ height: ["30%", "50%", "30%"] }} transition={{ duration: 4, repeat: Infinity }} className="w-full bg-slate-200 border-b-0 rounded-t-sm" />
                           <motion.div animate={{ height: ["60%", "80%", "60%"] }} transition={{ duration: 2.8, repeat: Infinity }} className="w-full bg-indigo-100 border-b-0 rounded-t-sm" />
                           
                           {/* Active Hero Bar */}
                           <div className="w-full h-[90%] bg-emerald-500 border border-emerald-600 border-b-0 rounded-t-sm relative">
                              <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[5px] md:text-[8px] px-1 md:px-1.5 py-0.5 font-semibold rounded-sm whitespace-nowrap"
                              >
                                 Business Growth
                              </motion.div>
                           </div>
                           <motion.div animate={{ height: ["50%", "70%", "50%"] }} transition={{ duration: 3.2, repeat: Infinity }} className="w-full bg-slate-200 border-b-0 rounded-t-sm" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ================= MOBILE PHONE INTERFACE (Overlapping - Thin Borders, Small Fonts) ================= */}
          <div className="absolute -bottom-4 -right-2 md:-bottom-10 md:-right-8 w-[100px] md:w-[170px] aspect-[9/19.5] bg-slate-800 border-[2px] md:border-[4px] border-slate-800 rounded-[16px] md:rounded-[24px] z-30 flex flex-col overflow-hidden ring-1 ring-slate-200">

            {/* Inner Screen */}
            <div className="w-full h-full bg-white rounded-[12px] md:rounded-[20px] overflow-hidden flex flex-col relative">

              {/* Screen Notch (Flat Dark Slate) */}
              <div className="absolute top-1 md:top-2 left-1/2 -translate-x-1/2 w-10 md:w-14 h-3 md:h-4 bg-slate-800 rounded-full z-40 flex justify-end items-center px-1">
                 <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-slate-700" />
              </div>

              {/* Mobile Header */}
              <div className="pt-5 md:pt-8 pb-1.5 md:pb-2.5 px-2 md:px-4 flex items-center justify-between border-b border-slate-200 bg-white relative z-20">
                <UserPlus size={10} className="text-emerald-600 md:w-3.5 md:h-3.5"/>
                <div className="flex flex-col items-center">
                   <span className="text-[5px] md:text-[7px] font-semibold text-slate-800 tracking-tight">AI Digital Business Card</span>
                   <span className="text-[3px] md:text-[5px] font-semibold text-slate-500">Your Business, Online In Minutes</span>
                </div>
                <div className="flex gap-0.5 md:gap-1">
                  <div className="w-0.5 h-0.5 md:w-1 md:h-1 bg-slate-300 rounded-full" />
                  <div className="w-0.5 h-0.5 md:w-1 md:h-1 bg-slate-300 rounded-full" />
                </div>
              </div>

              {/* Mobile Content */}
              <div className="flex-1 p-1.5 md:p-3 flex flex-col gap-1.5 md:gap-3 bg-slate-50 relative">

                <div className="text-[4px] md:text-[6px] font-semibold text-slate-800">Business Dashboard</div>

                {/* Live Progress Card */}
                <div className="bg-white border border-slate-200 rounded-lg md:rounded-xl p-1.5 md:p-3 relative overflow-hidden">
                  <motion.div
                    animate={{ x: ["-100%", "0%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-0.5 md:h-1 bg-emerald-500 w-full"
                  />
                  <div className="flex items-center gap-1.5 md:gap-2.5 mb-1.5 md:mb-2.5 relative z-10">
                    <div className="w-5 h-5 md:w-7 md:h-7 bg-indigo-50 border border-indigo-100 rounded-md md:rounded-lg flex items-center justify-center">
                      <MessageCircle size={8} className="text-indigo-600 md:w-3.5 md:h-3.5" fill="#e0e7ff" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[5px] md:text-[8px] font-semibold text-slate-800 leading-none mb-0.5 md:mb-1">Smart Review Requests</span>
                      <span className="text-[4px] md:text-[6px] font-semibold text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded-sm inline-block w-max">Via WhatsApp...</span>
                    </div>
                  </div>
                  <p className="text-[4px] md:text-[6px] font-semibold text-slate-500 relative z-10 leading-tight">Sending WhatsApp Integration Links To Clients.</p>
                  <div className="text-[5px] md:text-[8px] font-semibold text-indigo-950 mt-1 relative z-10">
                     Contact Information <span className="text-[4px] md:text-[6px] text-slate-400 font-semibold">Synced</span>
                  </div>
                </div>

                {/* Recent Activity Log */}
                <div className="bg-white border border-slate-200 rounded-lg md:rounded-xl p-1.5 md:p-3 flex-1 flex flex-col overflow-hidden">
                    <div className="text-[4px] md:text-[6px] font-semibold text-slate-500 mb-1 md:mb-2">Lead Collection Form</div>
                    <div className="space-y-1 md:space-y-1.5 flex-1 relative">
                        <motion.div
                            animate={{ y: [0, -30] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="space-y-1 md:space-y-1.5"
                        >
                            {[
                                {name: "Digital Visiting Card Shared", time: "2s Ago"},
                                {name: "Business Gallery Viewed", time: "5s Ago"},
                                {name: "Google Maps Integration", time: "8s Ago"},
                                {name: "Products & Services Clicked", time: "12s Ago"},
                            ].map((log, i) => (
                                <div key={i} className="flex items-center justify-between gap-1 md:gap-1.5 p-1 md:p-1.5 border border-slate-200 rounded bg-slate-50">
                                    <div className="flex items-center gap-1 md:gap-1.5">
                                        <CheckCircle2 size={6} className="text-emerald-500 md:w-2.5 md:h-2.5" strokeWidth={3} />
                                        <span className="text-[4px] md:text-[6px] font-semibold text-slate-700">{log.name}</span>
                                    </div>
                                    <span className="text-[3px] md:text-[5px] font-semibold text-slate-400 font-mono">{log.time}</span>
                                </div>
                            ))}
                        </motion.div>
                        <div className="absolute bottom-0 left-0 w-full h-4 md:h-6 bg-gradient-to-t from-white to-transparent" />
                    </div>
                </div>

              </div>

              {/* Mobile Home Bar */}
              <div className="absolute bottom-1 md:bottom-1.5 left-1/2 -translate-x-1/2 w-10 md:w-16 h-0.5 md:h-1 bg-slate-300 rounded-full z-40" />
            </div>
          </div>

        </motion.div>
      <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#00c2cc] rounded-full ring-4 ring-[#00c2cc]/20 animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-white rounded-full ring-4 ring-white/10 animate-pulse delay-700" />
    </div>
  );
}

export default function MarketingHomePage() {
  return (
    <div className="w-full bg-white font-['Poppins',sans-serif] overflow-x-hidden">
      
      <main>
        {/* ================= HERO (DARK MATCHING AUTH) ================= */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#00c2cc]/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#00c2cc]/5 rounded-full blur-[130px] pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-12 pt-24 pb-16 lg:pt-32 lg:pb-24">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00c2cc]/10 border border-[#00c2cc]/20 mb-6">
                  <Sparkles size={14} className="text-[#00c2cc]" />
                  <span className="text-[12px] md:text-[13px] text-[#00c2cc]">AI-powered growth platform</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-semibold text-white leading-[1.15] tracking-tight mb-4 md:mb-2">
                  One platform to get more customers
                </h1>
                <h1 className="text-3xl md:text-3xl font-semibold text-red-300 leading-[1.15] tracking-tight mb-5 md:mb-6">
                 build trust and grow faster.
                </h1>
                <p className="text-[15px] md:text-lg text-slate-300 leading-relaxed max-w-lg mb-8">
                  BrandSync is an AI-powered growth platform that helps local businesses collect Google reviews, create marketing content, build a digital presence, and connect on WhatsApp.
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 mb-5">
                  <Link
                    href="/auth"
                    className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 rounded-2xl bg-[#00c2cc] hover:bg-[#00aeb8] transition-colors text-[14px] md:text-base text-white flex items-center justify-center gap-2 group shadow-lg shadow-[#00c2cc]/20"
                  >
                    Start free trial <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <a
                    href="#product"
                    className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 rounded-2xl border border-white/20 hover:bg-white/5 transition-colors text-[14px] md:text-base text-white flex items-center justify-center"
                  >
                    Watch demo
                  </a>
                </div>
                <p className="text-[12px] md:text-[13px] text-slate-400 text-center sm:text-left">No credit card required · 14-day free trial</p>
              </div>

              <div className="relative flex items-center justify-center">
                <FloatingDashboard />
              </div>
            </div>

            <div className="mt-16 md:mt-24 pt-8 md:pt-10 border-t border-white/10">
              <div className="text-[12px] md:text-[13px] text-slate-400 mb-4 text-center lg:text-left">
                Trusted by local businesses everywhere
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 opacity-60">
                <span className="text-base md:text-lg text-slate-300 tracking-wide">CAFE BISTRO</span>
                <span className="text-base md:text-lg text-slate-300 tracking-wide">ELITE SALON</span>
                <span className="text-base md:text-lg text-slate-300 tracking-wide">CITY CLINIC</span>
                <span className="text-base md:text-lg text-slate-300 tracking-wide">AUTO GARAGE</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-5 md:px-12 py-10 md:py-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-6">
              <div className="text-center lg:text-left lg:border-r lg:border-slate-100 lg:pr-6">
                <div className="text-2xl md:text-4xl font-semibold text-[#0a1930]">12,000+</div>
                <div className="text-[12px] md:text-sm text-slate-500 mt-1">Active businesses</div>
              </div>
              <div className="text-center lg:text-left lg:border-r lg:border-slate-100 lg:pr-6">
                <div className="text-2xl md:text-4xl font-semibold text-[#0a1930]">38M+</div>
                <div className="text-[12px] md:text-sm text-slate-500 mt-1">Campaigns automated</div>
              </div>
              <div className="text-center lg:text-left lg:border-r lg:border-slate-100 lg:pr-6">
                <div className="text-2xl md:text-4xl font-semibold text-[#0a1930] flex items-center justify-center lg:justify-start gap-1.5">
                  4.9 <Star size={20} className="fill-amber-400 text-amber-400" />
                </div>
                <div className="text-[12px] md:text-sm text-slate-500 mt-1">Average rating</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-4xl font-semibold text-[#0a1930]">94%</div>
                <div className="text-[12px] md:text-sm text-slate-500 mt-1">Customer retention</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section id="features" className="bg-white py-16 md:py-24 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-5 md:px-12">
            <div className="max-w-2xl mb-10 md:mb-14">
              <span className="text-[13px] md:text-sm text-[#00c2cc]">Platform features</span>
              <h2 className="text-2xl md:text-4xl font-semibold text-[#0a1930] tracking-tight mt-2 mb-3 md:mb-4">
                One platform. Every growth lever.
              </h2>
              <p className="text-[14px] md:text-base text-slate-500 leading-relaxed">
                From AI review generation to automated WhatsApp replies, BrandSync gives local businesses a single, intelligent command center.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {FEATURES.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRODUCT SHOWCASE (DARK MATCHING AUTH) ================= */}
        <section id="product" className="relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527] py-16 md:py-24 scroll-mt-24 mx-4 md:mx-8 rounded-[32px] md:rounded-[40px] mb-16 md:mb-24">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00c2cc]/5 rounded-full blur-[150px] pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-12">
            <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
              <span className="text-[13px] md:text-sm text-[#00c2cc]">Product preview</span>
              <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight mt-2 mb-3 md:mb-4">
                Your entire growth stack, in one view.
              </h2>
              <p className="text-[14px] md:text-base text-slate-400 leading-relaxed">
                Google reviews, WhatsApp audiences, and digital marketing — live in a single dashboard your whole team can use.
              </p>
            </div>

            <div className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <span className="ml-3 text-[12px] md:text-[13px] text-slate-400">app.brandsync.ai/dashboard</span>
              </div>
              <div className="grid grid-cols-12">
                <div className="col-span-3 border-r border-white/10 p-4 hidden sm:flex flex-col gap-3">
                  {[Bot, Star, Palette, MessageSquare, BarChart3].map((Icon, i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center ${i === 1 ? "bg-[#00c2cc]/15" : "bg-white/5"}`}
                    >
                      <Icon size={18} className={i === 1 ? "text-[#00c2cc]" : "text-slate-400"} />
                    </div>
                  ))}
                </div>
                <div className="col-span-12 sm:col-span-9 p-5 md:p-8">
                  <div className="grid grid-cols-3 gap-3 md:gap-5 mb-6">
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-4 md:p-5">
                      <div className="text-[11px] md:text-[12px] text-slate-400 mb-1">Profile views</div>
                      <div className="text-xl md:text-2xl font-semibold text-white">12.4K</div>
                    </div>
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-4 md:p-5">
                      <div className="text-[11px] md:text-[12px] text-slate-400 mb-1">Reviews gained</div>
                      <div className="text-xl md:text-2xl font-semibold text-white">480</div>
                    </div>
                    <div className="rounded-2xl bg-white/5 border border-white/10 p-4 md:p-5">
                      <div className="text-[11px] md:text-[12px] text-slate-400 mb-1">WhatsApp leads</div>
                      <div className="text-xl md:text-2xl font-semibold text-[#00c2cc]">4.8K</div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5 md:p-6">
                    <div className="flex items-end gap-3 h-28 md:h-36">
                      {[35, 55, 40, 70, 50, 85, 65].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-[#00c2cc]/80 to-[#00c2cc]/20 rounded-t-lg md:rounded-t-xl"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS ================= */}
        <section id="customers" className="bg-white py-16 md:py-20 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-5 md:px-12">
            <div className="max-w-2xl mb-10 md:mb-14 text-center md:text-left mx-auto md:mx-0">
              <span className="text-[13px] md:text-sm text-[#00c2cc]">Customer stories</span>
              <h2 className="text-2xl md:text-4xl font-semibold text-[#0a1930] tracking-tight mt-2 mb-4">
                Loved by local businesses everywhere.
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5 md:gap-6">
              {TESTIMONIALS.map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRICING ================= */}
        <section id="pricing" className="bg-slate-50 py-16 md:py-24 scroll-mt-24">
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
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527] py-16 md:py-24 mx-4 md:mx-8 rounded-[32px] md:rounded-[40px] mb-8 md:mb-12">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#00c2cc]/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-4xl font-semibold text-white tracking-tight mb-3 md:mb-4">Ready to grow faster?</h2>
            <p className="text-[14px] md:text-base text-slate-300 mb-8 md:mb-10">Join 12,000+ businesses already using BrandSync to scale smarter.</p>
            <Link
              href="/auth"
              className="inline-flex h-12 md:h-14 px-8 rounded-2xl bg-[#00c2cc] hover:bg-[#00aeb8] transition-colors text-[14px] md:text-base text-white items-center gap-2 group shadow-lg shadow-[#00c2cc]/20"
            >
              Start your free trial <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <p className="text-[12px] md:text-[13px] text-slate-400 mt-5">No credit card required · 14-day free trial</p>
          </div>
        </section>
      </main>

    </div>
  );
}