// "use client";

// import { useEffect, useState } from "react";
// import { X, CreditCard, Lock, Eye, EyeOff } from "lucide-react";
// import toast from "react-hot-toast";

// export function PlansSection({ planRecord }) {
//   const [localPlan, setLocalPlan] = useState(planRecord);

//   const [editingCard, setEditingCard] = useState(null);
//   const [currentPrice, setCurrentPrice] = useState(0);

//   // Admin authorization
//   const [showPasswordModal, setShowPasswordModal] = useState(false);
//   const [adminPassword, setAdminPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   // Keep local state synced if parent sends new plan data
//   useEffect(() => {
//     setLocalPlan(planRecord);
//   }, [planRecord]);

//   const planIntervals = localPlan
//     ? [
//         {
//           key: "monthly",
//           title: "Monthly",
//           price: localPlan.monthlyPrice,
//           suffix: "month",
//         },
//         {
//           key: "quarterly",
//           title: "Quarterly",
//           price: localPlan.quarterlyPrice,
//           suffix: "quarter",
//         },
//         {
//           key: "halfyearly",
//           title: "Half-Yearly",
//           price: localPlan.halfyearlyPrice,
//           suffix: "half-year",
//         },
//         {
//           key: "yearly",
//           title: "Yearly",
//           price: localPlan.yearlyPrice,
//           suffix: "year",
//         },
//       ]
//     : [];

//   // -----------------------------
//   // OPEN EDIT MODAL
//   // -----------------------------
//   const handleOpenModal = (card) => {
//     setEditingCard(card);
//     setCurrentPrice(Number(card.price) || 0);

//     setShowPasswordModal(false);
//     setAdminPassword("");
//     setShowPassword(false);
//     setErrorMessage("");
//   };

//   // -----------------------------
//   // CLOSE MODALS
//   // -----------------------------
//   const handleClose = () => {
//     setEditingCard(null);
//     setShowPasswordModal(false);
//     setAdminPassword("");
//     setShowPassword(false);
//     setErrorMessage("");
//   };

//   // -----------------------------
//   // GO TO ADMIN AUTH
//   // -----------------------------
//   const handleProceedToAuth = (e) => {
//     e.preventDefault();

//     const finalPrice = Number(currentPrice);

//     if (isNaN(finalPrice) || finalPrice < 0) {
//       setErrorMessage("Invalid price");
//       return;
//     }

//     setShowPasswordModal(true);
//     setAdminPassword("");
//     setShowPassword(false);
//     setErrorMessage("");
//   };

//   // -----------------------------
//   // UPDATE PLAN THROUGH API
//   // -----------------------------
//   const handleUpdate = async () => {
//     const toastId = toast.loading("Updating plan price...");
//     try {
//       setErrorMessage("");

//       const finalPrice = Number(currentPrice);

//       if (isNaN(finalPrice) || finalPrice < 0) {
//         setErrorMessage("Invalid price");
//         toast.dismiss(toastId);
//         return;
//       }

//       if (!editingCard) {
//         setErrorMessage("No plan selected");
//         toast.dismiss(toastId);
//         return;
//       }

//       // --------------------------------
//       // Prepare API payload
//       // --------------------------------
//       const payload = {
//         planId: localPlan.id,
//         interval: editingCard.key,
//         adminPassword,
//       };

//       // --------------------------------
//       // MONTHLY
//       // Update all billing intervals
//       // --------------------------------
//       if (editingCard.key === "monthly") {
//         payload.monthlyPrice = finalPrice;

//         payload.quarterlyPrice = Math.round(finalPrice * 3 * 0.95);

//         payload.halfyearlyPrice = Math.round(finalPrice * 6 * 0.9);

//         payload.yearlyPrice = Math.round(finalPrice * 12 * 0.85);
//       }

//       // --------------------------------
//       // OTHER INTERVALS
//       // --------------------------------
//       else {
//         payload.price = finalPrice;
//       }

//       console.log("Sending update payload:", payload);

//       // --------------------------------
//       // API REQUEST
//       // --------------------------------
//       const response = await fetch("/api/admin/update-plan", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       console.log("API Response:", data);

//       // --------------------------------
//       // API ERROR
//       // --------------------------------
//       if (!response.ok) {
//         throw new Error(data.message || data.error || "Plan update failed");
//       }

//       // --------------------------------
//       // UPDATE UI STATE
//       // --------------------------------

//       if (editingCard.key === "monthly") {
//         // Monthly update changes all four
//         // prices in UI immediately

//         setLocalPlan((prev) => ({
//           ...prev,

//           monthlyPrice: finalPrice,

//           quarterlyPrice: Math.round(finalPrice * 3 * 0.95),

//           halfyearlyPrice: Math.round(finalPrice * 6 * 0.9),

//           yearlyPrice: Math.round(finalPrice * 12 * 0.85),
//         }));
//       } else {
//         // Quarterly / Half-Yearly / Yearly
//         // update only selected card in UI

//         const priceField = {
//           quarterly: "quarterlyPrice",
//           halfyearly: "halfyearlyPrice",
//           yearly: "yearlyPrice",
//         }[editingCard.key];

//         if (priceField) {
//           setLocalPlan((prev) => ({
//             ...prev,
//             [priceField]: finalPrice,
//           }));
//         }
//       }

//       // --------------------------------
//       // SUCCESS
//       // --------------------------------
//       toast.success("Plan updated successfully", { id: toastId });

//       // Close modal
//       handleClose();
//     } catch (error) {
//       console.error("Update Plan Error:", error);
//       const errMsg = error.message || "Something went wrong.";
//       setErrorMessage(errMsg);
//       toast.error(errMsg, { id: toastId });
//     }
//   };

//   return (
//     <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 relative">
//       {/* -------------------------------- */}
//       {/* HEADER */}
//       {/* -------------------------------- */}

//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-lg font-bold text-slate-800">
//           Pricing & Billing Intervals
//         </h2>
//       </div>

//       {/* -------------------------------- */}
//       {/* PLAN CARDS */}
//       {/* -------------------------------- */}

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {!localPlan ? (
//           <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500">
//             <CreditCard size={32} className="mx-auto text-slate-300 mb-3" />

//             <p className="font-medium text-slate-900">
//               No plan found in database
//             </p>
//           </div>
//         ) : (
//           planIntervals.map((card) => (
//             <div
//               key={card.key}
//               className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group flex flex-col justify-between"
//             >
//               <div>
//                 <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-1">
//                   {card.title}
//                 </div>

//                 <h3 className="text-2xl font-black text-slate-900 mb-4">
//                   ₹{card.price}
//                   <span className="text-sm font-medium text-slate-500">
//                     /{card.suffix}
//                   </span>
//                 </h3>

//                 <p className="text-sm text-slate-500 mb-6">
//                   Manage the base pricing for your standard offering.
//                 </p>
//               </div>

//               <button
//                 onClick={() => handleOpenModal(card)}
//                 className="block w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg text-sm font-semibold text-center transition-colors cursor-pointer"
//               >
//                 Edit Price
//               </button>
//             </div>
//           ))
//         )}
//       </div>

//       {/* ================================================== */}
//       {/* STEP 1 - PRICE ADJUSTMENT MODAL */}
//       {/* ================================================== */}

//       {editingCard && !showPasswordModal && (
//         <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
//           <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
//             <button
//               onClick={handleClose}
//               className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
//             >
//               <X size={18} />
//             </button>

//             {/* Header */}

//             <div className="text-center mb-5">
//               <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest block mb-1">
//                 {localPlan.planName || "SMART"} ·{" "}
//                 {editingCard.title.toUpperCase()}
//               </span>

//               <h3 className="text-xl font-bold text-slate-900">Adjust Price</h3>

//               {editingCard.key === "monthly" && (
//                 <p className="text-xs text-slate-500 mt-1">
//                   Changing monthly will auto-recalculate other intervals.
//                 </p>
//               )}
//             </div>

//             {/* Form */}

//             <form onSubmit={handleProceedToAuth} className="space-y-4">
//               {/* Price Controls */}

//               <div className="flex items-center justify-center gap-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setCurrentPrice((prev) =>
//                       Math.max(0, (Number(prev) || 0) - 50),
//                     )
//                   }
//                   className="w-12 h-12 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-base shadow-xs flex items-center justify-center cursor-pointer"
//                 >
//                   -50
//                 </button>

//                 <div className="text-2xl font-black text-slate-900 min-w-[100px] text-center flex items-center justify-center">
//                   <span>₹</span>

//                   <input
//                     type="number"
//                     min="0"
//                     value={currentPrice}
//                     onChange={(e) => {
//                       const val = e.target.value;

//                       if (val === "") {
//                         setCurrentPrice("");
//                       } else {
//                         const num = Number(val);

//                         if (!isNaN(num) && num >= 0) {
//                           setCurrentPrice(num);
//                         }
//                       }
//                     }}
//                     className="w-16 bg-transparent border-none outline-none text-2xl font-black text-slate-900 text-center p-0 m-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//                   />
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     setCurrentPrice((prev) => (Number(prev) || 0) + 50)
//                   }
//                   className="w-12 h-12 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-base shadow-xs flex items-center justify-center cursor-pointer"
//                 >
//                   +50
//                 </button>
//               </div>

//               {/* Monthly Preview */}

//               {editingCard.key === "monthly" && (
//                 <div className="p-3.5 bg-blue-50/40 border border-blue-100/80 rounded-xl space-y-1.5 text-xs text-slate-600">
//                   <p className="font-semibold text-blue-900 mb-1">
//                     Auto-calculated preview:
//                   </p>

//                   <div className="flex justify-between">
//                     <span>Quarterly (5% off):</span>

//                     <span className="font-semibold text-slate-900">
//                       ₹{Math.round(Number(currentPrice || 0) * 3 * 0.95)}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span>Half-Yearly (10% off):</span>

//                     <span className="font-semibold text-slate-900">
//                       ₹{Math.round(Number(currentPrice || 0) * 6 * 0.9)}
//                     </span>
//                   </div>

//                   <div className="flex justify-between">
//                     <span>Yearly (15% off):</span>

//                     <span className="font-semibold text-slate-900">
//                       ₹{Math.round(Number(currentPrice || 0) * 12 * 0.85)}
//                     </span>
//                   </div>
//                 </div>
//               )}

//               {/* Buttons */}

//               <div className="flex items-center gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={handleClose}
//                   className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm cursor-pointer"
//                 >
//                   Save
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* ================================================== */}
//       {/* STEP 2 - ADMIN AUTHORIZATION MODAL */}
//       {/* ================================================== */}

//       {editingCard && showPasswordModal && (
//         <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
//           <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
//             {/* Header */}

//             <div className="text-center mb-6">
//               <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mx-auto mb-3">
//                 <Lock size={22} />
//               </div>

//               <h3 className="text-xl font-bold text-slate-900">
//                 Admin Authorization
//               </h3>

//               <p className="text-xs text-slate-500 mt-1">
//                 Enter admin password to confirm plan updates.
//               </p>
//             </div>

//             {/* Authorization Form */}

//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 handleUpdate();
//               }}
//               className="space-y-4"
//             >
//               <div>
//                 <label className="block text-xs font-semibold text-slate-700 mb-1">
//                   Admin Password
//                 </label>

//                 <div className="relative">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     value={adminPassword}
//                     onChange={(e) => setAdminPassword(e.target.value)}
//                     placeholder="Enter password"
//                     required
//                     autoFocus
//                     className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:border-blue-500 transition-colors"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//               </div>

//               {/* Error */}

//               {errorMessage && (
//                 <div className="text-xs text-red-600 bg-red-50 border border-red-100 p-2.5 rounded-xl font-medium text-center">
//                   {errorMessage}
//                 </div>
//               )}

//               {/* Buttons */}

//               <div className="flex items-center gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setShowPasswordModal(false)}
//                   className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
//                 >
//                   Back
//                 </button>

//                 <button
//                   type="submit"
//                   className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm cursor-pointer"
//                 >
//                   Save & Update
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  X,
  CreditCard,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  Percent,
} from "lucide-react";
import toast from "react-hot-toast";

/* =========================================================
   DEFAULT DISCOUNT SETTINGS

   These are Admin-editable from this page.

   6 Months = 0%
   1 Year   = 5%
   2 Years  = 15%
   3 Years  = 20%
========================================================= */

const DEFAULT_DISCOUNTS = {
  halfyearly: 0,
  yearly: 5,
  biennial: 15,
  triennial: 20,
};

/* =========================================================
   PLAN CONFIGURATION
========================================================= */

const PLAN_INTERVALS = [
  {
    key: "halfyearly",
    title: "6 Months",
    field: "halfyearlyPrice",
    suffix: "6 months",
    multiplier: 1,
  },
  {
    key: "yearly",
    title: "1 Year",
    field: "yearlyPrice",
    suffix: "1 year",
    multiplier: 2,
  },
  {
    key: "biennial",
    title: "2 Years",
    field: "biennialPrice",
    suffix: "2 years",
    multiplier: 4,
  },
  {
    key: "triennial",
    title: "3 Years",
    field: "triennialPrice",
    suffix: "3 years",
  },
];

/* =========================================================
   CALCULATE PRICES
========================================================= */

function calculatePrices(
  basePrice,
  discounts
) {
  const base = Math.round(
    Number(basePrice) || 0
  );

  const yearlyDiscount = Math.min(
    100,
    Math.max(
      0,
      Number(discounts?.yearly) || 0
    )
  );

  const biennialDiscount = Math.min(
    100,
    Math.max(
      0,
      Number(discounts?.biennial) || 0
    )
  );

  const triennialDiscount = Math.min(
    100,
    Math.max(
      0,
      Number(discounts?.triennial) || 0
    )
  );

  return {
    halfyearlyPrice: base,

    yearlyPrice: Math.round(
      base *
        2 *
        (1 - yearlyDiscount / 100)
    ),

    biennialPrice: Math.round(
      base *
        4 *
        (1 - biennialDiscount / 100)
    ),

    triennialPrice: Math.round(
      base *
        6 *
        (1 - triennialDiscount / 100)
    ),
  };
}

/* =========================================================
   FORMAT PRICE
========================================================= */

function formatPrice(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "₹0";
  }

  return `₹${number.toLocaleString(
    "en-IN"
  )}`;
}

/* =========================================================
   SANITIZE DISCOUNTS
========================================================= */

function normalizeDiscount(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, Math.round(number))
  );
}

/* =========================================================
   COMPONENT
========================================================= */

export function PlansSection({
  planRecord,
}) {
  const [localPlan, setLocalPlan] =
    useState(planRecord || null);

  const [showSettings, setShowSettings] =
    useState(false);

  const [discounts, setDiscounts] =
    useState(DEFAULT_DISCOUNTS);

  const [editingBasePrice, setEditingBasePrice] =
    useState(false);

  const [currentPrice, setCurrentPrice] =
    useState(0);

  const [showPasswordModal, setShowPasswordModal] =
    useState(false);

  const [adminPassword, setAdminPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [saving, setSaving] =
    useState(false);

  /* =======================================================
     SYNC PLAN
  ======================================================= */

  useEffect(() => {
    setLocalPlan(
      planRecord || null
    );
  }, [planRecord]);

  /* =======================================================
     MASTER PRICE
  ======================================================= */

  const masterPrice =
    Number(
      localPlan?.halfyearlyPrice
    ) || 0;

  /* =======================================================
     CURRENT CALCULATED PRICES
  ======================================================= */

  const calculatedPrices =
    useMemo(
      () =>
        calculatePrices(
          masterPrice,
          discounts
        ),
      [
        masterPrice,
        discounts.yearly,
        discounts.biennial,
        discounts.triennial,
      ]
    );

  /* =======================================================
     PLAN CARDS
  ======================================================= */

  const planIntervals =
    localPlan
      ? PLAN_INTERVALS.map(
          (plan) => ({
            ...plan,

            price:
              calculatedPrices[
                plan.field
              ],

            discount:
              discounts[
                plan.key
              ] || 0,
          })
        )
      : [];

  /* =======================================================
     UPDATE DISCOUNT STATE
  ======================================================= */

  const handleDiscountChange = (
    key,
    value
  ) => {
    const normalized =
      normalizeDiscount(
        value
      );

    setDiscounts(
      (previous) => ({
        ...previous,

        [key]:
          normalized,
      })
    );
  };

  /* =======================================================
     OPEN BASE PRICE MODAL
  ======================================================= */

  const handleOpenBasePrice = () => {
    setEditingBasePrice(true);

    setCurrentPrice(
      masterPrice
    );

    setShowPasswordModal(false);
    setAdminPassword("");
    setShowPassword(false);
    setErrorMessage("");
  };

  /* =======================================================
     CLOSE
  ======================================================= */

  const handleClose = () => {
    if (saving) return;

    setEditingBasePrice(false);
    setShowPasswordModal(false);
    setAdminPassword("");
    setShowPassword(false);
    setErrorMessage("");
  };

  /* =======================================================
     OPEN PASSWORD MODAL
  ======================================================= */

  const handleProceedToAuth = (
    event
  ) => {
    event.preventDefault();

    const finalPrice =
      Number(currentPrice);

    if (
      !Number.isFinite(
        finalPrice
      ) ||
      finalPrice < 0
    ) {
      setErrorMessage(
        "Please enter a valid 6 Months base price."
      );

      return;
    }

    setErrorMessage("");
    setShowPasswordModal(true);
    setAdminPassword("");
    setShowPassword(false);
  };

  /* =======================================================
     SAVE ALL PRICING
  ======================================================= */

  const handleUpdate = async () => {
    if (saving) return;

    const finalPrice =
      Number(currentPrice);

    if (
      !Number.isFinite(
        finalPrice
      ) ||
      finalPrice < 0
    ) {
      setErrorMessage(
        "Please enter a valid 6 Months base price."
      );

      return;
    }

    if (!localPlan?.id) {
      setErrorMessage(
        "Plan record not found."
      );

      return;
    }

    if (!adminPassword.trim()) {
      setErrorMessage(
        "Admin password is required."
      );

      return;
    }

    setSaving(true);

    const toastId =
      toast.loading(
        "Updating BrandSync pricing..."
      );

    try {
      setErrorMessage("");

      /* ===============================================
         CALCULATE BEFORE SENDING
      =============================================== */

      const finalDiscounts = {
        halfyearly: 0,

        yearly:
          normalizeDiscount(
            discounts.yearly
          ),

        biennial:
          normalizeDiscount(
            discounts.biennial
          ),

        triennial:
          normalizeDiscount(
            discounts.triennial
          ),
      };

      const calculated =
        calculatePrices(
          finalPrice,
          finalDiscounts
        );

      /* ===============================================
         SEND BASE + DISCOUNTS
      =============================================== */

      const payload = {
        planId:
          localPlan.id,

        interval:
          "halfyearly",

        price:
          Math.round(
            finalPrice
          ),

        adminPassword:
          adminPassword.trim(),

        discounts:
          finalDiscounts,

        calculatedPrices:
          calculated,
      };

      console.log(
        "BRANDSYNC PRICING UPDATE:",
        payload
      );

      const response =
        await fetch(
          "/api/admin/update-plan",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            credentials:
              "include",

            body:
              JSON.stringify(
                payload
              ),
          }
        );

      let data = {};

      try {
        data =
          await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Pricing update failed."
        );
      }

      /* ===============================================
         GET SERVER PRICES
      =============================================== */

      const serverPrices =
        data?.pricing?.prices ||
        calculated;

      /* ===============================================
         UPDATE LOCAL STATE
      =============================================== */

      setLocalPlan(
        (previous) => ({
          ...previous,

          halfyearlyPrice:
            serverPrices.halfyearlyPrice,

          yearlyPrice:
            serverPrices.yearlyPrice,

          biennialPrice:
            serverPrices.biennialPrice,

          triennialPrice:
            serverPrices.triennialPrice,
        })
      );

      /* Keep discounts visible after save */
      setDiscounts(
        finalDiscounts
      );

      toast.success(
        "Pricing updated successfully.",
        {
          id: toastId,
        }
      );

      handleClose();
    } catch (error) {
      console.error(
        "UPDATE_PRICING_ERROR:",
        error
      );

      const message =
        error?.message ||
        "Something went wrong.";

      setErrorMessage(
        message
      );

      toast.error(
        message,
        {
          id: toastId,
        }
      );
    } finally {
      setSaving(false);
    }
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="relative animate-in fade-in slide-in-from-bottom-2 duration-300">

      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Pricing & Billing Plans
            </h2>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Control the 6 Months base price and
              automatically calculate all longer plans.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setShowSettings(
                (previous) =>
                  !previous
              )
            }
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#3956BC] transition hover:bg-blue-100"
          >
            <Percent size={13} />

            Discount Settings
          </button>
        </div>
      </div>

      {/* ===================================================
          DISCOUNT SETTINGS
      =================================================== */}

      {showSettings && (
        <div className="mb-5 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">

          <div className="flex items-start gap-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3956BC]/10 text-[#3956BC]">
              <Percent size={16} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900">
                Discount Settings
              </h3>

              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                These discounts are applied to the
                corresponding duration based on the
                6 Months base price.
              </p>
            </div>

          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">

            {/* 1 YEAR */}

            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <label className="block text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                1 Year Discount
              </label>

              <div className="mt-2 flex items-center gap-2">

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={
                    discounts.yearly
                  }
                  onChange={(event) =>
                    handleDiscountChange(
                      "yearly",
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-[#3956BC]"
                />

                <span className="text-sm font-bold text-slate-500">
                  %
                </span>

              </div>
            </div>

            {/* 2 YEARS */}

            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <label className="block text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                2 Years Discount
              </label>

              <div className="mt-2 flex items-center gap-2">

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={
                    discounts.biennial
                  }
                  onChange={(event) =>
                    handleDiscountChange(
                      "biennial",
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-[#3956BC]"
                />

                <span className="text-sm font-bold text-slate-500">
                  %
                </span>

              </div>
            </div>

            {/* 3 YEARS */}

            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <label className="block text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                3 Years Discount
              </label>

              <div className="mt-2 flex items-center gap-2">

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={
                    discounts.triennial
                  }
                  onChange={(event) =>
                    handleDiscountChange(
                      "triennial",
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-[#3956BC]"
                />

                <span className="text-sm font-bold text-slate-500">
                  %
                </span>

              </div>
            </div>
          </div>

          {/* LIVE PREVIEW */}

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">

            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
              Live Pricing Preview
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">

              <div>
                <p className="text-[9px] text-slate-400">
                  6 Months
                </p>

                <p className="mt-1 text-sm font-bold text-slate-900">
                  {formatPrice(
                    calculatedPrices.halfyearlyPrice
                  )}
                </p>

                <p className="text-[8px] text-slate-400">
                  0% OFF
                </p>
              </div>

              <div>
                <p className="text-[9px] text-slate-400">
                  1 Year
                </p>

                <p className="mt-1 text-sm font-bold text-slate-900">
                  {formatPrice(
                    calculatedPrices.yearlyPrice
                  )}
                </p>

                <p className="text-[8px] text-emerald-600">
                  {discounts.yearly}% OFF
                </p>
              </div>

              <div>
                <p className="text-[9px] text-slate-400">
                  2 Years
                </p>

                <p className="mt-1 text-sm font-bold text-slate-900">
                  {formatPrice(
                    calculatedPrices.biennialPrice
                  )}
                </p>

                <p className="text-[8px] text-emerald-600">
                  {discounts.biennial}% OFF
                </p>
              </div>

              <div>
                <p className="text-[9px] text-slate-400">
                  3 Years
                </p>

                <p className="mt-1 text-sm font-bold text-slate-900">
                  {formatPrice(
                    calculatedPrices.triennialPrice
                  )}
                </p>

                <p className="text-[8px] text-emerald-600">
                  {discounts.triennial}% OFF
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ===================================================
          PLAN CARDS
      =================================================== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {!localPlan ? (
          <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-10 text-center">

            <CreditCard
              size={32}
              className="mx-auto mb-3 text-slate-300"
            />

            <p className="font-medium text-slate-900">
              No plan found in database
            </p>

          </div>
        ) : (
          planIntervals.map(
            (card) => {
              const regularPrice =
                Math.round(
                  masterPrice *
                    (card.key ===
                    "yearly"
                      ? 2
                      : card.key ===
                        "biennial"
                      ? 4
                      : card.key ===
                        "triennial"
                      ? 6
                      : 1)
                );

              return (
                <div
                  key={card.key}
                  className={`relative flex min-h-[270px] flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm ${
                    card.key ===
                    "triennial"
                      ? "border-[#3956BC]/30"
                      : "border-slate-200"
                  }`}
                >

                  {/* HEADER */}

                  <div>
                    <div className="flex items-start justify-between gap-2">

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#3956BC]">
                          {card.title}
                        </div>

                        <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                          {card.suffix}
                        </p>
                      </div>

                      {card.discount ===
                      0 ? (
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-[7px] font-bold uppercase tracking-wider text-slate-500">
                          Base
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-50 px-2 py-1 text-[7px] font-bold uppercase tracking-wider text-emerald-600">
                          {card.discount}% OFF
                        </span>
                      )}
                    </div>

                    {/* PRICE */}

                    <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
                      {formatPrice(
                        card.price
                      )}
                    </h3>

                    {/* REGULAR PRICE */}

                    {card.discount >
                      0 && (
                      <p className="mt-1 text-[10px] text-slate-400">
                        Regular:{" "}
                        <span className="font-semibold text-slate-500">
                          {formatPrice(
                            regularPrice
                          )}
                        </span>
                      </p>
                    )}

                    {/* DESCRIPTION */}

                    <p className="mt-4 text-xs leading-5 text-slate-500">
                      {card.key ===
                      "halfyearly"
                        ? "Base price used for all longer plans."
                        : `${card.discount}% discount calculated from the 6 Months base price.`}
                    </p>

                    {/* PRICE FORMULA */}

                    <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <p className="text-[8px] font-semibold uppercase tracking-wider text-slate-400">
                        Pricing
                      </p>

                      <p className="mt-1 text-[10px] font-medium text-slate-600">
                        {card.key ===
                        "halfyearly"
                          ? "Base price"
                          : `${card.discount}% discount`}
                      </p>
                    </div>
                  </div>

                  {/* BUTTON */}

                  <button
                    type="button"
                    onClick={() =>
                      card.key ===
                      "halfyearly"
                        ? handleOpenBasePrice()
                        : setShowSettings(
                            true
                          )
                    }
                    disabled={
                      saving
                    }
                    className={`mt-5 w-full rounded-xl py-2.5 text-sm font-semibold transition ${
                      card.key ===
                      "halfyearly"
                        ? "bg-[#3956BC] text-white hover:bg-[#2f49a4]"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {card.key ===
                    "halfyearly"
                      ? "Edit Base Price"
                      : "Edit Discount"}
                  </button>

                </div>
              );
            }
          )
        )}
      </div>

      {/* ==================================================
          BASE PRICE MODAL
      ================================================== */}

      {editingBasePrice &&
        !showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-4">

            <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">

              <button
                type="button"
                onClick={
                  handleClose
                }
                disabled={saving}
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>

              <div className="pr-8">

                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#3956BC]">
                  6 MONTHS · BASE PRICE
                </span>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  Adjust Base Price
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Change the 6 Months base price and
                  all other plans will automatically
                  recalculate using your discount settings.
                </p>

              </div>

              <form
                onSubmit={
                  handleProceedToAuth
                }
                className="mt-5 space-y-4"
              >

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

                  <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    6 Months Base Price
                  </label>

                  <div className="flex items-center justify-center gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPrice(
                          (previous) =>
                            Math.max(
                              0,
                              Number(
                                previous
                              ) || 0
                            ) - 50
                        )
                      }
                      className="flex h-11 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-sm"
                    >
                      −50
                    </button>

                    <div className="flex h-14 min-w-[160px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3">

                      <span className="text-xl font-black text-slate-400">
                        ₹
                      </span>

                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={
                          currentPrice
                        }
                        onChange={(event) =>
                          setCurrentPrice(
                            event.target
                              .value
                          )
                        }
                        className="w-28 bg-transparent text-center text-2xl font-black text-slate-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPrice(
                          (previous) =>
                            (Number(
                              previous
                            ) || 0) +
                            50
                        )
                      }
                      className="flex h-11 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-sm"
                    >
                      +50
                    </button>

                  </div>
                </div>

                {/* LIVE PREVIEW */}

                <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">

                  <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-900">
                    Automatic Pricing Preview
                  </p>

                  {(() => {
                    const preview =
                      calculatePrices(
                        Number(
                          currentPrice
                        ) || 0,
                        discounts
                      );

                    return (
                      <div className="mt-3 space-y-2">

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">
                            6 Months
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.halfyearlyPrice
                            )}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">
                            1 Year
                            <span className="ml-1 text-emerald-600">
                              {discounts.yearly}%
                            </span>
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.yearlyPrice
                            )}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">
                            2 Years
                            <span className="ml-1 text-emerald-600">
                              {discounts.biennial}%
                            </span>
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.biennialPrice
                            )}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600">
                            3 Years
                            <span className="ml-1 text-emerald-600">
                              {discounts.triennial}%
                            </span>
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.triennialPrice
                            )}
                          </span>
                        </div>

                      </div>
                    );
                  })()}

                </div>

                <div className="flex gap-3">

                  <button
                    type="button"
                    onClick={
                      handleClose
                    }
                    disabled={saving}
                    className="flex-1 rounded-xl bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={
                      saving
                    }
                    className="flex-1 rounded-xl bg-[#3956BC] py-2.5 text-sm font-semibold text-white hover:bg-[#2f49a4]"
                  >
                    Continue
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}

      {/* ==================================================
          ADMIN PASSWORD MODAL
      ================================================== */}

      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-4">

          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">

            <div className="text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Lock size={21} />
              </div>

              <h3 className="mt-4 text-xl font-bold text-slate-900">
                Admin Authorization
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your admin password to save
                the new pricing.
              </p>

            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleUpdate();
              }}
              className="mt-6 space-y-4"
            >

              {/* PASSWORD */}

              <div>

                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Admin Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={
                      adminPassword
                    }
                    onChange={(event) =>
                      setAdminPassword(
                        event.target
                          .value
                      )
                    }
                    placeholder="Enter admin password"
                    autoFocus
                    disabled={
                      saving
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 pr-11 text-sm text-slate-900 outline-none focus:border-[#3956BC] focus:bg-white"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (previous) =>
                          !previous
                      )
                    }
                    disabled={
                      saving
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>
              </div>

              {/* ERROR */}

              {errorMessage && (
                <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-center text-xs font-medium text-red-600">
                  {errorMessage}
                </div>
              )}

              {/* SUMMARY */}

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">

                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  New Pricing
                </p>

                <div className="mt-3 space-y-2">

                  <div className="flex justify-between">
                    <span className="text-xs text-slate-600">
                      6 Months
                    </span>

                    <span className="font-semibold text-slate-900">
                      {formatPrice(
                        Number(
                          currentPrice
                        ) || 0
                      )}
                    </span>
                  </div>

                  {(() => {
                    const preview =
                      calculatePrices(
                        Number(
                          currentPrice
                        ) || 0,
                        discounts
                      );

                    return (
                      <>
                        <div className="flex justify-between">
                          <span className="text-xs text-slate-600">
                            1 Year ({discounts.yearly}%)
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.yearlyPrice
                            )}
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-xs text-slate-600">
                            2 Years ({discounts.biennial}%)
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.biennialPrice
                            )}
                          </span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-xs text-slate-600">
                            3 Years ({discounts.triennial}%)
                          </span>

                          <span className="font-semibold text-slate-900">
                            {formatPrice(
                              preview.triennialPrice
                            )}
                          </span>
                        </div>
                      </>
                    );
                  })()}

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setShowPasswordModal(
                      false
                    )
                  }
                  disabled={
                    saving
                  }
                  className="flex-1 rounded-xl bg-slate-100 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={
                    saving ||
                    !adminPassword.trim()
                  }
                  className="flex-1 rounded-xl bg-[#3956BC] py-2.5 text-sm font-semibold text-white hover:bg-[#2f49a4] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : "Save Pricing"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}