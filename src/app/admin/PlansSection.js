"use client";

import { useState } from "react";
import { X, CreditCard } from "lucide-react";

export function PlansSection({ planRecord, updateAction }) {
  const [editingCard, setEditingCard] = useState(null);
  const [currentPrice, setCurrentPrice] = useState(0);

  const planIntervals = planRecord
    ? [
        { key: "monthly", title: "Monthly", price: planRecord.monthlyPrice, suffix: "month" },
        { key: "quarterly", title: "Quarterly", price: planRecord.quarterlyPrice, suffix: "quarter" },
        { key: "halfyearly", title: "Half-Yearly", price: planRecord.halfyearlyPrice, suffix: "half-year" },
        { key: "yearly", title: "Yearly", price: planRecord.yearlyPrice, suffix: "year" },
      ]
    : [];

  const handleOpenModal = (card) => {
    setEditingCard(card);
    setCurrentPrice(Number(card.price) || 0);
  };

  const handleDecrease = () => {
    setCurrentPrice((prev) => Math.max(0, prev - 50));
  };

  const handleIncrease = () => {
    setCurrentPrice((prev) => prev + 50);
  };

  const handleClose = () => {
    setEditingCard(null);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-slate-800">
          Pricing & Billing Intervals
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {!planRecord ? (
          <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500">
            <CreditCard size={32} className="mx-auto text-slate-300 mb-3" />
            <p className="font-medium text-slate-900">No plan found in database</p>
            <p className="text-xs text-slate-400 mt-1">Please run the SQL insert seed query first.</p>
          </div>
        ) : (
          planIntervals.map((card) => (
            <div
              key={card.key}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                  {card.title}
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-4">
                  ₹{card.price}
                  <span className="text-sm font-medium text-slate-500">
                    /{card.suffix}
                  </span>
                </h3>

                <p className="text-sm text-slate-500 mb-6">
                  Manage the base pricing for your standard offering.
                </p>
              </div>

              <button
                onClick={() => handleOpenModal(card)}
                className="block w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg text-sm font-semibold text-center transition-colors cursor-pointer"
              >
                Edit Price
              </button>
            </div>
          ))
        )}
      </div>

      {editingCard && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="text-center mb-6">
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest block mb-1">
                {planRecord.planName} · {editingCard.title}
              </span>
              <h3 className="text-xl font-bold text-slate-900">Adjust Price</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {editingCard.key === "monthly" 
                  ? "Changing monthly will auto-recalculate other intervals." 
                  : "Use buttons to adjust the pricing."}
              </p>
            </div>

            <form
              action={async (formData) => {
                // If editing monthly, calculate auto-discounted values and inject them into formData
                if (editingCard.key === "monthly") {
                  const m = Number(currentPrice);
                  const q = Math.round((m * 3) * 0.95);
                  const h = Math.round((m * 6) * 0.90);
                  const y = Math.round((m * 12) * 0.85);

                  formData.set("monthlyPrice", m);
                  formData.set("quarterlyPrice", q);
                  formData.set("halfyearlyPrice", h);
                  formData.set("yearlyPrice", y);
                } else {
                  formData.set("price", currentPrice);
                }

                await updateAction(formData);
                handleClose();
              }}
              className="space-y-6"
            >
              <input type="hidden" name="planId" value={planRecord.id} />
              <input type="hidden" name="interval" value={editingCard.key} />

              <div className="flex items-center justify-center gap-4 py-4 bg-slate-50 rounded-xl border border-slate-100">
                <button
                  type="button"
                  onClick={handleDecrease}
                  className="w-12 h-12 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-base shadow-xs flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
                >
                  -50
                </button>

                <div className="text-2xl font-black text-slate-900 min-w-[100px] text-center">
                  ₹{currentPrice}
                </div>

                <button
                  type="button"
                  onClick={handleIncrease}
                  className="w-12 h-12 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-base shadow-xs flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
                >
                  +50
                </button>
              </div>

              {editingCard.key === "monthly" && (
                <div className="text-xs text-slate-500 bg-blue-50/50 border border-blue-100 p-3 rounded-xl space-y-1">
                  <p className="font-semibold text-blue-900">Auto-calculated preview:</p>
                  <p>Quarterly (5% off): ₹{Math.round((currentPrice * 3) * 0.95)}</p>
                  <p>Half-Yearly (10% off): ₹{Math.round((currentPrice * 6) * 0.90)}</p>
                  <p>Yearly (15% off): ₹{Math.round((currentPrice * 12) * 0.85)}</p>
                </div>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}