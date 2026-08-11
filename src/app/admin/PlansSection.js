"use client";

import { useEffect, useState } from "react";
import { X, CreditCard, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";

export function PlansSection({ planRecord }) {
  const [localPlan, setLocalPlan] = useState(planRecord);

  const [editingCard, setEditingCard] = useState(null);
  const [currentPrice, setCurrentPrice] = useState(0);

  // Admin authorization
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Toast
  const [toastMessage, setToastMessage] = useState(null);

  // Keep local state synced if parent sends new plan data
  useEffect(() => {
    setLocalPlan(planRecord);
  }, [planRecord]);

  const planIntervals = localPlan
    ? [
        {
          key: "monthly",
          title: "Monthly",
          price: localPlan.monthlyPrice,
          suffix: "month",
        },
        {
          key: "quarterly",
          title: "Quarterly",
          price: localPlan.quarterlyPrice,
          suffix: "quarter",
        },
        {
          key: "halfyearly",
          title: "Half-Yearly",
          price: localPlan.halfyearlyPrice,
          suffix: "half-year",
        },
        {
          key: "yearly",
          title: "Yearly",
          price: localPlan.yearlyPrice,
          suffix: "year",
        },
      ]
    : [];

  // -----------------------------
  // OPEN EDIT MODAL
  // -----------------------------
  const handleOpenModal = (card) => {
    setEditingCard(card);
    setCurrentPrice(Number(card.price) || 0);

    setShowPasswordModal(false);
    setAdminPassword("");
    setShowPassword(false);
    setErrorMessage("");
  };

  // -----------------------------
  // CLOSE MODALS
  // -----------------------------
  const handleClose = () => {
    setEditingCard(null);
    setShowPasswordModal(false);
    setAdminPassword("");
    setShowPassword(false);
    setErrorMessage("");
  };

  // -----------------------------
  // GO TO ADMIN AUTH
  // -----------------------------
  const handleProceedToAuth = (e) => {
    e.preventDefault();

    const finalPrice = Number(currentPrice);

    if (isNaN(finalPrice) || finalPrice < 0) {
      setErrorMessage("Invalid price");
      return;
    }

    setShowPasswordModal(true);
    setAdminPassword("");
    setShowPassword(false);
    setErrorMessage("");
  };

  // -----------------------------
  // TOAST
  // -----------------------------
  const triggerToast = (msg) => {
    setToastMessage(msg);

    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // -----------------------------
  // UPDATE PLAN THROUGH API
  // -----------------------------
  const handleUpdate = async () => {
    try {
      setErrorMessage("");

      const finalPrice = Number(currentPrice);

      if (isNaN(finalPrice) || finalPrice < 0) {
        setErrorMessage("Invalid price");
        return;
      }

      if (!editingCard) {
        setErrorMessage("No plan selected");
        return;
      }

      // --------------------------------
      // Prepare API payload
      // --------------------------------
      const payload = {
        planId: localPlan.id,
        interval: editingCard.key,
        adminPassword,
      };

      // --------------------------------
      // MONTHLY
      // Update all billing intervals
      // --------------------------------
      if (editingCard.key === "monthly") {
        payload.monthlyPrice = finalPrice;

        payload.quarterlyPrice = Math.round(finalPrice * 3 * 0.95);

        payload.halfyearlyPrice = Math.round(finalPrice * 6 * 0.9);

        payload.yearlyPrice = Math.round(finalPrice * 12 * 0.85);
      }

      // --------------------------------
      // OTHER INTERVALS
      // --------------------------------
      else {
        payload.price = finalPrice;
      }

      console.log("Sending update payload:", payload);

      // --------------------------------
      // API REQUEST
      // --------------------------------
      const response = await fetch("/api/admin/update-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      console.log("API Response:", data);

      // --------------------------------
      // API ERROR
      // --------------------------------
      if (!response.ok) {
        throw new Error(data.message || data.error || "Plan update failed");
      }

      // --------------------------------
      // UPDATE UI STATE
      // --------------------------------

      if (editingCard.key === "monthly") {
        // Monthly update changes all four
        // prices in UI immediately

        setLocalPlan((prev) => ({
          ...prev,

          monthlyPrice: finalPrice,

          quarterlyPrice: Math.round(finalPrice * 3 * 0.95),

          halfyearlyPrice: Math.round(finalPrice * 6 * 0.9),

          yearlyPrice: Math.round(finalPrice * 12 * 0.85),
        }));
      } else {
        // Quarterly / Half-Yearly / Yearly
        // update only selected card in UI

        const priceField = {
          quarterly: "quarterlyPrice",
          halfyearly: "halfyearlyPrice",
          yearly: "yearlyPrice",
        }[editingCard.key];

        if (priceField) {
          setLocalPlan((prev) => ({
            ...prev,
            [priceField]: finalPrice,
          }));
        }
      }

      // --------------------------------
      // SUCCESS
      // --------------------------------
      triggerToast("Plan updated successfully");

      // Close modal
      handleClose();
    } catch (error) {
      console.error("Update Plan Error:", error);

      setErrorMessage(error.message || "Something went wrong.");
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 relative">
      {/* -------------------------------- */}
      {/* HEADER */}
      {/* -------------------------------- */}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-slate-800">
          Pricing & Billing Intervals
        </h2>
      </div>

      {/* -------------------------------- */}
      {/* PLAN CARDS */}
      {/* -------------------------------- */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {!localPlan ? (
          <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500">
            <CreditCard size={32} className="mx-auto text-slate-300 mb-3" />

            <p className="font-medium text-slate-900">
              No plan found in database
            </p>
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

      {/* ================================================== */}
      {/* STEP 1 - PRICE ADJUSTMENT MODAL */}
      {/* ================================================== */}

      {editingCard && !showPasswordModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Header */}

            <div className="text-center mb-5">
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest block mb-1">
                {localPlan.planName || "SMART"} ·{" "}
                {editingCard.title.toUpperCase()}
              </span>

              <h3 className="text-xl font-bold text-slate-900">Adjust Price</h3>

              {editingCard.key === "monthly" && (
                <p className="text-xs text-slate-500 mt-1">
                  Changing monthly will auto-recalculate other intervals.
                </p>
              )}
            </div>

            {/* Form */}

            <form onSubmit={handleProceedToAuth} className="space-y-4">
              {/* Price Controls */}

              <div className="flex items-center justify-center gap-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPrice((prev) =>
                      Math.max(0, (Number(prev) || 0) - 50),
                    )
                  }
                  className="w-12 h-12 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-base shadow-xs flex items-center justify-center cursor-pointer"
                >
                  -50
                </button>

                <div className="text-2xl font-black text-slate-900 min-w-[100px] text-center flex items-center justify-center">
                  <span>₹</span>

                  <input
                    type="number"
                    min="0"
                    value={currentPrice}
                    onChange={(e) => {
                      const val = e.target.value;

                      if (val === "") {
                        setCurrentPrice("");
                      } else {
                        const num = Number(val);

                        if (!isNaN(num) && num >= 0) {
                          setCurrentPrice(num);
                        }
                      }
                    }}
                    className="w-16 bg-transparent border-none outline-none text-2xl font-black text-slate-900 text-center p-0 m-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPrice((prev) => (Number(prev) || 0) + 50)
                  }
                  className="w-12 h-12 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-base shadow-xs flex items-center justify-center cursor-pointer"
                >
                  +50
                </button>
              </div>

              {/* Monthly Preview */}

              {editingCard.key === "monthly" && (
                <div className="p-3.5 bg-blue-50/40 border border-blue-100/80 rounded-xl space-y-1.5 text-xs text-slate-600">
                  <p className="font-semibold text-blue-900 mb-1">
                    Auto-calculated preview:
                  </p>

                  <div className="flex justify-between">
                    <span>Quarterly (5% off):</span>

                    <span className="font-semibold text-slate-900">
                      ₹{Math.round(Number(currentPrice || 0) * 3 * 0.95)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Half-Yearly (10% off):</span>

                    <span className="font-semibold text-slate-900">
                      ₹{Math.round(Number(currentPrice || 0) * 6 * 0.9)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Yearly (15% off):</span>

                    <span className="font-semibold text-slate-900">
                      ₹{Math.round(Number(currentPrice || 0) * 12 * 0.85)}
                    </span>
                  </div>
                </div>
              )}

              {/* Buttons */}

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

      {/* ================================================== */}
      {/* STEP 2 - ADMIN AUTHORIZATION MODAL */}
      {/* ================================================== */}

      {editingCard && showPasswordModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
            {/* Header */}

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Lock size={22} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Admin Authorization
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Enter admin password to confirm plan updates.
              </p>
            </div>

            {/* Authorization Form */}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUpdate();
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                    autoFocus
                    className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:border-blue-500 transition-colors"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Error */}

              {errorMessage && (
                <div className="text-xs text-red-600 bg-red-50 border border-red-100 p-2.5 rounded-xl font-medium text-center">
                  {errorMessage}
                </div>
              )}

              {/* Buttons */}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  Save & Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* SUCCESS TOAST */}
      {/* ================================================== */}

      {toastMessage && (
        <div className="fixed top-6 right-6 z-[100] bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 border border-slate-800">
          <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />

          <p className="text-sm font-medium">{toastMessage}</p>
        </div>
      )}
    </div>
  );
}
