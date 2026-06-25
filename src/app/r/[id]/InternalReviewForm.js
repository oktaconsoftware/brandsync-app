"use client";
import { useState } from "react";
import { Star, Send } from "lucide-react";

export default function InternalReviewForm({ businessName, businessId }) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) return alert("Please select a star rating");
    
    // Save to your database (You'll need a 'reviews' table)
    await fetch("/api/reviews", {
      method: "POST",
      body: JSON.stringify({ businessId, rating, feedback }),
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
          <div className="text-emerald-500 text-4xl mb-4">✅</div>
          <h2 className="text-xl font-black text-slate-800 tracking-tighter">Thank You!</h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">Your feedback for {businessName} has been recorded.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center p-6 font-['Poppins']">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-xl mt-10 border border-slate-100">
        <h1 className="text-xl font-black text-slate-800 tracking-tighter text-center mb-1">
          How was your experience at <span className="text-[#3956BC]">{businessName}</span>?
        </h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-8">
          Your feedback helps us grow.
        </p>

        {/* STAR SELECTOR */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} onClick={() => setRating(star)}>
              <Star 
                size={36} 
                fill={rating >= star ? "#FFB800" : "none"} 
                className={rating >= star ? "text-[#FFB800]" : "text-slate-200"}
              />
            </button>
          ))}
        </div>

        <textarea 
          placeholder="Write your feedback here..."
          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm font-medium outline-none focus:border-[#3956BC] h-32 transition-all mb-6"
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button 
          onClick={handleSubmit}
          className="w-full bg-[#3956BC] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-lg hover:bg-blue-700 transition-all"
        >
          Submit Feedback <Send size={16} />
        </button>
      </div>
    </div>
  );
}