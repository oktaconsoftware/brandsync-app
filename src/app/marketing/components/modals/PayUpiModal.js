"use client";

import toast from "react-hot-toast";

export default function PayUpiModal({
  payModalData,
  setPayModalData,
  payAmount,
  setPayAmount,
}) {
  if (!payModalData) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 p-6 rounded-2xl max-w-md w-full space-y-5 shadow-xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-start border-b border-gray-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-gray-800">
              Pay Manager Payout
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Settle referred balance via instant UPI transfer
            </p>
          </div>
          <button
            onClick={() => setPayModalData(null)}
            className="text-gray-400 hover:text-gray-600 text-sm font-semibold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Manager info */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-2 text-sm text-gray-600">
          <p className="flex justify-between">
            <strong>Manager:</strong>{" "}
            <span className="font-semibold text-gray-900">
              {payModalData.name}
            </span>
          </p>
          <p className="flex justify-between">
            <strong>UPI Address:</strong>{" "}
            <span className="font-mono text-xs text-gray-900 font-semibold">
              {payModalData.upiId}
            </span>
          </p>
          <p className="flex justify-between border-t border-gray-200 pt-2 mt-1">
            <strong>Profit Split:</strong>{" "}
            <span className="font-semibold text-gray-900">
              {payModalData.profitSharingPercentage}%
            </span>
          </p>
        </div>

        {/* Input amount */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
            Amount to Pay (INR)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-2 text-gray-400 text-sm font-semibold">
              ₹
            </span>
            <input
              type="number"
              value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none font-semibold text-gray-800"
            />
          </div>
        </div>

        {/* Actions & QR Code Option */}
        <div className="space-y-3 pt-1 text-center">
          {/* Direct UPI Mobile Link */}
          <a
            href={`upi://pay?pa=${payModalData.upiId}&pn=${encodeURIComponent(
              payModalData.name
            )}&am=${payAmount || "0"}&cu=INR&tn=BrandSync%20Payout`}
            className="block w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-lg text-sm font-medium transition-colors shadow-sm cursor-pointer"
          >
            Open UPI App to Pay
          </a>
          <p className="text-[11px] text-gray-400">
            Clicking on phone opens GPay, PhonePe, or Paytm pre-filled.
          </p>

          {/* QR Code Container for Scan payment */}
          {payAmount && parseFloat(payAmount) > 0 && (
            <div className="border-t border-dashed border-gray-200 pt-4 flex flex-col items-center">
              <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                Or Scan QR Code to Pay
              </p>
              <div className="p-2.5 bg-white border border-gray-200 rounded-xl shadow-sm">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                    `upi://pay?pa=${payModalData.upiId}&pn=${encodeURIComponent(
                      payModalData.name
                    )}&am=${payAmount}&cu=INR&tn=BrandSync%20Payout`
                  )}`}
                  alt="UPI QR Code"
                  className="w-36 h-36"
                />
              </div>
              <p className="text-[10px] text-gray-400 mt-2 max-w-xs leading-normal">
                Scan with any UPI app on your phone to transfer instantly.
              </p>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <button
            onClick={() => {
              toast.success("Payout marked as completed successfully!");
              setPayModalData(null);
            }}
            className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors shadow-sm"
          >
            Mark as Settled
          </button>
          <button
            onClick={() => setPayModalData(null)}
            className="flex-1 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium cursor-pointer transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
