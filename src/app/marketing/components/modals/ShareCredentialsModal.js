"use client";

import toast from "react-hot-toast";

export default function ShareCredentialsModal({
  shareModalData,
  setShareModalData,
}) {
  if (!shareModalData) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-gray-200 p-6 rounded-2xl max-w-md w-full space-y-4 shadow-xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-start border-b border-gray-100 pb-3">
          <h3 className="text-base font-bold text-gray-800">
            Share Credentials
          </h3>
          <button
            onClick={() => setShareModalData(null)}
            className="text-gray-400 hover:text-gray-600 text-sm font-semibold cursor-pointer"
          >
            ✕
          </button>
        </div>
        <div className="space-y-1.5 text-sm text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-200 font-mono text-xs">
          <p>
            <strong>Name:</strong> {shareModalData.name}
          </p>
          <p>
            <strong>Email:</strong> {shareModalData.email}
          </p>
          {shareModalData.phone && (
            <p>
              <strong>Phone:</strong> {shareModalData.phone}
            </p>
          )}
          <p>
            <strong>Role:</strong>{" "}
            {shareModalData.role === "m_manager"
              ? "Marketing Manager"
              : "Marketing Executive"}
          </p>
          <p>
            <strong>Profit Share:</strong>{" "}
            {shareModalData.profitSharingPercentage}%
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
          <button
            onClick={() => {
              const text = `BrandSync Representative Credentials\nName: ${
                shareModalData.name
              }\nEmail: ${shareModalData.email}\n${
                shareModalData.phone ? `Phone: ${shareModalData.phone}\n` : ""
              }Role: ${
                shareModalData.role === "m_manager"
                  ? "Marketing Manager"
                  : "Marketing Executive"
              }\nProfit Share: ${shareModalData.profitSharingPercentage}%`;
              navigator.clipboard.writeText(text);
              toast.success("Credentials copied to clipboard!");
            }}
            className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors text-center shadow-sm"
          >
            Copy Credentials
          </button>
          <button
            onClick={() => setShareModalData(null)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium cursor-pointer transition-colors text-center"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
