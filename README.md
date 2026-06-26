This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.







\\ home section 
<section className="relative pt-8 pb-10 bg-white border-b border-slate-200 overflow-hidden px-4 font-['Poppins',sans-serif]">
  {/* Architectural  GridBackground */}
  <div className="absolute inset-0 opacity-[0.12] pointer-events-none" 
       style={{ backgroundImage: `radial-gradient(#3956BC 0.5px, transparent 0.5px)`, backgroundSize: '18px 18px' }} />
  
  <div className="max-w-7xl mx-auto relative z-10">
    {/* Top Status Header - Technical Detail */}
    <div className="flex flex-wrap items-center justify-between mb-8 pb-4 border-b border-slate-100 gap-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[12px] font-semibold text-slate-500">System: Operational</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold text-slate-500">Latency: 0.04ms</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold text-slate-500">Nodes: 2,400+ Active</span>
        </div>
      </div>
      <div className="text-[12px] font-semibold text-[#3956BC]">
        Last_Sync: {new Date().toLocaleTimeString()}
      </div>
    </div>

    <div className="grid lg:grid-cols-12 gap-12 items-start">
      
      {/* LEFT COLUMN: ARCHITECTURAL COMMANDS */}
     <motion.div 
  className="lg:col-span-7 space-y-8"
  initial={{ opacity: 0, y: 10 }} 
  animate={{ opacity: 1, y: 0 }} 
  transition={{ duration: 0.5 }}
>
  <div className="space-y-4">
    <div className="inline-flex items-center gap-2 px-2 py-1 bg-slate-900 text-white text-[11px] font-base  rounded-md">
      <Cpu size={12} className="text-[#3956BC]" /> Autonomous Brand Engine v2.6
    </div>

    <h1 className="text-4xl md:text-5xl font-semibold text-slate-900">
      Automate Your <br/> 
      <span className="text-[#3956BC]">Reputation Empire.</span>
    </h1>

    <p className="text-slate-500 text-[12px] md:text-[14px] max-w-xl font-base ">
      BrandSync deploys an autonomous AI layer over your physical business. 
      From instant NFC triggers to NLP-driven review responses, we automate 
      the entire social proof lifecycle so you can dominate local search 
      on total autopilot.
    </p>
  </div>

  {/* Technical Capabilities Matrix: AI & Automation Focus */}
  <div className="grid grid-cols-2 gap-x-8 gap-y-6 max-w-lg">
    <div className="flex items-start gap-3">
      <Zap size={16} className="text-[#3956BC] mt-0.5" fill="currentColor" />
      <div>
        <div className="text-[14px] font-semibold text-slate-800 ">AI Intercept</div>
        <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Autonomous routing of sub-par feedback</div>
      </div>
    </div>
    <div className="flex items-start gap-3">
      <RefreshCcw size={16} className="text-[#3956BC] mt-0.5" />
      <div>
        <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Auto-Sync Sync</div>
        <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Zero-latency Google Profile broadcast</div>
      </div>
    </div>
    <div className="flex items-start gap-3">
      <MessageSquare size={16} className="text-[#3956BC] mt-0.5" />
      <div>
        <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">NLP Auto-Replies</div>
        <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">AI-written SEO responses to every review</div>
      </div>
    </div>
    <div className="flex items-start gap-3">
      <TrendingUp size={16} className="text-[#3956BC] mt-0.5" />
      <div>
        <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Velocity Bot</div>
        <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Maintains 5-star frequency via AI nudges</div>
      </div>
    </div>
  </div>

  {/* Primary CTA & Rating Sync */}
  <div className="flex flex-wrap items-center gap-8 pt-4">
    <Link href="/auth" className="h-12 px-8 bg-[#3956BC] text-white flex items-center justify-center font-semibold text-[13px]  hover:bg-slate-900 transition-all rounded-md group shadow-xl shadow-blue-500/20">
       Activate AI Sync <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
    </Link>

    <div className="flex items-center gap-4 border-l border-slate-100 pl-8">
      <div className="flex -space-x-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[12px] shadow-sm">
            🤖
          </div>
        ))}
      </div>
      <div>
        <div className="text-[15px] font-semibold leading-none text-slate-900 tracking-tighter">99.9%</div>
        <div className="text-[10px] font-base text-slate-400 uppercase tracking-widest">Automation Accuracy</div>
      </div>
    </div>
  </div>
</motion.div>

      {/* RIGHT COLUMN: HARDWARE & SYSTEM FEED */}
      <motion.div 
        className="lg:col-span-5 space-y-4"
        variants={staggerContainer} initial="initial" animate="whileInView"
      >
        <div className="grid grid-cols-2 gap-2">
          <BentoMini icon={<ShieldAlert size={16}/>} title="The Shield" sub="Security Layer" />
          <BentoMini icon={<SmartphoneNfc size={16}/>} title="NFC Nodes" sub="Hardware Logic" />
          <BentoMini icon={<MessageSquare size={16}/>} title="AI Nudges" sub="NLP Requests" />
          <BentoMini icon={<Activity size={16}/>} title="Rank Pack" sub="Search Velocity" />
        </div>

        {/* Live System Log Preview */}
        <div className="bg-[#0f172a] rounded-md p-6 font-mono text-[10px] border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4 text-slate-500 border-b border-slate-800 pb-3 ">
            <span className="flex items-center gap-2">
              <Terminal size={14} className="text-[#2BD4E4]" /> active_log.sh
            </span>
            <span className="text-emerald-500 animate-pulse  ">● Real-time</span>
          </div>
          <div className="space-y-1.5 text-slate-400">
            <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:04] <span className="text-[#3956BC]">INIT</span> node_link_active</p>
            <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:06] <span className="text-emerald-500">SCAN</span> user_auth_success</p>
            <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:12] <span className="text-[#2BD4E4]">AI_PROCESS</span> review_packet_ready</p>
            <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:15] <span className="text-[#3956BC]">SYNC</span> maps_api_success</p>
            <p className="text-slate-600 animate-pulse">_</p>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Radio size={80} className="text-white" />
          </div>
        </div>

        {/* Technical Trust Strip */}
        <div className="bg-slate-50 p-4 rounded-md border border-slate-100 flex items-center justify-between">
           <div className="text-[12px] font-semibold  text-slate-400 ">Compliance Verified</div>
           <div className="flex gap-4 grayscale opacity-60">
              <span className="text-[10px] font-base  ">Google Cloud</span>
              <span className="text-[10px] font-base  ">NLP Engine</span>
           </div>
        </div>
      </motion.div>
      
    </div>
  </div>
</section>


pricing control

{/* <section id="pricing" className="py-16 bg-[#F8FAFC] border-y border-slate-200 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="text-[28px] font-bold   mb-3">Pricing & Plans</h2>
            <p className="text-[14px] font-semibold text-slate-400  leading-none">Scalable Infrastructure for Market Dominance</p>
          </motion.div>
          <motion.div className="grid md:grid-cols-3 gap-6" variants={staggerContainer} initial="initial" whileInView="whileInView">
            <PricingCard 
              tier="Basic " price="399" 
              features={[
                "AI WhatsApp Request", "NFC Smart Card", "PVC QR Stand", 
                "Reputation Shield", "Monthly ROI PDF", "Safe-Send Mode",
                "Hardware Logistics", "Cloud Dashboard"
              ]} 
            />
            <PricingCard 
              tier="Pro " price="799" highlight
              features={[
                "Everything in Booster+", "AI Customer Database", "AI Revisit Triggers", 
                "Festival Greetings", "Sentiment Insights", "AI Review Replies",
                "Advanced SEO Tracking", "Staff Leaderboard"
              ]} 
            />
            <PricingCard 
              tier="Business " price="999" 
              features={[
                "Everything in AI Growth+", "2 Hub Outlets", "Full AI Autopilot", 
                "VIP Segmentation", "Priority Push Logic", "Voice-Note Support",
                "Compliance Shield", "Advanced API Access"
              ]} 
            />
          </motion.div>
        </div>
      </section> */}