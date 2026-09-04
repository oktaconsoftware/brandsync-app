"use client";

import { useRef } from "react";
import { Download, X } from "lucide-react";
import toast from "react-hot-toast";
import MemberIdCard from "../MemberIdCard";

export default function IdCardPreviewModal({ previewMember, setPreviewMember, allMarketers = [] }) {
  const modalPassRef = useRef(null);

  if (!previewMember) return null;

  const handleDownload = async () => {
    const element = modalPassRef.current;
    if (!element) return;
    try {
      const htmlToImage = await import("html-to-image");
      const dataUrl = await htmlToImage.toPng(element, {
        backgroundColor: "#ffffff",
        pixelRatio: 3,
      });
      const link = document.createElement("a");
      const cleanName = (previewMember.name || "member")
        .toLowerCase()
        .replace(/\s+/g, "-");
      link.download = `brandsync-id-${cleanName}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("ID Card downloaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Error generating downloadable pass");
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto pb-28 sm:pb-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xl max-w-md w-full overflow-hidden transition-all duration-200 animate-in zoom-in-95 my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-800 text-base">
              Member ID Card Preview
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Official BrandSync Representative Pass
            </p>
          </div>
          <button
            onClick={() => setPreviewMember(null)}
            className="w-8 h-8 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors grid place-items-center cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Card Preview Container */}
        <div className="p-6 flex flex-col items-center justify-center bg-gray-50/50">
          <div className="scale-[0.85] sm:scale-100 origin-center shrink-0">
            <MemberIdCard
              name={previewMember.name}
              email={previewMember.email}
              phone={previewMember.phone}
              role={previewMember.role}
              memberId={previewMember.id}
              image={previewMember.image || previewMember.profilePicture}
              profitSharingPercentage={previewMember.profitSharingPercentage}
              cardRef={modalPassRef}
              allMarketers={allMarketers}
            />
          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="p-4 border-t border-gray-100 flex gap-3 bg-white">
          <button
            type="button"
            onClick={() => setPreviewMember(null)}
            className="flex-1 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium text-sm rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download size={15} /> Download ID Card
          </button>
        </div>
      </div>
    </div>
  );
}
