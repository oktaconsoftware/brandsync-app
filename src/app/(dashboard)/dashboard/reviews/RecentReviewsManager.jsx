// "use client";

// import { useState } from "react";
// import { Copy, CheckCircle2, MessageSquareReply, ExternalLink, Sparkles, ThumbsUp, AlertCircle } from "lucide-react";

// export default function RecentReviewsManager({ shopName, autoKeywords }) {
//   const [copiedId, setCopiedId] = useState(null);

//   // Safely grab the first keyword (e.g., if they typed "Best Hair oil shop in Kolhapur, Organic oil")
//   const seoPhrase = autoKeywords 
//     ? autoKeywords.split(',')[0].trim().toLowerCase() 
//     : "local business";

//   // Pre-written, SHORT, SEO-optimized professional replies
//   const replyTemplates = [
//     {
//       id: "t1",
//       icon: <Sparkles size={16} className="text-amber-500" />,
//       tag: "5-Star (Enthusiastic + SEO)",
//       bg: "bg-amber-50 border-amber-100",
//       text: `Thanks for the 5 stars! We love providing the best service as your go-to ${seoPhrase}. Hope to see you at ${shopName || "our shop"} again soon!`
//     },
//     {
//       id: "t2",
//       icon: <ThumbsUp size={16} className="text-emerald-500" />,
//       tag: "5-Star (Short + SEO)",
//       bg: "bg-emerald-50 border-emerald-100",
//       text: `Thank you! We're thrilled you enjoyed your visit to ${shopName || "our business"}. We always appreciate the support for our ${seoPhrase}!`
//     },
//     {
//       id: "t3",
//       icon: <ThumbsUp size={16} className="text-blue-500" />,
//       tag: "4-Star (Appreciative + SEO)",
//       bg: "bg-blue-50 border-blue-100",
//       text: `Thanks for the review! We are always improving to be the ultimate ${seoPhrase} for you. Hope to earn that 5th star on your next visit!`
//     },
//     {
//       id: "t4",
//       icon: <AlertCircle size={16} className="text-red-500" />,
//       tag: "1 to 3-Star (No SEO - Keep it polite)",
//       bg: "bg-red-50 border-red-100",
//       text: `Thank you for your feedback. We apologize your experience fell short. Please contact management directly so we can make this right.`
//     }
//   ];

//   const copyAndReplyOnGoogle = (id, text) => {
//     navigator.clipboard.writeText(text);
//     setCopiedId(id);
//     setTimeout(() => setCopiedId(null), 3000);
//     window.open("https://business.google.com/reviews", "_blank");
//   };

//   return (
//     <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
//         <div>
//           <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
//             <MessageSquareReply className="text-[#3956BC]" size={20} /> SEO Quick Replies
//           </h2>
//           <p className="text-xs text-slate-500 mt-1">Short, pre-written responses injected with your SEO keywords.</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {replyTemplates.map((template) => (
//           <div key={template.id} className={`p-5 border rounded-xl flex flex-col justify-between transition-all hover:shadow-md ${template.bg}`}>
//             <div>
//               <div className="flex items-center gap-1.5 font-bold text-[11px] uppercase tracking-wide text-slate-700 mb-3 bg-white/60 w-fit px-2.5 py-1 rounded-md shadow-sm">
//                 {template.icon} {template.tag}
//               </div>
//               <p className="text-sm text-slate-800 font-medium leading-relaxed italic">
//                 "{template.text}"
//               </p>
//             </div>

//             <button
//               onClick={() => copyAndReplyOnGoogle(template.id, template.text)}
//               className={`w-full mt-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
//                 copiedId === template.id 
//                   ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20" 
//                   : "bg-white text-slate-700 border border-slate-200 hover:border-[#3956BC] hover:text-[#3956BC] shadow-sm"
//               }`}
//             >
//               {copiedId === template.id ? (
//                 <><CheckCircle2 size={16} className="text-emerald-400" /> Copied! Paste in Google...</>
//               ) : (
//                 <><Copy size={16} /> Copy & Reply on Google <ExternalLink size={14} /></>
//               )}
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { Copy, CheckCircle2, MessageSquareReply, ExternalLink, Sparkles, ThumbsUp, AlertCircle, MapPin } from "lucide-react";

export default function RecentReviewsManager({ shopName, autoKeywords, activeLocationName }) {
  const [copiedId, setCopiedId] = useState(null);

  // Safely grab the first keyword (e.g., if they typed "Best Hair oil shop in Kolhapur, Organic oil")
  const seoPhrase = autoKeywords 
    ? autoKeywords.split(',')[0].trim().toLowerCase() 
    : "local business";

  // Pre-written, SHORT, SEO-optimized professional replies
  const replyTemplates = [
    {
      id: "t1",
      icon: <Sparkles size={16} className="text-amber-500" />,
      tag: "5-Star (Enthusiastic + SEO)",
      bg: "bg-amber-50 border-amber-100",
      text: `Thanks for the 5 stars! We love providing the best service as your go-to ${seoPhrase}. Hope to see you at ${shopName || "our shop"} again soon!`
    },
    {
      id: "t2",
      icon: <ThumbsUp size={16} className="text-emerald-500" />,
      tag: "5-Star (Short + SEO)",
      bg: "bg-emerald-50 border-emerald-100",
      text: `Thank you! We're thrilled you enjoyed your visit to ${shopName || "our business"}. We always appreciate the support for our ${seoPhrase}!`
    },
    {
      id: "t3",
      icon: <ThumbsUp size={16} className="text-[#4285F4]" />,
      tag: "4-Star (Appreciative + SEO)",
      bg: "bg-blue-50 border-blue-100",
      text: `Thanks for the review! We are always improving to be the ultimate ${seoPhrase} for you. Hope to earn that 5th star on your next visit!`
    },
    {
      id: "t4",
      icon: <AlertCircle size={16} className="text-red-500" />,
      tag: "1 to 3-Star (No SEO - Keep it polite)",
      bg: "bg-red-50 border-red-100",
      text: `Thank you for your feedback. We apologize your experience fell short. Please contact management directly so we can make this right.`
    }
  ];

  const copyAndReplyOnGoogle = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 3000);
    window.open("https://business.google.com/reviews", "_blank");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm font-['Poppins',sans-serif]">
      {/* Header section with Active Location badge */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-slate-900 flex items-center gap-2">
            <MessageSquareReply className="text-[#4285F4]" size={22} /> 
            SEO Quick Replies
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Short, pre-written responses injected with your SEO keywords.
          </p>
        </div>
        
        {/* Active Branch Display */}
        {activeLocationName && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200">
            <MapPin size={14} className="text-slate-500" />
            <span className="text-xs font-semibold text-slate-700">Active Branch:</span>
            <span className="text-xs font-semibold text-slate-900">{activeLocationName}</span>
          </div>
        )}
      </div>

      {/* Grid of Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {replyTemplates.map((template) => (
          <div 
            key={template.id} 
            className={`p-5 md:p-6 border rounded-2xl flex flex-col justify-between transition-all hover:shadow-md ${template.bg}`}
          >
            <div>
              <div className="flex items-center gap-1.5 font-semibold text-[10px] md:text-xs uppercase tracking-wide text-slate-700 mb-3 md:mb-4 bg-white/70 w-fit px-3 py-1.5 rounded-lg shadow-sm border border-white/50">
                {template.icon} {template.tag}
              </div>
              <p className="text-base text-slate-800 font-medium leading-relaxed">
                "{template.text}"
              </p>
            </div>

            <button
              onClick={() => copyAndReplyOnGoogle(template.id, template.text)}
              className={`w-full mt-6 py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                copiedId === template.id 
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 border-transparent" 
                  : "bg-white text-slate-700 border border-slate-200 hover:border-[#4285F4] hover:text-[#4285F4] shadow-sm"
              }`}
            >
              {copiedId === template.id ? (
                <><CheckCircle2 size={18} className="text-emerald-400" /> Copied! Paste in Google...</>
              ) : (
                <><Copy size={18} /> Copy & Reply on Google <ExternalLink size={14} className="ml-1 opacity-70" /></>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}