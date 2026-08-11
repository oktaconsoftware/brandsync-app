i wnat to add Functionlity s in that dashbaord page 1) upto 10 key that business able to add and shows sugestioin keyword below 2) create suppoert buttojnthat open form and create there ticket 3) RUNNING BANNERS THERE WE SHOW  special discount and new annoucemnet 4) add notificaztion in top like new review submited 5) day wise post shows automatically 6) need to add How to use brandsync vide in dash 7) if social media link not in DB then add that suggestion 

A 10-keyword SEO manager with generated local suggestions and database persistence.
A support-ticket modal that creates trackable tickets.
Active promotional and announcement banners.
A notification center backed by new review activity with mark-all-read.
An automatically generated daily social post with copy action.
A configurable BrandSync tutorial-video modal.
A profile-completion assistant for missing Instagram, Facebook, and website links.




Section 


function FeatureCard({ icon, title, description, status, href }) {
  const inner = (
    <div className="bg-white p-5 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col group">
      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shrink-0">{icon}</div>
      <h3 className="font-bold text-slate-900 tracking-tight text-sm mb-1.5">{title}</h3>
      <p className="text-xs text-slate-500 mb-4 leading-relaxed font-medium flex-1">{description}</p>
      {status && (
        <div className="inline-flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg w-fit mt-auto border border-emerald-100">
          <ShieldCheck size={12} /> {status}
        </div>
      )}
    </div>
  );
  const cls = "min-w-[260px] sm:min-w-0 w-full shrink-0 snap-center h-full";
  return href
    ? <Link href={href} className={`block active:scale-[0.98] transition-transform ${cls}`}>{inner}</Link>
    : <div className={cls}>{inner}</div>;
}


      {/* Modules */}
      <Section icon={<Zap size={18} />} iconBg="bg-amber-100 text-amber-500" title="Power-Ups">
        <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <FeatureCard icon={<QrCode size={24} className="text-[#4285F4]" />} title="QR & NFC Tags"
            description="Print-ready standees and tap-to-review tags for your front desk." status="Active"
            href={locations.length > 0 ? `/dashboard/reviews/qr-manager?location=${locations[0].id}` : "/dashboard/reviews/qr-manager"} />
          <FeatureCard icon={<Sparkles size={24} className="text-amber-500" />} title="AI Review Writer"
            description="Writes the customer's review from the tags they tap." status="Live" />
          <FeatureCard icon={<ShieldCheck size={24} className="text-rose-500" />} title="Reputation Shield"
            description="Intercepts 1–3★ feedback privately before it hits Google." status="Active" />
          <FeatureCard icon={<MessageCircle size={24} className="text-emerald-500" />} title="WhatsApp Hub"
            description="Send automated review requests directly via WhatsApp." status="Active" />
        </div>
      </Section>