

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star, Contact, Palette, Bot, MessageCircle, BarChart3,
  CheckCircle2, XCircle, ArrowRight, Smartphone, QrCode, Sparkles ,
  Globe, Zap, PlayCircle, ShieldCheck , ChevronDown , Search , Layers3 , UserPlus , Target 
} from "lucide-react";


export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="bg-[#FAFAFA] text-slate-800 selection:bg-[#3956BC]
     selection:text-white antialiased font-['Poppins',sans-serif]">


    <section className="relative overflow-hidden bg-[#fafafa]">
      
      {/* Flat Minimalist Grid Background - No Blurs Or Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-14 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
        
        {/* ================= LEFT COLUMN: CONDENSED FLAT TYPOGRAPHY ================= */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.5, ease: "easeOut" }} 
          className="flex-1 space-y-6 text-left max-w-2xl lg:max-w-none mx-auto lg:mx-0"
        >
           {/* Dynamic Badge - Flat Border Style */}
           <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-transparent border-2 border-slate-200 text-[#0a1930] text-xs font-semibold rounded-full">
             <Zap size={14} className="text-[#00c2cc] animate-pulse" fill="currentColor" /> 
             Grow Your Business With AI
           </div>

           {/* Main Headline - Perfectly Spaced, No BR Tags */}
           <h1 className="text-4xl sm:text-5xl  font-bold text-[#0a1930] leading-[1.05] tracking-tight max-w-xl">
             One Platform To Get More Customers, Build Trust And <span className="text-[#00c2cc]">Grow Faster.</span>
           </h1>

           {/* Subheadline - Capitalized & Semi-Bold */}
           <p className="text-slate-500 text-base md:text-lg font-base max-w-lg leading-relaxed">
             BrandSync Is An AI-Powered Growth Platform That Helps Local Businesses Collect Google Reviews, Create Marketing Content, Build A Digital Presence, And Connect On WhatsApp.
           </p>

           {/* Feature Pills - Flat Design */}
           <div className="flex flex-wrap items-center gap-2 pt-2 pb-2">
             <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                <span>⭐</span> Google Reviews
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                <span>💼</span> Digital Card
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                <span>🎨</span> Brand Studio
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                <span>🤖</span> AI Manager
             </div>
           </div>

           {/* CTA Block - Zero Shadows, Pure Flat Colors */}
           <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link href="/auth" className="w-full sm:w-auto h-12 px-8 bg-[#0a1930] text-white font-semibold text-sm rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center group">
                 Start Free Trial <ArrowRight size={16} className="ml-2 opacity-70 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="w-full sm:w-auto h-12 px-8 bg-white text-slate-700 border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 flex items-center justify-center font-semibold text-sm transition-colors rounded-xl">
                 <PlayCircle size={18} className="mr-2 text-[#00c2cc]" /> Watch Demo
              </button>
           </div>
           
           {/* Pricing Note */}
           <p className="text-xs md:text-sm font-semibold text-slate-400">
             Only ₹399/Month • Cancel Anytime
           </p>

        </motion.div>

        {/* ================= RIGHT COLUMN: EXPANDED MOCKUPS WITH FLOATING CARDS ================= */}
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
      </div>
    </section>
    <section className="relative py-10 md:py-12 bg-[#fafafa] overflow-hidden border-t-2 border-slate-200">
      
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center px-4 sm:px-6 relative z-10">

        {/* ================= LEFT COLUMN: THE PROBLEM ================= */}
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="flex flex-col text-left"
        >
          {/* Sleek Flat Problem Badge */}
          <motion.div variants={fadeUpItem} className="self-start mb-2">
             <div className="bg-white border-2 border-slate-200 rounded-2xl text-xs font-semibold text-slate-600 flex items-center gap-1.5 px-3 py-1.5">
               <XCircle size={14} className="text-red-500" />
               The Old Way
             </div>
          </motion.div>

          {/* Main Headline - Capitalized, No BR Tags */}
          <motion.h2 variants={fadeUpItem} className="text-3xl md:text-4xl  font-bold text-[#0a1930] 
          leading-tight tracking-tight mb-2 max-w-lg">
            Running A Business Is Hard. Marketing Shouldn't Be.
          </motion.h2>

          {/* Subtext - Semi-Bold, Capitalized */}
          <motion.p variants={fadeUpItem} className="text-slate-500 text-base md:text-lg font-base
           max-w-lg leading-relaxed mb-8">
            Business Owners Waste Hours Every Week Trying To Keep Up With Digital Demands, Jumping Between Expensive, Fragmented Tools.
          </motion.p>

          {/* Flat Problem List Items */}
          <motion.div variants={fadeUpItem} className="flex flex-col gap-4">
             <ProblemItem text="Asking Customers For Reviews Manually" />
             <ProblemItem text="Designing Social Media Posts From Scratch" />
             <ProblemItem text="Replying To Scattered WhatsApp Messages" />
             <ProblemItem text="Planning Marketing Campaigns Blindly" />
          </motion.div>
        </motion.div>

        {/* ================= RIGHT COLUMN: THE SOLUTION (FLAT SAAS CARD) ================= */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true, margin: "-100px" }} 
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full"
        >
          
          {/* Main Solution Container - Pure Flat Design */}
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-10 md:p-14 flex flex-col items-center 
          justify-center text-center relative overflow-hidden">

             {/* Flat Glowing Icon Container (Using Emerald For AI/Success) */}
             <div className="bg-emerald-50 border-2 border-emerald-100 rounded-2xl p-6 flex items-center justify-center mb-8 relative">
                <Bot size={44} className="text-emerald-500" />
                
                {/* Flat Pulse Indicator */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-white border-2 border-slate-200 rounded-lg flex items-center justify-center">
                   <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </div>
             </div>

             {/* Solution Headline */}
             <h3 className="text-3xl md:text-4xl 
              font-semibold text-[#0a1930] leading-tight tracking-tight mb-5 max-w-lg mx-auto">
               BrandSync Automates All Of It <span className="text-[#00c2cc]">With AI.</span>
             </h3>

             {/* Solution Subtext */}
             <p className="text-base md:text-md font-base text-slate-500 max-w-lg mx-auto">
               Your Digital Marketing On Autopilot. One Unified Dashboard, Zero Stress.
             </p>

          </div>
        </motion.div>

      </div>
    </section>

{/* ================= 03. OUTCOME-DRIVEN FEATURES (Running Carousel) ================= */}
      <section className="relative py-10 px-4 lg:py-12 bg-[#fafafa] overflow-hidden border-y border-slate-100">
        
        {/* subtle background mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10 px-1 md:px-6">
          
          {/* section header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16 flex flex-col items-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1930] tracking-tight mb-4 max-w-2xl">
              everything you need to grow
            </h2>
            <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl">
              built for business owners who want results, not complexity. watch how brandsync works for you.
            </p>
          </motion.div>

          {/* auto-running carousel container */}
          <FeatureCarousel />

        </div>
      </section>

    {/* ================= 05. WHO IS IT FOR (Modern Pill Grid) ================= */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden border-b border-slate-100">
        
        {/* ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[300px] bg-gradient-to-r from-[#00c2cc]/5 via-blue-500/5 to-[#00c2cc]/5 blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16 flex flex-col items-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1930] tracking-tight mb-4 max-w-2xl">
              perfect for every local business
            </h2>
            <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl">
              designed specifically for brick-and-mortar stores, clinics, and service providers.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.05 } }
            }}
            className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto"
          >
             <IndustryPill icon="🍽️" name="restaurants" />
             <IndustryPill icon="☕" name="cafes" />
             <IndustryPill icon="💇" name="salons" />
             <IndustryPill icon="🏥" name="clinics" />
             <IndustryPill icon="💊" name="medical stores" />
             <IndustryPill icon="🏋️" name="gyms" />
             <IndustryPill icon="🏨" name="hotels" />
             <IndustryPill icon="🏡" name="real estate" />
             <IndustryPill icon="🛒" name="retail shops" />
             <IndustryPill icon="📱" name="mobile shops" />
             <IndustryPill icon="🚗" name="garages" />
             <IndustryPill icon="🎓" name="coaching classes" />
          </motion.div>

        </div>
      </section>

{/* ================= 06. COMPARISON TABLE (Modern SaaS Grid) ================= */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden border-t border-slate-100">
        
        {/* ambient glow behind the table to highlight the brandsync column */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#00c2cc]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16 flex flex-col items-center"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1930] tracking-tight mb-4">
              why choose brandsync?
            </h2>
            <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl">
              unlike scattered tools, brandsync combines everything into one unified platform.
            </p>
          </motion.div>

          {/* modern comparison container */}
          <div className="relative max-w-4xl mx-auto">
            
            {/* brandsync column highlight background (desktop) */}
            <div className="absolute top-0 right-0 bottom-0 w-1/3 bg-gradient-to-b from-[#00c2cc]/10 via-[#00c2cc]/5 to-transparent rounded-2xl md:rounded-3xl border border-[#00c2cc]/20 shadow-[0_0_40px_rgba(0,194,204,0.15)] -z-10 hidden md:block" />

            {/* glassmorphic table wrapper */}
            <div className="bg-white/60 backdrop-blur-2xl border border-slate-200/80 rounded-2xl md:rounded-3xl shadow-2xl shadow-slate-200/40 overflow-hidden ring-1 ring-slate-900/5">
              
              {/* table header */}
              <div className="grid grid-cols-3 items-end border-b border-slate-100 bg-slate-50/50 p-4 md:p-6">
                <div className="text-sm md:text-base font-bold text-slate-500">feature</div>
                <div className="text-center text-sm md:text-base font-bold text-slate-400">other tools</div>
                <div className="text-center flex flex-col items-center justify-center">
                   <div className="inline-flex mb-2 px-2.5 py-0.5 bg-[#00c2cc]/10 text-[#00c2cc] text-[10px] font-bold rounded-full tracking-wide">
                     best value
                   </div>
                   <div className="text-base md:text-xl font-bold text-[#0a1930] tracking-tight">brandsync</div>
                </div>
              </div>

              {/* table body - staggered rows */}
              <motion.div 
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1, transition: { staggerChildren: 0.05 } }
                }}
                className="flex flex-col"
              >
                <ComparisonRow feature="google reviews management" />
                <ComparisonRow feature="digital business card" />
                <ComparisonRow feature="ai marketing studio" />
                <ComparisonRow feature="whatsapp customer hub" />
                <ComparisonRow feature="ai manager assistant" />
                <ComparisonRow feature="unified single dashboard" isLast />
              </motion.div>

              {/* pricing row (highlighted footer) */}
              <div className="grid grid-cols-3 items-center bg-slate-50 p-5 md:p-8 border-t border-slate-200">
                <div className="text-sm md:text-lg font-bold text-[#0a1930]">pricing structure</div>
                <div className="text-center text-xs md:text-sm font-medium text-slate-500 px-2 leading-tight">
                  expensive & fragmented
                </div>
                <div className="text-center flex justify-center">
                  <div className="inline-flex items-center justify-center px-4 py-2 bg-[#0a1930] text-white text-sm md:text-lg font-bold rounded-xl shadow-lg shadow-slate-900/10 hover:scale-105 transition-transform cursor-default">
                    ₹399 / mo
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

{/* ================= 07. PRICING (Modern SaaS Two-Tier) ================= */}
      <section id="pricing" className="relative py-24 lg:py-32 bg-[#fafafa] px-4 md:px-6 border-y border-slate-100 overflow-hidden">
        
        {/* ambient background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-[#00c2cc]/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00c2cc]/10 text-[#00c2cc] border border-[#00c2cc]/20 text-xs font-semibold rounded-full shadow-sm mb-5">
               clear & simple
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1930] tracking-tight mb-4 max-w-lg">
              one platform. one price.
            </h2>
            <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl">
              automate your entire digital marketing for less than the cost of a single restaurant meal. no hidden fees.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             
             {/* monthly plan (light card) */}
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.5, delay: 0.1 }}
               className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 md:p-10 border border-slate-200 shadow-xl shadow-slate-200/50 relative flex flex-col"
             >
                <div className="text-lg font-bold text-[#0a1930] mb-1">monthly plan</div>
                <p className="text-sm text-slate-500 font-medium mb-6">perfect for getting started.</p>
                
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl md:text-5xl font-bold text-[#0a1930] tracking-tight">₹399</span>
                  <span className="text-sm font-medium text-slate-500">/ month</span>
                </div>

                <div className="w-full h-px bg-slate-100 mb-8" />

                <ul className="space-y-4 mb-10 flex-grow">
                  <PricingCheckItem text="ai-powered google reviews" />
                  <PricingCheckItem text="digital business card & nfc" />
                  <PricingCheckItem text="ai brand studio (posts & offers)" />
                  <PricingCheckItem text="whatsapp customer hub" />
                  <PricingCheckItem text="marketing analytics dashboard" />
                  <PricingCheckItem text="free updates & secure cloud" />
                </ul>

                <Link href="/auth" className="w-full py-4 bg-white text-slate-700 text-sm font-bold rounded-xl flex items-center justify-center hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm active:scale-[0.98]">
                  start monthly trial
                </Link>
             </motion.div>

             {/* yearly plan (dark premium card) */}
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="bg-[#0a1930] rounded-[32px] p-8 md:p-10 border border-[#0a1930] shadow-2xl shadow-[#0a1930]/20 relative flex flex-col transform md:-translate-y-4 ring-1 ring-slate-900/5"
             >
                {/* floating popular badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#00c2cc] to-blue-500 text-white text-[11px] font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                  most popular • 2 months free
                </div>

                <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none rounded-[32px]" />

                <div className="relative z-10">
                   <div className="text-lg font-bold text-white mb-1">yearly plan</div>
                   <p className="text-sm text-slate-400 font-medium mb-6">commit to growth and save.</p>
                   
                   <div className="flex items-baseline gap-1 mb-8">
                     <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">₹3,999</span>
                     <span className="text-sm font-medium text-slate-400">/ year</span>
                   </div>

                   <div className="w-full h-px bg-white/10 mb-8" />

                   <ul className="space-y-4 mb-10 flex-grow">
                     <PricingCheckItem text="everything in monthly" dark />
                     <PricingCheckItem text="save ₹789 annually" dark highlight />
                     <PricingCheckItem text="priority whatsapp support" dark />
                     <PricingCheckItem text="early access to new ai tools" dark />
                   </ul>

                   <Link href="/auth" className="w-full py-4 bg-[#00c2cc] text-white text-sm font-bold rounded-xl flex items-center justify-center hover:bg-[#00a8b3] transition-colors shadow-lg shadow-[#00c2cc]/20 active:scale-[0.98]">
                     get 14 days free
                   </Link>
                </div>
             </motion.div>

          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-12"
          >
            <p className="text-sm font-medium text-slate-400">
              100% risk-free. no credit card required for trial. cancel anytime.
            </p>
          </motion.div>

        </div>
      </section>

    {/* ================= 08. FAQ & ABOUT (Modern Interactive) ================= */}
      <section className="relative py-24 lg:py-32 bg-white px-4 md:px-6 overflow-hidden border-t border-slate-100">
        
        {/* ambient background blur */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-50/50 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 relative z-10">
           
           {/* left column: about us */}
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="lg:col-span-5 flex flex-col"
           >
              <div className="inline-flex items-center self-start gap-2 px-3 py-1.5 bg-[#00c2cc]/10 text-[#00c2cc] border border-[#00c2cc]/20 text-xs font-semibold rounded-full shadow-sm mb-6">
                <ShieldCheck size={14} /> 
                about brandsync
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a1930] tracking-tight mb-5 max-w-sm">
                built for modern local businesses.
              </h2>
              
              <p className="text-slate-500 text-base font-medium leading-relaxed mb-8 max-w-md">
                brandsync is an innovative ai platform developed by <strong className="text-[#0a1930] font-bold relative inline-block">oktacon softwares<span className="absolute bottom-0 left-0 w-full h-1 bg-[#00c2cc]/20 -z-10 rounded-full"></span></strong>. we help local shops, clinics, restaurants, and service providers centralize their customer engagement, reputation management, and digital marketing into one effortless application.
              </p>

              {/* trust indicators */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                    <div className="text-2xl font-bold text-[#0a1930] mb-1">24/7</div>
                    <div className="text-xs font-semibold text-slate-500">ai automation</div>
                 </div>
                 <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                    <div className="text-2xl font-bold text-[#0a1930] mb-1">100%</div>
                    <div className="text-xs font-semibold text-slate-500">secure data cloud</div>
                 </div>
              </div>
           </motion.div>

           {/* right column: interactive faq accordion */}
           <motion.div 
             initial="hidden"
             whileInView="show"
             viewport={{ once: true, margin: "-50px" }}
             variants={{
               hidden: { opacity: 0 },
               show: { opacity: 1, transition: { staggerChildren: 0.1 } }
             }}
             className="lg:col-span-7 flex flex-col"
           >
              <h2 className="text-2xl md:text-3xl font-bold text-[#0a1930] tracking-tight mb-8">
                frequently asked questions
              </h2>
              
              <div className="space-y-3">
                <FAQNode 
                  q="what is brandsync?" 
                  a="brandsync is an ai-powered business growth platform designed to help businesses improve their online presence, collect google reviews, create marketing content, and connect with customers effortlessly." 
                />
                <FAQNode 
                  q="is there any setup fee?" 
                  a="no. there are no setup fees or hidden charges. you only pay the flat monthly subscription of ₹399." 
                />
                <FAQNode 
                  q="do i need technical knowledge?" 
                  a="not at all. brandsync is built specifically for business owners. the interface is clean, intuitive, and extremely easy to navigate." 
                />
                <FAQNode 
                  q="can i use it on mobile?" 
                  a="yes. the platform is fully cloud-based and responsive, working seamlessly across desktop, tablet, and mobile devices." 
                />
                <FAQNode 
                  q="is my data secure?" 
                  a="absolutely. we use industry-standard encryption and secure cloud infrastructure to protect all your business and customer data." 
                />
              </div>
           </motion.div>

        </div>
      </section>

    </main>
  );
}

// sleek pricing check item component
function PricingCheckItem({ text, dark = false, highlight = false }) {
  return (
    <li className="flex items-center gap-3">
      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${dark ? 'bg-[#00c2cc]/20 border border-[#00c2cc]/30' : 'bg-[#00c2cc]/10 border border-[#00c2cc]/20'}`}>
         <CheckCircle2 size={13} className="text-[#00c2cc]" strokeWidth={2.5} />
      </div>
      <span className={`text-sm font-medium ${dark ? (highlight ? 'text-white font-bold' : 'text-slate-300') : 'text-slate-600'}`}>
        {text}
      </span>
    </li>
  );
}

// modern comparison row component
function ComparisonRow({ feature, isLast = false }) {
  
  const rowVariant = {
    hidden: { opacity: 0, x: -15 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.div variants={rowVariant} className={`grid grid-cols-3 items-center p-4 md:p-6 hover:bg-slate-50/80 transition-colors ${!isLast ? 'border-b border-slate-100' : ''}`}>
      <div className="text-xs sm:text-sm md:text-base font-medium text-slate-600 pr-2">
        {feature}
      </div>
      <div className="flex justify-center text-slate-300">
        <XCircle size={20} strokeWidth={2.5} className="opacity-60" />
      </div>
      <div className="flex justify-center text-[#00c2cc]">
        <CheckCircle2 size={24} strokeWidth={2.5} className="drop-shadow-sm" />
      </div>
    </motion.div>
  );
}
function ProblemItem({ text }) {
  return (
   <div className="flex items-center gap-2">
       <div className="bg-slate-50 border-2 border-slate-100 rounded-lg flex items-center justify-center p-1.5 shrink-0">
          <XCircle size={12} className="text-red-400" strokeWidth={2.5} />
       </div>
       <span className="text-sm md:text-base font-base text-slate-700">{text}</span>
    </div>
  );
}


// updated premium industry pill component
function IndustryPill({ icon, name }) {
  
  const pillVariant = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={pillVariant}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex items-center gap-2.5 px-4 py-2.5 md:px-5 md:py-3 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl text-sm md:text-base font-semibold text-slate-600 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-[#00c2cc]/10 hover:border-[#00c2cc]/30 transition-all cursor-default group"
    >
       <span className="text-lg md:text-xl group-hover:scale-110 transition-transform origin-center">
         {icon}
       </span> 
       <span className="group-hover:text-[#0a1930] transition-colors">
         {name}
       </span>
    </motion.div>
  );
}


// interactive faq accordion component
function FAQNode({ q, a }) {
  const [isOpen, setIsOpen] = useState(false);

  const nodeVariant = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.div variants={nodeVariant} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
       <button 
         onClick={() => setIsOpen(!isOpen)}
         className="w-full flex items-center justify-between p-5 text-left focus:outline-none group"
       >
          <span className="text-sm md:text-base font-bold text-[#0a1930] group-hover:text-[#00c2cc] transition-colors pr-4">
            {q}
          </span>
          <div className={`w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#00c2cc]/10 border-[#00c2cc]/20' : ''}`}>
             <ChevronDown size={16} className={isOpen ? 'text-[#00c2cc]' : 'text-slate-400'} />
          </div>
       </button>
       
       <motion.div 
         initial={false}
         animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
         transition={{ duration: 0.3, ease: "easeInOut" }}
         className="overflow-hidden"
       >
          <div className="p-5 pt-0 text-sm font-medium text-slate-500 leading-relaxed border-t border-slate-50 mt-1">
             {a}
          </div>
       </motion.div>
    </motion.div>
  );
}

// reusable animated pill component
function FeaturePill({ icon, text, delay }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 + delay, type: "spring", stiffness: 100 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-600 shadow-sm cursor-default"
    >
      <span>{icon}</span> {text}
    </motion.div>
  );
}

const fadeUpItem = {
  hidden: { opacity: 0, y: 15, filter: "blur(4px)" },
  show: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } 
  }
};
// feature data array
const featuresData = [
  {
    icon: <Star size={24} strokeWidth={2.5} />,
    title: "ai-powered google reviews",
    subtitle: "build trust & improve your online reputation effortlessly.",
    features: ["qr review system", "nfc review cards", "ai review writer", "ai review replies", "review analytics"]
  },
  {
    icon: <Contact size={24} strokeWidth={2.5} />,
    title: "digital business card",
    subtitle: "get your entire business online in a matter of minutes.",
    features: ["ai mini website", "products & services", "image gallery", "click to call", "whatsapp chat"]
  },
  {
    icon: <Palette size={24} strokeWidth={2.5} />,
    title: "ai brand studio",
    subtitle: "design professional marketing content instantly with ai.",
    features: ["festival posts & stories", "promotional banners", "offer posters", "caption generator", "hashtag generator"]
  },
  {
    icon: <Bot size={24} strokeWidth={2.5} />,
    title: "ai marketing manager",
    subtitle: "your personal 24x7 marketing expert that never sleeps.",
    features: ["daily posting guide", "festival alerts", "offer suggestions", "competitor insights", "growth recommendations"]
  },
  {
    icon: <MessageCircle size={24} strokeWidth={2.5} />,
    title: "whatsapp customer hub",
    subtitle: "connect with customers right where they already chat.",
    features: ["click-to-whatsapp", "ai reply suggestions", "review follow-ups", "broadcast templates", "appointment reminders"]
  },
  {
    icon: <BarChart3 size={24} strokeWidth={2.5} />,
    title: "ai business dashboard",
    subtitle: "know exactly what's happening with your growth metrics.",
    features: ["google reviews tracking", "customer growth metrics", "marketing performance", "profile views", "ai recommendations"]
  }
];

function FeatureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // auto-run the carousel every 3.5 seconds, pause on hover
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuresData.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <div 
      className="relative w-full h-[520px] sm:h-[480px] flex items-center justify-center perspective-1000 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {featuresData.map((feature, index) => {
        // calculate distance from active index to create infinite loop effect
        let diff = index - activeIndex;
        if (diff > featuresData.length / 2) diff -= featuresData.length;
        if (diff < -featuresData.length / 2) diff += featuresData.length;

        const isActive = diff === 0;
        
        // dynamic styles based on position
        const scale = isActive ? 1 : 0.85;
        const opacity = Math.abs(diff) <= 2 ? (isActive ? 1 : 0.4) : 0;
        const zIndex = 20 - Math.abs(diff);
        
        // handles responsive horizontal spread
        const xPos = `calc(${diff * 110}%)`;

        return (
          <motion.div
            key={index}
            animate={{ x: xPos, scale, opacity, zIndex }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-4 w-[90vw] sm:w-[380px] h-[440px] cursor-pointer"
            onClick={() => setActiveIndex(index)}
          >
            {/* premium running card */}
            <div className={`w-full h-full p-8 rounded-[32px] border flex flex-col transition-all duration-500 ${isActive ? 'bg-white border-slate-200 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-900/5' : 'bg-white/40 border-slate-200/50 backdrop-blur-sm'}`}>
              
               {/* dynamic glowing icon */}
               <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 shadow-sm ${isActive ? 'bg-[#00c2cc] text-white shadow-[#00c2cc]/20 scale-110' : 'bg-slate-100 text-slate-400 border border-slate-200/60'}`}>
                  {feature.icon}
               </div>
               
               <h3 className={`text-xl font-bold mb-2 tracking-tight transition-colors ${isActive ? 'text-[#0a1930]' : 'text-slate-500'}`}>
                 {feature.title}
               </h3>
               
               <p className="text-sm text-slate-500 font-medium mb-8 flex-grow">
                 {feature.subtitle}
               </p>
               
               {/* elegant features list */}
               <div className="flex flex-col gap-3 mb-2">
                  {feature.features.map((f, i) => (
                     <div key={i} className="flex items-start gap-3">
                        <div className="mt-0.5">
                           <CheckCircle2 size={16} className={`${isActive ? 'text-[#00c2cc]' : 'text-slate-300'}`} />
                        </div>
                        <span className={`text-sm font-medium ${isActive ? 'text-slate-600' : 'text-slate-400'}`}>
                          {f}
                        </span>
                     </div>
                  ))}
               </div>
            </div>
          </motion.div>
        );
      })}

      {/* running progress indicators */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2">
         {featuresData.map((_, idx) => (
            <div 
              key={idx} 
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${activeIndex === idx ? 'w-8 bg-[#00c2cc]' : 'w-2 bg-slate-200 hover:bg-slate-300'}`} 
            />
         ))}
      </div>
    </div>
  );
}