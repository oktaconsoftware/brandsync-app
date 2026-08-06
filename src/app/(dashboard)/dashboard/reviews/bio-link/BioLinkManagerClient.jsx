"use client";

import { useState, useEffect } from "react";
import { 
  Link as LinkIcon, Copy, CheckCircle2, Star, MapPin, 
  Phone, MessageCircle, Instagram, Globe, Sparkles, Share2, ExternalLink, ShieldCheck, Eye 
} from "lucide-react";

export default function BioLinkManagerClient({ business, locations }) {
  const [baseUrl, setBaseUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [slug, setSlug] = useState(business?.slug || business?.businessName?.toLowerCase().replace(/\s+/g, '-') || "shop");

  // Sample featured reviews for live preview
  const featuredReviews = [
    { id: 1, name: "Aarav Sharma", text: "Best experience in town! Extremely quick service and super friendly staff.", stars: 5, date: "2 days ago" },
    { id: 2, name: "Priya Patil", text: "Top notch quality! Highly recommended to everyone visiting the area.", stars: 5, date: "1 week ago" },
    { id: 3, name: "Rohan Mehta", text: "Amazing hospitality. Will definitely come back with family again!", stars: 5, date: "2 weeks ago" }
  ];

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const publicBioUrl = `${baseUrl}/p/${slug}`;

  const copyBioLink = () => {
    navigator.clipboard.writeText(publicBioUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!baseUrl) return null;

  return (
    <div className="space-y-6 md:space-y-8 font-['Poppins',sans-serif]">
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#4285F4] rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles size={14} /> Social Bio-Link Engine
        </div>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-900">Review Bio-Link Page</h1>
        <p className="text-sm md:text-base text-slate-500 mt-1">
          A dedicated mobile link to place in your Instagram & WhatsApp Bio to showcase glowing reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Link Controls & Customization */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Bio Link Card */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <LinkIcon size={18} className="text-[#4285F4]" /> Your Unique Bio Link
            </h2>
            
            <p className="text-xs md:text-sm text-slate-500">
              Copy this link and add it to your Instagram Website slot or WhatsApp Business Bio.
            </p>

            <div className="flex items-center gap-2">
              <div className="flex-1 truncate bg-slate-50 border border-slate-200 px-3.5 py-3 rounded-xl text-xs md:text-sm font-medium text-slate-700">
                {publicBioUrl}
              </div>
              <button 
                onClick={copyBioLink}
                className="p-3 bg-slate-900 text-white rounded-xl hover:bg-[#4285F4] transition-colors shrink-0 flex items-center gap-1.5 text-xs font-semibold"
              >
                {copied ? <CheckCircle2 size={16} className="text-emerald-400" /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Live Status:</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Ready for Bio
              </span>
            </div>

            <a 
              href={publicBioUrl} 
              target="_blank" 
              rel="noreferrer"
              className="w-full py-3 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Eye size={16} /> Open Bio Page in New Tab <ExternalLink size={14} />
            </a>
          </div>

          {/* Instructions Box */}
          <div className="bg-blue-50/60 border border-blue-100 p-5 rounded-2xl space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Share2 size={16} className="text-[#4285F4]" /> Where to add this link?
            </h3>
            <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside">
              <li><strong className="text-slate-800">Instagram Bio:</strong> Edit Profile → Links → Add External Link.</li>
              <li><strong className="text-slate-800">WhatsApp Business:</strong> Settings → Business Tools → Business Profile → Website.</li>
              <li><strong className="text-slate-800">Google Business Profile:</strong> Add as your Website URL.</li>
            </ul>
          </div>

        </div>

        {/* RIGHT COLUMN: Live Interactive Mobile Screen Preview */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <Eye size={14} /> Mobile Screen Live Preview
          </p>

          {/* Smartphone Mockup Frame */}
          <div className="w-full max-w-[340px] bg-slate-900 p-3 rounded-[40px] shadow-2xl border-4 border-slate-800">
            {/* Screen View */}
            <div className="bg-slate-50 rounded-[32px] overflow-hidden min-h-[580px] flex flex-col text-slate-900 font-['Poppins',sans-serif] relative">
              
              {/* Phone Camera Notch */}
              <div className="w-28 h-4 bg-slate-900 mx-auto rounded-b-xl mb-4"></div>

              {/* BIO CONTENT */}
              <div className="p-5 flex-1 space-y-5 overflow-y-auto max-h-[540px] scrollbar-none">
                
                {/* Store Avatar & Header */}
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#4285F4] to-indigo-600 text-white font-extrabold text-xl flex items-center justify-center mx-auto shadow-md border-2 border-white">
                    {business?.businessName?.charAt(0) || "S"}
                  </div>
                  <div>
                    <h2 className="font-semibold text-base text-slate-900 flex items-center justify-center gap-1">
                      {business?.businessName || "Saksham Store"}
                      <ShieldCheck size={16} className="text-[#4285F4] fill-[#4285F4]/20" />
                    </h2>
                    <p className="text-[11px] font-medium text-slate-500">
                      {locations[0]?.name || "Main Branch"}
                    </p>
                  </div>

                  {/* Rating Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={12} className="fill-[#FBBC04] text-[#FBBC04]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800">4.9</span>
                    <span className="text-[10px] text-slate-400 font-medium">(250+ reviews)</span>
                  </div>
                </div>

                {/* Main CTA: Rate Us */}
                <a 
                  href={`/review/${locations[0]?.id || "demo"}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-[#4285F4] hover:bg-blue-600 text-white rounded-xl font-semibold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all block text-center"
                >
                  <Star size={14} className="fill-white" /> Write a 5-Star Review on Google
                </a>

                {/* Quick Action Buttons Grid */}
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
                    <MessageCircle size={18} className="mx-auto text-emerald-500 mb-1" />
                    <span className="text-[9px] font-semibold text-slate-700 block">WhatsApp</span>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
                    <MapPin size={18} className="mx-auto text-red-500 mb-1" />
                    <span className="text-[9px] font-semibold text-slate-700 block">Map</span>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
                    <Phone size={18} className="mx-auto text-blue-500 mb-1" />
                    <span className="text-[9px] font-semibold text-slate-700 block">Call</span>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
                    <Instagram size={18} className="mx-auto text-pink-500 mb-1" />
                    <span className="text-[9px] font-semibold text-slate-700 block">Insta</span>
                  </div>
                </div>

                {/* Featured Wall of Love (Customer Reviews) */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-900">What Customers Say</span>
                    <span className="text-[9px] font-semibold text-[#4285F4] bg-blue-50 px-2 py-0.5 rounded-md">Verified Google Reviews</span>
                  </div>

                  {featuredReviews.map((rev) => (
                    <div key={rev.id} className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-800">{rev.name}</span>
                        <div className="flex gap-0.5">
                          {[...Array(rev.stars)].map((_, i) => (
                            <Star key={i} size={10} className="fill-[#FBBC04] text-[#FBBC04]" />
                          ))}
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-600 font-medium leading-normal italic">
                        "{rev.text}"
                      </p>
                    </div>
                  ))}
                </div>

                {/* Footer Branding */}
                <div className="text-center pt-3 border-t border-slate-200/60">
                  <p className="text-[9px] font-semibold text-slate-400">
                    Powered by <span className="text-[#4285F4]">BrandSync</span>
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}