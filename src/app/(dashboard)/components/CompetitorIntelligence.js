import { Trophy, Target, Search, Crosshair, Sparkles, MapPin, ArrowRight, AlertTriangle, ArrowUp, ArrowDown } from "lucide-react";

export function CompetitorIntelligence({ stats, business, marketData, keywordRanks, loading }) {
  const category = business?.category || "Business";
  const city = business?.city || "your city";
  
  // Real stats from your DB
  const myReviews = Number(stats?.totalReviews || 0);
  
  // Real market data passed from your backend API
  const competitorAvgReviews = Number(marketData?.top3AvgReviews || 0); 
  const gap = competitorAvgReviews > myReviews ? competitorAvgReviews - myReviews : 0;
  const isLeading = myReviews >= competitorAvgReviews && myReviews > 0;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 mt-6 animate-fade-in">
      
      {/* ───────────── LEFT: COMPETITOR BENCHMARK (Real Market Data) ───────────── */}
      <div className="xl:col-span-7 bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/70 shadow-sm flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
            <Trophy size={12} /> Local Market Share
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 text-[9px] font-bold flex items-center gap-1">
            <MapPin size={10} /> {city} Radius
          </span>
        </div>

        <div className="flex-1 space-y-6">
          {/* Dynamic Insight Banner */}
          <div className={`flex items-start gap-4 p-4 rounded-2xl border ${isLeading ? 'bg-emerald-50/50 border-emerald-100' : 'bg-amber-50/50 border-amber-100'}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isLeading ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
              {isLeading ? <Trophy size={18} /> : <Crosshair size={18} />}
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                {isLeading 
                  ? "You are the market leader in review volume!" 
                  : `You need ${gap} more reviews to claim the #1 spot.`}
              </h3>
              <p className="text-[11px] font-medium text-slate-500 mt-1 leading-relaxed">
                The top 3 ranking {category.toLowerCase()}s in {city} average <strong>{competitorAvgReviews} reviews</strong> with a {marketData?.top3AvgRating || "0.0"}★ rating. 
                {isLeading ? " Keep up the momentum to defend your rank." : ` At your current pace, you can close this gap soon.`}
              </p>
            </div>
          </div>

          {/* Real Benchmark Bars */}
          <div className="space-y-4">
            <BenchmarkBar 
              label="Total Review Volume" 
              you={myReviews} 
              market={competitorAvgReviews} 
              metric="reviews" 
            />
            <BenchmarkBar 
              label="Review Velocity (Last 30 Days)" 
              you={Number(stats?.reviews30d || 0)} 
              market={Number(marketData?.top3Velocity30d || 0)} 
              metric="new reviews" 
            />
            <BenchmarkBar 
              label="Reply Rate (Google Loves Engagement)" 
              you={Number(stats?.replyRate || 0)} 
              market={Number(marketData?.top3ReplyRate || 0)} 
              metric="%" 
              reverse // Higher is better
            />
          </div>
        </div>
      </div>

      {/* ───────────── RIGHT: KEYWORD RANK TRACKER (Real Database Rankings) ───────────── */}
      <div className="xl:col-span-5 bg-slate-950 rounded-3xl p-5 sm:p-7 text-white border border-slate-800 shadow-xl relative overflow-hidden flex flex-col">
        {/* Ambient Glow */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between mb-6">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
            <Search size={12} /> Keyword Rankings
          </div>
          <Sparkles size={14} className="text-emerald-500" />
        </div>

        <div className="relative z-10 flex-1 flex flex-col gap-3">
          <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-widest text-slate-500 px-2 pb-1">
            <span>Target Search Term</span>
            <span>Google Maps Rank</span>
          </div>

          {/* Map over REAL keyword ranking data */}
          {loading ? (
             <div className="animate-pulse space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-12 bg-white/5 rounded-2xl w-full"></div>)}
             </div>
          ) : keywordRanks && keywordRanks.length > 0 ? (
            keywordRanks.map((kw, i) => {
              const rank = Number(kw.rank);
              const rankColor = rank <= 3 ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" 
                              : rank <= 10 ? "bg-amber-500/20 text-amber-400 border-amber-500/30" 
                              : "bg-rose-500/20 text-rose-400 border-rose-500/30";

              return (
                <div key={i} className="flex items-center justify-between bg-white/5 border border-white/5 p-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <Target size={14} className="text-slate-400 shrink-0" />
                    <span className="text-[12px] font-bold text-slate-200 truncate">{kw.term}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {/* Rank change indicator (e.g. went up 2 spots) */}
                    {kw.change !== 0 && (
                      <span className={`flex items-center text-[9px] font-bold ${kw.change > 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {kw.change > 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                        {Math.abs(kw.change)}
                      </span>
                    )}
                    <div className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold w-10 text-center ${rankColor}`}>
                      #{rank > 0 ? rank : '50+'}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
             <div className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-2xl text-center h-full">
                <AlertTriangle size={24} className="text-amber-500 mb-2" />
                <p className="text-xs font-bold">No Ranking Data</p>
                <p className="text-[10px] text-slate-400 mt-1">Our system is fetching your live local search rankings.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* Micro-Component for Market Share Bars */
function BenchmarkBar({ label, you, market, metric, reverse }) {
  const max = Math.max(you, market) * 1.2 || 1; 
  const youWidth = (you / max) * 100;
  const marketWidth = (market / max) * 100;
  const winning = reverse ? you >= market : you >= market;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
        <span>{label}</span>
      </div>
      
      {/* You Row */}
      <div className="flex items-center gap-3">
        <span className="w-8 text-[10px] font-bold text-slate-900">You</span>
        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ${winning ? 'bg-[#3956BC]' : 'bg-blue-400'}`} 
            style={{ width: `${youWidth}%` }} 
          />
        </div>
        <span className="w-12 text-right text-[11px] font-extrabold text-slate-900">{you} <span className="text-[9px] font-bold text-slate-400">{metric === '%' ? '' : ''}</span></span>
      </div>

      {/* Market Row */}
      <div className="flex items-center gap-3">
        <span className="w-8 text-[10px] font-bold text-slate-500">Top 3</span>
        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full bg-slate-300 transition-all duration-1000" 
            style={{ width: `${marketWidth}%` }} 
          />
        </div>
        <span className="w-12 text-right text-[11px] font-extrabold text-slate-500">{market} <span className="text-[9px] font-bold text-slate-400">{metric === '%' ? '' : ''}</span></span>
      </div>
    </div>
  );
}