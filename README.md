
A 10-keyword SEO manager with generated local suggestions and database persistence.
A support-ticket modal that creates trackable tickets.
Active promotional and announcement banners.
A notification center backed by new review activity with mark-all-read.
An automatically generated daily social post with copy action.
A configurable BrandSync tutorial-video modal.
A profile-completion assistant for missing Instagram, Facebook, and website links.

seed-plan.js 

INSERT INTO plans (id, plan_name, monthly_price, quarterly_price, half_yearly_price, yearly_price, is_active, updated_at)
VALUES (1, 'smart', 199, 567, 1075, 2030, true, '2026-08-10 16:29:35.283')
ON CONFLICT (id) DO UPDATE SET
  plan_name = EXCLUDED.plan_name,
  monthly_price = EXCLUDED.monthly_price,
  quarterly_price = EXCLUDED.quarterly_price,
  half_yearly_price = EXCLUDED.half_yearly_price,
  yearly_price = EXCLUDED.yearly_price,
  is_active = EXCLUDED.is_active,
  updated_at = EXCLUDED.updated_at;


        {/* ================= HERO CONTENT ================= */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 sm:gap-14 px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 pt-24 sm:pt-28 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:pt-32">
          
          {/* ---------- left: pitch ---------- */}
          <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#50A2FF]/30 bg-[#50A2FF]/10 px-2.5 sm:px-3 py-1 font-mono text-[9px] sm:text-[10px] md:text-[11px] font-semibold tracking-wide text-[#50A2FF]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#50A2FF] opacity-75"></span>
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#50A2FF]"></span>
                </span>
                <Scramble text="AUTONOMOUS GROWTH AGENT · LIVE" />
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 sm:mt-7 font-display text-4xl sm:text-5xl md:text-6xl xl:text-[74px] font-bold leading-[1.08] sm:leading-[1.04] tracking-tight text-[#f1f5f9]"
            >
              An AI that
              <br />
              <span className="font-serif font-normal italic text-[#50A2FF]">minds the shop.</span>
              <svg
                aria-hidden
                className="mt-2 block h-2.5 w-40 sm:w-48 md:w-64 mx-auto lg:mx-0"
                viewBox="0 0 240 12"
                fill="none"
              >
                <path
                  d="M4 8.5C56 3.5 150 2.5 236 5.5"
                  stroke="#facc15"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 sm:mt-6 max-w-[520px] text-[14px] sm:text-[15px] md:text-[16.5px] leading-relaxed text-[#94a3b8] mx-auto lg:mx-0"
            >
              BrandSync plugs into Google, WhatsApp and Instagram — then its autonomous agent
              answers <span className="font-semibold text-[#f1f5f9]">every review in your voice</span>,
              chases <span className="font-semibold text-[#f1f5f9]">every lead while it&apos;s warm</span>,
              and ships fresh content daily. You approve. It executes.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto">
              <Link href="/auth" className="w-full sm:w-auto group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-[#50A2FF] px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] sm:text-[14.5px] font-semibold text-[#02152a] transition-all hover:bg-[#3b82f6]">
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>
                Start 14-day free trial
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link href="#product" className="w-full sm:w-auto group flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 sm:px-7 py-3.5 sm:py-4 text-[13.5px] sm:text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10">
                <Play className="h-4 w-4 text-[#50A2FF] transition-transform duration-200 group-hover:scale-110 fill-current" />
                Watch the agent work
              </Link>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-5 font-mono text-[8.5px] sm:text-[9.5px] tracking-[0.15em] sm:tracking-[0.24em] text-[#94a3b8]/70"
            >
              NO CARD REQUIRED&ensp;·&ensp;LIVE IN 12 MINUTES&ensp;·&ensp;CANCEL ANYTIME
            </motion.p>

            <motion.div variants={item} className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 sm:gap-x-6 gap-y-3 sm:gap-y-4">
              <div className="flex -space-x-2 sm:-space-x-2.5">
                {[
                  { i: "RS", c: "bg-[#2563EB] text-[#f1f5f9]" },
                  { i: "MK", c: "bg-[#facc15] text-[#020617]" },
                  { i: "PD", c: "bg-[#50A2FF] text-[#020617]" },
                  { i: "AT", c: "bg-[#f87171] text-[#020617]" },
                  { i: "+", c: "bg-[#1e3a8a] text-[#94a3b8]" },
                ].map((a, idx) => (
                  <span
                    key={idx}
                    className={`flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 border-[#020617] font-display text-[9px] sm:text-[11px] font-bold ${a.c}`}
                  >
                    {a.i}
                  </span>
                ))}
              </div>
              <div className="text-left">
                <Stars n={5} className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#facc15]" />
                <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-[12.5px] font-medium text-[#94a3b8]">
                  <span className="font-semibold text-[#f1f5f9]">4.9/5</span> from 2,400+ businesses
                </p>
              </div>
            </motion.div>
          </motion.div>
 <PulseLine />
          {/* ---------- right: live console ---------- */}
          <div className="relative mt-8 sm:mt-12 lg:mt-0 w-full px-2 sm:px-0">
            <AgentConsole />

            {/* Floating badges (desktop only) */}
            <div className="pointer-events-none absolute -left-8 top-8 z-30 hidden lg:block">
              <div className="animate-floaty flex items-center gap-2 rounded-xl border border-white/10 bg-[#06152a]/95 px-3.5 py-2.5 shadow-[0_18px_44px_-12px_rgba(0,0,0,0.65)] backdrop-blur">
                <Star className="h-3.5 w-3.5 text-[#facc15] fill-current" />
                <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#f1f5f9]/90">
                  REPLY POSTED · GOOGLE
                </span>
              </div>
            </div>
            
            <div className="pointer-events-none absolute -right-5 bottom-16 z-30 hidden lg:block">
              <div className="animate-floaty-slow flex items-center gap-2 rounded-xl border border-white/10 bg-[#06152a]/95 px-3.5 py-2.5 shadow-[0_18px_44px_-12px_rgba(0,0,0,0.65)] backdrop-blur">
                <MessageCircle className="h-3.5 w-3.5 text-[#50A2FF]" />
                <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#f1f5f9]/90">
                  LEAD CAPTURED · 8S AGO
                </span>
              </div>
            </div>
          </div>

          {/* ---------- bottom: marquee ---------- */}
          <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-white/10 relative w-full col-span-1 lg:col-span-2 overflow-hidden">
            <div className="text-[10px] md:text-xs font-semibold text-slate-400 mb-4 text-center lg:text-left uppercase tracking-widest">
              Trusted by businesses across industries
            </div>
            <div className="flex w-full [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="flex items-center gap-4 shrink-0 whitespace-nowrap"
              >
                {[...industries, ...industries, ...industries].map((industry, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 px-4 py-2 border border-white/5 rounded-xl backdrop-blur-sm text-slate-200 shrink-0 shadow-sm"
                  >
                    <span className="text-base md:text-lg">{industry.emoji}</span>
                    <span className="font-medium text-xs md:text-sm tracking-wide">{industry.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
          
        </div>


        
        // VERCEL_TOKEN = vcp_311Q5P6iKCCcQRmPmIhvss3jBB9ZP0ng3gE7HdY2iEtLJ9Gbvl3qS8PD
// VERCEL_ORG_ID = team_Ix4GB7pXaJwreWgx8ypSCgc0
// VERCEL_PROJECT_ID = prj_MFxCsyp3eMFAOux8lOUnXwLCpTYF